import { focusRoles } from '../profile';

const focus = document.querySelector<HTMLElement>('[data-hero-focus]');

if (focus) {
  animateFocus(focus);
}

function animateFocus(focus: HTMLElement) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let timer: number | undefined;
  let roleIndex = 0;
  let length = 0;

  function typeLetter() {
    const role = focusRoles[roleIndex];
    length += 1;
    focus.textContent = role.slice(0, length);
    timer = length === role.length
      ? window.setTimeout(eraseLetter, 1800)
      : window.setTimeout(typeLetter, 75);
  }

  function eraseLetter() {
    length -= 1;
    focus.textContent = focusRoles[roleIndex].slice(0, length);

    if (length > 0) {
      timer = window.setTimeout(eraseLetter, 40);
      return;
    }

    roleIndex = (roleIndex + 1) % focusRoles.length;
    timer = window.setTimeout(typeLetter, 250);
  }

  function syncMotion() {
    window.clearTimeout(timer);

    if (reducedMotion.matches) {
      delete focus.dataset.typing;
      focus.textContent = focusRoles[0];
      return;
    }

    roleIndex = 0;
    length = 0;
    focus.textContent = '';
    focus.dataset.typing = '';
    timer = window.setTimeout(typeLetter, 75);
  }

  reducedMotion.addEventListener('change', syncMotion);
  syncMotion();
}
