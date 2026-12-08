const NETWORKS = {
  facebook: { label: 'Facebook', url: (u) => `https://www.facebook.com/sharer/sharer.php?u=${u}` },
  twitter: { label: 'X (Twitter)', url: (u, t) => `https://twitter.com/intent/tweet?url=${u}&text=${t}` },
  linkedin: { label: 'LinkedIn', url: (u) => `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
  email: { label: 'Email', url: (u, t) => `mailto:?subject=${t}&body=${u}` },
};

const DEFAULT_NETWORKS = ['facebook', 'twitter', 'linkedin', 'email'];

/* 24x24 glyph paths, filled with currentColor */
const ICON_PATHS = {
  facebook: 'M13.5 21v-8h2.7l.4-3.2h-3.1V7.8c0-.9.3-1.5 1.6-1.5h1.7V3.5a22 22 0 0 0-2.5-.1c-2.4 0-4.1 1.5-4.1 4.2v2.3H7.5V13h2.7v8z',
  twitter: 'M22 5.9a8.2 8.2 0 0 1-2.4.6 4.1 4.1 0 0 0 1.8-2.3 8.2 8.2 0 0 1-2.6 1 4.1 4.1 0 0 0-7 3.7A11.6 11.6 0 0 1 3.4 4.7a4.1 4.1 0 0 0 1.3 5.5 4.1 4.1 0 0 1-1.9-.5 4.1 4.1 0 0 0 3.3 4 4.1 4.1 0 0 1-1.8.1 4.1 4.1 0 0 0 3.8 2.8A8.2 8.2 0 0 1 2 18.3a11.6 11.6 0 0 0 6.3 1.8c7.5 0 11.7-6.2 11.7-11.7v-.5A8.3 8.3 0 0 0 22 5.9z',
  linkedin: 'M6.9 8.7H3.6V20h3.3zM5.3 3.5a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8zm15.1 10.1c0-3-.7-5.2-4.2-5.2a3.7 3.7 0 0 0-3.3 1.8V8.7H9.7V20H13v-5.6c0-1.5.3-2.9 2.1-2.9s1.9 1.7 1.9 3V20h3.4z',
  email: 'M2.5 5h19v1.7L12 13 2.5 6.7zm0 4 9.5 6.3L21.5 9v10h-19z',
  link: 'M10.6 13.4a1 1 0 0 1 0-1.4l3.5-3.5a1 1 0 1 1 1.4 1.4L12 13.4a1 1 0 0 1-1.4 0zM8.5 19a4 4 0 0 1-2.8-6.8l2.1-2.1 1.4 1.4-2.1 2.1a2 2 0 0 0 2.8 2.8l2.1-2.1 1.4 1.4-2.1 2.1a4 4 0 0 1-2.8 1.2zm7.7-5.1-1.4-1.4 2.1-2.1a2 2 0 0 0-2.8-2.8L12 9.7l-1.4-1.4 2.1-2.1a4 4 0 0 1 5.6 5.6z',
};

/**
 * Builds the inline SVG icon for a network.
 * @param {string} key
 * @returns {SVGElement}
 */
function createIcon(key) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('class', 'social-share-icon');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  const path = document.createElementNS(ns, 'path');
  path.setAttribute('d', ICON_PATHS[key] || ICON_PATHS.link);
  path.setAttribute('fill', 'currentColor');
  svg.append(path);
  return svg;
}

/**
 * Works out which network an authored link points to.
 * @param {string} href
 * @returns {string|null}
 */
function networkFromHref(href) {
  if (/^mailto:/i.test(href)) return 'email';
  if (/facebook\./i.test(href)) return 'facebook';
  if (/(twitter|x)\.com/i.test(href)) return 'twitter';
  if (/linkedin\./i.test(href)) return 'linkedin';
  return null;
}

/**
 * loads and decorates the block
 * Rows: 1) label text (e.g. "Share"), 2) networks (comma separated, optional).
 * Authored share links are kept; otherwise links are built for the current page.
 * @param {Element} block The block element
 */
export default function decorate(block) {
  const rows = [...block.children];
  const authoredLinks = [...block.querySelectorAll('a[href]')];
  const textRows = rows.filter((row) => !row.querySelector('a'));
  const label = textRows[0]?.textContent.trim() || 'Share';
  let networks = (textRows[1]?.textContent || '')
    .split(',')
    .map((n) => n.trim().toLowerCase())
    .filter((n) => NETWORKS[n]);
  if (!networks.length) networks = DEFAULT_NETWORKS;

  const pageUrl = encodeURIComponent(window.location.href);
  const pageTitle = encodeURIComponent(document.title);

  const wrapper = document.createElement('div');
  wrapper.className = 'social-share-inner';

  const labelEl = document.createElement('span');
  labelEl.className = 'social-share-label';
  labelEl.textContent = label;
  wrapper.append(labelEl);

  const list = document.createElement('ul');
  list.className = 'social-share-list';

  const items = authoredLinks.length
    ? authoredLinks.map((a) => ({ key: networkFromHref(a.href) || 'link', href: a.href, text: a.textContent.trim() }))
    : networks.map((key) => ({ key, href: NETWORKS[key].url(pageUrl, pageTitle) }));

  items.forEach(({ key, href, text }) => {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = href;
    a.className = `social-share-link social-share-${key}`;
    const name = NETWORKS[key]?.label || text || 'Share';
    a.setAttribute('aria-label', `Share on ${name}`);
    a.title = name;
    if (key !== 'email') {
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    }
    a.append(createIcon(key));
    li.append(a);
    list.append(li);
  });

  wrapper.append(list);
  block.replaceChildren(wrapper);
}
