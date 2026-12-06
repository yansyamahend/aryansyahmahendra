const outlineRail = document.querySelector('.writeup-outline--rail');

if (outlineRail) {
  const siteHeader = document.querySelector('.site-header');
  const compactOutline = document.querySelector<HTMLDetailsElement>('[data-writeup-outline]');
  const railNav = outlineRail.querySelector<HTMLElement>('.writeup-outline-nav');
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-writeup-heading]'));
  const headings = Array.from(outlineRail.querySelectorAll<HTMLAnchorElement>('[data-writeup-heading]'))
    .map((link) => document.getElementById(link.dataset.writeupHeading ?? ''))
    .filter((heading): heading is HTMLElement => Boolean(heading));
  let activeHeading: HTMLElement | undefined;
  let frame = 0;

  function updateOutline() {
    frame = 0;
    const readingLine = (siteHeader?.getBoundingClientRect().bottom ?? 0) + 28;
    const current = headings.findLast((heading) => heading.getBoundingClientRect().top <= readingLine);
    if (current === activeHeading) return;
    activeHeading = current;

    for (const link of links) {
      if (current && link.dataset.writeupHeading === current.id) {
        link.setAttribute('aria-current', 'location');
        if (railNav?.contains(link) && railNav.clientHeight > 0) {
          const item = link.getBoundingClientRect();
          const panel = railNav.getBoundingClientRect();
          if (item.bottom > panel.bottom) railNav.scrollTop += item.bottom - panel.bottom;
          if (item.top < panel.top) railNav.scrollTop -= panel.top - item.top;
        }
      } else {
        link.removeAttribute('aria-current');
      }
    }
  }

  function scheduleUpdate() {
    if (!frame) frame = requestAnimationFrame(updateOutline);
  }

  compactOutline?.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target = event.target;
    const link = target instanceof Element && target.closest<HTMLAnchorElement>('[data-writeup-heading]');
    if (!link) return;

    const heading = document.getElementById(link.dataset.writeupHeading ?? '');
    if (!heading) return;
    compactOutline.open = false;
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
  });

  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
  window.addEventListener('pageshow', scheduleUpdate);
  scheduleUpdate();
}
