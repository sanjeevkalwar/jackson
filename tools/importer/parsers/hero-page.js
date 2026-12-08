/* eslint-disable */
/* global WebImporter */

/**
 * Parser for hero-page.
 * Source: div.herospace > .content-area > .subpage-herospace-block
 *   .card-content > h1.title, .description ; .image > img
 * Model (blocks/hero-page/_hero-page.json): image (reference, imageAlt collapsed), text (richtext)
 * Rows: [image], [text]
 */
export default function parse(element, { document }) {
  const img = element.querySelector('.subpage-herospace-block .image img, .image img');
  // first non-empty title (some heroes carry an empty <h1 class="title"> placeholder before the real one)
  const title = [...element.querySelectorAll('.card-content .title, h1, h2')]
    .find((t) => t.textContent.replace(/\u00a0/g, ' ').trim());
  // description: card description, or (calculator hero v2) the rich text next to the title
  const description = element.querySelector('.card-content .description')
    || element.querySelector('.hero-content-container .cmp-text, .hero-content-container .content p');

  const cells = [];

  // Row 1: image
  const imageFrag = document.createDocumentFragment();
  if (img && img.getAttribute('src')) {
    imageFrag.appendChild(document.createComment(' field:image '));
    imageFrag.appendChild(img);
  }
  cells.push([imageFrag]);

  // Row 2: text (heading + optional description)
  const textFrag = document.createDocumentFragment();
  const textNodes = [];
  if (title && title.textContent.trim()) {
    const h1 = document.createElement('h1');
    h1.textContent = title.textContent.trim();
    textNodes.push(h1);
  }
  if (description && description.textContent.trim()) {
    const paras = [...description.querySelectorAll('p')].filter((p) => p.textContent.trim() && !(title && p.contains(title)));
    if (paras.length) {
      paras.forEach((p) => {
        const np = document.createElement('p');
        np.innerHTML = p.innerHTML.trim();
        textNodes.push(np);
      });
    } else if (!(title && description.contains(title))) {
      const p = document.createElement('p');
      p.innerHTML = description.innerHTML.trim();
      textNodes.push(p);
    }
  }
  if (textNodes.length) {
    textFrag.appendChild(document.createComment(' field:text '));
    textNodes.forEach((n) => textFrag.appendChild(n));
  }
  cells.push([textFrag]);

  const block = WebImporter.Blocks.createBlock(document, { name: 'hero-page', cells });
  element.replaceWith(block);
}
