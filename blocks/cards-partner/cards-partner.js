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
 * Block-specific card enhancements.
 * @param {Element} li The card element
 */
function enhanceCard(li) {
  const body = li.querySelector('.cards-partner-card-body');
  if (!body) return;
  const first = body.firstElementChild;
  if (first && first.tagName === 'P' && !first.querySelector('a, picture') && body.children.length > 1) {
    first.classList.add('cards-partner-card-label');
    li.dataset.type = first.textContent.trim().toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    li.prepend(first);
  }
}

/**
 * loads and decorates the cards-partner block
 * @param {Element} block The block element
 */
export default function decorate(block) {
  const ul = document.createElement('ul');
  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    li.className = 'cards-partner-card';
    moveInstrumentation(row, li);
    while (row.firstElementChild) li.append(row.firstElementChild);
    [...li.children].forEach((cell) => {
      const hasPicture = !!cell.querySelector('picture');
      if (hasPicture && !cell.textContent.trim() && cell.querySelectorAll('picture').length === 1) {
        cell.className = 'cards-partner-card-image';
      } else {
        cell.className = 'cards-partner-card-body';
      }
    });
    li.querySelectorAll('.cards-partner-card-body > p').forEach((p) => {
      const link = p.querySelector('a[href]');
      if (link && p.textContent.trim() === link.textContent.trim()) p.classList.add('cards-partner-card-cta');
    });
    enhanceCard(li);
    ul.append(li);
  });
  optimizeImages(ul);
  block.replaceChildren(ul);
}
