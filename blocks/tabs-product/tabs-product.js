import { moveInstrumentation } from '../../scripts/scripts.js';
import { loadFragment } from '../fragment/fragment.js';

// keep track globally of the number of tab blocks on the page
let tabBlockCnt = 0;

/**
 * Returns the fragment path when a panel only holds a link to a fragment.
 * @param {Element} panel The panel content cell
 * @returns {string|null}
 */
function getFragmentPath(panel) {
  const links = panel.querySelectorAll('a[href]');
  if (links.length !== 1) return null;
  const link = links[0];
  if (link.textContent.trim() !== panel.textContent.trim()) return null;
  const url = new URL(link.href, window.location.href);
  if (url.origin !== window.location.origin || !url.pathname.includes('/fragments/')) return null;
  return url.pathname;
}

/**
 * Replaces a panel's content with the referenced fragment, if any.
 * @param {Element} panel The panel element
 */
async function loadPanelFragment(panel) {
  const path = getFragmentPath(panel);
  if (!path) return;
  const fragment = await loadFragment(path);
  if (fragment) {
    panel.replaceChildren(...fragment.childNodes);
    panel.classList.add('tabs-product-panel-fragment');
  }
}

/**
 * loads and decorates the block
 * @param {Element} block The block element
 */
export default async function decorate(block) {
  tabBlockCnt += 1;
  const blockId = tabBlockCnt;

  const tablist = document.createElement('div');
  tablist.className = 'tabs-product-list';
  tablist.setAttribute('role', 'tablist');
  tablist.id = `tabs-product-list-${blockId}`;

  const rows = [...block.children].filter((row) => row.firstElementChild);
  const fragmentLoads = [];

  rows.forEach((row, i) => {
    const id = `tabs-product-${blockId}-panel-${i + 1}`;
    const [labelCell, ...contentCells] = [...row.children];

    const panel = document.createElement('div');
    panel.className = 'tabs-product-panel';
    panel.id = id;
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', `tab-${id}`);
    panel.setAttribute('aria-hidden', i !== 0);
    moveInstrumentation(row, panel);
    contentCells.forEach((cell) => {
      while (cell.firstChild) panel.append(cell.firstChild);
    });

    const button = document.createElement('button');
    button.className = 'tabs-product-tab';
    button.id = `tab-${id}`;
    button.type = 'button';
    button.setAttribute('role', 'tab');
    button.setAttribute('aria-controls', id);
    button.setAttribute('aria-selected', i === 0);
    button.tabIndex = i === 0 ? 0 : -1;
    if (labelCell && labelCell.textContent.trim()) {
      // unwrap a single paragraph so icons + text sit inline in the button
      const source = labelCell.children.length === 1 && labelCell.firstElementChild.tagName === 'P'
        ? labelCell.firstElementChild : labelCell;
      while (source.firstChild) button.append(source.firstChild);
    } else {
      button.textContent = `Tab ${i + 1}`;
    }

    button.addEventListener('click', () => {
      block.querySelectorAll('.tabs-product-panel').forEach((p) => p.setAttribute('aria-hidden', true));
      tablist.querySelectorAll('button').forEach((btn) => {
        btn.setAttribute('aria-selected', false);
        btn.tabIndex = -1;
      });
      panel.setAttribute('aria-hidden', false);
      button.setAttribute('aria-selected', true);
      button.tabIndex = 0;
    });

    tablist.append(button);
    row.replaceWith(panel);
    fragmentLoads.push(loadPanelFragment(panel));
  });

  // arrow-key navigation between tabs
  tablist.addEventListener('keydown', (e) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
    const buttons = [...tablist.querySelectorAll('button')];
    const current = buttons.indexOf(document.activeElement);
    if (current < 0) return;
    let next = current;
    if (e.key === 'ArrowRight') next = (current + 1) % buttons.length;
    if (e.key === 'ArrowLeft') next = (current - 1 + buttons.length) % buttons.length;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = buttons.length - 1;
    e.preventDefault();
    buttons[next].focus();
    buttons[next].click();
  });

  block.prepend(tablist);
  await Promise.all(fragmentLoads);
}
