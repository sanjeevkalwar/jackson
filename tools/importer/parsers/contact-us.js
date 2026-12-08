/* eslint-disable */
/* global WebImporter */

/**
 * Parser for contact-us.
 * Source shapes (contact-us.html):
 *  - div.contact-reason > div[role=radiogroup]  -> one radio field ("I am a" / "I need to report a")
 *      variant class: contact_radio_0 / first child -> dark-red, others -> dark
 *  - div.two-column -> .contact-form (h3 + description, form fields, Send button)
 *      + .contact-details (Call / Mail / Fax / Reassure directory sections)
 * Model (blocks/contact-us/_contact-us.json):
 *   block fields -> rows: [text], [details], [submitLabel]
 *   contact-us-field items -> rows: [label, kind, options, help]
 * Elements marked .hidden in the source (conditional fields / alternate directories) are skipped.
 */
export default function parse(element, { document }) {
  const clean = (s) => (s || '').replace(/ /g, ' ').replace(/\s+/g, ' ').trim();
  const isHidden = (el) => !!(el && el.closest && el.closest('.hidden'));
  // strip attributes / layout wrappers from inline content, keep b/i/sup/br/a
  const inlineHtml = (el) => {
    const c = el.cloneNode(true);
    c.querySelectorAll('*').forEach((n) => {
      [...n.attributes].forEach((attr) => { if (!['href'].includes(attr.name)) n.removeAttribute(attr.name); });
    });
    c.querySelectorAll('p').forEach((p) => {
      p.replaceWith(...p.childNodes);
    });
    return c.innerHTML.replace(/&nbsp;/g, ' ').replace(/(<br>\s*)+$/i, '').trim();
  };
  const withHint = (name, nodes) => {
    const frag = document.createDocumentFragment();
    const list = nodes.filter(Boolean);
    if (list.length) {
      frag.appendChild(document.createComment(` field:${name} `));
      list.forEach((n) => frag.appendChild(n));
    }
    return frag;
  };
  const textCell = (name, value) => (value
    ? withHint(name, [document.createTextNode(value)])
    : document.createDocumentFragment());

  const cells = [];
  const fieldRows = [];
  const introNodes = [];
  const detailNodes = [];
  let submitLabel = '';
  let variant = null;

  const radioGroup = element.matches('[role="radiogroup"]')
    ? element
    : element.querySelector('[role="radiogroup"]');
  const formRoot = element.querySelector('.contact-form');

  if (radioGroup && !formRoot) {
    // ---- contact reason radio group ----
    const labelledBy = radioGroup.getAttribute('aria-labelledby') || '';
    const parent = element.parentElement;
    const index = parent && parent.classList.contains('contact-reason')
      ? [...parent.children].indexOf(element)
      : parseInt((labelledBy.match(/(\d+)$/) || [])[1] || '0', 10);
    variant = index === 0 ? 'dark-red' : 'dark';
    const heading = radioGroup.querySelector('.row-heading');
    const options = [...radioGroup.querySelectorAll('input[type="radio"]')]
      .map((input) => clean((input.closest('label') || input).textContent) || input.value)
      .filter(Boolean);
    fieldRows.push([clean(heading && heading.textContent), 'radio', options.join(', '), '']);
  }

  if (formRoot) {
    // ---- intro ----
    const h = formRoot.querySelector('h1, h2, h3');
    if (h && clean(h.textContent)) {
      const nh = document.createElement(h.tagName.toLowerCase());
      nh.innerHTML = inlineHtml(h);
      introNodes.push(nh);
    }
    formRoot.querySelectorAll('.description p, .contact-form__description p').forEach((p) => {
      if (!clean(p.textContent)) return;
      const np = document.createElement('p');
      np.innerHTML = inlineHtml(p);
      introNodes.push(np);
    });

    // ---- fields (document order) ----
    formRoot.querySelectorAll('form .field').forEach((field) => {
      if (isHidden(field)) return;
      const control = field.querySelector('input:not([type="hidden"]), select, textarea');
      if (!control || field.querySelector('#recaptcha, iframe')) return;
      const labelEl = field.querySelector('label');
      const label = clean(labelEl && labelEl.textContent);
      if (!label) return;
      let kind = 'text';
      let options = '';
      if (control.tagName === 'SELECT') {
        kind = 'select';
        options = [...control.querySelectorAll('option')]
          .map((o) => clean(o.textContent))
          .filter(Boolean)
          .join(', ');
      } else if (control.tagName === 'TEXTAREA') {
        kind = 'textarea';
      } else {
        const t = (control.getAttribute('type') || 'text').toLowerCase();
        kind = ['text', 'email', 'tel', 'number', 'date', 'radio', 'checkbox'].includes(t) ? t : 'text';
      }
      const helpEl = field.querySelector('.cmp-form-text__help-block, .help-block');
      const help = helpEl
        ? clean(helpEl.innerHTML.replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, ' ')
          .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&'))
        : '';
      fieldRows.push([label, kind, options, help]);
    });

    const submit = formRoot.querySelector('button[type="submit" i], .send button, input[type="submit"]');
    submitLabel = submit ? clean(submit.textContent || submit.getAttribute('value')) : '';
  }

  // ---- contact directory ----
  element.querySelectorAll('.contact-details .contact-detail').forEach((section) => {
    if (section.classList.contains('hidden')) return;
    const h3 = section.querySelector('header h3');
    if (h3 && clean(h3.textContent)) {
      const nh = document.createElement('h3');
      nh.textContent = clean(h3.textContent);
      detailNodes.push(nh);
    }
    const parsys = section.querySelector('.parsys') || section;
    [...parsys.children].forEach((child) => {
      if (child.classList.contains('header')) {
        const t = child.querySelector('.title h1, .title h2, .title h3, .title h4, .title h5, .title');
        if (t && clean(t.textContent)) {
          const nh = document.createElement('h4');
          nh.textContent = clean(t.textContent);
          detailNodes.push(nh);
        }
      } else if (child.classList.contains('table')) {
        child.querySelectorAll('tr').forEach((tr) => {
          const tds = [...tr.querySelectorAll('td')].filter((td) => clean(td.textContent));
          if (!tds.length) return;
          const first = tds[0];
          const firstIsLabel = tds.length > 1 && first.children.length === 1
            && first.firstElementChild.tagName === 'B'
            && clean(first.textContent) === clean(first.firstElementChild.textContent);
          if (firstIsLabel) {
            // phone/fax number + description: one paragraph
            const p = document.createElement('p');
            p.innerHTML = `${inlineHtml(first)}<br>${tds.slice(1).map(inlineHtml).join('<br>')}`;
            detailNodes.push(p);
          } else {
            tds.forEach((td) => {
              const p = document.createElement('p');
              p.innerHTML = inlineHtml(td);
              detailNodes.push(p);
            });
          }
        });
      } else if (clean(child.textContent)) {
        child.querySelectorAll('p').forEach((p) => {
          if (!clean(p.textContent)) return;
          const np = document.createElement('p');
          np.innerHTML = inlineHtml(p);
          detailNodes.push(np);
        });
      }
    });
  });

  // ---- block rows (model order) ----
  cells.push([withHint('text', introNodes)]);
  cells.push([withHint('details', detailNodes)]);
  cells.push([textCell('submitLabel', submitLabel)]);

  // ---- field item rows ----
  fieldRows.forEach(([label, kind, options, help]) => {
    cells.push([
      textCell('label', label),
      textCell('kind', kind),
      textCell('options', options),
      textCell('help', help),
    ]);
  });

  const name = variant ? `contact-us (${variant})` : 'contact-us';
  const block = WebImporter.Blocks.createBlock(document, { name, cells });
  element.replaceWith(block);
}
