/* eslint-disable */
/* global WebImporter */

/**
 * Parser for tabs-product.
 * Source: div.step-progress-bar.v2 (product microsite shell)
 *   .header .title h1                                                  -> page title, kept as page text before the block
 *   .tab.v3 > .tab-container > ul[role=tablist] > li[role=tab]         -> tab label (icon and hidden form numbers dropped)
 *   .tab.v3 > .tab-content-wrappper > .tab-content[role=tabpanel][id]  -> tab panel
 * blocks/tabs-product/tabs-product.js loads a panel with loadFragment when the panel holds a single
 * link to a /fragments/ path, so each panel's content goes onto params.fragments and the cell holds the link.
 * Model (tabs-product-item): title (text), content_heading, content_image, content_richtext (richtext)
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
  const root = element.querySelector('.tab.v3, .tab') || element;
  // only this shell's own tabs: sub-tabs nested inside a panel stay in that panel's content
  const own = (el) => el.parentElement && el.parentElement.closest('.tab') === root;
  const tabs = Array.from(root.querySelectorAll('.tab-container ul[role="tablist"] > li[role="tab"]')).filter(own);
  const panels = Array.from(root.querySelectorAll('.tab-content-wrappper > .tab-content[role="tabpanel"]')).filter(own);

  // page title (step-progress-bar header) stays as page text above the tabs; the claimed element
  // can be the step-progress-bar itself or a wrapper around it
  const before = [];
  const title = [...element.querySelectorAll('.header h1')].find((h) => !root.contains(h) && h.textContent.trim());
  if (title && !root.contains(title) && title.textContent.trim()) {
    const h1 = document.createElement('h1');
    h1.innerHTML = title.innerHTML.replace(/\s+/g, ' ').trim();
    h1.querySelectorAll(':not(sup, b, strong, i, em, br)').forEach((n) => n.replaceWith(...n.childNodes));
    before.push(h1);
  }

  const base = pageSlug(document) || slugify((tabs[0] && tabs[0].id) || 'tabs');
  const used = new Set();
  const cells = [];

  tabs.forEach((tab, i) => {
    const controls = tab.getAttribute('aria-controls');
    const panel = panels.find((p) => (controls && p.id === controls) || p.id === `${tab.id}-tab`) || panels[i];

    const labelSrc = tab.cloneNode(true);
    labelSrc.querySelectorAll('.hidden, .tab-form-number, .tab-archive-form-number, .tab-icon').forEach((n) => n.remove());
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
      contentFrag.appendChild(document.createComment(' field:content_richtext '));
      if (fragments) {
        fragments.push({ element: container, path });
        const link = document.createElement('a');
        link.setAttribute('href', path);
        link.textContent = path;
        contentFrag.appendChild(link);
      } else {
        contentFrag.appendChild(container);
      }
    }
    cells.push([titleFrag, contentFrag]);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'tabs-product', cells });
  element.replaceWith(...before, block);
}
