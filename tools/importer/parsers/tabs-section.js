/* eslint-disable */
/* global WebImporter */

/**
 * Parser for tabs-section.
 * Source: div.tab.v4.event-setup (optionally wrapped in div.tab-container.v4)
 *   .tab-container > ul[role=tablist] > li[role=tab][aria-controls]  -> tab label
 *   .tab-content-wrappper > .tab-content[role=tabpanel][id]           -> tab panel
 * blocks/tabs-section/tabs-section.js loads a panel with loadFragment when the panel
 * holds a single link to a /fragments/ path, so each panel's content goes onto
 * params.fragments and the cell holds the link.
 * Also div.tab-container.v1 (FP site): .tab-container__tabs ul > li + .tab-container__tab-content panels.
 * Model (tabs-section-item): title (text), content_richtext (richtext)
 * Rows: [title, fragment link]
 */
function slugify(text) {
  return (text || '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function pageSlug(document) {
  const candidates = [
    document.querySelector('meta[property="og:url"]'),
    document.querySelector('link[rel="canonical"]'),
  ].map((el) => el && (el.getAttribute('content') || el.getAttribute('href')));
  try {
    if (document.URL && /^https?:/.test(document.URL)) candidates.push(document.URL);
  } catch (e) { /* ignore */ }
  for (const c of candidates) {
    if (!c) continue;
    try {
      const { pathname } = new URL(c, 'https://www.jackson.com/');
      const p = pathname.replace(/\.html?$/, '').replace(/^\/+|\/+$/g, '');
      if (p) return p.split('/').map(slugify).filter(Boolean).join('/');
    } catch (e) { /* ignore */ }
  }
  return '';
}

export default function parse(element, { document, params }) {
  const fragments = (params && params.fragments) || null;
  const v1 = element.matches('.tab-container.v1') ? element : element.querySelector('.tab-container.v1');
  const root = v1 || element.querySelector('.tab.v4') || element;
  let tabs = Array.from(root.querySelectorAll('.tab-container ul[role="tablist"] > li[role="tab"]'));
  let panels = Array.from(root.querySelectorAll('.tab-content-wrappper > .tab-content[role="tabpanel"]'));
  // v1 (financial-professional site): .tab-container__tabs ul > li + .tab-container__contents > .tab-container__tab-content,
  // with an optional intro (.tab-container__text: title + description) kept as page text before the block
  const before = [];
  if (v1 && !panels.length) {
    const v1Tabs = Array.from(root.querySelectorAll('.tab-container__tabs ul > li'));
    if (v1Tabs.length) tabs = v1Tabs;
    panels = Array.from(root.querySelectorAll('.tab-container__contents > .tab-container__tab-content'));
    const intro = root.querySelector('.tab-container__text');
    if (intro && intro.textContent.trim()) {
      intro.querySelectorAll('h1, h2, h3, h4, h5, h6, p, ul, ol').forEach((n) => {
        if (n.parentElement.closest('p, ul, ol, h1, h2, h3, h4, h5, h6')) return;
        if (n.textContent.trim()) before.push(n);
      });
    }
  }

  const base = pageSlug(document) || slugify((tabs[0] && tabs[0].id) || 'tabs');
  const used = new Set();
  const cells = [];

  tabs.forEach((tab, i) => {
    const controls = tab.getAttribute('aria-controls');
    const panel = panels.find((p) => controls && p.id === controls) || panels[i];

    // label: tab text without the hidden form-number helpers
    const labelSrc = tab.cloneNode(true);
    labelSrc.querySelectorAll('.hidden').forEach((n) => n.remove());
    const label = labelSrc.textContent.replace(/\s+/g, ' ').trim() || `Tab ${i + 1}`;

    const titleFrag = document.createDocumentFragment();
    titleFrag.appendChild(document.createComment(' field:title '));
    titleFrag.appendChild(document.createTextNode(label));

    const contentFrag = document.createDocumentFragment();
    if (panel) {
      let tabSlug = slugify(label) || slugify(tab.id) || `tab-${i + 1}`;
      while (used.has(tabSlug)) tabSlug = `${tabSlug}-${i + 1}`;
      used.add(tabSlug);
      const path = `/fragments/${base}/${tabSlug}`;

      const container = document.createElement('div');
      container.append(...panel.childNodes);

      if (fragments) {
        fragments.push({ element: container, path });
        const link = document.createElement('a');
        link.setAttribute('href', path);
        link.textContent = path;
        contentFrag.appendChild(document.createComment(' field:content_richtext '));
        contentFrag.appendChild(link);
      } else {
        // no fragment support: keep the panel content inline
        contentFrag.appendChild(document.createComment(' field:content_richtext '));
        contentFrag.appendChild(container);
      }
    }

    cells.push([titleFrag, contentFrag]);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'tabs-section', cells });
  // the claimed element can be a wider wrapper (experience fragment): replace only the tab container
  const target = v1 && v1 !== element && element.contains(v1) ? v1 : element;
  target.replaceWith(...before, block);
}
