// Footer: reads every label, link and image from the footer fragment (footer.plain.html) and only
// lays it out: link columns, legal row with social icons, and the disclosures band.

async function fetchFooter() {
  // metadata-independent: /content first (local preview), then the site root (DA/EDS)
  let resp = await fetch('/content/footer.plain.html');
  if (!resp.ok) resp = await fetch('/footer.plain.html');
  if (!resp.ok) return null;
  const wrapper = document.createElement('div');
  wrapper.innerHTML = await resp.text();
  // images are relative to the fragment, not to the page
  wrapper.querySelectorAll('img[src]').forEach((img) => {
    img.src = new URL(img.getAttribute('src'), resp.url).href;
    img.loading = 'lazy';
  });
  return [...wrapper.children].filter((node) => node.tagName === 'DIV');
}

// Links to other sites open in a new tab, as on the source.
function markExternal(root) {
  root.querySelectorAll('a[href^="http"]').forEach((a) => {
    const url = new URL(a.href);
    // the source site's own pages that aren't migrated yet stay in the same tab
    const own = url.hostname === window.location.hostname || url.hostname === 'www.jackson.com';
    if (!own) {
      a.target = '_blank';
      a.rel = 'noopener';
    }
  });
}

function el(tag, className, ...children) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  node.append(...children.filter(Boolean));
  return node;
}

// A section of heading + list pairs becomes one column per heading.
function buildColumns(section) {
  const columns = el('div', 'footer-columns');
  let column = null;
  [...section.children].forEach((child) => {
    if (/^H[1-6]$/.test(child.tagName)) {
      column = el('div', 'footer-column');
      const heading = el('p', 'footer-column-title');
      heading.textContent = child.textContent.trim();
      column.append(heading);
      columns.append(column);
    } else if (column) {
      child.classList.add('footer-column-links');
      column.append(child);
    }
  });
  return columns;
}

/**
 * loads and decorates the footer
 * @param {Element} block The footer block element
 */
export default async function decorate(block) {
  const sections = await fetchFooter();
  block.textContent = '';
  if (!sections) return;
  const [linksSection, legalSection, socialSection, disclosureSection] = sections;

  const top = el('div', 'footer-top');
  const inner = el('div', 'footer-inner');
  if (linksSection) inner.append(buildColumns(linksSection));
  inner.append(el('hr', 'footer-divider'));

  const misc = el('div', 'footer-misc');
  if (legalSection) {
    const legal = el('div', 'footer-legal');
    const copyright = legalSection.querySelector(':scope > p');
    if (copyright) {
      copyright.className = 'footer-copyright';
      legal.append(copyright);
    }
    const links = legalSection.querySelector(':scope > ul');
    if (links) {
      links.className = 'footer-legal-links';
      legal.append(links);
    }
    misc.append(legal);
  }
  if (socialSection) {
    const social = socialSection.querySelector(':scope > ul');
    if (social) {
      social.className = 'footer-social';
      social.querySelectorAll('a').forEach((a) => {
        const img = a.querySelector('img');
        if (img) a.setAttribute('aria-label', img.alt);
      });
      misc.append(social);
    }
  }
  inner.append(misc);
  top.append(inner);
  block.append(top);

  if (disclosureSection) {
    const bottom = el('div', 'footer-bottom');
    const bottomInner = el('div', 'footer-inner');
    [...disclosureSection.children].forEach((p) => {
      if (p.querySelector('img')) p.className = 'footer-badge';
      else if (p.querySelector(':scope > strong') && p.textContent.trim() === p.querySelector('strong').textContent.trim()) p.className = 'footer-notice';
      else if (p.querySelector('br')) p.className = 'footer-address';
      else p.className = 'footer-disclosure';
      bottomInner.append(p);
    });
    // the badge floats to the top right of the band, as on the source
    const badge = bottomInner.querySelector('.footer-badge');
    if (badge) bottomInner.prepend(badge);
    bottom.append(bottomInner);
    block.append(bottom);
  }

  markExternal(block);
}
