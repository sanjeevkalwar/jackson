// Header: reads every label, link and image from the nav fragment (nav.plain.html) and only adds
// behaviour (click dropdowns, search panel, mobile menu with slide-in sub-panels) and icons.

const isDesktop = window.matchMedia('(min-width: 900px)');

const ICONS = {
  chevron: '<path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',
  back: '<path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>',
  bars: '<path d="M3 6h18M3 12h18M3 18h18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  close: '<path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2.8"/><path d="M15.5 15.5l5 5" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>',
  phone: '<path d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1 11.4 11.4 0 00.57 3.6 1 1 0 01-.25 1z" fill="currentColor"/>',
  share: '<circle cx="18" cy="5" r="3" fill="currentColor"/><circle cx="6" cy="12" r="3" fill="currentColor"/><circle cx="18" cy="19" r="3" fill="currentColor"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4" stroke="currentColor" stroke-width="2"/>',
  facebook: '<path d="M13.5 21v-8h2.7l.4-3.2h-3.1V7.8c0-.9.3-1.5 1.6-1.5h1.7V3.5a22 22 0 00-2.5-.1c-2.4 0-4.1 1.5-4.1 4.2v2.3H7.5V13h2.7v8z" fill="currentColor"/>',
  twitter: '<path d="M22 5.9a8.2 8.2 0 01-2.4.6 4.1 4.1 0 001.8-2.3 8.2 8.2 0 01-2.6 1 4.1 4.1 0 00-7 3.7A11.6 11.6 0 013.4 4.7a4.1 4.1 0 001.3 5.5 4.1 4.1 0 01-1.9-.5 4.1 4.1 0 003.3 4 4.1 4.1 0 01-1.8.1 4.1 4.1 0 003.8 2.8A8.2 8.2 0 012 18.3a11.6 11.6 0 006.3 1.8c7.5 0 11.7-6.2 11.7-11.7v-.5A8.3 8.3 0 0022 5.9z" fill="currentColor"/>',
  linkedin: '<path d="M6.9 8.7H3.6V20h3.3zM5.3 3.5a1.9 1.9 0 100 3.8 1.9 1.9 0 000-3.8zM20.4 13.6c0-3-.7-5.2-4.2-5.2a3.7 3.7 0 00-3.3 1.8V8.7H9.7V20H13v-5.6c0-1.5.3-2.9 2.1-2.9s1.9 1.7 1.9 3V20h3.4z" fill="currentColor"/>',
  mail: '<path d="M3 6h18v12H3z" fill="currentColor"/><path d="M3.5 6.5l8.5 6.5 8.5-6.5" fill="none" stroke="#fff" stroke-width="1.6"/>',
};

function icon(name, cls = '') {
  const span = document.createElement('span');
  span.className = `header-icon header-icon-${name} ${cls}`.trim();
  span.setAttribute('aria-hidden', 'true');
  span.innerHTML = `<svg viewBox="0 0 24 24" focusable="false">${ICONS[name]}</svg>`;
  return span;
}

// Picks an icon for a link from where it points (generic: social share hosts, mailto, tel).
function linkIcon(href = '') {
  if (href.startsWith('tel:')) return 'phone';
  if (href.startsWith('mailto:')) return 'mail';
  if (/facebook\.com/.test(href)) return 'facebook';
  if (/twitter\.com|x\.com/.test(href)) return 'twitter';
  if (/linkedin\.com/.test(href)) return 'linkedin';
  return null;
}

async function fetchNav() {
  // metadata-independent: /content first (local preview), then the site root (DA/EDS)
  let resp = await fetch('/content/nav.plain.html');
  if (!resp.ok) resp = await fetch('/nav.plain.html');
  if (!resp.ok) return null;
  const wrapper = document.createElement('div');
  wrapper.innerHTML = await resp.text();
  // images are relative to the fragment, not to the page
  wrapper.querySelectorAll('img[src]').forEach((img) => {
    img.src = new URL(img.getAttribute('src'), resp.url).href;
  });
  return [...wrapper.children].filter((el) => el.tagName === 'DIV');
}

