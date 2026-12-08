/* eslint-disable */
/* global WebImporter */

/**
 * Parser for article-filter.
 * Source: div.article-gallery__header > .category-control > .category-control__container--wide >
 *   button.category-control__button (one per category; the narrow <select> duplicates them and is ignored)
 * The source filters the article gallery in the browser; categories have no URLs, so items are
 * label-only (the block filters the cards on the page by label).
 * Model (article-filter-item): label (text), link (aem-content, optional)
 * Rows: one per category, [label, link]
 */
export default function parse(element, { document }) {
  let buttons = [...element.querySelectorAll('.category-control__container--wide button, .category-control__container--wide a')];
  if (!buttons.length) buttons = [...element.querySelectorAll('button.category-control__button, .category-control__button')];
  const labels = [...new Set(buttons.map((b) => b.textContent.replace(/\s+/g, ' ').trim()).filter(Boolean))];
  if (!labels.length) {
    element.querySelectorAll('option').forEach((o) => {
      const t = o.textContent.trim();
      if (t && !labels.includes(t)) labels.push(t);
    });
  }
  if (!labels.length) return;

  const cells = labels.map((label) => {
    const labelCell = document.createDocumentFragment();
    labelCell.appendChild(document.createComment(' field:label '));
    labelCell.appendChild(document.createTextNode(label));
    return [labelCell, document.createDocumentFragment()];
  });
  const block = WebImporter.Blocks.createBlock(document, { name: 'article-filter', cells });
  element.replaceWith(block);
}
