/**
 * Expense Calculator block — static, author-friendly shell of the retirement
 * expense calculator. The calculation engine is not rebuilt; authors enter the
 * values to show and can link to the live tool.
 *
 * Content contract (rows):
 * - Single-cell rows, in order: intro (rich text: heading / text), link (CTA).
 * - Multi-cell rows (one per item): icon image | label | value | note (rich text).
 *
 * Options: `red` renders the items as a step indicator (first step active),
 * `red-2` renders a banner with the intro heading and inline label/value pairs.
 */
import { createOptimizedPicture } from '../../scripts/aem.js';

function cellHasContent(cell) {
  return !!cell && (cell.textContent.trim() !== '' || !!cell.querySelector('picture, img'));
}

export default function decorate(block) {
  const rows = [...block.children];
  const singles = rows.filter((row) => row.children.length < 2);
  const itemRows = rows.filter((row) => row.children.length >= 2
    && [...row.children].some(cellHasContent));
  const [introRow, linkRow] = singles;

  const children = [];
  if (cellHasContent(introRow) || cellHasContent(linkRow)) {
    const intro = document.createElement('div');
    intro.className = 'expense-calculator-intro';
    if (cellHasContent(introRow)) {
      intro.append(...(introRow.firstElementChild || introRow).childNodes);
    }
    if (cellHasContent(linkRow)) {
      const cta = document.createElement('p');
      cta.className = 'expense-calculator-cta button-container';
      const link = linkRow.querySelector('a');
      if (link) {
        link.classList.add('button');
        cta.append(link);
      } else {
        cta.append(...(linkRow.firstElementChild || linkRow).childNodes);
      }
      intro.append(cta);
    }
    children.push(intro);
  }

  if (itemRows.length) {
    const list = document.createElement('ol');
    list.className = 'expense-calculator-items';
    itemRows.forEach((row, i) => {
      const [iconCell, labelCell, valueCell, noteCell] = [...row.children];
      const li = document.createElement('li');
      li.className = 'expense-calculator-item';
      if (i === 0 && block.classList.contains('red')) {
        li.classList.add('active');
        li.setAttribute('aria-current', 'step');
      }
      [
        ['icon', iconCell],
        ['label', labelCell],
        ['value', valueCell],
        ['note', noteCell],
      ].forEach(([name, cell]) => {
        if (!cellHasContent(cell)) return;
        const part = document.createElement('div');
        part.className = `expense-calculator-item-${name}`;
        part.append(...cell.childNodes);
        li.append(part);
      });
      list.append(li);
    });
    children.push(list);
  }

  block.replaceChildren(...children);

  block.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '200' }]));
  });
}
