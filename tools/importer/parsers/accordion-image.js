/* eslint-disable */
/* global WebImporter */

/**
 * Parser for accordion-image.
 * Source: div > .main-content (stack of .accordion .accordion-item) + .secondary-content .image img
 *   .accordion-title button -> summary
 *   .accordion-description .card-content (.description + CTA link) -> text
 * Model: block accordion-image: image (reference)
 *        item accordion-image-item: summary (text), text (richtext)
 * Rows: [image], then [summary | text] per item
 */
function bodyNodes(desc, document) {
  const out = [];
  if (!desc) return out;
  const pushChildren = (src) => {
    Array.from(src.childNodes).forEach((n) => {
      if (n.nodeType === 1) {
        if (/^(UL|OL)$/.test(n.tagName) && !n.children.length) return;
        if (!n.textContent.trim() && !n.querySelector('img')) return;
        out.push(n);
      } else if (n.nodeType === 3 && n.textContent.trim()) {
        const p = document.createElement('p');
        p.textContent = n.textContent.trim();
        out.push(p);
      }
    });
  };
  const cards = Array.from(desc.querySelectorAll('.card-content'));
  if (cards.length) {
    cards.forEach((card) => {
      card.querySelectorAll('.title').forEach((t) => {
        if (!t.textContent.trim()) return;
        const p = document.createElement('p');
        const strong = document.createElement('strong');
        strong.textContent = t.textContent.replace(/\s+/g, ' ').trim();
        p.appendChild(strong);
        out.push(p);
      });
      card.querySelectorAll('.description').forEach(pushChildren);
      card.querySelectorAll('.cta-arrow-button-wrapper a[href], .cta-section a[href]').forEach((a) => {
        const p = document.createElement('p');
        p.appendChild(a);
        out.push(p);
      });
    });
  } else {
    const texts = Array.from(desc.querySelectorAll('.cmp-text'));
    if (texts.length) texts.forEach(pushChildren);
    else pushChildren(desc);
  }
  return out;
}

export default function parse(element, { document }) {
  const cells = [];

  // Row 1: block image
  const img = element.querySelector('.secondary-content .image img, .secondary-content img');
  const imageFrag = document.createDocumentFragment();
  if (img && img.getAttribute('src')) {
    imageFrag.appendChild(document.createComment(' field:image '));
    imageFrag.appendChild(img);
  }
  cells.push([imageFrag]);

  // Item rows
  const items = Array.from(element.querySelectorAll('.accordion-item'));
  items.forEach((item) => {
    const labelEl = item.querySelector('.accordion-title button, .accordion-title');
    const desc = item.querySelector('.accordion-description');

    const summaryFrag = document.createDocumentFragment();
    const label = labelEl ? labelEl.textContent.replace(/\s+/g, ' ').trim() : '';
    if (label) {
      summaryFrag.appendChild(document.createComment(' field:summary '));
      summaryFrag.appendChild(document.createTextNode(label));
    }

    const textFrag = document.createDocumentFragment();
    const body = bodyNodes(desc, document);
    if (body.length) {
      textFrag.appendChild(document.createComment(' field:text '));
      body.forEach((n) => textFrag.appendChild(n));
    }

    cells.push([summaryFrag, textFrag]);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'accordion-image', cells });
  element.replaceWith(block);
}
