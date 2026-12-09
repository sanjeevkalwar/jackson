/* eslint-disable */
/* global WebImporter */

/**
 * Jackson (www.jackson.com) cleanup transformer.
 *
 * beforeTransform (runs in preprocess, before block discovery, with the site chrome still in place):
 *   1. Replays payload.template.pageCleanup for the current page, matched by URL the same way the
 *      import script matches pageInstances (origin + pathname, no trailing slash). Each selector is
 *      applied in order and removes the element only when it matches exactly one element.
 *   2. Removes what still matches the catalog cleanup rules (late-loading consent popups) outside
 *      the authored content, applying a rule only on pages the catalog did not list it for.
 *   Nothing else is removed here: the catalog's positional selectors (pageInstances, pageCleanup)
 *   were captured with the header, footer and scripts in place.
 *
 * afterTransform: removes the site chrome (masthead/header, footer, nav, breadcrumbs, profile toggle,
 * session-timeout dialogs, consent/feedback widgets, marketing/tracking leftovers, scripts/styles).
 * HTML comments are never removed (XWalk field hints).
 */

// catalog-template.json cleanup.rules[] with the pages each rule is already listed on
// (those pages get the rule's matches through pageCleanup instead).
const CLEANUP_RULES = [
  {
    rule: '[id*="onetrust"]',
    listedOn: ['/annuities.html', '/annuities/benefits-of-annuities.html', '/annuities/benefits-of-annuities/growth-potential.html', '/annuities/benefits-of-annuities/income-protection.html', '/annuities/benefits-of-annuities/legacy-benefits.html', '/annuities/benefits-of-annuities/tax-deferral.html', '/annuities/fixed-annuities.html', '/annuities/fixed-index-annuities.html', '/annuities/variable-annuities.html', '/annuities/variable-annuities/investment-options.html', '/cyber-security.html', '/financial-professional/annuity-products.html', '/financial-professional/annuity-products/product-match-pro.html', '/financial-professional/get-appointed.html', '/financial-professional/resources.html', '/financial-professional/why-jackson.html', '/financial-professionals.html', '/financial-professionals/client-conversation-resources.html', '/financial-professionals/insurance-professionals.html', '/financial-professionals/tools/tax-deferral-calculator.html', '/ria-and-wealth-managers.html', '/ria-and-wealth-managers/fee-based-annuity-solutions.html', '/ria-and-wealth-managers/integration-with-your-practice.html', '/ria-and-wealth-managers/making-it-easier-to-do-business.html', '/ria-and-wealth-managers/planning-tools-for-your-journey.html', '/supplier-management.html', '/the-jackson-difference.html', '/the-jackson-difference/careers.html', '/the-jackson-difference/corporate-responsibility.html', '/the-jackson-difference/supporting-our-community.html', '/the-jackson-difference/supporting-our-community/grant-application.html', '/the-jackson-difference/who-we-are.html', '/the-jackson-difference/who-we-are/jnam.html', '/the-jackson-difference/who-we-are/jnam/investment-due-diligence.html', '/the-jackson-difference/who-we-are/leaders.html', '/the-jackson-difference/who-we-are/news.html', '/your-financial-future.html', '/your-financial-future/calculators-and-tools.html', '/your-financial-future/educational-resources.html', '/your-financial-future/how-to-plan-for-retirement.html', '/your-financial-future/retirement-statistics.html', '/annuities/registered-index-linked-annuities.html', '/financial-professionals/tools.html', '/supplier-management/supplier-registration.html', '/supplier-management/supplier-update-profile.html', '/the-jackson-difference/environmental-social-governance.html', '/the-jackson-difference/financial-strength.html', '/the-jackson-difference/inclusion-and-engagement.html', '/your-financial-future/how-to-plan-for-retirement/create-income-for-life.html', '/your-financial-future/how-to-plan-for-retirement/grow-your-retirement-assets.html', '/your-financial-future/how-to-plan-for-retirement/manage-market-volatility.html', '/your-financial-future/how-to-plan-for-retirement/principal-protection.html', '/your-financial-future/your-journey-to-financial-freedom.html', '/financial-professionals/get-appointed.html'],
  },
  {
    rule: '[class*="cookie-consent"]',
    listedOn: ['/annuities/benefits-of-annuities.html', '/annuities/benefits-of-annuities/growth-potential.html', '/annuities/benefits-of-annuities/income-protection.html', '/annuities/benefits-of-annuities/legacy-benefits.html', '/annuities/benefits-of-annuities/tax-deferral.html', '/annuities/fixed-annuities.html', '/annuities/fixed-index-annuities.html', '/annuities/variable-annuities.html', '/cyber-security.html', '/financial-professional/annuity-products.html', '/financial-professional/resources.html', '/financial-professionals.html', '/financial-professionals/client-conversation-resources.html', '/financial-professionals/tools/tax-deferral-calculator.html', '/ria-and-wealth-managers/fee-based-annuity-solutions.html', '/ria-and-wealth-managers/making-it-easier-to-do-business.html', '/your-financial-future/educational-resources.html', '/annuities/registered-index-linked-annuities.html', '/your-financial-future/how-to-plan-for-retirement/create-income-for-life.html', '/your-financial-future/how-to-plan-for-retirement/grow-your-retirement-assets.html', '/your-financial-future/how-to-plan-for-retirement/manage-market-volatility.html', '/your-financial-future/how-to-plan-for-retirement/principal-protection.html'],
  },
  {
    rule: '[id*="truste"]',
    listedOn: ['/financial-professionals/client-conversation-resources.html'],
  },
];

