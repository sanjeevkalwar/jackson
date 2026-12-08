/* eslint-disable */
/* global WebImporter */

/**
 * Parser for contact-form.
 * Source shapes:
 *  - alt: div.background-container > ... .comparison-highlight-layout
 *      .main-content .subpage-header-block (h2 + .description p) and
 *      .secondary-content .marketo-form form.mktoForm (inputs / textarea / select, button.mktoButton)
 *  - default (no form markup cached): .main-content accordion items + .secondary-content image;
 *      the content is kept as intro rich text so nothing is lost.
 * Model (blocks/contact-form/_contact-form.json):
 *   block fields  -> rows: [text], [submitLabel], [resetLabel]
 *   contact-form-field items -> rows: [label, kind, options, help]
 */
export default function parse(element, { document }) {
  const form = element.querySelector('form');
  const variant = form ? 'alt' : null;

  const cells = [];

  // ---- Row 1: intro text (richtext) ----
  const introNodes = [];
  // FP site: flexible-content-area (title + description) beside a contact-form (description + form)
  const header = element.querySelector('.main-content .subpage-header-block, .subpage-header-block');
  // FP site: one or more flexible-content-area columns (title, description, links) beside / instead of a form
  const flexAreas = header ? [] : [...element.querySelectorAll('.flexible-content-area__content')];
  const isBlank = (n) => !n.textContent.replace(/\u00a0/g, ' ').trim();
  if (header) {
    const t = header.querySelector('.title h1, .title h2, .title h3, h2, h3, h4');
    if (t && t.textContent.trim()) {
      const h = document.createElement(t.tagName.toLowerCase());
      h.textContent = t.textContent.trim();
      introNodes.push(h);
    }
    header.querySelectorAll('.description p').forEach((p) => {
      if (isBlank(p)) return;
      p.removeAttribute('style');
      introNodes.push(p);
    });
  } else if (flexAreas.length) {
    flexAreas.forEach((area) => {
      const t = area.querySelector('h1, h2, h3, h4, .flexible-content-area__title');
      if (t && !isBlank(t)) {
        const h = document.createElement(/^H[1-6]$/.test(t.tagName) ? t.tagName.toLowerCase() : 'h3');
        h.textContent = t.textContent.replace(/\s+/g, ' ').trim();
        introNodes.push(h);
      }
      area.querySelectorAll('.flexible-content-area__description > p, .flexible-content-area__description > ul, .flexible-content-area__description > ol').forEach((n) => {
        if (isBlank(n)) return;
        n.removeAttribute('style');
        introNodes.push(n);
      });
      area.querySelectorAll('.flexible-content-area__links a[href], .flexible-content-area__link a[href]').forEach((a) => {
        if (isBlank(a)) return;
        const p = document.createElement('p');
        const link = document.createElement('a');
        link.setAttribute('href', a.getAttribute('href'));
        link.textContent = a.textContent.replace(/\s+/g, ' ').trim();
        p.appendChild(link);
        introNodes.push(p);
      });
    });
  }
  // the form's own description (required-fields note, privacy link)
  element.querySelectorAll('.contact-form__description p').forEach((p) => {
    if (isBlank(p) || introNodes.includes(p)) return;
    p.removeAttribute('style');
    introNodes.push(p);
  });
  if (!header && !flexAreas.length) {
    // Fallback shape: accordion items (title + description + CTA) and a side image
    element.querySelectorAll('.accordion-item').forEach((item) => {
      const btn = item.querySelector('.accordion-title button, .accordion-title');
      if (btn && btn.textContent.trim()) {
        const h = document.createElement('h3');
        h.textContent = btn.textContent.trim();
        introNodes.push(h);
      }
      item.querySelectorAll('.accordion-description .description p').forEach((p) => {
        if (!p.textContent.replace(/ /g, ' ').trim()) return;
        p.innerHTML = p.innerHTML.replace(/<br\s*\/?>\s*(&nbsp;| )?\s*$/i, '').trim();
        introNodes.push(p);
      });
      item.querySelectorAll('.accordion-description .cta-arrow-button-wrapper a').forEach((a) => {
        const p = document.createElement('p');
        const link = document.createElement('a');
        link.href = a.getAttribute('href');
        link.textContent = a.textContent.trim();
        p.appendChild(link);
        introNodes.push(p);
      });
    });
    const img = element.querySelector('.secondary-content .image img');
    if (img && img.getAttribute('src')) {
      const p = document.createElement('p');
      p.appendChild(img);
      introNodes.push(p);
    }
  }
  const introFrag = document.createDocumentFragment();
  if (introNodes.length) {
    introFrag.appendChild(document.createComment(' field:text '));
    introNodes.forEach((n) => introFrag.appendChild(n));
  }
  cells.push([introFrag]);

  // ---- Row 2: submit label, Row 3: reset label ----
  const submitBtn = form && form.querySelector('button[type="submit"], .mktoButton, input[type="submit"]');
  const submitText = submitBtn ? (submitBtn.textContent.trim() || submitBtn.getAttribute('value') || '') : '';
  const submitFrag = document.createDocumentFragment();
  if (submitText) {
    submitFrag.appendChild(document.createComment(' field:submitLabel '));
    submitFrag.appendChild(document.createTextNode(submitText));
  }
  cells.push([submitFrag]);

  const resetBtn = form && form.querySelector('button[type="reset"], input[type="reset"]');
  const resetText = resetBtn ? (resetBtn.textContent.trim() || resetBtn.getAttribute('value') || '') : '';
  const resetFrag = document.createDocumentFragment();
  if (resetText) {
    resetFrag.appendChild(document.createComment(' field:resetLabel '));
    resetFrag.appendChild(document.createTextNode(resetText));
  }
  cells.push([resetFrag]);

  // ---- Field item rows ----
  const textCell = (name, value) => {
    const frag = document.createDocumentFragment();
    if (value) {
      frag.appendChild(document.createComment(` field:${name} `));
      frag.appendChild(document.createTextNode(value));
    }
    return frag;
  };

  if (form) {
    const seenGroups = new Set();
    form.querySelectorAll('input, textarea, select').forEach((ctrl) => {
      const type = (ctrl.getAttribute('type') || '').toLowerCase();
      const name = ctrl.getAttribute('name') || '';
      if (['hidden', 'submit', 'reset', 'button', 'image'].includes(type)) return;
      if (ctrl.closest('.g-recaptcha, .grecaptcha-badge') || /recaptcha/i.test(name)) return;

      let kind = 'text';
      if (ctrl.tagName === 'TEXTAREA') kind = 'textarea';
      else if (ctrl.tagName === 'SELECT') kind = 'select';
      else if (['email', 'tel', 'number', 'date', 'radio', 'checkbox'].includes(type)) kind = type;

      if ((kind === 'radio' || kind === 'checkbox') && name) {
        if (seenGroups.has(name)) return;
        seenGroups.add(name);
      }

      const id = ctrl.getAttribute('id');
      const lbl = id ? form.querySelector(`label[for="${id}"]`) : null;
      const lblText = lbl ? lbl.textContent.replace(/\*/g, '').trim() : '';
      const label = lblText || (ctrl.getAttribute('placeholder') || '').trim()
        || (ctrl.getAttribute('aria-label') || '').trim() || name;
      if (!label) return;

      let options = '';
      if (kind === 'select') {
        options = [...ctrl.querySelectorAll('option')]
          .filter((o) => o.getAttribute('value'))
          .map((o) => o.textContent.trim()).filter(Boolean).join(', ');
      } else if ((kind === 'radio' || kind === 'checkbox') && name) {
        options = [...form.querySelectorAll(`input[name="${name}"]`)].map((r) => {
          const rl = r.id ? form.querySelector(`label[for="${r.id}"]`) : null;
          return (rl ? rl.textContent : r.getAttribute('value') || '').replace(/\*/g, '').trim();
        }).filter(Boolean).join(', ');
      }

      const instr = id ? form.querySelector(`#Instruct${id}`) : null;
      const help = instr ? instr.textContent.trim() : '';

      cells.push([
        textCell('label', label),
        textCell('kind', kind),
        textCell('options', options),
        textCell('help', help),
      ]);
    });
  }

  const name = variant ? `contact-form (${variant})` : 'contact-form';
  const block = WebImporter.Blocks.createBlock(document, { name, cells });
  element.replaceWith(block);
}
