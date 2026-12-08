/* eslint-disable */
/* global WebImporter */

/**
 * Parser for cards-product.
 * Model (blocks/cards-product/_cards-product.json): container of cards-product-card items,
 *   each row [image (reference, imageAlt collapsed), text (richtext)].
 * Source card shapes (one row per card, document order):
 *   div.logo-card            -> image only                 (variant alt)
 *   div.cta-list             -> heading, description, links (alt when header is .vertical-line)
 *   div.promo-card           -> image, title, description, CTA (variant magenta)
 *   div.product-line-card    -> title, description, CTA (v1: whole card is the link)
 *   div.cta-product-card     -> title + one link list per .small-links column (variant link-columns)
 *   li.be-list-item          -> related article: linked title + description (BrightEdge "You may also like")
 *   div.icon-card            -> title (linked when the card is a link) + description (icon font not migrated)
 *   div.product-card         -> image, product line, product name, description, links
 *   div.feature-card         -> image, title, description, links
 */
export default function parse(element, { document }) {
  const isEmpty = (el) => !el || (!el.textContent.replace(/ /g, ' ').trim()
    && !el.querySelector('img, picture'));

  const text = (el) => (el ? el.textContent.replace(/\s+/g, ' ').trim() : '');

  const linkPara = (href, label) => {
    const p = document.createElement('p');
    const a = document.createElement('a');
    a.setAttribute('href', href);
    a.textContent = label;
    p.appendChild(a);
    return p;
  };

  const heading = (label, href, tag = 'h3') => {
    const h = document.createElement(tag);
    if (href) {
      const a = document.createElement('a');
      a.setAttribute('href', href);
      a.textContent = label;
      h.appendChild(a);
    } else {
      h.textContent = label;
    }
    return h;
  };

  // heading keeping ® / ℠ superscripts, optionally linked
  const richHeading = (src, href, tag = 'h3') => {
    const h = heading(text(src), href, tag);
    if (src && src.querySelector('sup')) {
      const target = h.querySelector('a') || h;
      target.innerHTML = src.innerHTML.replace(/\s+/g, ' ').trim();
      target.querySelectorAll(':not(sup, b, strong, i, em, br)').forEach((n) => n.replaceWith(...n.childNodes));
    }
    return h;
  };

  // Description: keep block children (p, ul ...) or wrap inline content in a <p>.
  const description = (desc, out) => {
    if (!desc) return;
    const clone = desc.cloneNode(true);
    clone.querySelectorAll('.action, a.product-line-card__action').forEach((n) => n.remove());
    const blocks = [...clone.children].filter((c) => /^(P|UL|OL|H[1-6]|TABLE|BLOCKQUOTE)$/.test(c.tagName));
    if (blocks.length) {
      blocks.forEach((c) => { if (!isEmpty(c)) out.push(c); });
    } else if (!isEmpty(clone)) {
      const p = document.createElement('p');
      p.innerHTML = clone.innerHTML.trim();
      out.push(p);
    }
  };

  const cardSelector = '.logo-card, .cta-list, .promo-card, .product-line-card, .cta-product-card, .be-list-item, .icon-card, .product-card, .feature-card';
  const cards = [...element.querySelectorAll(cardSelector)]
    .filter((c) => !c.parentElement.closest(cardSelector));

  let variant = null;
  if (element.querySelector('.logo-card')) variant = 'alt';
  else if (element.querySelector('.promo-card')) variant = 'magenta';
  else if (element.querySelector('.cta-list .list-header.vertical-line')) variant = 'alt';
  else if (element.querySelector('.cta-product-card')) variant = 'link-columns';
  else if (element.querySelector('.be-list-item')) variant = 'related';
  else if (element.querySelector('.icon-card [class*="color-grad"]')) variant = 'gradient';
  else if (element.matches('.carousel-card-container__cards') && element.querySelector('.feature-card')) variant = 'grey';

  const cells = [];
  cards.forEach((card) => {
    if (isEmpty(card)) return;
    if (card.matches('.hidden') || card.querySelector(':scope > .content-area > .hidden, :scope > .hidden')) return;

    let img = null;
    const textNodes = [];

    if (card.matches('.logo-card')) {
      img = card.querySelector('.logo-image img, img');
      const title = card.querySelector('.title');
      if (title && text(title)) textNodes.push(heading(text(title)));
    } else if (card.matches('.cta-list')) {
      const h = card.querySelector('h1.cta-list__header, h2.cta-list__header, h3.cta-list__header, h4.cta-list__header, h5.cta-list__header, h6.cta-list__header, .cta-list__header h1, .cta-list__header h2, .cta-list__header h3, .cta-list__header h4, .cta-list__header h5, .cta-list__header h6');
      if (h && text(h)) {
        const hh = document.createElement('h3');
        hh.innerHTML = (h.querySelector('span > div') || h.querySelector('span') || h).innerHTML.trim();
        textNodes.push(hh);
      }
      description(card.querySelector('.cta-list__description'), textNodes);
      card.querySelectorAll('.cta-list__links a[href]').forEach((a) => textNodes.push(linkPara(a.getAttribute('href'), text(a))));
    } else if (card.matches('.icon-card')) {
      const link = card.querySelector('a.icon-card__link[href]');
      const title = card.querySelector('.icon-card__title');
      if (text(title)) textNodes.push(richHeading(title.querySelector('p') || title, link ? link.getAttribute('href') : null));
      description(card.querySelector('.icon-card__description'), textNodes);
    } else if (card.matches('.product-card')) {
      img = card.querySelector('.product-card__image img');
      const line = card.querySelector('.product-card__product-line');
      if (text(line)) {
        const p = document.createElement('p');
        p.textContent = text(line);
        textNodes.push(p);
      }
      const name = card.querySelector('.product-card__product-name');
      if (text(name)) textNodes.push(richHeading(name));
      description(card.querySelector('.product-card__product-description'), textNodes);
      card.querySelectorAll('.product-card__cta-section a[href]').forEach((a) => { if (text(a)) textNodes.push(linkPara(a.getAttribute('href'), text(a))); });
    } else if (card.matches('.feature-card')) {
      img = card.querySelector('.feature-card__image img');
      const title = card.querySelector('.feature-card__title');
      if (text(title)) textNodes.push(richHeading(title));
      description(card.querySelector('.feature-card__description'), textNodes);
      card.querySelectorAll('.feature-card__links a[href]').forEach((a) => { if (text(a)) textNodes.push(linkPara(a.getAttribute('href'), text(a))); });
    } else if (card.matches('.be-list-item')) {
      const a = card.querySelector('a.be-related-link[href], a[href]');
      if (a && text(a)) textNodes.push(heading(text(a), a.getAttribute('href')));
      const desc = card.querySelector('.be-related-meta-desc');
      if (desc && text(desc)) {
        const p = document.createElement('p');
        p.textContent = text(desc);
        textNodes.push(p);
      }
    } else if (card.matches('.cta-product-card')) {
      // fund card: underlined title, then each .small-links group becomes its own link list (column)
      const title = card.querySelector('.card-content .title, .title');
      if (text(title)) {
        const h = heading(text(title));
        if (title.querySelector('sup')) {
          // keep the ® / ℠ superscripts of product names
          h.innerHTML = (title.querySelector('h1, h2, h3, h4, h5, h6') || title).innerHTML.replace(/\s+/g, ' ').trim();
          h.querySelectorAll(':not(sup, b, strong, i, em, br)').forEach((n) => n.replaceWith(...n.childNodes));
        }
        textNodes.push(h);
      }
      description(card.querySelector('.card-content .description'), textNodes);
      const groups = [...card.querySelectorAll('.small-links')];
      (groups.length ? groups : [card]).forEach((group) => {
        const links = [...group.querySelectorAll('a[href]')].filter((a) => text(a));
        if (!links.length) return;
        const ul = document.createElement('ul');
        links.forEach((a) => {
          const li = document.createElement('li');
          const na = document.createElement('a');
          na.setAttribute('href', a.getAttribute('href'));
          na.textContent = text(a);
          li.appendChild(na);
          ul.appendChild(li);
        });
        textNodes.push(ul);
      });
    } else if (card.matches('.promo-card')) {
      img = card.querySelector('.promo-image img');
      const title = card.querySelector('.card-content .title');
      if (text(title)) textNodes.push(heading(text(title)));
      description(card.querySelector('.card-content .description'), textNodes);
      card.querySelectorAll('.card-content .action a[href]').forEach((a) => textNodes.push(linkPara(a.getAttribute('href'), text(a))));
    } else {
      // product-line-card (base-version or v1 overlay link)
      img = card.querySelector('img');
      const overlay = card.querySelector('a.product-line-card__cta');
      const title = card.querySelector('.product-line-card__title');
      if (text(title)) textNodes.push(heading(text(title), overlay ? overlay.getAttribute('href') : null));
      description(card.querySelector('.product-line-card__description'), textNodes);
      card.querySelectorAll('a.product-line-card__action[href]').forEach((a) => textNodes.push(linkPara(a.getAttribute('href'), text(a))));
    }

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

  if (!cells.length) return;
  const name = variant ? `cards-product (${variant})` : 'cards-product';
  const block = WebImporter.Blocks.createBlock(document, { name, cells });
  element.replaceWith(block);
}
