const archive = document.querySelector("[data-listing-archive]");

if (archive) {
  const search = archive.querySelector<HTMLFormElement>(
    "[data-listing-search]",
  );
  const query = search?.querySelector<HTMLInputElement>("input");
  const clear = search?.querySelector<HTMLButtonElement>(
    "[data-listing-clear]",
  );
  const count = archive.querySelector<HTMLElement>("[data-listing-count]");
  const empty = archive.querySelector<HTMLElement>("[data-listing-empty]");

  if (search && query && clear && count && empty) {
    const entries = Array.from(
      archive.querySelectorAll<HTMLElement>("[data-listing-text]"),
      (element) => ({
        element,
        text: (element.dataset.listingText ?? "").toLowerCase(),
      }),
    );

    const filter = () => {
      const terms = query.value
        .toLowerCase()
        .trim()
        .split(/\s+/u)
        .filter(Boolean);
      let matches = 0;

      for (const { element, text } of entries) {
        const visible = terms.every((term) => text.includes(term));
        element.hidden = !visible;
        if (visible) matches++;
      }

      const label = `${matches} ${matches === 1 ? count.dataset.singular : count.dataset.plural}`;
      if (count.textContent !== label) count.textContent = label;
      empty.hidden = matches > 0;
      clear.hidden = query.value.length === 0;
    };

    query.addEventListener("input", filter);
    search.addEventListener("submit", (event) => event.preventDefault());
    clear.addEventListener("click", () => {
      query.value = "";
      query.focus();
      filter();
    });
    window.addEventListener("pageshow", filter);
    filter();
    search.hidden = false;
  }
}
