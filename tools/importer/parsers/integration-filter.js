/* eslint-disable */
/* global WebImporter */

/**
 * Parser for integration-filter.
 * Source: div.integrations-filter-container
 *   .deselect-all-text (toggle label)
 *   .select-integration-type-container > .filter_header > label (type name + span count)
 * Model (blocks/integration-filter/_integration-filter.json):
 *   block: toggleLabel (text); items: label (text), count (text)
 * Rows: [toggleLabel], then one [label, count] row per integration type.
 * Variant: every cached instance is 'light-blue-orange-magenta' (variants.json).
 */
export default function parse(element, { document }) {
  const cells = [];

  // Row 1: toggle label
  const toggle = element.querySelector('.deselect-all-text');
  const toggleText = toggle ? toggle.textContent.replace(/\s+/g, ' ').trim() : '';
  const toggleFrag = document.createDocumentFragment();
  if (toggleText) {
    toggleFrag.appendChild(document.createComment(' field:toggleLabel '));
    toggleFrag.appendChild(document.createTextNode(toggleText));
  }
  cells.push([toggleFrag]);

  // Item rows: one per filter checkbox
  const items = Array.from(element.querySelectorAll('.select-integration-type-container .filter_header'));
  items.forEach((item) => {
    const label = item.querySelector('label');
    if (!label) return;
    const countEl = label.querySelector('span');
    const count = countEl ? countEl.textContent.replace(/[()\s]/g, '') : '';
    const clone = label.cloneNode(true);
    clone.querySelectorAll('span').forEach((s) => s.remove());
    const name = clone.textContent.replace(/\s+/g, ' ').trim();
    if (!name) return;

    const labelFrag = document.createDocumentFragment();
    labelFrag.appendChild(document.createComment(' field:label '));
    labelFrag.appendChild(document.createTextNode(name));

    const countFrag = document.createDocumentFragment();
    if (count) {
      countFrag.appendChild(document.createComment(' field:count '));
      countFrag.appendChild(document.createTextNode(count));
    }
    cells.push([labelFrag, countFrag]);
  });

  const block = WebImporter.Blocks.createBlock(document, {
    name: 'integration-filter (light-blue-orange-magenta)',
    cells,
  });
  element.replaceWith(block);
}
