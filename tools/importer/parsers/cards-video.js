/* eslint-disable */
/* global WebImporter */

/**
 * Parser for cards-video.
 * Source: div.background-container > ... > .comparison-highlight-layout
 *   > .main-content / .secondary-content, each = .ibm-video iframe + .rte (.cmp-text heading + p)
 * Model (blocks/cards-video/_cards-video.json): item = image (reference, poster), text (richtext: video link, heading, description)
 * Rows: one per video card, [image, text]
 */
export default function parse(element, { document }) {
  let items = Array.from(element.querySelectorAll('.main-content, .secondary-content'));
  if (!items.length) items = Array.from(element.querySelectorAll('.ibm-video')).map((v) => v.parentElement);

  const cells = [];
  items.forEach((item) => {
    const iframe = item.querySelector('iframe');
    const poster = item.querySelector('.video-container img, .ibm-video img');
    const textRoot = item.querySelector('.rte .cmp-text, .cmp-text, .rte');

    const imageFrag = document.createDocumentFragment();
    if (poster && poster.getAttribute('src')) {
      imageFrag.appendChild(document.createComment(' field:image '));
      imageFrag.appendChild(poster);
    }

    const nodes = [];
    const videoSrc = iframe && (iframe.getAttribute('src') || iframe.getAttribute('data-src'));
    if (videoSrc) {
      const p = document.createElement('p');
      const a = document.createElement('a');
      a.setAttribute('href', videoSrc);
      a.textContent = videoSrc;
      p.appendChild(a);
      nodes.push(p);
    }
    if (textRoot) {
      Array.from(textRoot.children).forEach((child) => {
        if (!child.textContent.trim()) return;
        if (/^H[1-6]$/.test(child.tagName)) {
          const h = document.createElement(child.tagName);
          h.textContent = child.textContent.replace(/\s+/g, ' ').trim();
          nodes.push(h);
        } else {
          nodes.push(child);
        }
      });
    }

    const textFrag = document.createDocumentFragment();
    if (nodes.length) {
      textFrag.appendChild(document.createComment(' field:text '));
      nodes.forEach((n) => textFrag.appendChild(n));
    }
    cells.push([imageFrag, textFrag]);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-video', cells });
  element.replaceWith(block);
}
