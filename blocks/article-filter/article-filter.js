import { moveInstrumentation } from '../../scripts/scripts.js';

function toSlug(text) {
  return text.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function isCurrent(href) {
  try {
    const url = new URL(href, window.location.href);
    return url.pathname === window.location.pathname
      && (!url.search || url.search === window.location.search);
  } catch (e) {
    return false;
  }
}

/**
 * Article category filter: a row of category pills.
 * Each row: [label] [optional link]. Linked items navigate; unlinked items are
 * toggle buttons that dispatch an `article-filter:change` event.
 * @param {Element} block The block element
 */
export default function decorate(block) {
  const nav = document.createElement('nav');
  nav.className = 'article-filter-nav';
  nav.setAttribute('aria-label', 'Article categories');
  const ul = document.createElement('ul');
  ul.className = 'article-filter-list';

  const buttons = [];
  let hasActive = false;

  [...block.children].forEach((row) => {
    const cells = [...row.children];
    const link = row.querySelector('a');
    const labelCell = cells.find((c) => c.textContent.trim() && !c.querySelector('a')) || cells[0];
    const label = (labelCell?.textContent || link?.textContent || '').trim();
    if (!label && !link) return;

    const li = document.createElement('li');
    li.className = 'article-filter-item';
    moveInstrumentation(row, li);

    let control;
    if (link) {
      control = document.createElement('a');
      control.href = link.href;
      control.textContent = label || link.textContent.trim();
      if (!hasActive && isCurrent(link.href)) {
        control.setAttribute('aria-current', 'page');
        control.classList.add('active');
        hasActive = true;
      }
    } else {
      control = document.createElement('button');
      control.type = 'button';
      control.textContent = label;
      control.dataset.category = toSlug(label);
      control.setAttribute('aria-pressed', 'false');
      buttons.push(control);
    }
    control.classList.add('article-filter-control');
    li.append(control);
    ul.append(li);
  });

  const select = (btn) => {
    buttons.forEach((b) => {
      const on = b === btn;
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.classList.toggle('active', on);
    });
    block.dispatchEvent(new CustomEvent('article-filter:change', {
      bubbles: true,
      detail: { category: btn.dataset.category, label: btn.textContent },
    }));
  };

  buttons.forEach((btn) => btn.addEventListener('click', () => select(btn)));
  if (!hasActive && buttons.length) {
    buttons[0].setAttribute('aria-pressed', 'true');
    buttons[0].classList.add('active');
  } else if (!hasActive) {
    const first = ul.querySelector('a');
    if (first) first.classList.add('active');
  }

  nav.append(ul);
  block.replaceChildren(nav);
}
