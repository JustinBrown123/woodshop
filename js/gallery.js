import { loadImages, createImage, showError } from './images.js';

// <div data-gallery="work"> shows every image whose category is "work".
const container = document.querySelector('[data-gallery]');

const dialog = document.createElement('dialog');
dialog.className = 'viewer';
dialog.setAttribute('aria-label', 'Larger photo');
document.body.append(dialog);

// The dialog has no padding, so a click on the dialog itself is on the backdrop.
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});

function openViewer(item) {
  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'viewer-close';
  close.textContent = 'Close';
  close.addEventListener('click', () => dialog.close());

  const title = document.createElement('h2');
  title.textContent = item.title;
  const description = document.createElement('p');
  description.textContent = item.description;

  const text = document.createElement('div');
  text.className = 'viewer-text';
  text.append(title, description, close);

  dialog.replaceChildren(createImage(item), text);
  dialog.showModal();
}

function createTile(item) {
  const tile = document.createElement('button');
  tile.type = 'button';
  tile.className = 'tile';

  const img = createImage(item);
  img.alt = ''; // The visible title already names the button.
  img.loading = 'lazy';

  const title = document.createElement('span');
  title.textContent = item.title;

  tile.append(img, title);
  tile.addEventListener('click', () => openViewer(item));
  return tile;
}

try {
  const items = await loadImages((item) => item.category === container.dataset.gallery);
  container.replaceChildren(...items.map(createTile));
} catch (error) {
  showError(container, error);
}
