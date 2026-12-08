/* eslint-disable */
/* global WebImporter */

/**
 * Parser for cards-partner.
 * Source shapes:
 *   - .resource-filter-listing__block-wrapper: logo cards (tag label, logo img, instructions link)
 *   - .resource-filter-listing__additional-options-block-wrapper: text cards (tag label, partner name, optional link)
 * Model (blocks/cards-partner/_cards-partner.json): card = image (reference), text (richtext)
 * Rows: one per card, [image, text]; text = label paragraph, partner name (h3), CTA paragraph.
 * Mobile-only duplicates (h4 header, mobile caption) and hidden instructions are skipped.
 */
export default function parse(element, { document }) {
  const clean = (s) => (s || '').replace(/\s+/g, ' ').trim();
  const items = Array.from(element.querySelectorAll('.resource-filter-listing__block'));

  const cells = [];
  items.forEach((item) => {
    const img = item.querySelector('.logo-image-container img, img.logo-image');
    const label = item.querySelector('.resource-filter-listing__header-text');
    const titleText = item.querySelector('.card-title-additional .card-title__text, .card-title .card-title__text');
    const cta = titleText ? titleText.querySelector('a[href]') : null;

    // Partner name = direct text nodes of the title container (excluding the CTA)
    let partnerName = '';
    if (titleText) {
      partnerName = clean(Array.from(titleText.childNodes)
        .filter((n) => n.nodeType === 3)
        .map((n) => n.textContent)
        .join(' '));
    }

    const imageFrag = document.createDocumentFragment();
    if (img && img.getAttribute('src')) {
      imageFrag.appendChild(document.createComment(' field:image '));
      imageFrag.appendChild(img);
    }

    const nodes = [];
    if (label && clean(label.textContent)) {
      const p = document.createElement('p');
      p.textContent = clean(label.textContent);
      nodes.push(p);
    }
    if (partnerName) {
      const h3 = document.createElement('h3');
      h3.textContent = partnerName;
      nodes.push(h3);
    }
    if (cta && clean(cta.textContent)) {
      const p = document.createElement('p');
      const a = document.createElement('a');
      a.setAttribute('href', cta.getAttribute('href'));
      a.textContent = clean(cta.textContent);
      p.appendChild(a);
      nodes.push(p);
    }

    const textFrag = document.createDocumentFragment();
    if (nodes.length) {
      textFrag.appendChild(document.createComment(' field:text '));
      nodes.forEach((n) => textFrag.appendChild(n));
    }
    cells.push([imageFrag, textFrag]);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-partner', cells });
  element.replaceWith(block);
}