// Authored page content: the top-level grid column's section > div.content-wrapper
// (div.body-content, div.full-width-container or div.content-wrapper.v1 depending on the page).
const CONTENT_ROOT_SELECTOR = [
  'div.root.responsivegrid > div.aem-Grid > div.body-content',
  'div.root.responsivegrid > div.aem-Grid > div.full-width-container',
  'div.root.responsivegrid > div.aem-Grid > div.content-wrapper',
].join(', ');

// Site chrome removed in afterTransform (header.json: div.masthead__primary.l-grid,
// footer.json: footer.global-footer-wrapper).
const CHROME_SELECTORS = [
  // header / masthead (v1 and v2), site selector bar, primary and secondary navigation
  'div.masthead',
  'div.site-selector-bar',
  'div.fragment-navigation',
  // breadcrumbs
  'div.breadcrumb',
  'nav.cmp-breadcrumb',
  // footer (v1 and v2)
  'div.global-footer',
  'footer.global-footer-wrapper',
  // profile view toggle, session timeout dialogs, page mask, site search config
  'div.toggle-container',
  'div.session-timeout-panel',
  'div.session-timeout-dialog__block',
  '#background-mask',
  '#cludoSearchProperties',
  // consent, feedback and marketing widgets
  '[id*="onetrust"]',
  '[class*="cookie-consent"]',
  '#QSIFeedbackButton-target-container',
  '[id^="QSIFeedback"]',
  '[id^="ZN_"]',
  '[id^="batBeacon"]',
  '#mktoStyleLoaded',
  'form.mktoForm',
  '#MktoForms2XDIframe',
  // skip links
  'a.skip-link',
  'a.skip-to-content',
  // non-authorable elements
  'script',
  'style',
  'noscript',
  'link',
  'meta',
];

const TRACKING_ATTRIBUTES = /^(on[a-z]+|data-(analytics|track|gtm|tealium|adobe|dtm)[a-z-]*)$/i;

function pageKey(u) {
  try {
    const { origin, pathname } = new URL(u);
    return `${origin}${pathname.replace(/\/$/, '')}`;
  } catch (e) {
    return u;
  }
}

function pagePath(u) {
  try {
    return new URL(u).pathname.replace(/\/$/, '');
  } catch (e) {
    return u;
  }
}

function currentUrl(document, payload) {
  return (payload && payload.params && payload.params.originalURL)
    || (payload && payload.url)
    || (document && (document.baseURI || (document.location && document.location.href)))
    || '';
}

function safeQueryAll(root, selector) {
  try {
    return Array.from(root.querySelectorAll(selector));
  } catch (e) {
    return [];
  }
}

function contentRoots(document) {
  return safeQueryAll(document, CONTENT_ROOT_SELECTOR)
    .filter((el) => !el.querySelector('div.masthead, footer, div.global-footer'));
}

function inContent(el, roots) {
  return roots.some((root) => root === el || root.contains(el) || el.contains(root));
}

// [id*="truste"] also matches content ids such as "trust-owned-annuities-for-trustees";
// keep content whose id is not a TRUSTe / TrustArc consent id.
function isConsentFalsePositive(el, roots) {
  const id = el.id || '';
  if (!/truste/i.test(id)) return false;
  if (/(^|[-_])truste($|[-_])|trustarc/i.test(id)) return false;
  return inContent(el, roots);
}

function replayPageCleanup(document, payload) {
  const template = payload && payload.template;
  const pageCleanup = template && template.pageCleanup;
  if (!pageCleanup) return;
  const key = pageKey(currentUrl(document, payload));
  const entry = Object.entries(pageCleanup).find(([u]) => pageKey(u) === key);
  if (!entry) return;
  const roots = contentRoots(document);
  entry[1].forEach((selector) => {
    const matches = safeQueryAll(document, selector);
    if (matches.length !== 1) return;
    const [el] = matches;
    if (isConsentFalsePositive(el, roots)) return;
    el.remove();
  });
}

