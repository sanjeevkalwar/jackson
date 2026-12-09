/* eslint-disable */
/* global WebImporter */

import fundViewerParser from './parsers/fund-viewer.js';
import jacksonCleanupTransformer from './transformers/jackson-cleanup.js';
import jacksonSectionsTransformer from './transformers/jackson-sections.js';

const PAGE_TEMPLATE = {
  "name": "fund-viewer",
  "urls": [
    "https://www.jackson.com/fund-literature/jnl-american-funds-balanced-fund.html",
    "https://www.jackson.com/fund-literature/jnl-american-funds-bond-fund-of-america-fund.html",
    "https://www.jackson.com/fund-literature/jnl-american-funds-capital-income-builder-fund.html",
    "https://www.jackson.com/fund-literature/jnl-american-funds-global-growth-fund.html",
    "https://www.jackson.com/fund-literature/jnl-american-funds-growth-fund.html",
    "https://www.jackson.com/fund-literature/jnl-american-funds-growth-income-fund.html",
    "https://www.jackson.com/fund-literature/jnl-american-funds-international-fund.html",
    "https://www.jackson.com/fund-literature/jnl-american-funds-new-world-fund.html",
    "https://www.jackson.com/fund-literature/jnl-american-funds-washington-mutual-investors-fund.html",
    "https://www.jackson.com/fund-literature/jnl-multi-manager-alternative-fund.html",
    "https://www.jackson.com/fund-literature/jnl-multi-manager-emerging-markets-equity-fund.html",
    "https://www.jackson.com/fund-literature/jnl-multi-manager-floating-rate-income-fund.html",
    "https://www.jackson.com/fund-literature/jnl-multi-manager-global-small-cap-fund.html",
    "https://www.jackson.com/fund-literature/jnl-multi-manager-international-equity-fund.html",
    "https://www.jackson.com/fund-literature/jnl-multi-manager-international-small-cap-fund.html",
    "https://www.jackson.com/fund-literature/jnl-multi-manager-mid-cap-fund.html",
    "https://www.jackson.com/fund-literature/jnl-multi-manager-select-equity-fund.html",
    "https://www.jackson.com/fund-literature/jnl-multi-manager-small-cap-growth-fund.html",
    "https://www.jackson.com/fund-literature/jnl-multi-manager-small-cap-value-fund.html",
    "https://www.jackson.com/fund-literature/jnl-moderate-etf-allocation-fund.html",
    "https://www.jackson.com/fund-literature/jnl-moderate-growth-etf-allocation-fund.html",
    "https://www.jackson.com/fund-literature/jnl-growth-etf-allocation-fund.html",
    "https://www.jackson.com/fund-literature/jnl-american-funds-growth-allocation-fund.html",
    "https://www.jackson.com/fund-literature/jnl-american-funds-moderate-allocation-fund.html",
    "https://www.jackson.com/fund-literature/jnl-american-funds-moderate-growth-allocation-fund.html",
    "https://www.jackson.com/fund-literature/jnl-blackrock-global-allocation-fund.html",
    "https://www.jackson.com/fund-literature/jnl-blackrock-large-cap-select-growth-fund.html",
    "https://www.jackson.com/fund-literature/jnl-blackrock-global-natural-resources-fund.html",
    "https://www.jackson.com/fund-literature/jnl-causeway-international-value-select-fund.html",
    "https://www.jackson.com/fund-literature/jnl-cohen-steers-us-realty-fund.html",
    "https://www.jackson.com/fund-literature/jnl-dfa-international-core-equity-fund.html",
    "https://www.jackson.com/fund-literature/jnl-dfa-us-core-equity-fund.html",
    "https://www.jackson.com/fund-literature/jnl-dfa-us-small-cap-fund.html",
    "https://www.jackson.com/fund-literature/jnl-doubleline-core-fixed-income-fund.html",
    "https://www.jackson.com/fund-literature/jnl-doubleline-emerging-markets-fixed-income-fund.html",
    "https://www.jackson.com/fund-literature/jnl-doubleline-shiller-enhanced-cape-fund.html",
    "https://www.jackson.com/fund-literature/jnl-doubleline-total-return-fund.html",
    "https://www.jackson.com/fund-literature/jnl-dreyfus-gov-money-market-fund.html",
    "https://www.jackson.com/fund-literature/jnl-fidelity-inst-am-jpm-large-cap-growth-fund.html",
    "https://www.jackson.com/fund-literature/jnl-fidelity-institutional-am-total-bond-fund.html",
    "https://www.jackson.com/fund-literature/jnl-first-sentier-global-infrastructure-fund.html",
    "https://www.jackson.com/fund-literature/jnl-franklin-templeton-income-fund.html",
    "https://www.jackson.com/fund-literature/jnl-goldman-sachs-4-fund.html",
    "https://www.jackson.com/fund-literature/jnl-gqg-emerging-markets-equity-fund.html",
    "https://www.jackson.com/fund-literature/jnl-invesco-small-cap-growth-fund.html",
    "https://www.jackson.com/fund-literature/jnl-jpmorgan-hedged-equity-fund.html",
    "https://www.jackson.com/fund-literature/jnl-jpmorgan-midcap-growth-fund.html",
    "https://www.jackson.com/fund-literature/jnl-jpmorgan-nasdaq-hedged-equity-fund.html",
    "https://www.jackson.com/fund-literature/jnl-jpmorgan-us-government-and-quality-bond-fund.html",
    "https://www.jackson.com/fund-literature/jnl-jpmorgan-us-value-fund.html",
    "https://www.jackson.com/fund-literature/jnl-loomis-sayles-global-growth-fund.html",
    "https://www.jackson.com/fund-literature/jnl-lord-abbett-short-duration-income-fund.html",
    "https://www.jackson.com/fund-literature/jnl-mellon-emerging-markets-index-fund.html",
    "https://www.jackson.com/fund-literature/jnl-mellon-sp-500-index-fund.html",
    "https://www.jackson.com/fund-literature/jnl-mellon-sp-400-midcap-index-fund.html",
    "https://www.jackson.com/fund-literature/jnl-mellon-small-cap-index-fund.html",
    "https://www.jackson.com/fund-literature/jnl-mellon-international-index-fund.html",
    "https://www.jackson.com/fund-literature/jnl-mellon-bond-index-fund.html",
    "https://www.jackson.com/fund-literature/jnl-mellon-us-stock-market-index-fund.html",
    "https://www.jackson.com/fund-literature/jnl-mellon-dow-index-fund.html",
    "https://www.jackson.com/fund-literature/jnl-mellon-world-index-fund.html",
    "https://www.jackson.com/fund-literature/jnl-mellon-nasdaq-100-index-fund.html",
    "https://www.jackson.com/fund-literature/jnl-mellon-communication-services-sector-fund.html",
    "https://www.jackson.com/fund-literature/jnl-mellon-consumer-discretionary-sectorfund.html",
    "https://www.jackson.com/fund-literature/jnl-mellon-consumer-staples-sector-fund.html",
    "https://www.jackson.com/fund-literature/jnl-mellon-energy-sector-fund.html",
    "https://www.jackson.com/fund-literature/jnl-mellon-financial-sector-fund.html",
    "https://www.jackson.com/fund-literature/jnl-mellon-healthcare-sector-fund.html",
    "https://www.jackson.com/fund-literature/jnl-mellon-industrials-sector-fund.html",
    "https://www.jackson.com/fund-literature/jnl-mellon-information-technology-sector-fund.html",
    "https://www.jackson.com/fund-literature/jnl-mellon-materials-sector-fund.html",
    "https://www.jackson.com/fund-literature/jnl-mellon-real-estate-sector-fund.html",
    "https://www.jackson.com/fund-literature/jnl-mellon-utilities-sector-fund.html",
    "https://www.jackson.com/fund-literature/jnl-sp-500-index-fund.html",
    "https://www.jackson.com/fund-literature/jnl-mfs-equity-income-fund.html",
    "https://www.jackson.com/fund-literature/jnl-mfs-mid-cap-value-fund.html",
    "https://www.jackson.com/fund-literature/ms-smid-focus.html",
    "https://www.jackson.com/fund-literature/jnl-morningstar-us-sustainability-index-fund.html",
    "https://www.jackson.com/fund-literature/jnl-morningstar-wide-moat-index-fund.html",
    "https://www.jackson.com/fund-literature/jnl-neuberger-berman-commodity-strategy-fund.html",
    "https://www.jackson.com/fund-literature/jnl-neuberger-berman-gold-plus-strategy-fund.html",
    "https://www.jackson.com/fund-literature/jnl-neuberger-berman-strategic-income-fund.html",
    "https://www.jackson.com/fund-literature/jnl-newton-equity-income-fund.html",
    "https://www.jackson.com/fund-literature/jnl-pimco-income-fund.html",
    "https://www.jackson.com/fund-literature/jnl-pimco-investment-grade-credit-bond-fund.html",
    "https://www.jackson.com/fund-literature/jnl-pimco-real-return-fund.html",
    "https://www.jackson.com/fund-literature/jnl-ppm-america-emerging-markets-debt-fund.html",
    "https://www.jackson.com/fund-literature/jnl-ppm-america-high-yield-bond-fund.html",
    "https://www.jackson.com/fund-literature/ppma-invgrade-credit.html",
    "https://www.jackson.com/fund-literature/jnl-ppm-america-total-return-fund.html",
    "https://www.jackson.com/fund-literature/jnl-rafi-fundamental-us-small-cap-fund.html",
    "https://www.jackson.com/fund-literature/jnl-rafi-multi-factor-us-equity-fund.html",
    "https://www.jackson.com/fund-literature/jnl-trowe-price-capital-appreciation-fund.html",
    "https://www.jackson.com/fund-literature/jnl-trowe-price-capital-appreciation-equity-fund.html",
    "https://www.jackson.com/fund-literature/jnl-trowe-price-growth-stock-fund.html",
    "https://www.jackson.com/fund-literature/jnl-trowe-price-mid-cap-growth-fund.html",
    "https://www.jackson.com/fund-literature/jnl-trowe-price-short-term-bond-fund.html",
    "https://www.jackson.com/fund-literature/jnl-trowe-price-value-fund.html",
    "https://www.jackson.com/fund-literature/jnl-vanguard-moderate-etf-allocation-fund.html",
    "https://www.jackson.com/fund-literature/jnl-vanguard-moderate-growth-etf-allocation-fund.html",
    "https://www.jackson.com/fund-literature/jnl-vanguard-growth-etf-allocation-fund.html",
    "https://www.jackson.com/fund-literature/jnl-wcm-focused-international-equity-fund.html",
    "https://www.jackson.com/fund-literature/jnl-westchester-capital-event-driven-fund.html",
    "https://www.jackson.com/fund-literature/jnl-wmc-balanced-fund.html",
    "https://www.jackson.com/fund-literature/jnl-wmc-equity-income-fund.html",
    "https://www.jackson.com/fund-literature/jnl-wmc-value-fund.html",
    "https://www.jackson.com/fund-literature/jnl-jpmorgan-managed-conservative-fund.html",
    "https://www.jackson.com/fund-literature/jnl-jpmorgan-managed-moderate-fund.html",
    "https://www.jackson.com/fund-literature/jnl-jpmorgan-managed-moderate-growth-fund.html",
    "https://www.jackson.com/fund-literature/jnl-jpmorgan-managed-growth-fund.html",
    "https://www.jackson.com/fund-literature/jnl-jpmorgan-managed-aggressive-growth-fund.html",
    "https://www.jackson.com/fund-literature/jnl-conservative-allocation-fund.html",
    "https://www.jackson.com/fund-literature/jnl-moderate-allocation-fund.html",
    "https://www.jackson.com/fund-literature/jnl-moderate-growth-allocation-fund.html",
    "https://www.jackson.com/fund-literature/jnl-growth-allocation-fund.html",
    "https://www.jackson.com/fund-literature/jnl-aggressive-growth-allocation-fund.html",
    "https://www.jackson.com/fund-literature/jnl-bond-index-fund.html",
    "https://www.jackson.com/fund-literature/jnl-emerging-markets-index-fund.html",
    "https://www.jackson.com/fund-literature/jnl-international-index-fund.html",
    "https://www.jackson.com/fund-literature/jnl-mid-cap-index-fund.html",
    "https://www.jackson.com/fund-literature/jnl-small-cap-index-fund.html"
  ],
  "description": "Fund document viewer: fund name, a tab per document (prospectus, SAI, reports, holdings) and the selected PDF; opened from the fund literature table with ?tabId deep links",
  "blocks": [
    {
      "name": "fund-viewer",
      "instances": [
        "div.pdf-fund-navigation"
      ],
      "pageInstances": {}
    }
  ],
  "sections": []
};

const parsers = {
  'fund-viewer': fundViewerParser,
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
const FRAGMENT_PARENTS = [];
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
