/* eslint-disable */
/* global WebImporter */

/**
 * Jackson (www.jackson.com) sections transformer.
 *
 * payload.template.sections (page-templates.json) lists the page's top-level grid columns. Most of
 * them are site chrome (alert placeholder, profile toggle, masthead, footer, session dialogs, search
 * config) that the cleanup transformer removes in afterTransform; a break before those would only
 * leave empty sections. So:
 *   - a template section counts only when its element is (or wraps) an authored content root
 *     (grid column > section > div.content-wrapper with text or media); its style applies to that root;
 *   - template sections that resolve to chrome, empty or nested elements are skipped;
 *   - site rule: page text on a coloured band or in a box keeps its look through a section Style.
 *     Each direct child of a content root whose wrapper chain carries a non-white background
 *     (inline --bg-color / background-color / background, e.g. div.background-container >
 *     div.content-area > div.contents.bg-color) becomes its own section with style "bg-<hex>"
 *     (same convention as the template's "bg-dbcfc7"); adjacent bands of the same colour share one
 *     section, and the content between bands forms unstyled sections.
 *
 * beforeTransform (after block discovery, before parsing): inserts <hr> before every non-first
 * section, marking styled ones with data-excat-section-id / data-excat-section-style. A styled
 * first section gets a temporary marked <hr>.
 * afterTransform: walks the markers in reverse, adds a Section Metadata block at the end of each
 * styled section (before the next <hr> or at the end of its container), removes the marker
 * attributes and the first section's temporary <hr>.
 */

const ROOT_COLUMN_SELECTOR = 'div.root.responsivegrid > div.aem-Grid > div';
const CHROME_SELECTOR = 'div.masthead, footer, div.global-footer, div.toggle-container, div.session-timeout-panel, div.session-timeout-dialog__block';
const MAX_BAND_DEPTH = 5;

function safeQuery(root, selector) {
  try {
    return root.querySelector(selector);
  } catch (e) {
    return null;
  }
}

function safeQueryAll(root, selector) {
  try {
    return Array.from(root.querySelectorAll(selector));
  } catch (e) {
    return [];
  }
}

function hasAuthorableContent(el) {
  return Boolean(el.textContent.trim() || el.querySelector('img, picture, video, iframe, table'));
}

function contentWrapperOf(column) {
  return safeQuery(column, ':scope > section > div.content-wrapper') || null;
}

// Authored content roots: top-level grid columns holding section > div.content-wrapper with content.
function findContentRoots(document) {
  return safeQueryAll(document, ROOT_COLUMN_SELECTOR)
    .map((column) => ({ column, wrapper: contentWrapperOf(column) }))
    .filter(({ column, wrapper }) => wrapper
      && !column.matches(CHROME_SELECTOR)
      && !column.querySelector('div.masthead, div.global-footer')
      && hasAuthorableContent(wrapper));
}

function toHex(n) {
  return Math.max(0, Math.min(255, Math.round(Number(n)))).toString(16).padStart(2, '0');
}

// Normalise a CSS colour to 6-digit hex; null for white, transparent, inherit, var() or unknown.
function normalizeColor(value) {
  if (!value) return null;
  const v = value.trim().toLowerCase();
  let hex = null;
  let m = v.match(/#([0-9a-f]{3,8})\b/);
  if (m) {
    let h = m[1];
    if (h.length === 3 || h.length === 4) h = h.slice(0, 3).split('').map((c) => c + c).join('');
    if (h.length === 8 && h.slice(6) === '00') return null;
    hex = h.slice(0, 6);
  } else {
    m = v.match(/rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:[\s,/]+([\d.]+%?))?\s*\)/);
    if (!m) return null;
    if (m[4] !== undefined && parseFloat(m[4]) === 0) return null;
    hex = `${toHex(m[1])}${toHex(m[2])}${toHex(m[3])}`;
  }
  if (!hex || hex.length !== 6 || hex === 'ffffff') return null;
  return hex;
}

function inlineBackground(el) {
  const style = el.getAttribute && el.getAttribute('style');
  if (!style) return null;
  const decls = {};
  style.split(';').forEach((decl) => {
    const i = decl.indexOf(':');
    if (i < 0) return;
    decls[decl.slice(0, i).trim().toLowerCase()] = decl.slice(i + 1).trim();
  });
  // an explicit "background: initial/none/transparent" paints nothing (the variable is for an inner part)
  if (/^(initial|none|transparent|unset)$/i.test(decls.background || '')) return null;
  return normalizeColor(decls['--bg-color'])
    || normalizeColor(decls['background-color'])
    || normalizeColor(decls.background);
}