function applyCleanupRules(document, payload) {
  const path = pagePath(currentUrl(document, payload));
  const roots = contentRoots(document);
  CLEANUP_RULES.forEach(({ rule, listedOn }) => {
    if (listedOn.some((p) => p.replace(/\/$/, '') === path)) return;
    safeQueryAll(document, rule).forEach((el) => {
      if (!el.isConnected) return;
      if (inContent(el, roots)) return;
      if (el === document.body || el === document.documentElement || el.contains(document.body)) return;
      el.remove();
    });
  });
}

function hasAuthorableContent(el) {
  return Boolean(el.textContent.trim() || el.querySelector('img, picture, video, iframe, table'));
}

function removeChrome(element, document) {
  const roots = contentRoots(document);

  // Grid columns that only hold the masthead or the footer experience fragment.
  safeQueryAll(element, 'div.root.responsivegrid > div.aem-Grid > div').forEach((col) => {
    if (roots.includes(col)) return;
    if (col.querySelector('div.masthead, footer, div.global-footer, div.toggle-container')
      || col.matches('div.toggle-container')) {
      col.remove();
    }
  });

  // Empty grid columns (the alert experience-fragment placeholder at the top of every page).
  safeQueryAll(element, 'div.root.responsivegrid > div.aem-Grid > div').forEach((col) => {
    if (!hasAuthorableContent(col)) col.remove();
  });

  CHROME_SELECTORS.forEach((selector) => {
    safeQueryAll(element, selector).forEach((el) => {
      if (el.isConnected) el.remove();
    });
  });

  // nav / header elements and iframes left outside the authored content (embeds inside content were
  // handled by their parsers and are kept).
  const remainingRoots = contentRoots(document);
  safeQueryAll(element, 'header, footer, nav, aside, iframe').forEach((el) => {
    if (!el.isConnected) return;
    if (remainingRoots.length && inContent(el, remainingRoots)) return;
    el.remove();
  });

  // Stray body-level wrappers left empty by the removals (e.g. <b><iframe></b>).
  Array.from(element.children).forEach((child) => {
    if (child.tagName === 'HR' || child.tagName === 'TABLE') return;
    if (!hasAuthorableContent(child)) child.remove();
  });

  // Tracking / inline event attributes.
  safeQueryAll(element, '*').forEach((el) => {
    Array.from(el.attributes).forEach(({ name }) => {
      if (TRACKING_ATTRIBUTES.test(name)) el.removeAttribute(name);
    });
  });
}

// Source call-to-action looks become authored button formatting, so EDS decorates them as
// buttons: red buttons are bold (primary), pill buttons italic (secondary), arrow links both (accent).
// Wrapping keeps each link at its index among its siblings, so catalog selectors still match.
const CTA_FORMATS = [
  ['a.primary-cta-button', ['strong']],
  ['a.primary-button, a.secondary-button, a.secondary-cta-button', ['em']],
  ['a.cta-arrow-button', ['strong', 'em']],
];

function markCallsToAction(document) {
  CTA_FORMATS.forEach(([selector, tags]) => {
    safeQueryAll(document, selector).forEach((a) => {
      if (a.closest('strong, em, b, i')) return;
      let outer = a;
      [...tags].reverse().forEach((tag) => {
        const wrap = document.createElement(tag);
        outer.replaceWith(wrap);
        wrap.append(outer);
        outer = wrap;
      });
    });
  });
}

// Internal links point at migrated pages: site-relative, without the .html suffix (EDS URLs).
// Source app pages that are not migrated (.xhtml, /app/, /login/) keep an absolute jackson.com URL.
const SOURCE_HOST = 'www.jackson.com';
function rewriteLinks(element) {
  safeQueryAll(element, 'a[href]').forEach((a) => {
    const href = a.getAttribute('href');
    if (!href || href.startsWith('#') || /^(mailto|tel|javascript):/i.test(href)) return;
    let url;
    try { url = new URL(href, `https://${SOURCE_HOST}/`); } catch (e) { return; }
    if (url.hostname !== SOURCE_HOST && url.hostname !== 'jackson.com') return;
    const { pathname } = url;
    if (/\.xhtml$/.test(pathname) || /^\/(app|login|registration|content\/dam|pdf)\//.test(pathname) || /\.(pdf|xlsx?|docx?|zip)$/i.test(pathname)) {
      a.setAttribute('href', url.href);
      return;
    }
    let path = pathname.replace(/\/index\.html$/, '/').replace(/\.html$/, '');
    if (path === '') path = '/';
    a.setAttribute('href', `${path}${url.search}${url.hash}`);
  });
}

// A data table left in page content becomes a table-comparison block; otherwise the converter
// reads it as a block named after its first cell.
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

