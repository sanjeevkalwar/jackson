/*
 * Table Comparison Block
 * Renders authored rows as an accessible table.
 * - Default: first row is the header row; first column cells are row headers.
 * - An empty first cell continues the row header above it (rowspan).
 * - A row with fewer cells than the widest row spans its last cell across the rest
 *   (e.g. a closing "Have questions? Call us" row).
 * - Option `dark`: no header row; first column cells are row headers (key/value style).
 * - Option `striped`: header row, plain first column (no row headers), alternate rows tinted.
 */

import { moveInstrumentation } from '../../scripts/scripts.js';

const isEmpty = (cell) => !cell || (!cell.textContent.trim() && !cell.querySelector('img, picture'));

// Universal Editor fills unused row fields with the model defaults ("Column7" .. "Column12"):
// a cell holding only its own column's default label is an empty cell.
const isPlaceholder = (cell, index) => !cell.querySelector('a, img, picture')
  && cell.textContent.trim() === `Column${index + 1}`;

export default function decorate(block) {
  const rows = [...block.children];
  rows.forEach((row) => [...row.children].forEach((cell, c) => {
    if (isPlaceholder(cell, c)) cell.textContent = '';
  }));
  const hasHeader = !block.classList.contains('dark');
  const rowHeaders = !block.classList.contains('striped');
  // widest row, ignoring trailing empty cells (Universal Editor renders every model column)
  const filled = (r) => {
    const cells = [...r.children];
    while (cells.length > 1 && isEmpty(cells[cells.length - 1])) cells.pop();
    return cells.length;
  };
  const width = Math.max(...rows.map(filled), 1);
  const table = document.createElement('table');
  const thead = document.createElement('thead');
  const tbody = document.createElement('tbody');
  let spanCell = null;

  rows.forEach((row, i) => {
    const tr = document.createElement('tr');
    moveInstrumentation(row, tr);
    const cells = [...row.children];
    const isHead = i === 0 && hasHeader;
    // drop trailing empty cells so short rows can span
    while (cells.length > 1 && isEmpty(cells[cells.length - 1])) cells.pop();

    cells.forEach((cell, c) => {
      if (rowHeaders && !isHead && c === 0 && cells.length > 1 && isEmpty(cell) && spanCell) {
        spanCell.rowSpan += 1;
        return;
      }
      const rowHeader = rowHeaders && !isHead && c === 0 && cells.length > 1;
      const td = document.createElement(isHead || rowHeader ? 'th' : 'td');
      if (isHead) td.scope = 'col';
      if (rowHeader) {
        td.scope = 'row';
        spanCell = td;
      }
      if (c === cells.length - 1 && cells.length < width) td.colSpan = width - cells.length + 1;
      moveInstrumentation(cell, td);
      td.append(...cell.childNodes);
      tr.append(td);
    });
    if (isHead) thead.append(tr);
    else tbody.append(tr);
  });

  if (thead.children.length) table.append(thead);
  table.append(tbody);
  // striped document lists (fund literature) open each document in a new tab, as on the source
  if (!rowHeaders) {
    tbody.querySelectorAll('a[href]').forEach((a) => {
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    });
  }
  block.replaceChildren(table);
}
