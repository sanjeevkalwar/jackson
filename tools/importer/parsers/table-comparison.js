/* eslint-disable */
/* global WebImporter */

/**
 * Parser for table-comparison.
 * Source: div.table.v3 / div.table.v4 > .content-area > div > table
 * The source uses rowspan/colspan; block rows are a flat grid, so:
 *   - rowspan: following rows get an empty cell in that column (the block's JS turns an
 *     empty first cell into a rowspan of the row header above)
 *   - colspan: the cell is followed by empty cells (the block's JS drops trailing empty
 *     cells and spans the last one across the rest)
 * Fully empty rows are dropped. All rows are padded to the same width (max 12, per model).
 * A table without a header row (no <th>, first row not bold-only) gets option "dark" (key/value).
 * Model rows: table-comparison-col-N: column1text .. columnNtext (richtext)
 */
const MAX_COLS = 12;

function isEmptyCell(cell) {
  if (!cell) return true;
  const text = cell.textContent.replace(/\u00a0/g, ' ').trim();
  return !text && !cell.querySelector('img, picture, a[href]');
}

// A table has a header row when its first non-empty row uses <th> cells or bold-only cells;
// otherwise it is a key/value list (block option "dark": no header row, first column = row headers).
function hasHeaderRow(rows) {
  const first = rows.find((tr) => tr.textContent.replace(/\u00a0/g, ' ').trim());
  if (!first) return true;
  if (first.closest('thead') || first.querySelector('th')) return true;
  const cells = [...first.children].filter((c) => c.textContent.replace(/\u00a0/g, ' ').trim());
  const norm = (s) => s.replace(/\s+/g, ' ').trim();
  return cells.length > 0 && cells.every((c) => {
    const bold = [...c.querySelectorAll('b, strong')].map((b) => b.textContent).join(' ');
    return norm(bold) === norm(c.textContent);
  });
}

export default function parse(element, { document }) {
  const table = element.querySelector('table');
  const cells = [];
  const keyValue = table ? !hasHeaderRow(Array.from(table.rows)) : false;

  if (table) {
    const srcRows = Array.from(table.rows);
    // build grid with span expansion
    const grid = [];
    const pending = {}; // col -> remaining rowspan count
    srcRows.forEach((tr) => {
      const row = [];
      let col = 0;
      const placeSpans = () => {
        while (pending[col] > 0) {
          row[col] = null;
          pending[col] -= 1;
          col += 1;
        }
      };
      Array.from(tr.cells).forEach((td) => {
        placeSpans();
        row[col] = td;
        const rs = parseInt(td.getAttribute('rowspan') || '1', 10) || 1;
        const cs = parseInt(td.getAttribute('colspan') || '1', 10) || 1;
        if (rs > 1) pending[col] = rs - 1;
        col += 1;
        for (let k = 1; k < cs; k += 1) {
          row[col] = null;
          if (rs > 1) pending[col] = rs - 1;
          col += 1;
        }
      });
      placeSpans();
      grid.push(row);
    });

    // UI chrome inside cells: CSS sprites / widget icons are not content
    table.querySelectorAll('img').forEach((img) => {
      if (/sprite|ui-icons|javax\.faces\.resource/i.test(img.getAttribute('src') || '')) img.remove();
    });
    // empty icon elements get their CSS sprite turned into an <img> later: drop them now
    [...table.querySelectorAll('[class]')].filter((el) => /icon|sprite/i.test(el.getAttribute('class'))).forEach((el) => {
      if (!el.textContent.replace(/\u00a0/g, ' ').trim() && !el.querySelector('img[src]:not([src*="sprite"])')) el.remove();
    });
    table.querySelectorAll('a').forEach((a) => {
      if (!a.textContent.replace(/\u00a0/g, ' ').trim() && !a.querySelector('img')) a.remove();
    });
    // a column empty in every body row (row-selection checkboxes, icon-only actions) is dropped:
    // the block would read an empty first cell as a row-span
    const bodyRows = grid.filter((r, i) => i > 0 || !hasHeaderRow(srcRows));
    const fullWidth = Math.max(1, ...grid.map((r) => r.length));
    const dropCols = new Set();
    if (bodyRows.length > 1) {
      for (let c = 0; c < fullWidth; c += 1) {
        const owners = bodyRows.map((r) => r[c]);
        // a spanned cell (null) belongs to another column: keep those columns
        if (owners.every((td) => td !== null && isEmptyCell(td))) dropCols.add(c);
      }
    }
    if (dropCols.size && dropCols.size < fullWidth) {
      grid.forEach((row, ri) => { grid[ri] = row.filter((_, c) => !dropCols.has(c)); });
    }
    const width = Math.min(MAX_COLS, Math.max(1, ...grid.map((r) => r.length)));

    grid.forEach((row) => {
      if (row.every((c) => isEmptyCell(c))) return;
      const out = [];
      for (let c = 0; c < width; c += 1) {
        const td = row[c];
        const frag = document.createDocumentFragment();
        if (td && !isEmptyCell(td)) {
          frag.appendChild(document.createComment(` field:column${c + 1}text `));
          // drop empty spacer paragraphs
          td.querySelectorAll('p').forEach((p) => {
            if (!p.textContent.replace(/\u00a0/g, ' ').trim() && !p.querySelector('img, a')) p.remove();
          });
          const wrap = document.createElement('div');
          wrap.append(...td.childNodes);
          // trim leading/trailing line breaks and whitespace-only text
          const trimEdge = (pick) => {
            let n = pick();
            while (n && ((n.nodeType === 3 && !n.textContent.replace(/\u00a0/g, ' ').trim())
              || (n.nodeType === 1 && n.tagName === 'BR'))) {
              n.remove();
              n = pick();
            }
          };
          trimEdge(() => wrap.firstChild);
          trimEdge(() => wrap.lastChild);
          if (td.tagName === 'TH' && !wrap.querySelector('b, strong, h1, h2, h3, h4, h5, h6')) {
            const strong = document.createElement('strong');
            strong.append(...wrap.childNodes);
            wrap.append(strong);
          }
          frag.append(...wrap.childNodes);
        }
        out.push(frag);
      }
      cells.push(out);
    });
  }

  // div.table.v4 (document index lists such as fund literature): grey header, striped rows
  const striped = !keyValue && Boolean(element.closest('div.table.v4') || element.querySelector('div.table.v4'));
  const name = keyValue ? 'table-comparison (dark)' : `table-comparison${striped ? ' (striped)' : ''}`;
  const block = WebImporter.Blocks.createBlock(document, { name, cells });
  // the instance can be a wider container (article body: image, text, then the table); only the
  // table becomes the block, the content around it stays as page content
  let target = element;
  if (table && table !== element) {
    const rest = element.cloneNode(true);
    const own = rest.querySelector('table');
    if (own) own.remove();
    if (rest.textContent.replace(/\u00a0/g, ' ').trim() || rest.querySelector('img, picture, video, iframe')) {
      target = table;
      // keep the wrapper chain's other content: replace the table's own wrapper only when it holds nothing else
      let node = table;
      while (node.parentElement && node.parentElement !== element
        && node.parentElement.children.length === 1) node = node.parentElement;
      target = node;
    }
  }
  target.replaceWith(block);
}
