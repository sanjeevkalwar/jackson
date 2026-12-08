import { moveInstrumentation } from '../../scripts/scripts.js';

function toSlug(text) {
  return text.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

let instance = 0;

/**
 * Integration type filter: a "Deselect all" toggle plus one checkbox per type.
 * Rows: optional first single-cell row = toggle label; then [label] [count] rows.
 * Dispatches a bubbling `integration-filter:change` event with the selected values.
 * @param {Element} block The block element
 */
export default function decorate(block) {
  instance += 1;
  const rows = [...block.children];
  let toggleLabel = 'Deselect all';
  if (rows.length && rows[0].children.length === 1) {
    const text = rows[0].textContent.trim();
    if (text) toggleLabel = text;
    rows.shift();
  }

  const fieldset = document.createElement('fieldset');
  fieldset.className = 'integration-filter-options';
  fieldset.setAttribute('aria-label', 'Filter by integration type');

  const list = document.createElement('ul');
  list.className = 'integration-filter-list';
  const boxes = [];

  rows.forEach((row, i) => {
    const [labelCell, countCell] = [...row.children];
    const label = labelCell?.textContent.trim();
    if (!label) return;
    const count = countCell?.textContent.trim();
    const id = `integration-filter-${instance}-${i}`;

    const li = document.createElement('li');
    li.className = `integration-filter-item integration-filter-item-${(i % 3) + 1}`;
    moveInstrumentation(row, li);

    const input = document.createElement('input');
    input.type = 'checkbox';
    input.id = id;
    input.value = toSlug(label);
    input.checked = true;

    const lbl = document.createElement('label');
    lbl.htmlFor = id;
    lbl.append(label);
    if (count) {
      const c = document.createElement('span');
      c.className = 'integration-filter-count';
      c.textContent = /^\(.*\)$/.test(count) ? count : `(${count})`;
      lbl.append(' ', c);
    }

    li.append(input, lbl);
    list.append(li);
    boxes.push(input);
  });
  fieldset.append(list);

  const toggleWrap = document.createElement('div');
  toggleWrap.className = 'integration-filter-toggle';
  const toggle = document.createElement('input');
  toggle.type = 'checkbox';
  toggle.id = `integration-filter-${instance}-all`;
  toggle.checked = true;
  const toggleLbl = document.createElement('label');
  toggleLbl.htmlFor = toggle.id;
  const toggleText = document.createElement('span');
  toggleText.className = 'integration-filter-toggle-text';
  toggleText.textContent = toggleLabel;
  toggleLbl.append(toggleText);
  toggleWrap.append(toggle, toggleLbl);

  const emit = () => {
    block.dispatchEvent(new CustomEvent('integration-filter:change', {
      bubbles: true,
      detail: { selected: boxes.filter((b) => b.checked).map((b) => b.value) },
    }));
  };

  toggle.addEventListener('change', () => {
    boxes.forEach((b) => { b.checked = toggle.checked; });
    emit();
  });
  boxes.forEach((b) => b.addEventListener('change', () => {
    toggle.checked = boxes.every((x) => x.checked);
    emit();
  }));

  block.replaceChildren(toggleWrap, fieldset);
}
