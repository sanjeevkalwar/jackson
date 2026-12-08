/* eslint-disable */
/* global WebImporter */

/**
 * Parser for pagination.
 * Source: div.article-gallery__footer > .pagination-control > nav.pagination-control__items
 *   (button.pagination-control__item "1", "2" ... plus first/prev/next/last icon buttons)
 * The source pages through the article gallery in the browser: page 2+ has no URL, and only the
 * first page's cards are in the page HTML. So the block lists the page numbers with the first one
 * marked current (bold); further pages link to ?page=N (the block treats unlinked items as current).
 * Model (pagination): text (richtext: one list item per page; bold or unlinked = current page)
 * Rows: [text]
 */
export default function parse(element, { document }) {
  const nav = element.matches('nav') ? element : (element.querySelector('nav') || element);
  const pages = [...nav.querySelectorAll('.pagination-control__items .pagination-control__item, .pagination-control__item')]
    .filter((b) => !b.classList.contains('pagination-control__item--icon'))
    .map((b) => b.textContent.replace(/\s+/g, ' ').trim())
    .filter((t) => /^\d+$/.test(t));
  const unique = [...new Set(pages)];
  if (unique.length < 2) {
    // a single page needs no pagination
    element.remove();
    return;
  }
  const ul = document.createElement('ul');
  unique.forEach((n, i) => {
    const li = document.createElement('li');
    if (i === 0) {
      const strong = document.createElement('strong');
      strong.textContent = n;
      li.appendChild(strong);
    } else {
      const a = document.createElement('a');
      a.setAttribute('href', `?page=${n}`);
      a.textContent = n;
      li.appendChild(a);
    }
    ul.appendChild(li);
  });
  const cell = document.createDocumentFragment();
  cell.appendChild(document.createComment(' field:text '));
  cell.appendChild(ul);
  const block = WebImporter.Blocks.createBlock(document, { name: 'pagination', cells: [[cell]] });
  element.replaceWith(block);
}
