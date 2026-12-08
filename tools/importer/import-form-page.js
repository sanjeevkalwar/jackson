/* eslint-disable */
/* global WebImporter */

import cardsProductParser from './parsers/cards-product.js';
import formsFinderParser from './parsers/forms-finder.js';
import tableComparisonParser from './parsers/table-comparison.js';
import accountFormParser from './parsers/account-form.js';
import jacksonCleanupTransformer from './transformers/jackson-cleanup.js';
import jacksonSectionsTransformer from './transformers/jackson-sections.js';

const PAGE_TEMPLATE = {
  "name": "form-page",
  "urls": [
    "https://www.jackson.com/forms/forms.xhtml",
    "https://www.jackson.com/login/register.xhtml"
  ],
  "description": "Page with a left-aligned title above a multi-field form or form finder, then disclosures",
  "blocks": [
    {
      "name": "cards-product",
      "instances": [
        "div.formUploadBoxes"
      ],
      "pageInstances": {
        "https://www.jackson.com/forms/forms.xhtml": [
          "#page > div > div > div.formUploadBoxes"
        ]
      }
    },
    {
      "name": "forms-finder",
      "instances": [
        "div.formsControls > ul"
      ],
      "pageInstances": {
        "https://www.jackson.com/forms/forms.xhtml": [
          "#formsForm > div.formsControls > div > div:nth-child(1)",
          "#formsForm > div.formsControls > ul:nth-child(3)",
          "#formsForm > div.formsControls > ul:nth-child(4)",
          "#formsForm\\:formsTable_paginator_bottom"
        ]
      }
    },
    {
      "name": "table-comparison",
      "instances": [
        "div.ui-datatable-tablewrapper"
      ],
      "pageInstances": {
        "https://www.jackson.com/forms/forms.xhtml": [
          "#formsForm\\:formsTable > div.ui-datatable-tablewrapper"
        ]
      }
    },
    {
      "name": "account-form",
      "instances": [
        "div.mainContent"
      ],
      "pageInstances": {
        "https://www.jackson.com/login/register.xhtml": [
          "#page > div > div.mainContent"
        ]
      }
    }
  ],
  "sections": [
    {
      "id": "s1",
      "name": "section",
      "selector": [
        "#container"
      ],
      "style": null,
      "blocks": [],
      "defaultContent": []
    },
    {
      "id": "s2",
      "name": "section",
      "selector": [
        "#mastContainer"
      ],
      "style": null,
      "blocks": [],
      "defaultContent": []
    },
    {
      "id": "s3",
      "name": "pageWrapper",
      "selector": [
        "div.pageWrapper.forms"
      ],
      "style": null,
      "blocks": [],
      "defaultContent": []
    },
    {
      "id": "s4",
      "name": "pageDisclosures",
      "selector": [
        "div.pageDisclosures.contentWidth"
      ],
      "style": null,
      "blocks": [],
      "defaultContent": []
    },
    {
      "id": "s5",
      "name": "section",
      "selector": [
        "#disclosure"
      ],
      "style": "bg-474546",
      "blocks": [],
      "defaultContent": []
    },
    {
      "id": "s6",
      "name": "div",
      "selector": [
        "body > div:nth-of-type(6)"
      ],
      "style": null,
      "blocks": [],
      "defaultContent": []
    },
    {
      "id": "s7",
      "name": "pageWrapper",
      "selector": [
        "div.pageWrapper.wideAside"
      ],
      "style": null,
      "blocks": [],
      "defaultContent": []
    }
  ],
  "pageCleanup": {
    "https://www.jackson.com/forms/forms.xhtml": [
      "#onetrust-banner-sdk",
      "body.responsive > div:nth-child(33)",
      "#QSIFeedbackButton-target-container",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#formsForm\\:formsTable\\:1\\:j_idt291",
      "#formsForm\\:formsTable\\:2\\:j_idt291",
      "#formsForm\\:formsTable\\:3\\:j_idt291",
      "#formsForm\\:formsTable\\:4\\:j_idt291",
      "#formsForm\\:formsTable\\:6\\:j_idt291",
      "#formsForm\\:formsTable\\:7\\:j_idt291",
      "#formsForm\\:formsTable\\:8\\:j_idt291",
      "#formsForm\\:productTypeFilter_panel",
      "#formsForm\\:productNameFilter_panel",
      "#formsForm\\:transactionTypeFilter_panel",
      "#formsForm\\:stateFilter_panel",
      "#formsForm\\:formsTable\\:j_idt298_panel",
      "#j_idt49\\:sessionManagerForm\\:sessionExpireDialog",
      "#emailDialogForm\\:j_idt304",
      "#protectedForm\\:j_idt309"
    ],
    "https://www.jackson.com/login/register.xhtml": [
      "#onetrust-banner-sdk",
      "#onetrust-style",
      "#onetrust-consent-sdk",
      "#registerForm\\:j_idt154",
      "#registerForm\\:j_idt171",
      "#registerForm\\:j_idt179",
      "#j_idt49\\:sessionManagerForm\\:sessionExpireDialog",
      "#registerForm\\:j_idt264"
    ]
  }
};

const parsers = {
  'cards-product': cardsProductParser,
  'forms-finder': formsFinderParser,
  'table-comparison': tableComparisonParser,
  'account-form': accountFormParser,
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