function convertSourceTables(element, document) {
  safeQueryAll(element, 'table[data-source-table]').forEach((table) => {
    // a table kept inside another block's cell stays as it is (blocks cannot nest)
    if (table.parentElement && table.parentElement.closest('table')) return;
    const rows = [...table.querySelectorAll(':scope > thead > tr, :scope > tbody > tr, :scope > tr, :scope > tfoot > tr')];
    // rowspan / colspan: later rows get an empty cell where a spanned cell sits (the block reads an
    // empty first cell as a row-span of the header above, and drops trailing empty cells)
    const pending = {};
    const cells = rows.map((tr) => {
      const out = [];
      let col = 0;
      const fillSpans = () => {
        while (pending[col] > 0) {
          out.push(document.createElement('div'));
          pending[col] -= 1;
          col += 1;
        }
      };
      [...tr.children].forEach((cell) => {
        fillSpans();
        const div = document.createElement('div');
        div.append(...cell.childNodes);
        out.push(div);
        const rs = parseInt(cell.getAttribute('rowspan') || '1', 10) || 1;
        const cs = parseInt(cell.getAttribute('colspan') || '1', 10) || 1;
        if (rs > 1) pending[col] = rs - 1;
        col += 1;
        for (let k = 1; k < cs; k += 1) {
          out.push(document.createElement('div'));
          if (rs > 1) pending[col] = rs - 1;
          col += 1;
        }
      });
      fillSpans();
      return out;
    }).filter((row) => row.length);
    if (!cells.length || typeof WebImporter === 'undefined') {
      table.removeAttribute('data-source-table');
      return;
    }
    // eslint-disable-next-line no-undef
    const name = hasHeaderRow(rows) ? 'table-comparison' : 'table-comparison (dark)';
    // eslint-disable-next-line no-undef
    const block = WebImporter.Blocks.createBlock(document, { name, cells });
    table.replaceWith(block);
  });
  safeQueryAll(element, '[data-source-table]').forEach((t) => t.removeAttribute('data-source-table'));
}

export default function transform(hookName, element, payload) {
  const document = (payload && payload.document) || element.ownerDocument;

  if (hookName === 'beforeTransform') {
    replayPageCleanup(document, payload);
    applyCleanupRules(document, payload);
    markCallsToAction(document);
    // hidden app error states (calculator) and the site-wide disclosure band below the app-page footer
    // (the EDS footer already carries it)
    safeQueryAll(document, '.rec-error-handler.hidden, .rec-error-handler[aria-hidden="true"]').forEach((el) => el.remove());
    safeQueryAll(document, '#disclosure').forEach((el) => { if (!el.closest('.root.responsivegrid')) el.remove(); });
    // FP components style a <p> as their title (flexible-content-area__title, feature-card__title ...):
    // make it a heading so it keeps its weight; parsers still find it by class
    safeQueryAll(document, 'p[class*="__title"]').forEach((p) => {
      if (!p.textContent.trim() || p.closest('table, button, a, label')) return;
      const h = document.createElement('h3');
      h.className = p.className;
      h.append(...p.childNodes);
      p.replaceWith(h);
    });
    // the source's own data tables (not block tables built later by parsers)
    safeQueryAll(document, 'table').forEach((t) => t.setAttribute('data-source-table', ''));
  }

  if (hookName === 'afterTransform') {
    rewriteLinks(element);
    convertSourceTables(element, document);
    // a heading that wraps paragraphs is styled as body text on the source (disclaimers): unwrap it.
    // A page title (h1) stays a heading: subpage headers wrap it as <h1><p>&nbsp;</p><p>Title</p></h1>
    safeQueryAll(element, 'h1, h2, h3, h4, h5, h6').forEach((h) => {
      if (!h.querySelector(':scope > p')) return;
      if (h.tagName === 'H1') {
        const parts = [...h.querySelectorAll(':scope > p')]
          .filter((p) => p.textContent.replace(/\u00a0/g, ' ').trim());
        if (parts.length) {
          const kept = [];
          parts.forEach((p, i) => {
            if (i) kept.push(document.createTextNode(' '));
            kept.push(...p.childNodes);
          });
          h.replaceChildren(...kept);
          return;
        }
      }
      h.replaceWith(...h.childNodes);
    });
    // AEM stores headings as plain text and drops <sup>: keep trademark symbols as plain characters
    safeQueryAll(element, 'h1 sup, h2 sup, h3 sup, h4 sup, h5 sup, h6 sup').forEach((sup) => {
      if (/^[\s®™℠©]+$/.test(sup.textContent)) sup.replaceWith(document.createTextNode(sup.textContent.trim()));
    });
    removeChrome(element, document);
  }
}
