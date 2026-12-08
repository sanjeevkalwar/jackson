/* eslint-disable */
/* global WebImporter */

/**
 * Parser for news-filter.
 * Source: div.header-block > h3.page-title ; .year-filter select.year-selector > option ; label.floating
 * Model (blocks/news-filter/_news-filter.json): title (text), label (text), options (text, comma separated)
 * Rows: [title], [label], [options]
 */
export default function parse(element, { document }) {
  const clean = (t) => (t || '').replace(/\s+/g, ' ').trim();
  const heading = element.querySelector('.page-title, h1, h2, h3, h4');
  const label = element.querySelector('.year-filter label, label');
  const options = Array.from(element.querySelectorAll('select option'))
    .map((o) => clean(o.textContent))
    .filter(Boolean);

  const textCell = (field, value) => {
    const frag = document.createDocumentFragment();
    if (value) {
      frag.appendChild(document.createComment(` field:${field} `));
      frag.appendChild(document.createTextNode(value));
    }
    return frag;
  };

  const cells = [
    [textCell('title', clean(heading && heading.textContent))],
    [textCell('label', clean(label && label.textContent))],
    [textCell('options', options.join(', '))],
  ];

  const block = WebImporter.Blocks.createBlock(document, { name: 'news-filter', cells });
  element.replaceWith(block);
}
