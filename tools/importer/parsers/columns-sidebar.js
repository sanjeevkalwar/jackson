/* eslint-disable */
/* global WebImporter */

/**
 * Parser for columns-sidebar.
 * Source: div.aside-layout > .content-area > (.main-content, aside.secondary-content)
 *   .main-content children: div.herospace (h1 + image), div.rte (.cmp-text),
 *     div.header (.subpage-header-block .title h2/h3, .description, .child-items .rte)
 *   aside children: div.cta-list (.cta-list__header h3/h4, .cta-list__description, .cta-list__links a)
 * Model: columns (no field hints). One row, two cells: [main, sidebar].
 */
export default function parse(element, { document }) {
  const isEmptyNode = (el) => !el.textContent.replace(/ /g, ' ').trim()
    && !el.querySelector('img, picture, video, iframe, table');

  // Move children of a container into the target, skipping empty paragraphs.
  const appendChildrenOf = (container, target) => {
    if (!container) return;
    [...container.children].forEach((child) => {
      if (/^(P|DIV|SPAN)$/.test(child.tagName) && isEmptyNode(child)) return;
      target.push(child);
    });
  };

  const flattenHero = (hero, target) => {
    const title = hero.querySelector('.card-content .title, h1');
    const desc = hero.querySelector('.card-content .description');
    const img = hero.querySelector('.image img, img');
    if (img && img.getAttribute('src')) {
      const p = document.createElement('p');
      p.appendChild(img);
      target.push(p);
    }
    if (title && title.textContent.trim()) {
      const h1 = document.createElement('h1');
      h1.textContent = title.textContent.trim();
      target.push(h1);
    }
    if (desc && !isEmptyNode(desc)) {
      const p = document.createElement('p');
      p.innerHTML = desc.innerHTML.trim();
      target.push(p);
    }
  };

  const flattenRte = (rte, target) => {
    const text = rte.querySelector('.cmp-text') || rte;
    appendChildrenOf(text, target);
  };

  const flattenHeader = (header, target) => {
    const heading = header.querySelector('.subpage-header-block .title h1, .subpage-header-block .title h2, .subpage-header-block .title h3, .subpage-header-block .title h4, .subpage-header-block .title h5, .subpage-header-block .title h6');
    if (heading && heading.textContent.trim()) target.push(heading);
    appendChildrenOf(header.querySelector('.subpage-header-block .description'), target);
    const childItems = header.querySelector('.child-items');
    if (childItems) {
      [...childItems.children].forEach((child) => flattenMainChild(child, target));
    }
  };

  function flattenMainChild(child, target) {
    if (child.matches('table')) {
      // Already-parsed nested block (e.g. hero-page): keep it outside the columns block.
      element.before(child);
      return;
    }
    if (child.matches('.herospace')) flattenHero(child, target);
    else if (child.matches('.header')) flattenHeader(child, target);
    else if (child.matches('.rte')) flattenRte(child, target);
    else if (!isEmptyNode(child)) target.push(child);
  }

  const flattenCtaList = (cta, target) => {
    const heading = cta.querySelector('h1.cta-list__header, h2.cta-list__header, h3.cta-list__header, h4.cta-list__header, h5.cta-list__header, h6.cta-list__header, .cta-list__header h1, .cta-list__header h2, .cta-list__header h3, .cta-list__header h4, .cta-list__header h5, .cta-list__header h6');
    if (heading && heading.textContent.trim()) {
      const h = document.createElement(heading.tagName.toLowerCase());
      h.textContent = heading.textContent.trim();
      target.push(h);
    }
    const desc = cta.querySelector('.cta-list__description');
    if (desc && !desc.children.length && desc.textContent.trim()) {
      const p = document.createElement('p');
      p.innerHTML = desc.innerHTML.trim();
      target.push(p);
    } else appendChildrenOf(desc, target);
    cta.querySelectorAll('.cta-list__links a[href]').forEach((a) => {
      const p = document.createElement('p');
      const link = document.createElement('a');
      link.setAttribute('href', a.getAttribute('href'));
      link.textContent = a.textContent.trim();
      p.appendChild(link);
      target.push(p);
    });
  };

  const main = element.querySelector(':scope > .content-area > .main-content, .main-content');
  const aside = element.querySelector(':scope > .content-area > aside.secondary-content, aside.secondary-content, aside');

  const mainCell = [];
  if (main) [...main.children].forEach((child) => flattenMainChild(child, mainCell));

  const asideCell = [];
  if (aside) {
    [...aside.children].forEach((child) => {
      if (child.matches('.cta-list')) flattenCtaList(child, asideCell);
      else if (child.matches('.rte')) flattenRte(child, asideCell);
      else if (!isEmptyNode(child)) asideCell.push(child);
    });
  }

  const cells = [[mainCell.length ? mainCell : '', asideCell.length ? asideCell : '']];
  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-sidebar', cells });
  element.replaceWith(block);
}