// A nav entry: its own label (text before the sub-list) and its links.
function readEntries(list) {
  return [...list.children].map((li) => {
    const sub = li.querySelector(':scope > ul');
    const label = [...li.childNodes]
      .filter((n) => n !== sub)
      .map((n) => n.textContent)
      .join(' ')
      .replace(/\s+/g, ' ')
      .trim();
    return { label, links: sub ? [...sub.querySelectorAll('a')] : [] };
  });
}

function closeAll(header, except) {
  header.querySelectorAll('[aria-expanded="true"][aria-controls]').forEach((btn) => {
    if (btn === except) return;
    btn.setAttribute('aria-expanded', 'false');
    const panel = header.querySelector(`#${btn.getAttribute('aria-controls')}`);
    if (panel) panel.hidden = true;
  });
}

function bindToggle(header, btn, panel, onOpen) {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const open = btn.getAttribute('aria-expanded') !== 'true';
    closeAll(header, btn);
    btn.setAttribute('aria-expanded', String(open));
    panel.hidden = !open;
    if (open && onOpen) onOpen();
  });
}

function buildDropdown(entry, index, extraClass = '') {
  const li = document.createElement('li');
  li.className = `nav-item ${extraClass}`.trim();
  const id = `nav-panel-${index}`;
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'nav-trigger';
  btn.setAttribute('aria-expanded', 'false');
  btn.setAttribute('aria-controls', id);
  if (extraClass) {
    btn.setAttribute('aria-label', entry.label);
    btn.append(icon('bars'));
  } else {
    const text = document.createElement('span');
    text.textContent = entry.label;
    btn.append(text, icon('chevron', 'nav-chevron'));
  }
  const panel = document.createElement('div');
  panel.className = 'nav-panel';
  panel.id = id;
  panel.hidden = true;
  const ul = document.createElement('ul');
  entry.links.forEach((a) => {
    const item = document.createElement('li');
    item.append(a.cloneNode(true));
    ul.append(item);
  });
  panel.append(ul);
  li.append(btn, panel);
  return li;
}

function buildSearch(label) {
  const li = document.createElement('li');
  li.className = 'nav-item nav-search';
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'nav-trigger nav-search-trigger';
  btn.setAttribute('aria-label', label);
  btn.setAttribute('aria-expanded', 'false');
  btn.setAttribute('aria-controls', 'nav-panel-search');
  btn.append(icon('search'));
  const panel = document.createElement('div');
  panel.className = 'nav-panel nav-search-panel';
  panel.id = 'nav-panel-search';
  panel.hidden = true;
  const form = document.createElement('form');
  form.setAttribute('role', 'search');
  form.action = '/search';
  form.method = 'get';
  const field = document.createElement('label');
  field.className = 'nav-search-field';
  const input = document.createElement('input');
  input.type = 'search';
  input.name = 'q';
  input.setAttribute('aria-label', label);
  input.placeholder = label;
  input.autocomplete = 'off';
  field.append(input);
  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'nav-search-close';
  close.setAttribute('aria-label', 'Close search');
  close.append(icon('close'));
  close.addEventListener('click', () => btn.click());
  form.append(field, close);
  panel.append(form);
  li.append(btn, panel);
  return {
    li, btn, panel, input,
  };
}

