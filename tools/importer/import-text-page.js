/* eslint-disable */
/* global WebImporter */

import accountFormParser from './parsers/account-form.js';
import productToolbarParser from './parsers/product-toolbar.js';
import contactFormParser from './parsers/contact-form.js';
import tabsSectionParser from './parsers/tabs-section.js';
import cardsProductParser from './parsers/cards-product.js';
import contactUsParser from './parsers/contact-us.js';
import heroBannerParser from './parsers/hero-banner.js';
import tableComparisonParser from './parsers/table-comparison.js';
import jacksonCleanupTransformer from './transformers/jackson-cleanup.js';
import jacksonSectionsTransformer from './transformers/jackson-sections.js';

const PAGE_TEMPLATE = {
  "name": "text-page",
  "urls": [
    "https://www.jackson.com/accessibility.html",
    "https://www.jackson.com/annuities/variable-annuities/elite-access-ii-performance-center.html",
    "https://www.jackson.com/annuities/variable-annuities/perspective-advisory-ii-performance-center.html",
    "https://www.jackson.com/annuities/variable-annuities/perspective-ii-performance-center.html",
    "https://www.jackson.com/frequently-asked-questions.html",
    "https://www.jackson.com/interval-funds.html",
    "https://www.jackson.com/legal-and-privacy.html",
    "https://www.jackson.com/performance-center.html",
    "https://www.jackson.com/annuities/fixed-index-annuities/mp-suite-historical-index-values.html",
    "https://www.jackson.com/annuities/market-value-adjustment-rates.html",
    "https://www.jackson.com/annuities/variable-annuities/elite-access-advisory-ii-performance-center.html",
    "https://www.jackson.com/annuities/variable-annuities/jackson-retirement-investment-annuity-performance-center.html",
    "https://www.jackson.com/contact-us.html",
    "https://www.jackson.com/fund-literature.html"
  ],
  "description": "Simple page with a left-aligned title and body text, optionally followed by tabs, a form or tables, then disclosures",
  "blocks": [
    {
      "name": "account-form",
      "instances": [
        "div.form",
        "div.legacy-component"
      ],
      "pageInstances": {
        "https://www.jackson.com/accessibility.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.experiencefragment > div > div.layout-container > div > div > div > div > div > div > div.form"
        ],
        "https://www.jackson.com/annuities/variable-annuities/elite-access-ii-performance-center.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.legacy-component"
        ],
        "https://www.jackson.com/annuities/variable-annuities/perspective-advisory-ii-performance-center.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.legacy-component"
        ],
        "https://www.jackson.com/annuities/variable-annuities/perspective-ii-performance-center.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.legacy-component"
        ],
        "https://www.jackson.com/annuities/fixed-index-annuities/mp-suite-historical-index-values.html": [
          "body > div.responsive.brandEvolution > div > div > div:nth-child(4) > section > div > div.legacy-component"
        ],
        "https://www.jackson.com/annuities/market-value-adjustment-rates.html": [
          "body > div.responsive.brandEvolution > div > div > div:nth-child(4) > section > div > div.legacy-component"
        ],
        "https://www.jackson.com/annuities/variable-annuities/elite-access-advisory-ii-performance-center.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.legacy-component"
        ],
        "https://www.jackson.com/annuities/variable-annuities/jackson-retirement-investment-annuity-performance-center.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.legacy-component"
        ]
      }
    },
    {
      "name": "product-toolbar",
      "instances": [],
      "pageInstances": {
        "https://www.jackson.com/annuities/variable-annuities/elite-access-ii-performance-center.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.experiencefragment"
        ],
        "https://www.jackson.com/annuities/variable-annuities/perspective-ii-performance-center.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.experiencefragment-personalization"
        ],
        "https://www.jackson.com/annuities/variable-annuities/perspective-advisory-ii-performance-center.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.experiencefragment-personalization"
        ],
        "https://www.jackson.com/annuities/variable-annuities/elite-access-advisory-ii-performance-center.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.experiencefragment-personalization"
        ],
        "https://www.jackson.com/annuities/variable-annuities/jackson-retirement-investment-annuity-performance-center.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.experiencefragment"
        ]
      }
    },
    {
      "name": "contact-form",
      "instances": [],
      "pageInstances": {}
    },
    {
      "name": "tabs-section",
      "instances": [
        "div.tab-container.v4"
      ],
      "pageInstances": {
        "https://www.jackson.com/frequently-asked-questions.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.tab-container.v4"
        ],
        "https://www.jackson.com/legal-and-privacy.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.tab-container.v4"
        ]
      }
    },
    {
      "name": "cards-product",
      "instances": [
        "div.layout-container",
        "div.three-column"
      ],
      "pageInstances": {
        "https://www.jackson.com/interval-funds.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.layout-container"
        ],
        "https://www.jackson.com/performance-center.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.layout-container > div > div.three-column"
        ]
      }
    },
    {
      "name": "contact-us",
      "instances": [
        "div.contact-reason > div",
        "div.two-column"
      ],
      "pageInstances": {
        "https://www.jackson.com/contact-us.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.contact-us > div > div.contact-reason > div:nth-child(1)",
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.contact-us > div > div.contact-reason > div:nth-child(2)",
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.contact-us > div > div.two-column"
        ]
      }
    },
    {
      "name": "hero-banner",
      "instances": [],
      "pageInstances": {
        "https://www.jackson.com/contact-us.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.contact-locations > div > div > div > div.location.tennessee > div > div.title"
        ]
      }
    },
    {
      "name": "table-comparison",
      "instances": [
        "div.table.v4"
      ],
      "pageInstances": {
        "https://www.jackson.com/fund-literature.html": [
          "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.table.v4"
        ]
      }
    }
  ],
  "sections": [
    {
      "id": "s1",
      "name": "full-width-container",
      "selector": [
        "div.full-width-container"
      ],
      "style": null,
      "blocks": [],
      "defaultContent": []
    },
    {
      "id": "s2",
      "name": "toggle-container",
      "selector": [
        "div.toggle-container.fixed"
      ],
      "style": null,
      "blocks": [],
      "defaultContent": []
    },
    {
      "id": "s3",
      "name": "experiencefragment",
      "selector": [
        "div.experiencefragment"
      ],
      "style": "bg-dbcfc7",
      "blocks": [],
      "defaultContent": []
    },
    {
      "id": "s4",
      "name": "body-content",
      "selector": [
        "div.body-content.base-version"
      ],
      "style": null,
      "blocks": [],
      "defaultContent": []
    },
    {
      "id": "s5",
      "name": "div",
      "selector": [
        "body > div:nth-of-type(4)"
      ],
      "style": null,
      "blocks": [],
      "defaultContent": []
    },
    {
      "id": "s6",
      "name": "div",
      "selector": [
        "body > div:nth-of-type(5)"
      ],
      "style": null,
      "blocks": [],
      "defaultContent": []
    },
    {
      "id": "s7",
      "name": "div",
      "selector": [
        "body > div:nth-of-type(3)"
      ],
      "style": null,
      "blocks": [],
      "defaultContent": []
    }
  ],
  "pageCleanup": {
    "https://www.jackson.com/accessibility.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(19)",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/annuities/variable-annuities/elite-access-ii-performance-center.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(28)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#perfForm\\:j_idt109",
      "#perfForm\\:j_idt112",
      "div.ui-dialog.ui-corner-all"
    ],
    "https://www.jackson.com/annuities/variable-annuities/perspective-advisory-ii-performance-center.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(28)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#perfForm\\:j_idt109",
      "#perfForm\\:j_idt112",
      "div.ui-dialog.ui-corner-all"
    ],
    "https://www.jackson.com/annuities/variable-annuities/perspective-ii-performance-center.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(28)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#perfForm\\:j_idt109",
      "#perfForm\\:j_idt112",
      "div.ui-dialog.ui-corner-all"
    ],
    "https://www.jackson.com/frequently-asked-questions.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/interval-funds.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/legal-and-privacy.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/performance-center.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/annuities/fixed-index-annuities/mp-suite-historical-index-values.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(28)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.ui-dialog.ui-corner-all"
    ],
    "https://www.jackson.com/annuities/market-value-adjustment-rates.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(27)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.ui-dialog.ui-corner-all"
    ],
    "https://www.jackson.com/annuities/variable-annuities/elite-access-advisory-ii-performance-center.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(26)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.ui-dialog.ui-corner-all"
    ],
    "https://www.jackson.com/annuities/variable-annuities/jackson-retirement-investment-annuity-performance-center.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(28)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#perfForm\\:j_idt109",
      "#perfForm\\:j_idt112",
      "div.ui-dialog.ui-corner-all"
    ],
    "https://www.jackson.com/contact-us.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(22)",
      "html > body:nth-child(2) > div:nth-child(27)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/fund-literature.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ]
  }
};

