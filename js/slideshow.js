import { loadImages, createImage, showError } from './images.js';

const SECONDS_PER_SLIDE = 6;
const container = document.querySelector('[data-slideshow]');

function createButton(label, onClick) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = label;
  button.addEventListener('click', onClick);
  return button;
}

function start(items) {
  let current = 0;
  let timer = null;

  const slides = items.map((item) => {
    const figure = document.createElement('figure');
    const caption = document.createElement('figcaption');
    caption.textContent = item.title;
    figure.append(createImage(item), caption);
    return figure;
  });

  const count = document.createElement('span');

  function show(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => { slide.hidden = i !== current; });
    count.textContent = `${current + 1} of ${slides.length}`;
  }

  function setPlaying(playing) {
    clearInterval(timer);
    timer = playing ? setInterval(() => show(current + 1), SECONDS_PER_SLIDE * 1000) : null;
    playButton.textContent = playing ? 'Pause' : 'Play';
  }

  // Choosing a slide by hand stops the automatic changes.
  function step(amount) {
    setPlaying(false);
    show(current + amount);
  }

  const playButton = createButton('Pause', () => setPlaying(timer === null));
  const controls = document.createElement('div');
  controls.className = 'slide-controls';
  controls.append(
    createButton('Previous', () => step(-1)),
    createButton('Next', () => step(1)),
    playButton,
    count,
  );

  container.replaceChildren(...slides, controls);
  show(0);
  setPlaying(!matchMedia('(prefers-reduced-motion: reduce)').matches);
}

try {
  const items = await loadImages((item) => item.category === 'work' && item.featured);
  if (items.length > 0) start(items);
  else container.remove();
} catch (error) {
  showError(container, error);
}
