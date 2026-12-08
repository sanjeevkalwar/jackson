/* eslint-disable */
/* global WebImporter */

/**
 * Parser for accordion-tiles.
 * Source shapes:
 *   - div.three-column .promo-area (logo tile): .promo-area__image-wrapper img,
 *     .promo-area__heading (label), .promo-area__description + .promo-area__action (body)
 *   - div.two-column .accordion .accordion-item: .accordion-title button (label),
 *     .accordion-description (body), no logo
 * Model (accordion-tiles-item): image (reference), summary (text), text (richtext)
 * Rows: [image | summary | text]
 */
export default function parse(element, { document }) {
  const items = Array.from(element.querySelectorAll('.promo-area, .accordion-item'));
  const cells = [];

  items.forEach((item) => {
    const img = item.querySelector('.promo-area__image-wrapper img');
    const labelEl = item.querySelector('.promo-area__heading, .accordion-title button, .accordion-title');
    const bodyEls = Array.from(item.querySelectorAll('.promo-area__description, .promo-area__action, .accordion-description'));

    const imageFrag = document.createDocumentFragment();
    if (img && img.getAttribute('src')) {
      imageFrag.appendChild(document.createComment(' field:image '));
      imageFrag.appendChild(img);
    }

    const summaryFrag = document.createDocumentFragment();
    const label = labelEl ? labelEl.textContent.replace(/\s+/g, ' ').trim() : '';
    if (label) {
      summaryFrag.appendChild(document.createComment(' field:summary '));
      // keep footnote superscripts (e.g. Fidelity<sup>1</sup>) instead of flattening them
      if (labelEl.querySelector('sup')) {
        const span = document.createElement('span');
        span.innerHTML = labelEl.innerHTML.replace(/\s+/g, ' ').trim();
        span.querySelectorAll(':not(sup, b, strong, i, em, br)').forEach((n) => n.replaceWith(...n.childNodes));
        summaryFrag.append(...span.childNodes);
      } else {
        summaryFrag.appendChild(document.createTextNode(label));
      }
    }

    const textFrag = document.createDocumentFragment();
    const body = [];
    bodyEls.forEach((el) => {
      const src = el.querySelector('.cmp-text') || el;
      Array.from(src.childNodes).forEach((n) => {
        if (n.nodeType === 1) {
          if (n.tagName === 'UL' && !n.children.length) return;
          if (!n.textContent.trim() && !n.querySelector('img')) return;
          body.push(n);
        } else if (n.nodeType === 3 && n.textContent.trim()) {
          const p = document.createElement('p');
          p.textContent = n.textContent.trim();
          body.push(p);
        }
      });
    });
    if (body.length) {
      textFrag.appendChild(document.createComment(' field:text '));
      body.forEach((n) => textFrag.appendChild(n));
    }

    cells.push([imageFrag, summaryFrag, textFrag]);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'accordion-tiles', cells });
  element.replaceWith(block);
}
