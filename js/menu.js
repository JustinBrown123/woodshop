const button = document.querySelector('.menu-button');
const menu = document.querySelector('#site-menu');

function setMenu(open) {
  menu.hidden = !open;
  button.setAttribute('aria-expanded', String(open));
}

button.addEventListener('click', () => setMenu(menu.hidden));

document.addEventListener('click', (event) => {
  if (!event.target.closest('.site-header')) setMenu(false);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !menu.hidden) {
    setMenu(false);
    button.focus();
  }
});
