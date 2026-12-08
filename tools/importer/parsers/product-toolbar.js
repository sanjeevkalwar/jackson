/* eslint-disable */
/* global WebImporter */

/**
 * Parser for product-toolbar.
 * Source: .page-menu-navigation ul.nav-primary > li
 *  - plain li > a            -> top-level link (summary prospectus downloads)
 *  - li.page-menu            -> dropdown: a.level-two-menu label + div > ul.menu-N lists
 * Model (blocks/product-toolbar/_product-toolbar.json): one richtext field "text"
 * holding a bulleted list; a dropdown is a list item with a nested list.
 */
export default function parse(element, { document }) {
  const clean = (s) => (s || '').replace(/ /g, ' ').replace(/\s+/g, ' ').trim();
  const isHidden = (el) => el.classList && el.classList.contains('hidden');

  const makeLink = (a) => {
    const link = document.createElement('a');
    link.href = a.getAttribute('href');
    // keep inline markup such as <sup> footnote markers
    link.innerHTML = a.innerHTML.trim();
    return link;
  };

  const nav = element.querySelector('ul.nav-primary') || element.querySelector('ul');
  const list = document.createElement('ul');

  if (nav) {
    [...nav.children].filter((li) => li.tagName === 'LI' && !isHidden(li)).forEach((li) => {
      const item = document.createElement('li');
      const subLists = [...li.querySelectorAll(':scope > div > ul, :scope > ul')];
      if (subLists.length) {
        const toggle = li.querySelector(':scope > a');
        const label = clean(toggle ? toggle.textContent : '') || clean(toggle && toggle.getAttribute('aria-label'));
        item.appendChild(document.createTextNode(label));
        const sub = document.createElement('ul');
        subLists.forEach((ul) => {
          [...ul.children].filter((s) => s.tagName === 'LI' && !isHidden(s)).forEach((s) => {
            const a = s.querySelector('a[href]');
            if (!a || !clean(a.textContent)) return;
            const subItem = document.createElement('li');
            subItem.appendChild(makeLink(a));
            sub.appendChild(subItem);
          });
        });
        item.appendChild(sub);
      } else {
        const a = li.querySelector('a[href]');
        if (!a || !clean(a.textContent)) return;
        item.appendChild(makeLink(a));
      }
      list.appendChild(item);
    });
  }

  const cells = [];
  const frag = document.createDocumentFragment();
  if (list.children.length) {
    frag.appendChild(document.createComment(' field:text '));
    frag.appendChild(list);
  }
  cells.push([frag]);

  const block = WebImporter.Blocks.createBlock(document, { name: 'product-toolbar', cells });
  element.replaceWith(block);
}
