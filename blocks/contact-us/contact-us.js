/**
 * Contact Us block — static, author-friendly form shell.
 *
 * Content contract (rows):
 * - Single-cell rows, in order: form intro (rich text), contact details (rich text,
 *   e.g. Call / Mail / Fax headings and tables), submit label, optional reset label
 *   (reset label is not exposed in the UE model; it applies to plain authored content only).
 * - Multi-cell rows (one per field): label | kind | options | help text.
 *   kind: text, email, tel, number, date, textarea, select, radio, checkbox (default text).
 *   options: comma or newline separated values (select / radio / checkbox).
 *
 * Submission is not wired to a back end: submit is intercepted and an
 * `contact-us:submit` event carrying the form data is dispatched on the block.
 */

const INPUT_KINDS = ['text', 'email', 'tel', 'number', 'date'];

function cellText(cell) {
  return cell ? cell.textContent.trim() : '';
}

function parseOptions(value) {
  return value.split(/[\n,]/).map((o) => o.trim()).filter(Boolean);
}

function buildField(row, index, prefix) {
  const [labelCell, kindCell, optionsCell, helpCell] = [...row.children];
  const label = cellText(labelCell);
  const kind = (cellText(kindCell) || 'text').toLowerCase();
  const options = parseOptions(cellText(optionsCell));
  const help = cellText(helpCell);
  const id = `${prefix}-${index}`;
  const name = label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || id;

  const wrapper = document.createElement('div');
  wrapper.className = `form-field form-field-${kind}`;

  let control;
  if (kind === 'radio' || kind === 'checkbox') {
    control = document.createElement('fieldset');
    const legend = document.createElement('legend');
    legend.textContent = label;
    control.append(legend);
    (options.length ? options : [label]).forEach((opt, i) => {
      const optLabel = document.createElement('label');
      const input = document.createElement('input');
      input.type = kind;
      input.name = name;
      input.value = opt;
      input.id = `${id}-${i}`;
      optLabel.append(input, document.createTextNode(opt));
      control.append(optLabel);
    });
    wrapper.append(control);
  } else {
    const labelEl = document.createElement('label');
    labelEl.htmlFor = id;
    labelEl.textContent = label;
    if (kind === 'textarea') {
      control = document.createElement('textarea');
      control.placeholder = label;
    } else if (kind === 'select') {
      control = document.createElement('select');
      const placeholder = document.createElement('option');
      placeholder.value = '';
      placeholder.textContent = label;
      control.append(placeholder);
      options.forEach((opt) => {
        const option = document.createElement('option');
        option.value = opt;
        option.textContent = opt;
        control.append(option);
      });
    } else {
      control = document.createElement('input');
      control.type = INPUT_KINDS.includes(kind) ? kind : 'text';
      control.placeholder = label;
    }
    control.id = id;
    control.name = name;
    wrapper.append(labelEl, control);
  }

  if (help) {
    const helpEl = document.createElement('p');
    helpEl.className = 'form-field-help';
    helpEl.id = `${id}-help`;
    helpEl.textContent = help;
    control.setAttribute('aria-describedby', helpEl.id);
    wrapper.append(helpEl);
  }
  return wrapper;
}

/**
 * loads and decorates the block
 * @param {Element} block The block element
 */
export default function decorate(block) {
  const rows = [...block.children];
  const singles = rows.filter((row) => row.children.length < 2);
  const fieldRows = rows
    .filter((row) => row.children.length >= 2 && cellText(row.firstElementChild));
  const [introRow, detailsRow, submitRow, resetRow] = singles;
  const prefix = `contact-us-${Math.random().toString(36).slice(2, 8)}`;

  const intro = document.createElement('div');
  intro.className = 'contact-us-intro';
  if (introRow && introRow.textContent.trim()) {
    intro.append(...(introRow.firstElementChild || introRow).childNodes);
  }

  const form = document.createElement('form');
  form.className = 'contact-us-form';
  form.noValidate = true;
  fieldRows.forEach((row, i) => form.append(buildField(row, i, prefix)));

  const actions = document.createElement('div');
  actions.className = 'form-actions';
  const resetLabel = cellText(resetRow);
  if (resetLabel) {
    const reset = document.createElement('button');
    reset.type = 'reset';
    reset.className = 'button secondary';
    reset.textContent = resetLabel;
    actions.append(reset);
  }
  const submitLabel = cellText(submitRow);
  if (submitLabel) {
    const submit = document.createElement('button');
    submit.type = 'submit';
    submit.className = 'button';
    submit.textContent = submitLabel;
    actions.append(submit);
  }
  if (actions.children.length) form.append(actions);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    block.dispatchEvent(new CustomEvent('contact-us:submit', {
      detail: Object.fromEntries(new FormData(form).entries()),
      bubbles: true,
    }));
  });

  const main = document.createElement('div');
  main.className = 'contact-us-main';
  if (intro.childNodes.length) main.append(intro);
  main.append(form);

  const children = [main];
  if (detailsRow && detailsRow.textContent.trim()) {
    const details = document.createElement('div');
    details.className = 'contact-us-details';
    details.append(...(detailsRow.firstElementChild || detailsRow).childNodes);
    children.push(details);
  }
  block.replaceChildren(...children);
}
