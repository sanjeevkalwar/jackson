/* eslint-disable */
/* global WebImporter */

/**
 * Parser for social-share.
 * Source: div.article-hero__social > div.share-tool
 *   span.label                          -> label ("Share")
 *   div.actions > a[data-aa-name]       -> networks (facebook, twitter, linkedin, email)
 * Model (blocks/social-share/_social-share.json): label (text), networks (multiselect)
 * Rows: [label], [networks, comma separated]. Share URLs are built for the current page by the block.
 */
const KNOWN = ['facebook', 'twitter', 'linkedin', 'email'];

function networkOf(a) {
  const name = (a.getAttribute('data-aa-name') || '').toLowerCase();
  if (KNOWN.includes(name)) return name;
  const href = a.getAttribute('href') || '';
  if (/^mailto:/i.test(href)) return 'email';
  if (/facebook\./i.test(href)) return 'facebook';
  if (/(twitter|x)\.com/i.test(href)) return 'twitter';
  if (/linkedin\./i.test(href)) return 'linkedin';
  return null;
}

export default function parse(element, { document }) {
  const labelEl = element.querySelector('.label');
  const label = labelEl ? labelEl.textContent.replace(/\s+/g, ' ').trim() : '';
  const networks = [...new Set([...element.querySelectorAll('a[href]')].map(networkOf).filter(Boolean))];

  const labelCell = document.createDocumentFragment();
  if (label) {
    labelCell.appendChild(document.createComment(' field:label '));
    labelCell.appendChild(document.createTextNode(label));
  }
  const networksCell = document.createDocumentFragment();
  if (networks.length) {
    networksCell.appendChild(document.createComment(' field:networks '));
    networksCell.appendChild(document.createTextNode(networks.join(', ')));
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'social-share', cells: [[labelCell], [networksCell]] });
  element.replaceWith(block);
}
