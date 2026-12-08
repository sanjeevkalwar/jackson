/*
 * Accordion Toggle Block
 * A full-width toggle button (or a stack of them) that reveals content.
 * Item rows: [label | body]. A row without a body renders as a plain toggle label.
 */

import { moveInstrumentation } from '../../scripts/scripts.js';

let idCounter = 0;

export default function decorate(block) {
  [...block.children].forEach((row) => {
    const [label, body] = row.children;
    idCounter += 1;
    const bodyId = `accordion-toggle-body-${idCounter}`;

    const item = document.createElement('div');
    moveInstrumentation(row, item);
    item.className = 'accordion-toggle-item';

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'accordion-toggle-item-label';
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-controls', bodyId);
    const text = document.createElement('span');
    text.className = 'accordion-toggle-item-title';
    if (label) {
      // unwrap a single authored paragraph so the button holds phrasing content only
      const only = label.children.length === 1 && label.firstElementChild.tagName === 'P'
        && label.textContent.trim() === label.firstElementChild.textContent.trim();
      text.append(...(only ? label.firstElementChild : label).childNodes);
    }
    button.append(text);

    const content = body || document.createElement('div');
    content.className = 'accordion-toggle-item-body';
    content.id = bodyId;
    content.hidden = true;

    const head = document.createElement('div');
    head.className = 'accordion-toggle-item-head';
    head.append(button);

    item.append(head, content);
    row.replaceWith(item);
  });

  block.addEventListener('click', (e) => {
    const button = e.target.closest('.accordion-toggle-item-label');
    if (!button || !block.contains(button)) return;
    const expanded = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!expanded));
    const content = block.querySelector(`#${button.getAttribute('aria-controls')}`);
    if (content) content.hidden = expanded;
    button.closest('.accordion-toggle-item').classList.toggle('is-open', !expanded);
  });
}
