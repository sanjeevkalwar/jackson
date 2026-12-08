/* eslint-disable */
/* global WebImporter */

/**
 * Parser for forms-finder (static shell of the forms library app on forms.xhtml).
 * The search/filter/paging engine is not migrated; the block renders authored fields.
 * Instances differ in their repeating unit, so each shape has its own branch (all optional):
 *   - keyword search (div, 3 children): label.ui-outputlabel + input text + Search / Clear All buttons
 *   - filters (ul.form > li, 2+ children): each li = label.ui-outputlabel + hidden <select>   -> option "alt"
 *   - paginator (div.ui-paginator, 12 children): span.ui-paginator-current summary, a.ui-paginator-page
 *     page numbers inside span.ui-paginator-pages, rows-per-page select, bulk-email buttons
 * Fallback for any other shape: every label with its own control, every button.
 * Model (blocks/forms-finder/_forms-finder.json):
 *   block: text (richtext), submitLabel, resetLabel, classes
 *   field: label, kind, options, help
 * Rows: [intro], [submitLabel], [resetLabel], then one [label, kind, options, help] row per field.
 */
const clean = (el) => (el ? el.textContent.replace(/\s+/g, ' ').trim() : '');

function controlKind(ctrl) {
  if (!ctrl) return 'text';
  if (ctrl.tagName === 'SELECT') return 'select';
  if (ctrl.tagName === 'TEXTAREA') return 'textarea';
  const t = (ctrl.getAttribute('type') || 'text').toLowerCase();
  return ['email', 'tel', 'number', 'date', 'radio', 'checkbox'].includes(t) ? t : 'text';
}

function optionsOf(ctrl) {
  if (!ctrl || ctrl.tagName !== 'SELECT') return '';
  return [...ctrl.querySelectorAll('option')].map((o) => clean(o)).filter(Boolean).join(', ');
}

// the real control for a label: its own select (PrimeFaces keeps it hidden next to a *_focus input)
function controlFor(lbl, scope) {
  const forId = lbl.getAttribute('for');
  let ctrl = forId ? scope.querySelector(`[id="${forId}"]`) : null;
  if (!ctrl && lbl.parentElement) ctrl = lbl.parentElement.querySelector('select, textarea, input[type="text"], input:not([type])');
  if (ctrl && ctrl.tagName === 'INPUT' && /_focus$/.test(ctrl.id || '')) {
    const menu = ctrl.closest('.ui-selectonemenu');
    const sel = menu && menu.querySelector('select');
    if (sel) ctrl = sel;
  }
  return ctrl;
}

export default function parse(element, { document }) {
  const fields = [];
  const introNodes = [];
  let variant = null;
  let buttons = [];

  const listUnits = element.matches('ul') ? [...element.querySelectorAll(':scope > li')] : [];
  const paginator = element.matches('.ui-paginator') ? element : element.querySelector('.ui-paginator');

  if (listUnits.length) {
    variant = 'alt';
    listUnits.forEach((li) => {
      const lbl = li.querySelector('label.ui-outputlabel, label');
      const label = clean(lbl);
      const ctrl = li.querySelector('select') || (lbl && controlFor(lbl, li));
      if (label) fields.push({ label, kind: controlKind(ctrl), options: optionsOf(ctrl) });
    });
  } else if (paginator) {
    const summary = clean(paginator.querySelector('.ui-paginator-current'));
    if (summary) {
      const p = document.createElement('p');
      p.textContent = summary;
      introNodes.push(p);
    }
    const pages = [...paginator.querySelectorAll('.ui-paginator-pages .ui-paginator-page, .ui-paginator-pages > a')]
      .map((a) => clean(a)).filter((t) => /^\d+$/.test(t));
    if (pages.length) fields.push({ label: 'Page', kind: 'select', options: [...new Set(pages)].join(', ') });
    const rpp = paginator.querySelector('select');
    if (rpp) fields.push({ label: clean(paginator.querySelector('.ui-paginator-rpp-label')) || 'Rows Per Page', kind: 'select', options: optionsOf(rpp) });
    buttons = [...element.querySelectorAll('button, input[type="submit"], input[type="button"]')].map((b) => clean(b) || (b.getAttribute('value') || '').trim()).filter(Boolean);
  } else {
    element.querySelectorAll('label').forEach((lbl) => {
      const label = clean(lbl);
      if (!label || lbl.closest('.ui-selectonemenu')) return;
      const ctrl = controlFor(lbl, element);
      fields.push({ label, kind: controlKind(ctrl), options: optionsOf(ctrl) });
    });
  }
  if (!buttons.length) {
    buttons = [...element.querySelectorAll('button, a.ui-button, input[type="submit"], input[type="button"]')]
      .map((b) => clean(b) || (b.getAttribute('value') || '').trim() || (b.getAttribute('aria-label') || '').trim())
      .filter(Boolean);
  }
  const submitLabel = buttons[0] || '';
  const resetLabel = buttons.find((b, i) => i > 0 && /clear|reset/i.test(b)) || '';

  // intro: the heading above the search and the "Filter By:" caption
  const heading = element.querySelector('h1, h2, h3, h4');
  if (heading && clean(heading)) {
    const h = document.createElement('h3');
    h.textContent = clean(heading);
    introNodes.unshift(h);
  }
  const caption = element.querySelector('strong');
  if (caption && clean(caption) && !caption.closest('button, label')) {
    const p = document.createElement('p');
    p.textContent = clean(caption);
    introNodes.push(p);
  }
  if (!fields.length && !introNodes.length && !buttons.length) return;

  const textCell = (name, value) => {
    const frag = document.createDocumentFragment();
    if (value) {
      frag.appendChild(document.createComment(` field:${name} `));
      frag.appendChild(document.createTextNode(value));
    }
    return frag;
  };
  const cells = [];
  const intro = document.createDocumentFragment();
  if (introNodes.length) {
    intro.appendChild(document.createComment(' field:text '));
    introNodes.forEach((n) => intro.appendChild(n));
  }
  cells.push([intro]);
  cells.push([textCell('submitLabel', submitLabel)]);
  cells.push([textCell('resetLabel', resetLabel)]);
  fields.forEach(({ label, kind, options }) => {
    cells.push([textCell('label', label), textCell('kind', kind), textCell('options', options), document.createDocumentFragment()]);
  });

  const name = variant ? `forms-finder (${variant})` : 'forms-finder';
  element.replaceWith(WebImporter.Blocks.createBlock(document, { name, cells }));
}
