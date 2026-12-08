/* eslint-disable */
/* global WebImporter */

/**
 * Parser for office-locations.
 * Source: div.locations-row > .locations-column > .content
 *   .location-preview > .location-image img, .location-name
 *   .location-description (paragraphs + jobs link)
 * Model (blocks/office-locations/_office-locations.json), item office-location:
 *   image (reference, imageAlt collapsed), title (text), text (richtext)
 * Rows: one [image, title, text] row per location.
 */
export default function parse(element, { document }) {
  const cells = [];
  const columns = Array.from(element.querySelectorAll(':scope > .locations-column'));

  columns.forEach((col) => {
    const img = col.querySelector('.location-image img');
    const nameEl = col.querySelector('.location-name');
    const desc = col.querySelector('.location-description');

    const imageFrag = document.createDocumentFragment();
    if (img && img.getAttribute('src')) {
      imageFrag.appendChild(document.createComment(' field:image '));
      imageFrag.appendChild(img);
    }

    const titleFrag = document.createDocumentFragment();
    const name = nameEl ? nameEl.textContent.replace(/\s+/g, ' ').trim() : '';
    if (name) {
      titleFrag.appendChild(document.createComment(' field:title '));
      titleFrag.appendChild(document.createTextNode(name));
    }

    const textFrag = document.createDocumentFragment();
    if (desc) {
      // drop empty anchors and spacer paragraphs (&nbsp;)
      desc.querySelectorAll('a').forEach((a) => {
        if (!a.textContent.trim() && !a.querySelector('img')) a.remove();
      });
      const nodes = Array.from(desc.children).filter(
        (n) => n.textContent.replace(/ /g, ' ').trim() || n.querySelector('img'),
      );
      if (nodes.length) {
        textFrag.appendChild(document.createComment(' field:text '));
        nodes.forEach((n) => textFrag.appendChild(n));
      }
    }

    if (!name && !img && !textFrag.childNodes.length) return;
    cells.push([imageFrag, titleFrag, textFrag]);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'office-locations', cells });
  element.replaceWith(block);
}
