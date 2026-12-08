/* eslint-disable */
/* global WebImporter */

/**
 * Parser for accordion-toggle.
 * Source: div.accordion.base-version .accordion-item
 *   .accordion-title button (label, may wrap a heading)
 *   .accordion-description (body: cta-list links and/or rich text)
 * Model (accordion-toggle-item): summary (text), text (richtext)
 * Rows: [summary | text]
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

  const ctaLists = Array.from(desc.querySelectorAll('.cta-list'));
  if (ctaLists.length) {
    ctaLists.forEach((list) => {
      list.querySelectorAll('h1.cta-list__header, h2.cta-list__header, h3.cta-list__header, h4.cta-list__header, h5.cta-list__header, h6.cta-list__header, .cta-list__header h1, .cta-list__header h2, .cta-list__header h3, .cta-list__header h4, .cta-list__header h5, .cta-list__header h6')
        .forEach((h) => {
          const nh = document.createElement(h.tagName);
          nh.textContent = h.textContent.replace(/\s+/g, ' ').trim();
          if (nh.textContent) out.push(nh);
        });
      list.querySelectorAll('.cta-list__description').forEach(pushChildren);
      list.querySelectorAll('.cta-list__links a[href]').forEach((a) => {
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
  const items = Array.from(element.querySelectorAll('.accordion-item'));
  const cells = [];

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

  const block = WebImporter.Blocks.createBlock(document, { name: 'accordion-toggle', cells });
  element.replaceWith(block);
}
