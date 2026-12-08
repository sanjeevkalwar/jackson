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
  const body = li.querySelector('.cards-product-card-body');
  if (!body) return;
  const lists = body.querySelectorAll(':scope > ul, :scope > ol');
  lists.forEach((list) => list.classList.add('cards-product-card-links'));
  if (lists.length > 1) {
    const wrap = document.createElement('div');
    wrap.className = 'cards-product-card-link-columns';
    lists[0].before(wrap);
    wrap.append(...lists);
  }
}

/**
 * Makes the whole card the link when its only link is the heading link
 * (source: the product-line card is one anchor wrapping title and description).
 * @param {Element} li The card element
 */
function linkWholeCard(li) {
  const links = li.querySelectorAll('a[href]');
  if (links.length !== 1) return;
  const [link] = links;
  if (!link.closest('h1, h2, h3, h4, h5, h6')) return;
  const a = document.createElement('a');
  a.className = 'cards-product-card-link';
  a.href = link.href;
  if (link.title) a.title = link.title;
  link.replaceWith(...link.childNodes);
  // keep a word break between heading and description in the link's accessible name
  li.querySelectorAll('.cards-product-card-body > * + *').forEach((el) => el.before(' '));
  a.append(...li.childNodes);
  li.append(a);
  li.classList.add('cards-product-card-linked');
}

/**
 * loads and decorates the cards-product block
 * @param {Element} block The block element
 */
export default function decorate(block) {
  const ul = document.createElement('ul');
  ul.className = 'cards-product-list';
  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    li.className = 'cards-product-card';
    moveInstrumentation(row, li);
    while (row.firstElementChild) li.append(row.firstElementChild);
    [...li.children].forEach((cell) => {
      const hasPicture = !!cell.querySelector('picture');
      if (hasPicture && !cell.textContent.trim() && cell.querySelectorAll('picture').length === 1) {
        cell.className = 'cards-product-card-image';
      } else {
        cell.className = 'cards-product-card-body';
      }
    });
    li.querySelectorAll('.cards-product-card-body > p').forEach((p) => {
      const link = p.querySelector('a[href]');
      if (link && p.textContent.trim() === link.textContent.trim()) p.classList.add('cards-product-card-cta');
    });
    enhanceCard(li);
    linkWholeCard(li);
    ul.append(li);
  });
  optimizeImages(ul);
  block.replaceChildren(ul);
}
