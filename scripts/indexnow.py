"""Notify IndexNow about published portfolio changes using only the Python standard library."""

import hashlib
import json
import os
from pathlib import Path
import re
import sys
import time
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen
import xml.etree.ElementTree as ET

HOST = "yansyamahend.github.io"
BASE = f"https://{HOST}/aryansyahmahendra/"
DIST = Path("dist")
STATE = "indexnow-state.json"
API = "https://api.indexnow.org/indexnow"


def route(url):
    path = url.removeprefix(BASE)
    if not url.startswith(BASE) or not re.fullmatch(r"(?:[a-zA-Z0-9_-]+/)*", path):
        raise ValueError("Unexpected URL outside the portfolio routes")
    return path


def digest(data):
    return hashlib.sha256(data).hexdigest()


def snapshot():
    urls = ET.parse(DIST / "sitemap.xml").findall(".//{*}loc")
    pages = {}
    for loc in urls:
        url = loc.text.strip()
        html = (DIST / route(url) / "index.html").read_text(encoding="utf-8")
        # Ignore scripts and stylesheet fingerprints, keep JSON-LD, links and image alt text.
        html = re.sub(r'<script\b(?![^>]*application/ld\+json)[^>]*>.*?</script>|'
                      r'<style\b[^>]*>.*?</style>|<link\b[^>]*rel="stylesheet"[^>]*>',
                      "", html, flags=re.S | re.I)
        pages[url] = digest(html.encode())
    if BASE not in pages:
        raise ValueError("Missing homepage in sitemap")
    return pages


def fetch(url):
    with urlopen(Request(url, headers={"Cache-Control": "no-cache"}), timeout=10) as response:
        if response.geturl() != url:
            raise ValueError("Unexpected redirect")
        return response.read()


def prepare(key):
    pages = snapshot()
    (DIST / f"{key}.txt").write_text(key, encoding="utf-8")
    try:
        previous = json.loads(fetch(BASE + STATE + "?before=" + str(time.time_ns())))
    except HTTPError as exc:
        if exc.code != 404:
            raise
        # These three pages had their logos updated immediately before installation.
        previous = {u: h for u, h in pages.items()
                    if route(u) not in ("", "achievements/", "writeups/")}
    if not isinstance(previous, dict):
        raise ValueError("Invalid previous state")
    changes = sorted(u for u in pages.keys() | previous.keys() if pages.get(u) != previous.get(u))
    for url in changes:
        route(url)
    data = json.dumps(pages, sort_keys=True, separators=(",", ":")).encode()
    (DIST / STATE).write_bytes(data)
    if not changes:
        print("No portfolio content changed. Skipping IndexNow.")
        return
    with open(os.environ["GITHUB_OUTPUT"], "a", encoding="utf-8") as output:
        print("version=" + digest(data), file=output)
        print("changed=" + json.dumps(changes), file=output)
    print(f"Prepared {len(changes)} changed URL(s).")


def submit(key):
    urls = json.loads(os.environ["CHANGED_URLS"])
    if not isinstance(urls, list) or not 1 <= len(urls) <= 10000:
        raise ValueError("Invalid URL list")
    for url in urls:
        route(url)
    location = BASE + key + ".txt"
    for delay in (0, 5, 10, 20, 30):
        time.sleep(delay)
        try:
            state = fetch(BASE + STATE + "?after=" + str(time.time_ns()))
            if digest(state) == os.environ["EXPECTED_VERSION"] and fetch(location).strip() == key.encode():
                break
        except (URLError, TimeoutError, ValueError):
            pass
    else:
        sys.exit("Published state or verification file unavailable. No URLs sent.")
    payload = {"host": HOST, "key": key, "keyLocation": location, "urlList": urls}
    request = Request(API, data=json.dumps(payload).encode(), headers={
        "Content-Type": "application/json; charset=utf-8"
    }, method="POST")
    with urlopen(request, timeout=30) as response:
        if response.status not in (200, 202):
            sys.exit(f"Unexpected IndexNow HTTP {response.status}")
        print(f"IndexNow HTTP {response.status}: received {len(urls)} URL(s).")
        if response.status == 202:
            print("Key verification pending.")
        print(*urls, sep="\n")


if __name__ == "__main__":
    key = os.environ.get("INDEXNOW_KEY", "").strip()
    if not re.fullmatch(r"[a-f0-9]{32}", key):
        sys.exit("::error::Set INDEXNOW_KEY to 32 lowercase hex characters in Actions secrets.")
    {"prepare": prepare, "submit": submit}[sys.argv[1]](key)
