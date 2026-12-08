/* eslint-disable */
/* global WebImporter */

/**
 * Parser for tabs-hero.
 * Source: div.hero-space.v3 (jackson.com homepage hero)
 *   .background > img                                   -> shared hero image (used for every tab)
 *   .tab > .tab-content[role=tabpanel] > .wide ...      -> panel (headline, description, CTA)
 *   .tab-container ul[role=tablist] > li[role=tab]      -> tab label
 * Panels and tabs share the same id attribute in the source, so they are paired by
 * document order. Each panel is duplicated in .wide / .narrow; only .wide is read.
 * Model (tabs-hero-item): title (text), content_heading (+ collapsed content_headingType),
 *   content_image (reference), content_richtext (richtext)
 * Rows: [tab label, tab content (image, heading, richtext)]
 */
export default function parse(element, { document }) {
  const root = element.querySelector('.tab') || element;
  const tabs = Array.from(root.querySelectorAll('.tab-container ul[role="tablist"] > li[role="tab"]'));
  const panels = Array.from(root.querySelectorAll(':scope > .tab-content[role="tabpanel"]'));
  const bgImg = element.querySelector('.background img');

  const count = Math.max(tabs.length, panels.length);
  const cells = [];

  for (let i = 0; i < count; i += 1) {
    const tab = tabs[i];
    const panel = panels[i];

    // label cell (text field: plain value; the ® / ℠ characters stay in the text)
    const titleFrag = document.createDocumentFragment();
    const label = tab ? tab.textContent.replace(/\s+/g, ' ').trim() : '';
    if (label) {
      titleFrag.appendChild(document.createComment(' field:title '));
      titleFrag.appendChild(document.createTextNode(label));
    }

    const contentFrag = document.createDocumentFragment();
    const scope = panel ? (panel.querySelector('.wide .tab-content-wrappper') || panel) : null;

    // image: the hero has a single background image shared by all panels; it is written after the
    // heading, in the model's field order (content_heading, content_image, content_richtext)
    const imageNodes = [];
    if (bgImg && bgImg.getAttribute('src')) {
      const img = document.createElement('img');
      img.setAttribute('src', bgImg.getAttribute('src'));
      img.setAttribute('alt', bgImg.getAttribute('alt') || '');
      imageNodes.push(document.createComment(' field:content_image '), img);
    }

    if (scope) {
      // heading: h1.headline > span (first panel) or h1.headline > span > h2 (others)
      const headline = scope.querySelector('.headline');
      if (headline) {
        const inner = headline.querySelector('h1, h2, h3, h4, h5, h6');
        const level = inner ? inner.tagName.toLowerCase() : 'h1';
        const text = (inner || headline).textContent.replace(/\s+/g, ' ').trim();
        if (text) {
          const h = document.createElement(level);
          h.textContent = text;
          contentFrag.appendChild(document.createComment(' field:content_heading '));
          contentFrag.appendChild(h);
        }
      }

      imageNodes.forEach((n) => contentFrag.appendChild(n));
      imageNodes.length = 0;

      // richtext: description paragraphs (keeping <sup>) + CTA link
      const rich = [];
      scope.querySelectorAll('.description > p').forEach((p) => {
        if (p.textContent.trim()) rich.push(p);
      });
      const cta = scope.querySelector('.action a[href]');
      if (cta) {
        const p = document.createElement('p');
        const a = document.createElement('a');
        a.setAttribute('href', cta.getAttribute('href'));
        a.textContent = cta.textContent.replace(/\s+/g, ' ').trim();
        p.appendChild(a);
        rich.push(p);
      }
      if (rich.length) {
        contentFrag.appendChild(document.createComment(' field:content_richtext '));
        rich.forEach((n) => contentFrag.appendChild(n));
      }
    }

    imageNodes.forEach((n) => contentFrag.appendChild(n));
    cells.push([titleFrag, contentFrag]);
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'tabs-hero', cells });
  element.replaceWith(block);
}
