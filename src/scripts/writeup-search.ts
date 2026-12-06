const archive = document.querySelector('[data-writeup-archive]');

if (archive) {
  const search = archive.querySelector<HTMLFormElement>('[data-writeup-search]');
  const query = search?.querySelector<HTMLInputElement>('input');
  const clear = search?.querySelector<HTMLButtonElement>('[data-writeup-clear]');
  const count = archive.querySelector('[data-writeup-count]');
  const empty = archive.querySelector<HTMLElement>('[data-writeup-empty]');

  if (search && query && clear && count && empty) {
    const entries = Array.from(archive.querySelectorAll<HTMLElement>('[data-writeup-search-text]'), (element) => ({
      element,
      text: (element.dataset.writeupSearchText ?? '').toLowerCase(),
    }));

    const filter = () => {
      const terms = query.value.toLowerCase().trim().split(/\s+/u).filter(Boolean);
      let matches = 0;

      for (const { element, text } of entries) {
        const visible = terms.every((term) => text.includes(term));
        element.hidden = !visible;
        if (visible) matches++;
      }

      const label = `${matches} ${matches === 1 ? 'writeup' : 'writeups'}`;
      if (count.textContent !== label) count.textContent = label;
      empty.hidden = matches > 0;
      clear.hidden = query.value.length === 0;
    };

    query.addEventListener('input', filter);
    search.addEventListener('submit', (event) => event.preventDefault());
    clear.addEventListener('click', () => {
      query.value = '';
      query.focus();
      filter();
    });
    window.addEventListener('pageshow', filter);
    filter();
    search.hidden = false;
  }
}
