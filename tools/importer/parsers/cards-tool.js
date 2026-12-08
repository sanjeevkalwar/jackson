/* eslint-disable */
/* global WebImporter */

/**
 * Parser for cards-tool.
 * Source: div.two-column / div.three-column (optionally inside div.layout-container) holding
 *   div.promo-card > .promo-card-block > .promo-image img + .card-content (.title, .description, .action a)
 * Model (blocks/cards-tool/_cards-tool.json): cards-tool-card rows [image (reference), text (richtext)].
 */
export default function parse(element, { document }) {
  const clean = (el) => (el ? el.textContent.replace(/\s+/g, ' ').trim() : '');
  const isEmpty = (el) => !el.textContent.replace(/ /g, ' ').trim() && !el.querySelector('img');

  const cards = [...element.querySelectorAll('.promo-card-block')];
  const cells = [];

  cards.forEach((card) => {
    const img = card.querySelector('.promo-image img');
    const content = card.querySelector('.card-content') || card;
    const title = content.querySelector('.title');
    const desc = content.querySelector('.description');
    const links = [...content.querySelectorAll('.action a[href]')];

    const textNodes = [];
    if (clean(title)) {
      const h = document.createElement('h3');
      h.textContent = clean(title);
      textNodes.push(h);
    }
    if (desc) {
      const blocks = [...desc.children].filter((c) => /^(P|UL|OL)$/.test(c.tagName));
      if (blocks.length) {
        blocks.forEach((b) => { if (!isEmpty(b)) textNodes.push(b); });
      } else if (!isEmpty(desc)) {
        const p = document.createElement('p');
        p.innerHTML = desc.innerHTML.trim();
        textNodes.push(p);
      }
    }
    links.forEach((a) => {
      const p = document.createElement('p');
      const link = document.createElement('a');
      link.setAttribute('href', a.getAttribute('href'));
      link.textContent = clean(a);
      p.appendChild(link);
      textNodes.push(p);
    });

    const imageCell = document.createDocumentFragment();
    if (img && img.getAttribute('src')) {
      imageCell.appendChild(document.createComment(' field:image '));
      imageCell.appendChild(img);
    }
    const textCell = document.createDocumentFragment();
    if (textNodes.length) {
      textCell.appendChild(document.createComment(' field:text '));
      textNodes.forEach((n) => textCell.appendChild(n));
    }
    if (!imageCell.childNodes.length && !textCell.childNodes.length) return;
    cells.push([imageCell, textCell]);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-tool', cells });
  element.replaceWith(block);
}
