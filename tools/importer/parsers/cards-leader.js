/* eslint-disable */
/* global WebImporter */

/**
 * Parser for cards-leader.
 * Source: div.three-column > .cta-icon-card-wrapper > .content > div.cta-icon-card (x N)
 *   .icon-image img (headshot), .card-content .title (name), .description (role)
 *   Empty spacer cards (no image, no text) are skipped.
 * Model (blocks/cards-leader/_cards-leader.json): card = image (reference), text (richtext)
 * Rows: one per leader, [image, text]; text = h3 name + bold role paragraph.
 */
export default function parse(element, { document }) {
  const clean = (s) => (s || '').replace(/ /g, ' ').replace(/\s+/g, ' ').trim();
  const items = element.matches('.cta-icon-card')
    ? [element]
    : Array.from(element.querySelectorAll('.cta-icon-card'));

  const cells = [];
  items.forEach((item) => {
    const img = item.querySelector('.icon-image img');
    const title = item.querySelector('.card-content .title');
    const desc = item.querySelector('.card-content .description');
    const name = title ? clean(title.textContent) : '';
    const descParas = desc ? Array.from(desc.querySelectorAll('p')) : [];
    const roles = descParas.length
      ? descParas.map((p) => ({ text: clean(p.textContent), bold: !!p.querySelector('b, strong') }))
      : [{ text: desc ? clean(desc.textContent) : '', bold: false }];
    const realRoles = roles.filter((r) => r.text);

    if (!(img && img.getAttribute('src')) && !name && !realRoles.length) return; // spacer card

    const imageFrag = document.createDocumentFragment();
    if (img && img.getAttribute('src')) {
      imageFrag.appendChild(document.createComment(' field:image '));
      imageFrag.appendChild(img);
    }

    const nodes = [];
    if (name) {
      const h3 = document.createElement('h3');
      h3.textContent = name;
      nodes.push(h3);
    }
    realRoles.forEach((r) => {
      const p = document.createElement('p');
      if (r.bold) {
        const strong = document.createElement('strong');
        strong.textContent = r.text;
        p.appendChild(strong);
      } else {
        p.textContent = r.text;
      }
      nodes.push(p);
    });

    const textFrag = document.createDocumentFragment();
    if (nodes.length) {
      textFrag.appendChild(document.createComment(' field:text '));
      nodes.forEach((n) => textFrag.appendChild(n));
    }
    cells.push([imageFrag, textFrag]);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-leader', cells });
  element.replaceWith(block);
}
