/* eslint-disable */
/* global WebImporter */

/**
 * Parser for product-match-gate.
 * Source: div.understanding-feature > .feature-understanding__block
 *   .feature-understanding__image img
 *   .feature-understanding__title h2 + .feature-understanding__description (p, ul)
 *   .feature-understanding__checkbox-item label (acknowledgement)
 *   .feature-understanding__link a (start CTA, href is set by source JS -> may be missing)
 * Model (blocks/product-match-gate/_product-match-gate.json):
 *   image (reference), text (richtext), acknowledgement (text), link (aem-content; linkText collapsed)
 * Rows: [image], [text], [acknowledgement], [link]
 */
export default function parse(element, { document }) {
  const img = element.querySelector('.feature-understanding__image img, img');
  const title = element.querySelector('.feature-understanding__title h1, .feature-understanding__title h2, .feature-understanding__title h3, h2');
  const desc = element.querySelector('.feature-understanding__description');
  const ackLabel = element.querySelector('.feature-understanding__checkbox-item label, label');
  const cta = element.querySelector('.feature-understanding__link a, .feature-understanding__links a');

  const cells = [];

  // Row 1: image
  const imageFrag = document.createDocumentFragment();
  if (img && img.getAttribute('src')) {
    imageFrag.appendChild(document.createComment(' field:image '));
    imageFrag.appendChild(img);
  }
  cells.push([imageFrag]);

  // Row 2: text
  const textFrag = document.createDocumentFragment();
  const nodes = [];
  if (title && title.textContent.trim()) {
    const h = document.createElement(title.tagName.toLowerCase());
    h.textContent = title.textContent.trim();
    nodes.push(h);
  }
  if (desc) {
    [...desc.children].forEach((child) => {
      if (child.textContent.replace(/ /g, ' ').trim()) nodes.push(child);
    });
  }
  if (nodes.length) {
    textFrag.appendChild(document.createComment(' field:text '));
    nodes.forEach((n) => textFrag.appendChild(n));
  }
  cells.push([textFrag]);

  // Row 3: acknowledgement label
  const ackFrag = document.createDocumentFragment();
  const ackText = ackLabel ? ackLabel.textContent.trim() : '';
  if (ackText) {
    ackFrag.appendChild(document.createComment(' field:acknowledgement '));
    ackFrag.appendChild(document.createTextNode(ackText));
  }
  cells.push([ackFrag]);

  // Row 4: start link (source anchor has no href until its JS runs; keep the CTA with a placeholder target)
  const linkFrag = document.createDocumentFragment();
  const ctaText = cta ? cta.textContent.replace(/\s+/g, ' ').trim() : '';
  if (ctaText) {
    const a = document.createElement('a');
    a.href = cta.getAttribute('href') || '#';
    a.textContent = ctaText;
    linkFrag.appendChild(document.createComment(' field:link '));
    linkFrag.appendChild(a);
  }
  cells.push([linkFrag]);

  const block = WebImporter.Blocks.createBlock(document, { name: 'product-match-gate', cells });
  element.replaceWith(block);
}
