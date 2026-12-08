/* eslint-disable */
/* global WebImporter */

/**
 * Parser for account-form.
 * Source: div.form > form (AEM core form) with fieldset > legend groups,
 *   .cmp-form-text (input/textarea + label[for] + .cmp-form-text__help-block),
 *   .cmp-form-options (select / checkbox + label), .actions button[name=reset|submit].
 * Model (blocks/account-form/_account-form.json):
 *   block fields -> rows: [text], [submitLabel], [resetLabel]
 *   account-form-field items -> rows: [label, kind, options, help]
 */
export default function parse(element, { document }) {
  const form = element.querySelector('form') || element;
  const cells = [];

  const textCell = (name, value) => {
    const frag = document.createDocumentFragment();
    if (value) {
      frag.appendChild(document.createComment(` field:${name} `));
      frag.appendChild(document.createTextNode(value));
    }
    return frag;
  };

  // ---- Row 1: intro text (any heading/paragraph authored before the first fieldset) ----
  const introNodes = [];
  [...element.querySelectorAll('h1, h2, h3, h4, form > p, .form > p')].forEach((n) => {
    if (n.closest('fieldset, .field, .actions')) return;
    if (n.textContent.trim()) introNodes.push(n);
  });
  const introFrag = document.createDocumentFragment();
  if (introNodes.length) {
    introFrag.appendChild(document.createComment(' field:text '));
    introNodes.forEach((n) => introFrag.appendChild(n));
  }
  cells.push([introFrag]);

  // ---- Rows 2/3: submit + reset labels ----
  const buttons = [...form.querySelectorAll('button, input[type="submit"], input[type="reset"]')];
  const btnText = (b) => (b ? (b.textContent.trim() || b.getAttribute('value') || '').trim() : '');
  const isReset = (b) => /reset/i.test(b.getAttribute('name') || '') || /reset/i.test(b.getAttribute('type') || '')
    || !!b.closest('.reset');
  const resetBtn = buttons.find(isReset);
  // widget buttons (calendar triggers, sort icons) are not the form's submit
  const WIDGET = /datepicker|trigger|ui-icon/i;
  const isWidget = (b) => WIDGET.test(b.getAttribute('class') || '') || /^ui-button$/i.test(btnText(b));
  const submitBtn = buttons.find((b) => !isReset(b) && !isWidget(b)
    && (/submit/i.test(b.getAttribute('type') || '') || /primary/i.test(b.getAttribute('class') || '')))
    || buttons.find((b) => !isReset(b) && !isWidget(b));
  cells.push([textCell('submitLabel', btnText(submitBtn))]);
  cells.push([textCell('resetLabel', btnText(resetBtn))]);

  // ---- Field rows ----
  const seenGroups = new Set();
  form.querySelectorAll('input, textarea, select').forEach((ctrl) => {
    const type = (ctrl.getAttribute('type') || '').toLowerCase();
    const name = ctrl.getAttribute('name') || '';
    if (['hidden', 'submit', 'reset', 'button', 'image'].includes(type)) return;
    if (/recaptcha/i.test(name) || ctrl.closest('#recaptcha, .g-recaptcha')) return;

    let kind = 'text';
    if (ctrl.tagName === 'TEXTAREA') kind = 'textarea';
    else if (ctrl.tagName === 'SELECT') kind = 'select';
    else if (['email', 'tel', 'number', 'date', 'radio', 'checkbox'].includes(type)) kind = type;
    else if (/email/i.test(name)) kind = 'email';
    else if (/phone/i.test(name) && !/extension/i.test(name)) kind = 'tel';

    if ((kind === 'radio' || kind === 'checkbox') && name) {
      if (seenGroups.has(name)) return;
      seenGroups.add(name);
    }

    const id = ctrl.getAttribute('id');
    const lbl = id ? form.querySelector(`label[for="${id}"]`) : null;
    // radio / checkbox groups: the group's legend or heading, not the first option's label
    const isGroup = kind === 'radio'
      || (kind === 'checkbox' && name && form.querySelectorAll(`input[name="${name}"]`).length > 1);
    const groupLabel = () => {
      if (!isGroup) return '';
      const set = ctrl.closest('fieldset');
      const legend = set && set.querySelector('legend');
      if (legend && legend.textContent.trim()) return legend.textContent;
      const box = ctrl.closest('.row, .form-group, .field, div');
      const head = box && box.parentElement
        && box.parentElement.querySelector('.row-heading, .ui-outputlabel, h3, h4, strong');
      return head && !head.contains(ctrl) ? head.textContent : '';
    };
    // a label next to the control (PrimeFaces output labels without for=)
    const nearLabel = () => {
      const box = ctrl.closest('li, .form-group, .field, td, div');
      const l = box && box.querySelector('label.ui-outputlabel, label:not([for]), .label');
      return l && !l.contains(ctrl) ? l.textContent : '';
    };
    const tidy = (t) => (t || '').replace(/\*/g, '').replace(/\s+/g, ' ').replace(/:$/, '').trim();
    const label = tidy(groupLabel())
      || tidy(lbl ? lbl.textContent : '')
      || tidy(ctrl.getAttribute('placeholder'))
      || tidy(ctrl.getAttribute('aria-label'))
      || tidy(nearLabel())
      || name;
    if (!label) return;

    let options = '';
    if (kind === 'select') {
      options = [...ctrl.querySelectorAll('option')]
        .filter((o) => o.getAttribute('value') && !o.hasAttribute('disabled'))
        .map((o) => o.textContent.trim()).filter(Boolean).join(', ');
    } else if ((kind === 'radio' || kind === 'checkbox') && name) {
      const group = [...form.querySelectorAll(`input[name="${name}"]`)];
      if (group.length > 1) {
        options = group.map((r) => {
          const rl = r.id ? form.querySelector(`label[for="${r.id}"]`) : null;
          return (rl ? rl.textContent : r.getAttribute('value') || '').trim();
        }).filter(Boolean).join(', ');
      }
    }

    const fieldWrap = ctrl.closest('.field, .cmp-form-text, .cmp-form-options');
    const helpEl = fieldWrap ? fieldWrap.querySelector('.cmp-form-text__help-block, .help-block') : null;
    const help = helpEl ? helpEl.textContent.replace(/\s+/g, ' ').trim() : '';

    cells.push([
      textCell('label', label),
      textCell('kind', kind),
      textCell('options', options),
      textCell('help', help),
    ]);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'account-form', cells });
  element.replaceWith(block);
}
