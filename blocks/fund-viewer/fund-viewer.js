/*
 * Fund Viewer Block
 * A fund's documents (prospectus, SAI, reports, holdings) as a tab bar over an embedded PDF.
 * Content: an optional first row with the fund name, then one row per document:
 *   [tab id] [link to the PDF, link text = tab label]
 * The tab id is what deep links use: /fund-literature/<fund>?tabId=sai opens the SAI tab.
 * Without a tab id the tab label is used, lowercased with dashes.
 */

import { moveInstrumentation } from '../../scripts/scripts.js';

const slug = (text) => text.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function readDocuments(block) {
  let name = '';
  const docs = [];
  [...block.children].forEach((row) => {
    const link = row.querySelector('a[href]');
    if (!link) {
      if (!name) name = row.textContent.trim();
      return;
    }
    const cells = [...row.children];
    const idCell = cells.find((cell) => !cell.contains(link));
    const label = link.textContent.trim() || link.title || 'Document';
    const id = (idCell && idCell.textContent.trim()) || slug(label);
    docs.push({
      id, label, href: link.href, row,
    });
  });
  return { name, docs };
}

export default function decorate(block) {
  const { name, docs } = readDocuments(block);
  const fundName = name || document.querySelector('h1')?.textContent.trim() || document.title;
  document.body.classList.add('fund-viewer-page');

  const bar = document.createElement('div');
  bar.className = 'fund-viewer-bar';
  const home = document.createElement('a');
  home.className = 'fund-viewer-logo';
  home.href = '/';
  const logo = document.createElement('img');
  logo.src = `${window.hlx.codeBasePath}/icons/jackson-logo.svg`;
  logo.alt = 'Jackson';
  logo.width = 205;
  logo.height = 39;
  home.append(logo);
  const title = document.createElement('h1');
  title.className = 'fund-viewer-name';
  title.textContent = fundName;
  bar.append(home, title);

  const tabs = document.createElement('div');
  tabs.className = 'fund-viewer-tabs';
  tabs.setAttribute('role', 'tablist');
  tabs.setAttribute('aria-label', `${fundName} documents`);

  const panel = document.createElement('div');
  panel.className = 'fund-viewer-panel';
  panel.id = 'fund-viewer-panel';
  panel.setAttribute('role', 'tabpanel');
  const frame = document.createElement('iframe');
  frame.className = 'fund-viewer-frame';
  const fallback = document.createElement('p');
  fallback.className = 'fund-viewer-fallback';
  const open = document.createElement('a');
  open.target = '_blank';
  open.rel = 'noopener';
  fallback.append(open);
  // the link bar keeps every document reachable where a browser can't show a PDF inline
  panel.append(fallback, frame);

  // keep the selected tab in view where the tab row scrolls (small screens)
  const scrollToTab = (button) => {
    tabs.scrollLeft = button.offsetLeft - (tabs.clientWidth - button.offsetWidth) / 2;
  };

  const buttons = docs.map((doc) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'fund-viewer-tab';
    button.id = `fund-tab-${doc.id}`;
    button.setAttribute('role', 'tab');
    button.setAttribute('aria-controls', panel.id);
    button.dataset.tabId = doc.id;
    button.textContent = doc.label;
    moveInstrumentation(doc.row, button);
    tabs.append(button);
    return button;
  });

  const select = (index, { focus = false, updateUrl = true } = {}) => {
    const doc = docs[index];
    buttons.forEach((button, i) => {
      const active = i === index;
      button.setAttribute('aria-selected', String(active));
      button.tabIndex = active ? 0 : -1;
      button.classList.toggle('active', active);
    });
    panel.setAttribute('aria-labelledby', buttons[index].id);
    frame.title = doc.label;
    frame.src = doc.href;
    open.href = doc.href;
    open.textContent = `Open the ${doc.label} (PDF)`;
    const button = buttons[index];
    scrollToTab(button);
    if (focus) button.focus();
    if (updateUrl) {
      const url = new URL(window.location.href);
      url.searchParams.set('tabId', doc.id);
      window.history.replaceState(null, '', url);
    }
  };

  buttons.forEach((button, i) => {
    button.addEventListener('click', () => select(i));
    button.addEventListener('keydown', (e) => {
      const keys = {
        ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: buttons.length - 1,
      };
      if (!(e.key in keys)) return;
      e.preventDefault();
      select((keys[e.key] + buttons.length) % buttons.length, { focus: true });
    });
  });

  block.replaceChildren(bar, tabs, panel);
  if (!docs.length) {
    panel.hidden = true;
    return;
  }

  // ?tabId deep link; an unknown id opens the first document
  const requested = new URLSearchParams(window.location.search).get('tabId');
  const start = Math.max(0, docs.findIndex((doc) => doc.id === requested));
  select(start, { updateUrl: false });
  // the section is shown after decoration: bring a deep-linked tab into view once laid out
  const layout = new ResizeObserver(() => {
    if (!tabs.clientWidth) return;
    scrollToTab(buttons[start]);
    layout.disconnect();
  });
  layout.observe(tabs);
}