const parsers = {
  'account-form': accountFormParser,
  'product-toolbar': productToolbarParser,
  'contact-form': contactFormParser,
  'tabs-section': tabsSectionParser,
  'cards-product': cardsProductParser,
  'contact-us': contactUsParser,
  'hero-banner': heroBannerParser,
  'table-comparison': tableComparisonParser,
};
// Late transformers change the DOM (section <hr> markers, shared fragments), so their beforeTransform
// runs after block discovery.
const sectionTransformers = [jacksonSectionsTransformer];
const fragmentTransformers = [];
const lateTransformers = [...sectionTransformers, ...fragmentTransformers];
// Page corrections ({sitename}-page-corrections.js, when it exists) run last.
const correctionTransformers = [];
const transformers = [jacksonCleanupTransformer, ...lateTransformers, ...correctionTransformers];
const earlyTransformers = transformers.filter((fn) => !lateTransformers.includes(fn));
// Catalog selectors (pageInstances, pageCleanup) count the <script> and <hr> elements the importer
// removes before transform, so a catalog template finds its targets in preprocess.
const CATALOG = Boolean(PAGE_TEMPLATE.pageCleanup || PAGE_TEMPLATE.blocks.some((b) => b.pageInstances));
// Blocks whose parser moves panel content into fragments (params.fragments); the other parsers run
// on each fragment's content before it is written.
const FRAGMENT_PARENTS = ['tabs-section', 'tabs-product', 'tabs-hero'];
const PARSE_FRAGMENT_BLOCKS = false;

