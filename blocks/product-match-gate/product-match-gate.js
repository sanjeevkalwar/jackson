/**
 * Product Match Gate block — image + considerations copy with an acknowledgement
 * checkbox that enables the "start" link. The matching tool itself is not rebuilt;
 * the link points to wherever the author wants the user to continue.
 *
 * Content contract (rows, one cell each):
 * image | text (heading, copy, list) | acknowledgement label | link (CTA)
 */
import { createOptimizedPicture } from '../../scripts/aem.js';

function isLinkOnly(row) {
  const link = row.querySelector('a');
  return !!link && link.textContent.trim() === row.textContent.trim();
}

export default function decorate(block) {
  const rows = [...block.children];
  let imageRow;
  let textRow;
  let labelRow;
  let linkRow;
  if (rows.length === 4) {
    // full model (Universal Editor always emits every field row)
    [imageRow, textRow, labelRow, linkRow] = rows;
  } else {
    const filled = rows.filter((row) => row.textContent.trim() || row.querySelector('picture, img'));
    imageRow = filled.find((row) => row.querySelector('picture, img'));
    const rest = filled.filter((row) => row !== imageRow);
    linkRow = [...rest].reverse().find(isLinkOnly);
    [textRow, labelRow] = rest.filter((row) => row !== linkRow);
  }
  if (imageRow && !imageRow.querySelector('picture, img')) imageRow = null;

  const children = [];
  if (imageRow) {
    const media = document.createElement('div');
    media.className = 'product-match-gate-image';
    media.append(imageRow.querySelector('picture') || imageRow.querySelector('img'));
    children.push(media);
  }

  const content = document.createElement('div');
  content.className = 'product-match-gate-content';
  if (textRow) content.append(...(textRow.firstElementChild || textRow).childNodes);

  const link = linkRow ? linkRow.querySelector('a') : null;
  const labelText = labelRow ? labelRow.textContent.trim() : '';
  if (labelText || link) {
    const gate = document.createElement('div');
    gate.className = 'product-match-gate-actions';
    let checkbox;
    if (labelText) {
      const label = document.createElement('label');
      label.className = 'product-match-gate-ack';
      checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      label.append(checkbox, document.createTextNode(labelText));
      gate.append(label);
    }
    if (link) {
      link.classList.add('button');
      const setState = (enabled) => {
        link.classList.toggle('disabled', !enabled);
        if (enabled) link.removeAttribute('aria-disabled');
        else link.setAttribute('aria-disabled', 'true');
      };
      if (checkbox) {
        setState(false);
        checkbox.addEventListener('change', () => setState(checkbox.checked));
        link.addEventListener('click', (e) => {
          if (!checkbox.checked) e.preventDefault();
        });
      }
      gate.append(link);
    }
    content.append(gate);
  }
  children.push(content);

  block.replaceChildren(...children);

  block.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]));
  });
}
