/* eslint-disable */
/* global WebImporter */

/**
 * Parser for fund-viewer.
 * Source: div.pdf-fund-navigation (jackson.com /fund-literature/<fund>.html)
 *   .pdf-fund-name                                   -> fund name (block field: title)
 *   .pdf-fund-top-nav > button.pdf-view-tab-name     -> one document per tab:
 *       id                -> tab id (?tabId deep links)
 *       data-pdf-path     -> PDF on jackson.com (/pdf/...): linked absolute, so the asset
 *                            upload brings it into AEM Assets
 *       text              -> tab label
 * The PDF.js viewer markup around it is not content.
 * Model fund-viewer: title (text). Items fund-viewer-document: tabid (text), link + linkText.
 * Rows: [fund name], then [tab id, <a href=pdf>label</a>] per document.
 */
const SOURCE_ORIGIN = 'https://www.jackson.com';

export default function parse(element, { document }) {
  const cells = [];
  const name = (element.querySelector('.pdf-fund-name')?.textContent || '').replace(/\s+/g, ' ').trim();
  if (name) {
    const frag = document.createDocumentFragment();
    frag.appendChild(document.createComment(' field:title '));
    frag.appendChild(document.createTextNode(name));
    cells.push([frag]);
  }

  element.querySelectorAll('.pdf-fund-top-nav .pdf-view-tab-name, button[data-pdf-path]').forEach((button) => {
    const path = button.getAttribute('data-pdf-path');
    const label = button.textContent.replace(/\s+/g, ' ').trim();
    if (!path || !label) return;
    let href;
    try { href = new URL(path, `${SOURCE_ORIGIN}/`).href; } catch (e) { return; }

    const idFrag = document.createDocumentFragment();
    const id = (button.id || '').trim();
    if (id) {
      idFrag.appendChild(document.createComment(' field:tabid '));
      idFrag.appendChild(document.createTextNode(id));
    }
    const linkFrag = document.createDocumentFragment();
    linkFrag.appendChild(document.createComment(' field:link '));
    const a = document.createElement('a');
    a.setAttribute('href', href);
    a.textContent = label;
    linkFrag.appendChild(a);
    cells.push([idFrag, linkFrag]);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'fund-viewer', cells });
  element.replaceWith(block);
}
