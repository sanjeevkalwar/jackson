let instance = 0;

function parseOptions(text) {
  return text.split(/[,\n]/).map((t) => t.trim()).filter(Boolean);
}

/**
 * News filter: a heading with a "View by Year" select.
 * Rows: [heading] [select label] [comma-separated options, first = default].
 * Selecting an option updates `?year=` and dispatches a bubbling
 * `news-filter:change` event; no back-end query is made.
 * @param {Element} block The block element
 */
export default function decorate(block) {
  instance += 1;
  const rows = [...block.children];
  const headingRow = rows.find((r) => r.querySelector('h1, h2, h3, h4, h5, h6')) || rows[0];
  const rest = rows.filter((r) => r !== headingRow);
  const labelText = rest[0]?.textContent.trim() || 'View by Year';
  const listItems = rest[1]?.querySelectorAll('li');
  const options = listItems?.length
    ? [...listItems].map((li) => li.textContent.trim()).filter(Boolean)
    : parseOptions(rest[1]?.textContent || '');

  const header = document.createElement('div');
  header.className = 'news-filter-heading';
  const existing = headingRow?.querySelector('h1, h2, h3, h4, h5, h6');
  if (existing) {
    header.append(existing);
  } else if (headingRow?.textContent.trim()) {
    const h2 = document.createElement('h2');
    h2.textContent = headingRow.textContent.trim();
    header.append(h2);
  }

  const control = document.createElement('div');
  control.className = 'news-filter-control';
  const id = `news-filter-${instance}`;
  const select = document.createElement('select');
  select.id = id;
  select.name = 'year';
  const param = new URLSearchParams(window.location.search).get('year');
  options.forEach((opt) => {
    const o = document.createElement('option');
    o.value = opt;
    o.textContent = opt;
    if (param && param === opt) o.selected = true;
    select.append(o);
  });
  const label = document.createElement('label');
  label.htmlFor = id;
  label.textContent = labelText;
  control.append(select, label);

  select.addEventListener('change', () => {
    const url = new URL(window.location.href);
    url.searchParams.set('year', select.value);
    window.history.replaceState({}, '', url);
    block.dispatchEvent(new CustomEvent('news-filter:change', {
      bubbles: true,
      detail: { year: select.value },
    }));
  });

  block.replaceChildren(header, control);
  if (!options.length) control.hidden = true;
}
