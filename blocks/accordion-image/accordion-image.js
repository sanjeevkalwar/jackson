/*
 * Accordion Image Block
 * A list of expandable items next to a supporting image.
 * Rows: an optional image row (a cell holding only a picture), then
 * item rows of [summary | body].
 */

import { createOptimizedPicture } from '../../scripts/aem.js';
import { moveInstrumentation } from '../../scripts/scripts.js';

function isImageOnlyRow(row) {
  return row.querySelector('picture') && !row.textContent.trim();
}

export default function decorate(block) {
  const items = document.createElement('div');
  items.className = 'accordion-image-items';
  const media = document.createElement('div');
  media.className = 'accordion-image-media';

  [...block.children].forEach((row) => {
    if (isImageOnlyRow(row)) {
      const pic = row.querySelector('picture');
      moveInstrumentation(row, media);
      media.append(pic);
      row.remove();
      return;
    }
    const [label, body] = row.children;
    if (!label) {
      row.remove();
      return;
    }
    const summary = document.createElement('summary');
    summary.className = 'accordion-image-item-label';
    summary.append(...label.childNodes);
    const content = body || document.createElement('div');
    content.className = 'accordion-image-item-body';
    const details = document.createElement('details');
    moveInstrumentation(row, details);
    details.className = 'accordion-image-item';
    details.append(summary, content);
    items.append(details);
    row.remove();
  });

  block.replaceChildren(items);
  if (media.querySelector('picture')) {
    block.append(media);
    block.classList.add('accordion-image-has-media');
  }

  block.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    const optimized = createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]);
    moveInstrumentation(img, optimized.querySelector('img'));
    img.closest('picture').replaceWith(optimized);
  });
}