function buildMobileMenu(header, entries, extra, brand, signIn) {
  const menu = document.createElement('div');
  menu.className = 'nav-mobile';
  menu.id = 'nav-mobile';
  menu.hidden = true;

  const top = document.createElement('div');
  top.className = 'nav-mobile-top';
  if (brand) top.append(brand.cloneNode(true));
  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'nav-mobile-close';
  close.setAttribute('aria-label', 'Close menu');
  close.append(icon('close'));
  top.append(close);
  if (signIn) {
    const cta = signIn.cloneNode(true);
    cta.className = 'nav-signin';
    top.append(cta);
  }

  const main = document.createElement('div');
  main.className = 'nav-mobile-main';
  const list = document.createElement('ul');
  list.className = 'nav-mobile-sections';
  const subpanels = [];
  entries.forEach((entry, i) => {
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'nav-mobile-section';
    const text = document.createElement('span');
    text.textContent = entry.label;
    btn.append(text, icon('chevron', 'nav-chevron'));
    li.append(btn);
    list.append(li);

    const sub = document.createElement('div');
    sub.className = 'nav-mobile-sub';
    sub.id = `nav-mobile-sub-${i}`;
    sub.hidden = true;
    const back = document.createElement('button');
    back.type = 'button';
    back.className = 'nav-mobile-back';
    back.append(icon('back'), document.createTextNode(entry.label));
    const subList = document.createElement('ul');
    entry.links.forEach((a) => {
      const item = document.createElement('li');
      item.append(a.cloneNode(true));
      subList.append(item);
    });
    sub.append(back, subList);
    subpanels.push(sub);
    btn.addEventListener('click', () => {
      main.hidden = true;
      sub.hidden = false;
      back.focus();
    });
    back.addEventListener('click', () => {
      sub.hidden = true;
      main.hidden = false;
      btn.focus();
    });
  });
  main.append(list);
  if (extra) {
    const more = document.createElement('ul');
    more.className = 'nav-mobile-more';
    extra.links.forEach((a) => {
      const item = document.createElement('li');
      item.append(a.cloneNode(true));
      more.append(item);
    });
    main.append(more);
  }
  menu.append(top, main, ...subpanels);
  close.addEventListener('click', () => header.querySelector('.nav-menu-toggle').click());
  return menu;
}

function resetMobile(header) {
  const menu = header.querySelector('.nav-mobile');
  const toggle = header.querySelector('.nav-menu-toggle');
  if (!menu || !toggle) return;
  menu.hidden = true;
  toggle.setAttribute('aria-expanded', 'false');
  menu.querySelector('.nav-mobile-main').hidden = false;
  menu.querySelectorAll('.nav-mobile-sub').forEach((s) => { s.hidden = true; });
  document.body.classList.remove('nav-open');
}

/**
 * loads and decorates the header
 * @param {Element} block The header block element
 */
