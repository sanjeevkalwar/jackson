/*
 * Accordion Tiles Block
 * A grid of tiles (logo + label) that each expand to reveal more content.
 * Item rows: [logo image | label | body]. Cells are detected by content,
 * so an omitted logo or body is tolerated.
 */

import { createOptimizedPicture } from '../../scripts/aem.js';
import { moveInstrumentation } from '../../scripts/scripts.js';

export default function decorate(block) {
  [...block.children].forEach((row) => {
    const cells = [...row.children];
    const logoCell = cells.find((c) => c.querySelector('picture') && !c.textContent.trim());
    const textCells = cells.filter(
      (c) => c !== logoCell && (c.textContent.trim() || c.children.length),
    );
    const [labelCell, ...bodyCells] = textCells;

    const summary = document.createElement('summary');
    summary.className = 'accordion-tiles-item-label';
    if (logoCell) {
      const logo = document.createElement('div');
      logo.className = 'accordion-tiles-item-logo';
      logo.append(...logoCell.childNodes);
      summary.append(logo);
    }
    const title = document.createElement('div');
    title.className = 'accordion-tiles-item-title';
    if (labelCell) title.append(...labelCell.childNodes);
    summary.append(title);

    const body = document.createElement('div');
    body.className = 'accordion-tiles-item-body';
    bodyCells.forEach((c) => body.append(...c.childNodes));

    const details = document.createElement('details');
    moveInstrumentation(row, details);
    details.className = 'accordion-tiles-item';
    details.append(summary, body);
    row.replaceWith(details);
  });

  block.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    const optimized = createOptimizedPicture(img.src, img.alt, false, [{ width: '400' }]);
    moveInstrumentation(img, optimized.querySelector('img'));
    img.closest('picture').replaceWith(optimized);
  });
}
