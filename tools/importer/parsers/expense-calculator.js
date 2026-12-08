/* eslint-disable */
/* global WebImporter */

/**
 * Parser for expense-calculator (static shell of the retirement expense calculator app).
 * The calculation engine is not migrated; the block shows the authored steps / values.
 * Source shapes (all under div.rec-container.v4), one branch each:
 *   div.journey-nav                -> option "red": one item per div.journey-step (label = .full-label)
 *   div.tool-header                -> option "red-2": intro = first h2 without .hidden; items = state, plan
 *                                     year, retirement age (each optional)
 *   div.journey-content-container  -> default: the first div.journey-content without .hidden; intro =
 *                                     section heading; items = expense categories + monthly total
 * Source notes: tooltip buttons hold nested <a> (invalid nesting, flattened on re-parse), so nothing
 * here iterates or pairs by links; every item is read from its own stable wrapper
 * (div.journey-step, div.category-container > div.category), never from a shared ancestor.
 * Model (blocks/expense-calculator/_expense-calculator.json):
 *   block: text (richtext), link (aem-content), linkText (text), classes
 *   item:  image (reference), imageAlt, label (text), value (text), note (richtext)
 * Rows: [intro], [link], then one [image, label, value, note] row per item (empty cells allowed).
 */
const clean = (el) => (el ? el.textContent.replace(/\s+/g, ' ').trim() : '');
const money = (s) => s.replace(/\$\s+/, '$');

function stepItems(element) {
  return [...element.querySelectorAll('div.journey-step, .journey-step')]
    .filter((el, i, all) => !all.some((o) => o !== el && o.contains(el)))
    .map((step) => clean(step.querySelector('.full-label')) || clean(step.querySelector('.label')) || clean(step))
    .filter(Boolean)
    .map((label) => ({ label, value: '', note: '' }));
}

function headerParts(element, document) {
  const intro = [];
  const h = [...element.querySelectorAll('h1, h2, h3')].find((x) => !x.classList.contains('hidden') && clean(x));
  if (h) {
    const nh = document.createElement('h2');
    nh.textContent = clean(h);
    intro.push(nh);
  }
  const items = [];
  const state = clean(element.querySelector('.retirement-state'));
  const year = clean(element.querySelector('.retirement-year'));
  const ageLabel = clean(element.querySelector('.retirement-age-label')).replace(/:$/, '');
  const age = clean(element.querySelector('.retirement-age'));
  if (state) items.push({ label: 'State', value: state, note: '' });
  if (year) items.push({ label: 'Retirement year', value: year, note: '' });
  if (age) items.push({ label: ageLabel || 'Retirement age', value: age, note: '' });
  return { intro, items };
}

function bodyParts(element, document) {
  const scope = element.querySelector('.journey-content:not(.hidden)') || element;
  const intro = [];
  const heading = clean(scope.querySelector('.client-information-label'))
    || clean(scope.querySelector('.section-header'));
  if (heading) {
    const h = document.createElement('h3');
    h.textContent = heading;
    intro.push(h);
  }
  const items = [];
  scope.querySelectorAll('.category-container > .category').forEach((cat) => {
    const label = clean(cat.querySelector('.category-label'));
    const current = clean(cat.querySelector('.category-expense-current .category-total-container'));
    const future = clean(cat.querySelector('.category-expense-future .category-total-container'));
    if (label) items.push({ label, value: money(current), note: future ? `Future: ${money(future)}` : '' });
  });
  const totalsBox = scope.querySelector('.expense-totals-container');
  if (totalsBox) {
    const totalLabel = clean(totalsBox.querySelector('.total-label'));
    const totals = [...totalsBox.querySelectorAll('.expense-total')].map((t) => money(clean(t)));
    if (totalLabel && totals.length) items.push({ label: totalLabel, value: totals[0], note: totals[1] ? `Future: ${totals[1]}` : '' });
  }
  return { intro, items };
}

export default function parse(element, { document }) {
  let variant = null;
  let parts;
  if (element.matches('.journey-nav') || (!element.matches('.tool-header, .journey-content-container') && element.querySelector('.journey-step'))) {
    variant = 'red';
    parts = { intro: [], items: stepItems(element) };
  } else if (element.matches('.tool-header') || element.querySelector(':scope > .retirement-info')) {
    variant = 'red-2';
    parts = headerParts(element, document);
  } else {
    parts = bodyParts(element, document);
  }

  const cells = [];
  const intro = document.createDocumentFragment();
  if (parts.intro.length) {
    intro.appendChild(document.createComment(' field:text '));
    parts.intro.forEach((n) => intro.appendChild(n));
  }
  cells.push([intro]);
  cells.push([document.createDocumentFragment()]);

  parts.items.forEach(({ label, value, note }) => {
    const labelCell = document.createDocumentFragment();
    labelCell.appendChild(document.createComment(' field:label '));
    labelCell.appendChild(document.createTextNode(label));
    const valueCell = document.createDocumentFragment();
    if (value) {
      valueCell.appendChild(document.createComment(' field:value '));
      valueCell.appendChild(document.createTextNode(value));
    }
    const noteCell = document.createDocumentFragment();
    if (note) {
      noteCell.appendChild(document.createComment(' field:note '));
      const p = document.createElement('p');
      p.textContent = note;
      noteCell.appendChild(p);
    }
    cells.push([document.createDocumentFragment(), labelCell, valueCell, noteCell]);
  });

  const name = variant ? `expense-calculator (${variant})` : 'expense-calculator';
  const block = WebImporter.Blocks.createBlock(document, { name, cells });
  element.replaceWith(block);
}
