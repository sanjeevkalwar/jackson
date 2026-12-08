let toolbarCnt = 0;

/**
 * Closes every open dropdown in the toolbar except the given one.
 * @param {Element} nav
 * @param {Element} [except]
 */
function closeAll(nav, except) {
  nav.querySelectorAll('.product-toolbar-toggle[aria-expanded="true"]').forEach((btn) => {
    if (btn !== except) btn.setAttribute('aria-expanded', 'false');
  });
}

/**
 * loads and decorates the block
 * Content: one list of links. A list item holding a nested list becomes a dropdown;
 * links to PDFs are flagged as downloads.
 * @param {Element} block The block element
 */
export default function decorate(block) {
  toolbarCnt += 1;
  const list = block.querySelector('ul, ol');
  const nav = document.createElement('nav');
  nav.className = 'product-toolbar-nav';
  nav.setAttribute('aria-label', 'Product resources');

  const ul = document.createElement('ul');
  ul.className = 'product-toolbar-list';

  // fall back to plain links when the author did not use a list
  const items = list
    ? [...list.children]
    : [...block.querySelectorAll('a')].map((a) => {
      const li = document.createElement('li');
      li.append(a);
      return li;
    });

  items.forEach((li, i) => {
    li.classList.add('product-toolbar-item');
    const submenu = li.querySelector(':scope > ul, :scope > ol');
    if (submenu) {
      const id = `product-toolbar-${toolbarCnt}-menu-${i + 1}`;
      submenu.classList.add('product-toolbar-menu');
      submenu.id = id;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'product-toolbar-toggle';
      button.setAttribute('aria-expanded', 'false');
      button.setAttribute('aria-controls', id);
      // label = item content preceding the nested list
      [...li.childNodes].forEach((node) => {
        if (node !== submenu) button.append(node);
      });
      button.textContent = button.textContent.trim();
      li.prepend(button);
      button.addEventListener('click', () => {
        const open = button.getAttribute('aria-expanded') === 'true';
        closeAll(nav, button);
        button.setAttribute('aria-expanded', String(!open));
      });
    }
    li.querySelectorAll('a[href]').forEach((a) => {
      if (/\.pdf($|[?#])/i.test(a.href) || /prospectus/i.test(a.textContent)) {
        a.classList.add('product-toolbar-download');
      }
    });
    ul.append(li);
  });

  nav.append(ul);
  nav.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAll(nav);
  });
  document.addEventListener('click', (e) => {
    if (!nav.contains(e.target)) closeAll(nav);
  });

  block.replaceChildren(nav);
}
