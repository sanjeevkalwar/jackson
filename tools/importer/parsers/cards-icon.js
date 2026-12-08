/* eslint-disable */
/* global WebImporter */

/**
 * Parser for cards-icon.
 * Source shapes:
 *   - div.three-column > ... > div.cta-icon-card (x N)            -> default
 *   - div > .main-content/.secondary-content > div.cta-icon-card   -> (icon-left-3)
 *   - div.cta-icon-card (single card as the root)                   -> (icon-left-2)
 *   - div.card-container > ... > div.icon-feature (icon-font cards) -> default
 *   - div.card-container > ... > div.icon-card / div.product-line-card (FP site, whole card is a link)
 * Model (blocks/cards-icon/_cards-icon.json): card item = image (reference), text (richtext)
 * Rows: one per card, [image, text]
 */
// VA disclosures (div.va-disclosures): one card per .cta-section holding its headings, document
// links and notes, in source order (headings h5/h6 -> h3/h4).
function parseDisclosures(element, document) {
  const sections = [...element.querySelectorAll('.cta-section')]
    .filter((el, i, all) => !all.some((o) => o !== el && o.contains(el)));
  const cells = [];
  sections.forEach((section) => {
    const nodes = [];
    const parts = [...section.querySelectorAll('h1, h2, h3, h4, h5, h6, p, ul, ol, a[href]')]
      .filter((el) => !el.parentElement.closest('p, ul, ol, h1, h2, h3, h4, h5, h6') || !section.contains(el.parentElement.closest('p, ul, ol, h1, h2, h3, h4, h5, h6')));
    parts.forEach((el) => {
      const text = el.textContent.replace(/\s+/g, ' ').trim();
      if (!text) return;
      if (/^H[1-6]$/.test(el.tagName)) {
        const level = Math.min(6, Math.max(3, Number(el.tagName[1]) - 2));
        const h = document.createElement(`h${level}`);
        h.textContent = text;
        nodes.push(h);
      } else if (el.tagName === 'A') {
        const p = document.createElement('p');
        const a = document.createElement('a');
        a.setAttribute('href', el.getAttribute('href'));
        a.textContent = text;
        p.appendChild(a);
        nodes.push(p);
      } else {
        const n = document.createElement(el.tagName.toLowerCase());
        n.innerHTML = el.innerHTML.trim();
        nodes.push(n);
      }
    });
    if (!nodes.length) return;
    const textFrag = document.createDocumentFragment();
    textFrag.appendChild(document.createComment(' field:text '));
    nodes.forEach((n) => textFrag.appendChild(n));
    cells.push([document.createDocumentFragment(), textFrag]);
  });
  return cells;
}

export default function parse(element, { document }) {
  if (element.matches('.va-disclosures') || element.querySelector(':scope > .content-area > .va-disclosures-block')) {
    const cells = parseDisclosures(element, document);
    if (!cells.length) return;
    element.replaceWith(WebImporter.Blocks.createBlock(document, { name: 'cards-icon', cells }));
    return;
  }
  // Repeating items: cta-icon-card or icon-feature (root may itself be the card)
  let items;
  // A cta-list (heading + description + links, no icon) is also a card item.
  const ITEM = '.cta-icon-card, .icon-feature, .cta-list, .content-image-card, .icon-card, .product-line-card';
  if (element.matches(ITEM)) {
    items = [element];
  } else {
    items = Array.from(element.querySelectorAll(ITEM))
      .filter((el, i, all) => !all.some((o) => o !== el && o.contains(el)));
  }

  // nothing card-like inside: leave the content as page content rather than an empty block
  if (!items.length) return;

  let variant = null;
  if (element.querySelector('.icon-layout-top') || element.matches('.icon-layout-top')) variant = 'icon-top';
  else if (element.matches('.cta-icon-card')) variant = 'icon-left-2';
  else if (element.querySelector(':scope > .main-content, :scope > .secondary-content')) variant = 'icon-left-3';

  const cells = [];
  items.forEach((item) => {
    const img = item.querySelector('.icon-image img, .icon-feature__image img, .promo-image img, .icon-card__icon img, .product-line-card__image img');
    const titleEl = item.querySelector('.card-content .title, .icon-feature__title, .cta-list__header, .icon-card__title, .product-line-card__title');
    const descEl = item.querySelector('.card-content .description, .icon-feature__description, .cta-list__description, .icon-card__description, .product-line-card__description');
    const ctas = Array.from(item.querySelectorAll('.cta-arrow-button-wrapper a[href], .icon-feature__link a[href], .cta-list__links a[href], a.product-line-card__action[href]'));
    // icon-card / product-line-card: the whole card is one link (title link)
    const cardLink = item.querySelector('a.icon-card__link[href], a.product-line-card__cta[href]');

    // Image cell
    const imageFrag = document.createDocumentFragment();
    if (img && img.getAttribute('src')) {
      imageFrag.appendChild(document.createComment(' field:image '));
      imageFrag.appendChild(img);
    }

    // Text cell
    const nodes = [];
    if (titleEl && titleEl.textContent.trim()) {
      const h3 = document.createElement('h3');
      if (titleEl.querySelector('sup')) {
        // keep footnote superscripts in the title
        h3.innerHTML = titleEl.innerHTML.replace(/\s+/g, ' ').trim();
        h3.querySelectorAll(':not(sup, b, strong, i, em, br)').forEach((n) => n.replaceWith(...n.childNodes));
      } else {
        h3.textContent = titleEl.textContent.replace(/\s+/g, ' ').trim();
      }
      if (cardLink) {
        const a = document.createElement('a');
        a.setAttribute('href', cardLink.getAttribute('href'));
        a.append(...h3.childNodes);
        h3.append(a);
      }
      nodes.push(h3);
    }
    if (descEl) {
      // paragraphs and lists in source order; a list or paragraph nested in another stays with it
      const paras = Array.from(descEl.querySelectorAll('p, ul, ol')).filter((el) => {
        const outer = el.parentElement.closest('p, ul, ol');
        return !outer || !descEl.contains(outer);
      });
      if (paras.length) {
        paras.forEach((p) => {
          if (!p.textContent.replace(/ /g, ' ').trim()) return;
          const np = document.createElement(p.tagName.toLowerCase());
          np.innerHTML = p.innerHTML.trim();
          nodes.push(np);
        });
      } else if (descEl.textContent.trim()) {
        const np = document.createElement('p');
        np.innerHTML = descEl.innerHTML.trim();
        nodes.push(np);
      }
    }
    ctas.forEach((cta) => {
      if (!cta.textContent.trim()) return;
      const p = document.createElement('p');
      const a = document.createElement('a');
      a.setAttribute('href', cta.getAttribute('href'));
      a.textContent = cta.textContent.replace(/\s+/g, ' ').trim();
      p.appendChild(a);
      nodes.push(p);
    });
    const textFrag = document.createDocumentFragment();
    if (nodes.length) {
      textFrag.appendChild(document.createComment(' field:text '));
      nodes.forEach((n) => textFrag.appendChild(n));
    }

    cells.push([imageFrag, textFrag]);
  });

  const name = variant ? `cards-icon (${variant})` : 'cards-icon';
  const block = WebImporter.Blocks.createBlock(document, { name, cells });
  element.replaceWith(block);
}
