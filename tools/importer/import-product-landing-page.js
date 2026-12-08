/* eslint-disable */
/* global WebImporter */

import tabsProductParser from './parsers/tabs-product.js';
import columnsFeatureParser from './parsers/columns-feature.js';
import cardsProductParser from './parsers/cards-product.js';
import tabsSectionParser from './parsers/tabs-section.js';
import heroBannerParser from './parsers/hero-banner.js';
import contactFormParser from './parsers/contact-form.js';
import cardsIconParser from './parsers/cards-icon.js';
import accordionToggleParser from './parsers/accordion-toggle.js';
import jacksonCleanupTransformer from './transformers/jackson-cleanup.js';
import jacksonSectionsTransformer from './transformers/jackson-sections.js';

const PAGE_TEMPLATE = {
  "name": "product-landing-page",
  "urls": [
    "https://www.jackson.com/annuities/fixed-index-annuities/jackson-income-assurance.html",
    "https://www.jackson.com/annuities/registered-index-linked-annuities/market-link-pro-suite.html",
    "https://www.jackson.com/annuities/variable-annuities/elite-access-suite.html",
    "https://www.jackson.com/annuities/variable-annuities/perspective-family.html",
    "https://www.jackson.com/financial-professional.html",
    "https://www.jackson.com/annuities/fixed-index-annuities/jackson-fixed-index-accumulation.html",
    "https://www.jackson.com/annuities/variable-annuities/jackson-retirement-investment-annuity.html"
  ],
  "description": "Product page opening with a text panel over a photo hero and in-page product tabs, then icon highlights, split image/text promo and literature card grid",
  "blocks": [
    {
      "name": "tabs-product",
      "instances": [
        "div.step-progress-bar.v2"
      ],
      "pageInstances": {
        "https://www.jackson.com/annuities/fixed-index-annuities/jackson-income-assurance.html": [
          "body > div.responsive.brandEvolution > div > div > div.full-width-container.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.step-progress-bar.v2"
        ],
        "https://www.jackson.com/annuities/registered-index-linked-annuities/market-link-pro-suite.html": [
          "body > div.responsive.brandEvolution > div > div > div.full-width-container.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(1)"
        ],
        "https://www.jackson.com/annuities/variable-annuities/elite-access-suite.html": [
          "body > div.responsive.brandEvolution > div > div > div.full-width-container.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.step-progress-bar.v2"
        ],
        "https://www.jackson.com/annuities/variable-annuities/perspective-family.html": [
          "body > div.responsive.brandEvolution > div > div > div.full-width-container.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.step-progress-bar.v2"
        ],
        "https://www.jackson.com/annuities/fixed-index-annuities/jackson-fixed-index-accumulation.html": [
          "body > div.responsive.brandEvolution > div > div > div.full-width-container.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.step-progress-bar.v2"
        ],
        "https://www.jackson.com/annuities/variable-annuities/jackson-retirement-investment-annuity.html": [
          "body > div.responsive.brandEvolution > div > div > div.full-width-container.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.step-progress-bar.v2"
        ]
      }
    },
    {
      "name": "columns-feature",
      "instances": [
        "div.comparison-highlight-layout"
      ],
      "pageInstances": {
        "https://www.jackson.com/annuities/fixed-index-annuities/jackson-income-assurance.html": [
          "body > div.responsive.brandEvolution > div > div > div.full-width-container.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.comparison-highlight-layout"
        ],
        "https://www.jackson.com/annuities/variable-annuities/elite-access-suite.html": [
          "body > div.responsive.brandEvolution > div > div > div.full-width-container.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.comparison-highlight-layout"
        ],
        "https://www.jackson.com/annuities/variable-annuities/perspective-family.html": [
          "body > div.responsive.brandEvolution > div > div > div.full-width-container.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.comparison-highlight-layout"
        ],
        "https://www.jackson.com/financial-professional.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3)",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(5)",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(6)",
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(7)"
        ],
        "https://www.jackson.com/annuities/fixed-index-annuities/jackson-fixed-index-accumulation.html": [
          "body > div.responsive.brandEvolution > div > div > div.full-width-container.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.comparison-highlight-layout"
        ]
      }
    },
    {
      "name": "cards-product",
      "instances": [
        "div.card-container__cards"
      ],
      "pageInstances": {
        "https://www.jackson.com/annuities/fixed-index-annuities/jackson-income-assurance.html": [
          "#expVar-875772789 > div > div > div > div"
        ],
        "https://www.jackson.com/financial-professional.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.card-container.v1 > div > div > div.card-container__cards"
        ],
        "https://www.jackson.com/annuities/fixed-index-annuities/jackson-fixed-index-accumulation.html": [
          "#expVar-1221788997 > div > div > div > div"
        ]
      }
    },
    {
      "name": "tabs-section",
      "instances": [],
      "pageInstances": {
        "https://www.jackson.com/annuities/registered-index-linked-annuities/market-link-pro-suite.html": [
          "body > div.responsive.brandEvolution > div > div > div.full-width-container.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3)"
        ],
        "https://www.jackson.com/annuities/variable-annuities/elite-access-suite.html": [
          "body > div.responsive.brandEvolution > div > div > div.full-width-container.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.experiencefragment-personalization"
        ],
        "https://www.jackson.com/annuities/variable-annuities/perspective-family.html": [
          "body > div.responsive.brandEvolution > div > div > div.full-width-container.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.experiencefragment-personalization"
        ]
      }
    },
    {
      "name": "hero-banner",
      "instances": [
        "div.home-page-hero.v1"
      ],
      "pageInstances": {
        "https://www.jackson.com/financial-professional.html": [
          "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.home-page-hero.v1"
        ]
      }
    },
    {
      "name": "contact-form",
      "instances": [],
      "pageInstances": {
        "https://www.jackson.com/annuities/variable-annuities/jackson-retirement-investment-annuity.html": [
          "body > div.responsive.brandEvolution > div > div > div.full-width-container.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.experiencefragment"
        ]
      }
    }
  ],
  "sections": [
    {
      "id": "s1",
      "name": "experiencefragment",
      "selector": [
        "div.experiencefragment"
      ],
      "style": null,
      "blocks": [],
      "defaultContent": []
    },
    {
      "id": "s2",
      "name": "full-width-container",
      "selector": [
        "div.full-width-container"
      ],
      "style": null,
      "blocks": [],
      "defaultContent": []
    },
    {
      "id": "s3",
      "name": "div",
      "selector": [
        "body > div:nth-of-type(4)"
      ],
      "style": null,
      "blocks": [],
      "defaultContent": []
    },
    {
      "id": "s4",
      "name": "content-wrapper",
      "selector": [
        "div.content-wrapper.v1"
      ],
      "style": null,
      "blocks": [],
      "defaultContent": []
    },
    {
      "id": "s5",
      "name": "section",
      "selector": [
        "#background-mask"
      ],
      "style": null,
      "blocks": [],
      "defaultContent": []
    },
    {
      "id": "s6",
      "name": "section",
      "selector": [
        "#cludoSearchProperties"
      ],
      "style": null,
      "blocks": [],
      "defaultContent": []
    },
    {
      "id": "s7",
      "name": "div",
      "selector": [
        "body > div:nth-of-type(5)"
      ],
      "style": null,
      "blocks": [],
      "defaultContent": []
    }
  ],
  "pageCleanup": {
    "https://www.jackson.com/annuities/fixed-index-annuities/jackson-income-assurance.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(26)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cookie-consent__placeholder.hidden"
    ],
    "https://www.jackson.com/annuities/registered-index-linked-annuities/market-link-pro-suite.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(26)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/annuities/variable-annuities/elite-access-suite.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cookie-consent__placeholder.hidden"
    ],
    "https://www.jackson.com/annuities/variable-annuities/perspective-family.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(26)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cookie-consent__placeholder.hidden"
    ],
    "https://www.jackson.com/financial-professional.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(25)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ],
    "https://www.jackson.com/annuities/fixed-index-annuities/jackson-fixed-index-accumulation.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(26)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "div.cookie-consent__placeholder.hidden"
    ],
    "https://www.jackson.com/annuities/variable-annuities/jackson-retirement-investment-annuity.html": [
      "#onetrust-banner-sdk",
      "html > body:nth-child(2) > div:nth-child(29)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk"
    ]
  },
  "fragmentBlocks": [
    {
      "name": "hero-banner",
      "selector": "div.image-herospace"
    },
    {
      "name": "cards-product",
      "selector": "div.promo-card-wrapper"
    },
    {
      "name": "cards-icon",
      "selector": "div.cta-icon-card-wrapper"
    },
    {
      "name": "cards-icon",
      "selector": "div.cta-list-wrapper"
    },
    {
      "name": "accordion-toggle",
      "selector": "div.accordion.base-version"
    },
    {
      "name": "cards-product",
      "selector": "div.cta-product-card-wrapper"
    }
  ]
};

const parsers = {
  'tabs-product': tabsProductParser,
  'columns-feature': columnsFeatureParser,
  'cards-product': cardsProductParser,
  'tabs-section': tabsSectionParser,
  'hero-banner': heroBannerParser,
  'contact-form': contactFormParser,
  'cards-icon': cardsIconParser,
  'accordion-toggle': accordionToggleParser,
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
