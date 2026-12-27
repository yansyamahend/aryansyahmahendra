const header = document.querySelector<HTMLElement>("[data-site-header]");

if (header) {
  setupNavigation(header);
}

function setupNavigation(header: HTMLElement) {
  const toggle = header.querySelector<HTMLButtonElement>(".menu-toggle");
  const nav = header.querySelector<HTMLElement>("#site-navigation");
  if (!toggle || !nav) return;

  const mobile = window.matchMedia("(max-width: 62rem)");

  const setMenuOpen = (open: boolean) => {
    nav.hidden = mobile.matches && !open;
    toggle.setAttribute("aria-expanded", String(mobile.matches && open));
  };

  const syncMenu = () => {
    const focusWasInMenu = nav.contains(document.activeElement);
    const focusWasOnToggle = document.activeElement === toggle;
    toggle.hidden = !mobile.matches;
    setMenuOpen(false);

    if (mobile.matches && focusWasInMenu) toggle.focus();
    if (!mobile.matches && focusWasOnToggle) nav.querySelector("a")?.focus();
  };

  toggle.addEventListener("click", () => setMenuOpen(nav.hidden));
  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      toggle.getAttribute("aria-expanded") === "true"
    ) {
      event.preventDefault();
      setMenuOpen(false);
      toggle.focus();
    }
  });

  header.addEventListener("focusout", (event) => {
    if (
      mobile.matches &&
      event.relatedTarget instanceof Node &&
      !header.contains(event.relatedTarget)
    ) {
      setMenuOpen(false);
    }
  });

  nav.addEventListener("click", (event) => {
    const link =
      event.target instanceof Element
        ? event.target.closest<HTMLAnchorElement>("a[href]")
        : null;
    if (!link || !mobile.matches) return;

    setMenuOpen(false);
    const section = link.dataset.section
      ? document.getElementById(link.dataset.section)
      : null;
    if (
      section &&
      !event.metaKey &&
      !event.ctrlKey &&
      !event.shiftKey &&
      !event.altKey
    ) {
      section.focus({ preventScroll: true });
    }
  });

  mobile.addEventListener("change", syncMenu);
  header.dataset.enhanced = "";
  syncMenu();

  const sections = Array.from(
    nav.querySelectorAll<HTMLAnchorElement>("a[data-section]"),
  ).flatMap((link) => {
    const section = document.getElementById(link.dataset.section ?? "");
    return section ? [{ link, section }] : [];
  });
  if (!sections.length) return;

  let active: HTMLAnchorElement | undefined;
  let frame: number | undefined;
  let anchorId = location.hash.slice(1);
  let anchorScroll = window.scrollY;

  const updateActiveLink = () => {
    frame = undefined;
    // Keep the chosen anchor active when the document ends before it can reach the header.
    if (Math.abs(window.scrollY - anchorScroll) > 1) anchorId = "";
    const chosen = sections.find(({ section }) => section.id === anchorId);
    const atEnd =
      window.scrollY > 0 &&
      window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2;
    const readingLine = header.getBoundingClientRect().bottom + 32;
    const inView = atEnd
      ? sections.at(-1)
      : sections.findLast(
          ({ section }) => section.getBoundingClientRect().top <= readingLine,
        );
    const next = (chosen ?? inView)?.link;

    if (active !== next) {
      active?.removeAttribute("aria-current");
      next?.setAttribute("aria-current", "location");
      active = next;
    }
  };

  const scheduleUpdate = () => {
    frame ??= requestAnimationFrame(updateActiveLink);
  };

  const followAnchor = () => {
    anchorId = location.hash.slice(1);
    anchorScroll = window.scrollY;
    scheduleUpdate();
  };

  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate);
  window.addEventListener("hashchange", followAnchor);
  window.addEventListener("pageshow", followAnchor);
  scheduleUpdate();
}
