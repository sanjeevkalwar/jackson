/* eslint-disable */
/* global WebImporter */

/**
 * Parser for embed-video.
 * Source shapes: .ibm-video .video-container iframe (IBM video playlist) inside
 * .one-column / .flexible-width-container__columns wrappers, or div.external iframe.
 * Model (blocks/embed-video/_embed-video.json): embed_placeholder (reference), embed_uri (text)
 * Fields share the "embed" prefix -> one row, one cell: [placeholder image?, link].
 */
export default function parse(element, { document }) {
  const frame = element.querySelector('iframe');
  const video = element.querySelector('video source, video');
  let src = '';
  if (frame) src = frame.getAttribute('src') || frame.getAttribute('data-src') || '';
  else if (video) src = video.getAttribute('src') || '';
  if (!src) {
    const a = element.querySelector('a[href]');
    if (a) src = a.getAttribute('href');
  }
  const poster = element.querySelector('img');

  const frag = document.createDocumentFragment();
  if (poster && poster.getAttribute('src')) {
    frag.appendChild(document.createComment(' field:embed_placeholder '));
    frag.appendChild(poster);
  }
  if (src) {
    frag.appendChild(document.createComment(' field:embed_uri '));
    const link = document.createElement('a');
    link.href = src;
    link.textContent = src;
    frag.appendChild(link);
  }

  const cells = [[frag]];
  const block = WebImporter.Blocks.createBlock(document, { name: 'embed-video', cells });
  element.replaceWith(block);
}
