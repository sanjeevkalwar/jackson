function sameTarget(href) {
  try {
    const url = new URL(href, window.location.href);
    return url.pathname === window.location.pathname && url.search === window.location.search;
  } catch (e) {
    return false;
  }
}

function makeControl(cls, label, symbol, href) {
  const li = document.createElement('li');
  li.className = `pagination-step pagination-${cls}`;
  let el;
  if (href) {
    el = document.createElement('a');
    el.href = href;
  } else {
    el = document.createElement('span');
    el.setAttribute('aria-disabled', 'true');
  }
  el.setAttribute('aria-label', label);
  el.innerHTML = `<span aria-hidden="true">${symbol}</span>`;
  li.append(el);
  return li;
}

/**
 * Pagination: author a list of page links (1, 2, 3 ...). The link matching the
 * current URL, or an unlinked/bold number, is the current page.
 * First/previous/next/last controls are derived from that list.
 * @param {Element} block The block element
 */
export default function decorate(block) {
  const pages = [];
  const items = block.querySelectorAll('li');
  const sources = items.length ? [...items] : [...block.querySelectorAll('a, strong')];
  sources.forEach((node) => {
    const a = node.tagName === 'A' ? node : node.querySelector('a');
    const label = node.textContent.trim();
    if (!label) return;
    pages.push({
      label,
      href: a ? a.getAttribute('href') : null,
      current: !a || node.tagName === 'STRONG' || !!node.querySelector('strong'),
    });
  });

  let currentIdx = pages.findIndex((p) => p.href && sameTarget(p.href));
  if (currentIdx < 0) currentIdx = pages.findIndex((p) => p.current);
  if (currentIdx < 0) currentIdx = 0;

  const nav = document.createElement('nav');
  nav.setAttribute('aria-label', 'Pagination');
  const ul = document.createElement('ul');
  ul.className = 'pagination-list';

  if (pages.length) {
    const first = pages[0];
    const last = pages[pages.length - 1];
    const prev = pages[currentIdx - 1];
    const next = pages[currentIdx + 1];
    ul.append(
      makeControl('first', 'First page', '&laquo;', currentIdx > 0 ? first.href : null),
      makeControl('prev', 'Previous page', '&lsaquo;', prev ? prev.href : null),
    );
    pages.forEach((p, i) => {
      const li = document.createElement('li');
      li.className = 'pagination-page';
      let el;
      if (i === currentIdx || !p.href) {
        el = document.createElement('span');
        if (i === currentIdx) {
          el.setAttribute('aria-current', 'page');
          li.classList.add('active');
        }
      } else {
        el = document.createElement('a');
        el.href = p.href;
      }
      el.textContent = p.label;
      li.append(el);
      ul.append(li);
    });
    ul.append(
      makeControl('next', 'Next page', '&rsaquo;', next ? next.href : null),
      makeControl('last', 'Last page', '&raquo;', currentIdx < pages.length - 1 ? last.href : null),
    );
  }

  nav.append(ul);
  block.replaceChildren(nav);
}
