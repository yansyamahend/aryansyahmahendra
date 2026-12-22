const section = document.querySelector<HTMLElement>('#moments')!;
const dialog = section.querySelector('dialog')!;
const albums = dialog.querySelector<HTMLElement>('.albums')!;
const viewer = dialog.querySelector<HTMLElement>('.viewer')!;
const title = dialog.querySelector('h3')!;
const back = dialog.querySelector<HTMLButtonElement>('.back')!;
const close = dialog.querySelector<HTMLButtonElement>('.close')!;
const previous = dialog.querySelector<HTMLButtonElement>('.previous')!;
const next = dialog.querySelector<HTMLButtonElement>('.next')!;
const image = viewer.querySelector('img')!;
const caption = viewer.querySelector('figcaption')!;
const position = dialog.querySelector<HTMLElement>('.position')!;
const strip = viewer.querySelector<HTMLElement>('.strip')!;
let photos: HTMLButtonElement[] = [];
let current = 0;
let opener: HTMLButtonElement;

function showDialog(trigger: HTMLButtonElement) {
  if (!dialog.open) {
    opener = trigger;
    dialog.showModal();
  }
  dialog.scrollTop = 0;
  close.focus({ preventScroll: true });
}

function showPhoto(index: number) {
  current = (index + photos.length) % photos.length;
  const photo = photos[current];
  const { width, height, src, caption: text } = photo.dataset;
  image.width = Number(width);
  image.height = Number(height);
  image.alt = photo.querySelector('img')!.alt;
  image.src = src!;
  caption.textContent = text!;
  position.textContent = photos.length > 1 ? `${current + 1} / ${photos.length}` : '';
  Array.from(strip.children).forEach((button, i) => {
    if (i === current) button.setAttribute('aria-current', 'true');
    else button.removeAttribute('aria-current');
  });
}

function openAlbum(photo: HTMLButtonElement, trigger: HTMLButtonElement) {
  const album = photo.closest<HTMLElement>('.album')!;
  photos = Array.from(album.querySelectorAll<HTMLButtonElement>('.thumb'));
  const single = photos.length === 1;
  title.textContent = album.dataset.title!;
  albums.hidden = true;
  viewer.hidden = back.hidden = false;
  previous.hidden = next.hidden = strip.hidden = single;
  strip.replaceChildren();
  if (!single) {
    photos.forEach((button, index) => {
      const copy = button.cloneNode(true) as HTMLButtonElement;
      copy.onclick = () => showPhoto(index);
      strip.append(copy);
    });
  }
  showPhoto(photos.indexOf(photo));
  showDialog(trigger);
}

section.querySelectorAll<HTMLButtonElement>('[data-cover]').forEach(button => {
  const photo = albums.querySelector<HTMLButtonElement>(`[data-photo="${button.dataset.cover}"]`)!;
  button.onclick = () => openAlbum(photo, button);
});

albums.querySelectorAll<HTMLButtonElement>('button').forEach(button => {
  button.onclick = () => {
    const first = button.closest('.album')!.querySelector<HTMLButtonElement>('.thumb')!;
    openAlbum(button.matches('.thumb') ? button : first, button);
  };
});

section.querySelectorAll<HTMLButtonElement>('[data-index]').forEach(button => {
  button.onclick = () => {
    title.textContent = 'All moments';
    position.textContent = '';
    viewer.hidden = back.hidden = true;
    albums.hidden = false;
    showDialog(button);
  };
});

close.onclick = () => dialog.close();
dialog.onclose = () => {
  image.removeAttribute('src');
  opener.focus({ preventScroll: true });
};
previous.onclick = () => showPhoto(current - 1);
next.onclick = () => showPhoto(current + 1);

dialog.addEventListener('keydown', event => {
  if (event.key === 'Tab') {
    const buttons = Array.from(dialog.querySelectorAll('button')).filter(b => b.getClientRects().length);
    const first = buttons[0];
    const last = buttons[buttons.length - 1];
    if (document.activeElement === (event.shiftKey ? first : last)) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
    }
  }
  if (viewer.hidden || photos.length < 2) return;
  if (event.key === 'ArrowLeft') previous.click();
  if (event.key === 'ArrowRight') next.click();
});

let start: Touch | undefined;
image.addEventListener('touchstart', event => {
  start = event.touches.length === 1 ? event.touches[0] : undefined;
}, { passive: true });
image.addEventListener('touchend', event => {
  if (!start || photos.length < 2 || window.visualViewport?.scale !== 1) return;
  const dx = event.changedTouches[0].clientX - start.clientX;
  const dy = event.changedTouches[0].clientY - start.clientY;
  if (Math.abs(dx) > Math.max(45, Math.abs(dy))) showPhoto(current + (dx < 0 ? 1 : -1));
  start = undefined;
});
