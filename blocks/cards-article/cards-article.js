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
  const body = li.querySelector('.cards-article-card-body');
  if (!body) return;
  const heading = body.querySelector('h1, h2, h3, h4, h5, h6');
  if (heading) {
    const meta = [];
    let el = body.firstElementChild;
    while (el && el !== heading) {
      if (el.tagName === 'P' && !el.querySelector('picture')) meta.push(el);
      el = el.nextElementSibling;
    }
    meta.forEach((p) => p.classList.add('cards-article-card-meta'));
    if (meta.length > 1) meta[0].classList.add('cards-article-card-tag');
  }
  const links = body.querySelectorAll('a[href]');
  const primary = (heading && heading.querySelector('a[href]')) || (links.length === 1 ? links[0] : null);
  if (primary) {
    li.classList.add('cards-article-card-linked');
    primary.classList.add('cards-article-card-link');
  }
}

/**
 * loads and decorates the cards-article block
 * @param {Element} block The block element
 */
export default function decorate(block) {
  const ul = document.createElement('ul');
  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    li.className = 'cards-article-card';
    moveInstrumentation(row, li);
    while (row.firstElementChild) li.append(row.firstElementChild);
    [...li.children].forEach((cell) => {
      const hasPicture = !!cell.querySelector('picture');
      if (hasPicture && !cell.textContent.trim() && cell.querySelectorAll('picture').length === 1) {
        cell.className = 'cards-article-card-image';
      } else {
        cell.className = 'cards-article-card-body';
      }
    });
    li.querySelectorAll('.cards-article-card-body > p').forEach((p) => {
      const link = p.querySelector('a[href]');
      if (link && p.textContent.trim() === link.textContent.trim()) p.classList.add('cards-article-card-cta');
    });
    enhanceCard(li);
    ul.append(li);
  });
  optimizeImages(ul);
  block.replaceChildren(ul);
}
