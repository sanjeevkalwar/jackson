import { createOptimizedPicture } from '../../scripts/aem.js';
import { moveInstrumentation } from '../../scripts/scripts.js';

function optimizeImages(root) {
  root.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    const optimized = createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]);
    moveInstrumentation(img, optimized.querySelector('img'));
    img.closest('picture').replaceWith(optimized);
  });
}

/**
 * loads and decorates the cards-tool block
 * @param {Element} block The block element
 */
export default function decorate(block) {
  const ul = document.createElement('ul');
  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    li.className = 'cards-tool-card';
    moveInstrumentation(row, li);
    while (row.firstElementChild) li.append(row.firstElementChild);
    [...li.children].forEach((cell) => {
      const hasPicture = !!cell.querySelector('picture');
      if (hasPicture && !cell.textContent.trim() && cell.querySelectorAll('picture').length === 1) {
        cell.className = 'cards-tool-card-image';
      } else {
        cell.className = 'cards-tool-card-body';
      }
    });
    li.querySelectorAll('.cards-tool-card-body > p').forEach((p) => {
      const link = p.querySelector('a[href]');
      if (link && p.textContent.trim() === link.textContent.trim()) p.classList.add('cards-tool-card-cta');
    });
    ul.append(li);
  });
  optimizeImages(ul);
  block.replaceChildren(ul);
}
