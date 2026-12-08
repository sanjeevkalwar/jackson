import { createOptimizedPicture } from '../../scripts/aem.js';
import { moveInstrumentation } from '../../scripts/scripts.js';

let instance = 0;

/**
 * Office locations: expandable location tiles.
 * Each row: [image] [location name] [description + link].
 * One tile is expanded at a time (the first by default) and reveals its details.
 * @param {Element} block The block element
 */
export default function decorate(block) {
  instance += 1;
  const ul = document.createElement('ul');
  ul.className = 'office-locations-list';
  const items = [];

  [...block.children].forEach((row, i) => {
    const cells = [...row.children];
    const imageCell = cells.find((c) => c.querySelector('picture'));
    const textCells = cells.filter((c) => c !== imageCell);
    const titleCell = textCells.find((c) => c.textContent.trim() && !c.querySelector('a, p + p'))
      || textCells[0];
    const bodyCell = textCells.find((c) => c !== titleCell);

    const li = document.createElement('li');
    li.className = 'office-locations-item';
    moveInstrumentation(row, li);

    const panelId = `office-locations-${instance}-${i}`;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'office-locations-tile';
    button.setAttribute('aria-controls', panelId);
    if (imageCell) {
      const media = document.createElement('span');
      media.className = 'office-locations-image';
      media.append(...imageCell.querySelectorAll('picture'));
      button.append(media);
    }
    const name = document.createElement('span');
    name.className = 'office-locations-name';
    name.textContent = titleCell?.textContent.trim() || '';
    button.append(name);

    const panel = document.createElement('div');
    panel.className = 'office-locations-details';
    panel.id = panelId;
    if (bodyCell) panel.append(...bodyCell.childNodes);

    li.append(button, panel);
    ul.append(li);
    items.push({ li, button, panel });
  });

  const expand = (target) => {
    items.forEach(({ li, button, panel }) => {
      const open = li === target;
      li.classList.toggle('expanded', open);
      button.setAttribute('aria-expanded', open ? 'true' : 'false');
      panel.hidden = !open;
    });
  };
  items.forEach(({ li, button }) => button.addEventListener('click', () => expand(li)));
  if (items.length) expand(items[0].li);

  ul.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    const optimized = createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]);
    moveInstrumentation(img, optimized.querySelector('img'));
    img.closest('picture').replaceWith(optimized);
  });

  block.replaceChildren(ul);
}