function executeTransformers(hookName, element, payload, list = transformers) {
  const enhancedPayload = { ...payload, template: payload.params?.targets?.template || PAGE_TEMPLATE };
  list.forEach((fn) => {
    try { fn(hookName, element, enhancedPayload); }
    catch (e) { console.error(`Transformer failed at ${hookName}:`, e); }
  });
}

function findBlocksOnPage(document, template, url) {
  const pageBlocks = [];
  const pageKey = (u) => {
    try { const { origin, pathname } = new URL(u); return `${origin}${pathname.replace(/\/$/, '')}`; }
    catch { return u; }
  };
  const key = pageKey(url);
  const claim = (blockDef, selector) => {
    let matches = [];
    try { matches = document.querySelectorAll(selector); } catch { return; }
    matches.forEach((element) => {
      if (pageBlocks.some((b) => b.element === element || b.element.contains(element) || element.contains(b.element))) return;
      pageBlocks.push({ name: blockDef.name, selector, element });
    });
  };
  template.blocks.forEach((blockDef) => {
    const entry = Object.entries(blockDef.pageInstances || {}).find(([u]) => pageKey(u) === key);
    (entry ? entry[1] : []).forEach((selector) => claim(blockDef, selector));
  });
  template.blocks.forEach((blockDef) => (blockDef.instances || []).forEach((selector) => claim(blockDef, selector)));
  return pageBlocks;
}

// Blocks inside a fragment's content: the template's general instances, scoped to the fragment.
// Only selectors that belong to exactly one block are used: an ambiguous one stays page content.
const SELECTOR_OWNERS = PAGE_TEMPLATE.blocks.reduce((owners, b) => {
  (b.instances || []).forEach((s) => { owners[s] = (owners[s] || 0) + 1; });
  return owners;
}, {});
// Template-level panel rules (PAGE_TEMPLATE.fragmentBlocks: [{ name, selector }]), checked in order:
// exact shapes known to sit inside tab panels; used instead of the general instances when present.
function parseFragmentBlocks(fragment, document, url, params) {
  const found = [];
  const claimIn = (name, selector) => {
    let matches = [];
    try { matches = fragment.querySelectorAll(selector); } catch { return; }
    matches.forEach((element) => {
      if (found.some((b) => b.element === element || b.element.contains(element) || element.contains(b.element))) return;
      found.push({ name, selector, element });
    });
  };
  if (PAGE_TEMPLATE.fragmentBlocks) {
    PAGE_TEMPLATE.fragmentBlocks.forEach(({ name, selector }) => claimIn(name, selector));
  } else PAGE_TEMPLATE.blocks.forEach((blockDef) => {
    if (FRAGMENT_PARENTS.includes(blockDef.name)) return;
    (blockDef.instances || []).filter((s) => SELECTOR_OWNERS[s] === 1).forEach((selector) => {
      let matches = [];
      try { matches = fragment.querySelectorAll(selector); } catch { return; }
      matches.forEach((element) => {
        if (found.some((b) => b.element === element || b.element.contains(element) || element.contains(b.element))) return;
        found.push({ name: blockDef.name, selector, element });
      });
    });
  });
  found.forEach((block) => {
    if (!fragment.contains(block.element)) return;
    try { parsers[block.name](block.element, { document, url, params }); }
    catch (e) { console.error(`Failed to parse ${block.name} in fragment:`, e); }
  });
  return found.map((b) => b.name);
}