// Band colour of a content-root child: the child itself or its single-child wrapper chain
// (background-container > content-area > contents.bg-color, text-block > text-block__wrapper ...).
function bandStyle(child) {
  let node = child;
  for (let depth = 0; node && depth <= MAX_BAND_DEPTH; depth += 1) {
    // only wrapper elements paint a band; a table's header-row colour is not the section's
    if (!/^(DIV|SECTION)$/.test(node.tagName)) break;
    // legal / footnote text blocks keep their small grey type through a section style
    if (node.classList && node.classList.contains('disclosure')) return 'disclosure';
    // article hero + body (title, date, share, floated photo, body text)
    if (node.classList && node.classList.contains('article-hero')) return 'article-hero';
    const hex = inlineBackground(node);
    if (hex) return `bg-${hex}`;
    if (node.children.length !== 1) break;
    [node] = node.children;
  }
  return null;
}

// Template style for a content root: the first template section whose element is the root column,
// its section or its content wrapper.
function templateStyleFor(root, resolved) {
  const match = resolved.find(({ el }) => el === root.column
    || el === root.wrapper
    || (el.parentElement === root.column && el.tagName === 'SECTION'));
  return match ? match.section.style || null : null;
}

function buildRuns(document, template) {
  const sections = (template && template.sections) || [];
  const resolved = sections
    .map((section) => {
      const el = (section.selector || []).map((s) => safeQuery(document, s)).find(Boolean);
      return el ? { section, el } : null;
    })
    .filter(Boolean);

  const runs = [];
  findContentRoots(document).forEach((root) => {
    const rootStyle = templateStyleFor(root, resolved);
    let current = null;
    Array.from(root.wrapper.children).forEach((child) => {
      if (child.tagName === 'HR') return;
      const band = bandStyle(child);
      const style = band || rootStyle;
      const isBand = Boolean(band);
      // adjacent children share a section: same root, same band/non-band kind, same style
      // (each disclosure group stays its own section: the source separates them with a rule)
      if (current && current.root === root && current.isBand === isBand && current.style === style
        && style !== 'disclosure') {
        current.elements.push(child);
        return;
      }
      current = { root, style, isBand, elements: [child] };
      runs.push(current);
    });
  });
  return runs;
}

export default function transform(hookName, element, payload) {
  const document = (payload && payload.document) || element.ownerDocument;
  const template = payload && payload.template;
  const templateSections = template && template.sections;
  // templates without mapped sections still get band / disclosure / article sections from the content
  if (!template) return;

  if (hookName === 'beforeTransform') {
    const runs = buildRuns(document, template);
    // reverse walk: insert breaks while parser targets are still in place
    for (let i = runs.length - 1; i >= 0; i -= 1) {
      const run = runs[i];
      const first = run.elements[0];
      if (!first || !first.parentElement) continue;
      if (i === 0 && !run.style) continue;
      const hr = document.createElement('hr');
      if (run.style) {
        hr.setAttribute('data-excat-section-id', String(i));
        hr.setAttribute('data-excat-section-style', run.style);
      }
      if (i === 0) hr.setAttribute('data-excat-section-first', 'true');
      first.parentElement.insertBefore(hr, first);
    }
  }

  if (hookName === 'afterTransform') {
    const markers = safeQueryAll(element, 'hr[data-excat-section-id]');
    for (let i = markers.length - 1; i >= 0; i -= 1) {
      const hr = markers[i];
      const style = hr.getAttribute('data-excat-section-style');
      let next = hr.nextElementSibling;
      while (next && next.tagName !== 'HR') next = next.nextElementSibling;
      if (style) {
        const metadata = WebImporter.Blocks.createBlock(document, {
          name: 'Section Metadata',
          cells: { style },
        });
        if (next) hr.parentElement.insertBefore(metadata, next);
        else hr.parentElement.appendChild(metadata);
      }
      hr.removeAttribute('data-excat-section-id');
      hr.removeAttribute('data-excat-section-style');
      if (hr.hasAttribute('data-excat-section-first')) hr.remove();
    }
  }
}
