// Shared by the slideshow and the galleries. All photos are listed in data/images.json.
export async function loadImages(filter) {
  const response = await fetch('data/images.json');
  if (!response.ok) throw new Error(`images.json returned ${response.status}`);
  return (await response.json()).filter(filter);
}

export function createImage(item) {
  const img = document.createElement('img');
  img.src = `images/${item.file}`;
  img.alt = item.title;
  return img;
}

export function showError(container, error) {
  console.error(error);
  const message = document.createElement('p');
  message.className = 'status';
  message.textContent = 'The photos could not be loaded. Please try again later.';
  container.replaceChildren(message);
}