// Runs the early transformers, then marks each block and section target with an attribute: the
// importer re-creates the body before transform, so only attributes survive, not element references.
function markPageTargets(payload) {
  const { document, params } = payload;
  executeTransformers('beforeTransform', document.body, payload, earlyTransformers);
  const blocks = findBlocksOnPage(document, PAGE_TEMPLATE, params.originalURL).map(({ name, selector, element }, i) => {
    element.setAttribute('data-excat-block', String(i));
    return { name, selector };
  });
  const sections = (PAGE_TEMPLATE.sections || []).map((section, i) => {
    const target = (section.selector || []).map((s) => { try { return document.querySelector(s); } catch { return null; } }).find(Boolean);
    if (!target) return section;
    target.setAttribute('data-excat-section', String(i));
    return { ...section, selector: [`[data-excat-section="${i}"]`] };
  });
  params.targets = { blocks, template: { ...PAGE_TEMPLATE, sections } };
}

export default {
  preprocess: (payload) => {
    if (CATALOG) markPageTargets(payload);
  },
  transform: (payload) => {
    const { document, url, params } = payload;
    const main = document.body;
    params.fragments = [];

    if (!params.targets) markPageTargets(payload);
    const pageBlocks = params.targets.blocks
      .map((block, i) => ({ ...block, element: document.querySelector(`[data-excat-block="${i}"]`) }))
      .filter((block) => block.element);
    executeTransformers('beforeTransform', main, { ...payload, pageBlocks }, lateTransformers);

    pageBlocks.forEach((block) => {
      if (!main.contains(block.element)) return;
      const parser = parsers[block.name];
      if (!parser) return;
      try { parser(block.element, { document, url, params }); }
      catch (e) { console.error(`Failed to parse ${block.name} (${block.selector}):`, e); }
    });

    executeTransformers('afterTransform', main, payload);

    main.appendChild(document.createElement('hr'));
    WebImporter.rules.createMetadata(main, document);
    WebImporter.rules.transformBackgroundImages(main, document);
    WebImporter.rules.adjustImageUrls(main, url, params.originalURL);

    // A fragment's nodes left `main` before afterTransform: parse the blocks it holds, then finalize
    // it the same way, without the page-only section breaks and metadata.
    const fragmentBlocks = [];
    params.fragments.forEach(({ element }) => {
      // Tab-panel content stays page content: the general selectors are too ambiguous inside panels
      // (several blocks share one wrapper class), and a wrong parser drops text.
      if (PARSE_FRAGMENT_BLOCKS || PAGE_TEMPLATE.fragmentBlocks) fragmentBlocks.push(...parseFragmentBlocks(element, document, url, params));
      executeTransformers('afterTransform', element, payload, earlyTransformers);
      WebImporter.rules.transformBackgroundImages(element, document);
      WebImporter.rules.adjustImageUrls(element, url, params.originalURL);
    });

    const rawPath = new URL(params.originalURL).pathname
      .replace(/\/$/, '')
      .replace(/\.html?$/, '');
    const path = WebImporter.FileUtils.sanitizePath(rawPath === '' ? '/index' : rawPath);

    return [{
      element: main,
      path,
      report: {
        title: document.title, template: PAGE_TEMPLATE.name, blocks: pageBlocks.map((b) => b.name), fragmentBlocks,
      },
    }, ...params.fragments];
  },
};