export default async function decorate(block) {
  const sections = await fetchNav();
  block.textContent = '';
  if (!sections) return;
  const [siteSection, brandSection, navSection, toolsSection, contactSection] = sections;

  const header = document.createElement('div');
  header.className = 'header-shell';

  // Row 1: audience switcher
  if (siteSection) {
    const bar = document.createElement('div');
    bar.className = 'nav-sitebar';
    const ul = siteSection.querySelector('ul');
    if (ul) {
      ul.querySelectorAll('a').forEach((a) => {
        if (a.querySelector('strong')) {
          a.setAttribute('aria-current', 'true');
          a.textContent = a.textContent.trim();
        }
      });
      bar.append(ul);
    }
    header.append(bar);
  }

  // Row 2: brand, sections, tools
  const primary = document.createElement('div');
  primary.className = 'nav-primary';
  const brandLink = brandSection ? brandSection.querySelector('a') : null;
  const brand = document.createElement('div');
  brand.className = 'nav-brand';
  if (brandLink) {
    // a text-only brand link ("Jackson Logo") shows the logo, with the text as its alt
    if (!brandLink.querySelector('img, picture, svg')) {
      const logo = document.createElement('img');
      logo.src = `${window.hlx.codeBasePath}/icons/jackson-logo.svg`;
      logo.alt = brandLink.textContent.trim() || 'Jackson';
      logo.width = 205;
      logo.height = 39;
      brandLink.replaceChildren(logo);
    }
    brand.append(brandLink);
  }
  primary.append(brand);

  const navEl = document.createElement('nav');
  navEl.setAttribute('aria-label', 'Main');
  const navList = document.createElement('ul');
  navList.className = 'nav-list';
  const entries = navSection ? readEntries(navSection.querySelector('ul')) : [];
  // The last entry without its own page section is the "more links" (hamburger) menu.
  const extra = entries.length > 1 ? entries[entries.length - 1] : null;
  const mainEntries = extra ? entries.slice(0, -1) : entries;
  mainEntries.forEach((entry, i) => navList.append(buildDropdown(entry, i)));
  if (extra) navList.append(buildDropdown(extra, mainEntries.length, 'nav-more'));

  const toolItems = toolsSection ? [...toolsSection.querySelectorAll(':scope > ul > li')] : [];
  const searchLabel = toolItems.find((li) => !li.querySelector('a'));
  const signInLink = toolItems.map((li) => li.querySelector('a')).find(Boolean);
  let search = null;
  if (searchLabel) {
    search = buildSearch(searchLabel.textContent.trim());
    navList.append(search.li);
  }
  if (signInLink) {
    const li = document.createElement('li');
    li.className = 'nav-item nav-signin-item';
    const cta = signInLink.cloneNode(true);
    cta.textContent = cta.textContent.trim();
    cta.className = 'nav-signin';
    li.append(cta);
    navList.append(li);
  }
  navEl.append(navList);

  // Mobile: "Menu" toggle opens a full-screen menu
  const menuToggle = document.createElement('button');
  menuToggle.type = 'button';
  menuToggle.className = 'nav-menu-toggle';
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-controls', 'nav-mobile');
  const menuLabel = document.createElement('span');
  menuLabel.textContent = extra ? extra.label : 'Menu';
  menuToggle.append(icon('bars'), menuLabel);
  primary.append(menuToggle, navEl);
  header.append(primary);

  // Row 3: contact and share (desktop)
  if (contactSection) {
    const contact = document.createElement('div');
    contact.className = 'nav-contact';
    const paras = [...contactSection.querySelectorAll(':scope > p')];
    const phonePara = paras.find((p) => p.querySelector('a[href^="tel:"]'));
    const shareList = contactSection.querySelector(':scope > ul');
    const textParas = paras.filter((p) => p !== phonePara);
    if (textParas[0]) {
      const t = document.createElement('p');
      t.className = 'nav-contact-text';
      t.textContent = textParas[0].textContent;
      contact.append(t);
    }
    if (phonePara) {
      const a = phonePara.querySelector('a');
      a.className = 'nav-contact-phone';
      a.prepend(icon('phone'));
      contact.append(a);
    }
    if (shareList) {
      const share = document.createElement('div');
      share.className = 'nav-share';
      const label = document.createElement('span');
      label.className = 'nav-share-label';
      label.append(icon('share'), document.createTextNode(textParas[1] ? textParas[1].textContent : 'Share'));
      share.append(label);
      shareList.querySelectorAll('a').forEach((a) => {
        const name = linkIcon(a.getAttribute('href'));
        a.setAttribute('aria-label', a.textContent.trim());
        a.title = a.textContent.trim();
        a.target = '_blank';
        a.rel = 'noopener';
        a.textContent = '';
        if (name) a.append(icon(name));
        // share links carry the current page
        a.addEventListener('click', () => {
          const href = a.getAttribute('href');
          if (href.startsWith('mailto:')) {
            a.href = `mailto:?subject=${encodeURIComponent(document.title)}&body=${encodeURIComponent(window.location.href)}`;
          } else if (href.endsWith('=')) {
            a.href = `${href}${encodeURIComponent(window.location.href)}`;
          }
        }, { once: true });
      });
      share.append(shareList);
      contact.append(share);
    }
    header.append(contact);
  }

  // Mobile menu
  const mobile = buildMobileMenu(header, mainEntries, extra, brandLink, signInLink);
  header.append(mobile);

  // Desktop dropdowns and search
  navList.querySelectorAll('.nav-trigger').forEach((btn) => {
    const panel = header.querySelector(`#${btn.getAttribute('aria-controls')}`);
    bindToggle(header, btn, panel, btn === search?.btn ? () => search.input.focus() : null);
  });
  menuToggle.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') !== 'true';
    if (!open) {
      resetMobile(header);
      menuToggle.focus();
      return;
    }
    closeAll(header);
    menuToggle.setAttribute('aria-expanded', 'true');
    mobile.hidden = false;
    document.body.classList.add('nav-open');
    mobile.querySelector('.nav-mobile-close').focus();
  });

  document.addEventListener('click', (e) => {
    if (!header.contains(e.target)) closeAll(header);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    closeAll(header);
    if (!mobile.hidden) resetMobile(header);
  });
  isDesktop.addEventListener('change', () => {
    closeAll(header);
    resetMobile(header);
  });

  block.append(header);
}
