/* eslint-disable */
var CustomImportScript = (() => {
  var __defProp = Object.defineProperty;
  var __defProps = Object.defineProperties;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __pow = Math.pow;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a, prop, b[prop]);
      }
    return a;
  };
  var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // tools/importer/import-fund-viewer.js
  var import_fund_viewer_exports = {};
  __export(import_fund_viewer_exports, {
    default: () => import_fund_viewer_default
  });

  // tools/importer/parsers/fund-viewer.js
  var SOURCE_ORIGIN = "https://www.jackson.com";
  function parse(element, { document }) {
    var _a;
    const cells = [];
    const name = (((_a = element.querySelector(".pdf-fund-name")) == null ? void 0 : _a.textContent) || "").replace(/\s+/g, " ").trim();
    if (name) {
      const frag = document.createDocumentFragment();
      frag.appendChild(document.createComment(" field:title "));
      frag.appendChild(document.createTextNode(name));
      cells.push([frag]);
    }
    element.querySelectorAll(".pdf-fund-top-nav .pdf-view-tab-name, button[data-pdf-path]").forEach((button) => {
      const path = button.getAttribute("data-pdf-path");
      const label = button.textContent.replace(/\s+/g, " ").trim();
      if (!path || !label) return;
      let href;
      try {
        href = new URL(path, `${SOURCE_ORIGIN}/`).href;
      } catch (e) {
        return;
      }
      const idFrag = document.createDocumentFragment();
      const id = (button.id || "").trim();
      if (id) {
        idFrag.appendChild(document.createComment(" field:tabid "));
        idFrag.appendChild(document.createTextNode(id));
      }
      const linkFrag = document.createDocumentFragment();
      linkFrag.appendChild(document.createComment(" field:link "));
      const a = document.createElement("a");
      a.setAttribute("href", href);
      a.textContent = label;
      linkFrag.appendChild(a);
      cells.push([idFrag, linkFrag]);
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "fund-viewer", cells });
    element.replaceWith(block);
  }

  // tools/importer/transformers/jackson-cleanup.js
  var CLEANUP_RULES = [
    {
      rule: '[id*="onetrust"]',
      listedOn: ["/annuities.html", "/annuities/benefits-of-annuities.html", "/annuities/benefits-of-annuities/growth-potential.html", "/annuities/benefits-of-annuities/income-protection.html", "/annuities/benefits-of-annuities/legacy-benefits.html", "/annuities/benefits-of-annuities/tax-deferral.html", "/annuities/fixed-annuities.html", "/annuities/fixed-index-annuities.html", "/annuities/variable-annuities.html", "/annuities/variable-annuities/investment-options.html", "/cyber-security.html", "/financial-professional/annuity-products.html", "/financial-professional/annuity-products/product-match-pro.html", "/financial-professional/get-appointed.html", "/financial-professional/resources.html", "/financial-professional/why-jackson.html", "/financial-professionals.html", "/financial-professionals/client-conversation-resources.html", "/financial-professionals/insurance-professionals.html", "/financial-professionals/tools/tax-deferral-calculator.html", "/ria-and-wealth-managers.html", "/ria-and-wealth-managers/fee-based-annuity-solutions.html", "/ria-and-wealth-managers/integration-with-your-practice.html", "/ria-and-wealth-managers/making-it-easier-to-do-business.html", "/ria-and-wealth-managers/planning-tools-for-your-journey.html", "/supplier-management.html", "/the-jackson-difference.html", "/the-jackson-difference/careers.html", "/the-jackson-difference/corporate-responsibility.html", "/the-jackson-difference/supporting-our-community.html", "/the-jackson-difference/supporting-our-community/grant-application.html", "/the-jackson-difference/who-we-are.html", "/the-jackson-difference/who-we-are/jnam.html", "/the-jackson-difference/who-we-are/jnam/investment-due-diligence.html", "/the-jackson-difference/who-we-are/leaders.html", "/the-jackson-difference/who-we-are/news.html", "/your-financial-future.html", "/your-financial-future/calculators-and-tools.html", "/your-financial-future/educational-resources.html", "/your-financial-future/how-to-plan-for-retirement.html", "/your-financial-future/retirement-statistics.html", "/annuities/registered-index-linked-annuities.html", "/financial-professionals/tools.html", "/supplier-management/supplier-registration.html", "/supplier-management/supplier-update-profile.html", "/the-jackson-difference/environmental-social-governance.html", "/the-jackson-difference/financial-strength.html", "/the-jackson-difference/inclusion-and-engagement.html", "/your-financial-future/how-to-plan-for-retirement/create-income-for-life.html", "/your-financial-future/how-to-plan-for-retirement/grow-your-retirement-assets.html", "/your-financial-future/how-to-plan-for-retirement/manage-market-volatility.html", "/your-financial-future/how-to-plan-for-retirement/principal-protection.html", "/your-financial-future/your-journey-to-financial-freedom.html", "/financial-professionals/get-appointed.html"]
    },
    {
      rule: '[class*="cookie-consent"]',
      listedOn: ["/annuities/benefits-of-annuities.html", "/annuities/benefits-of-annuities/growth-potential.html", "/annuities/benefits-of-annuities/income-protection.html", "/annuities/benefits-of-annuities/legacy-benefits.html", "/annuities/benefits-of-annuities/tax-deferral.html", "/annuities/fixed-annuities.html", "/annuities/fixed-index-annuities.html", "/annuities/variable-annuities.html", "/cyber-security.html", "/financial-professional/annuity-products.html", "/financial-professional/resources.html", "/financial-professionals.html", "/financial-professionals/client-conversation-resources.html", "/financial-professionals/tools/tax-deferral-calculator.html", "/ria-and-wealth-managers/fee-based-annuity-solutions.html", "/ria-and-wealth-managers/making-it-easier-to-do-business.html", "/your-financial-future/educational-resources.html", "/annuities/registered-index-linked-annuities.html", "/your-financial-future/how-to-plan-for-retirement/create-income-for-life.html", "/your-financial-future/how-to-plan-for-retirement/grow-your-retirement-assets.html", "/your-financial-future/how-to-plan-for-retirement/manage-market-volatility.html", "/your-financial-future/how-to-plan-for-retirement/principal-protection.html"]
    },
    {
      rule: '[id*="truste"]',
      listedOn: ["/financial-professionals/client-conversation-resources.html"]
    }
  ];
  var CONTENT_ROOT_SELECTOR = [
    "div.root.responsivegrid > div.aem-Grid > div.body-content",
    "div.root.responsivegrid > div.aem-Grid > div.full-width-container",
    "div.root.responsivegrid > div.aem-Grid > div.content-wrapper"
  ].join(", ");
  var CHROME_SELECTORS = [
    // header / masthead (v1 and v2), site selector bar, primary and secondary navigation
    "div.masthead",
    "div.site-selector-bar",
    "div.fragment-navigation",
    // breadcrumbs
    "div.breadcrumb",
    "nav.cmp-breadcrumb",
    // footer (v1 and v2)
    "div.global-footer",
    "footer.global-footer-wrapper",
    // profile view toggle, session timeout dialogs, page mask, site search config
    "div.toggle-container",
    "div.session-timeout-panel",
    "div.session-timeout-dialog__block",
    "#background-mask",
    "#cludoSearchProperties",
    // consent, feedback and marketing widgets
    '[id*="onetrust"]',
    '[class*="cookie-consent"]',
    "#QSIFeedbackButton-target-container",
    '[id^="QSIFeedback"]',
    '[id^="ZN_"]',
    '[id^="batBeacon"]',
    "#mktoStyleLoaded",
    "form.mktoForm",
    "#MktoForms2XDIframe",
    // skip links
    "a.skip-link",
    "a.skip-to-content",
    // non-authorable elements
    "script",
    "style",
    "noscript",
    "link",
    "meta"
  ];
  var TRACKING_ATTRIBUTES = /^(on[a-z]+|data-(analytics|track|gtm|tealium|adobe|dtm)[a-z-]*)$/i;
  function pageKey(u) {
    try {
      const { origin, pathname } = new URL(u);
      return `${origin}${pathname.replace(/\/$/, "")}`;
    } catch (e) {
      return u;
    }
  }
  function pagePath(u) {
    try {
      return new URL(u).pathname.replace(/\/$/, "");
    } catch (e) {
      return u;
    }
  }
  function currentUrl(document, payload) {
    return payload && payload.params && payload.params.originalURL || payload && payload.url || document && (document.baseURI || document.location && document.location.href) || "";
  }
  function safeQueryAll(root, selector) {
    try {
      return Array.from(root.querySelectorAll(selector));
    } catch (e) {
      return [];
    }
  }
  function contentRoots(document) {
    return safeQueryAll(document, CONTENT_ROOT_SELECTOR).filter((el) => !el.querySelector("div.masthead, footer, div.global-footer"));
  }
  function inContent(el, roots) {
    return roots.some((root) => root === el || root.contains(el) || el.contains(root));
  }
  function isConsentFalsePositive(el, roots) {
    const id = el.id || "";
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
      if (listedOn.some((p) => p.replace(/\/$/, "") === path)) return;
      safeQueryAll(document, rule).forEach((el) => {
        if (!el.isConnected) return;
        if (inContent(el, roots)) return;
        if (el === document.body || el === document.documentElement || el.contains(document.body)) return;
        el.remove();
      });
    });
  }
  function hasAuthorableContent(el) {
    return Boolean(el.textContent.trim() || el.querySelector("img, picture, video, iframe, table"));
  }
  function removeChrome(element, document) {
    const roots = contentRoots(document);
    safeQueryAll(element, "div.root.responsivegrid > div.aem-Grid > div").forEach((col) => {
      if (roots.includes(col)) return;
      if (col.querySelector("div.masthead, footer, div.global-footer, div.toggle-container") || col.matches("div.toggle-container")) {
        col.remove();
      }
    });
    safeQueryAll(element, "div.root.responsivegrid > div.aem-Grid > div").forEach((col) => {
      if (!hasAuthorableContent(col)) col.remove();
    });
    CHROME_SELECTORS.forEach((selector) => {
      safeQueryAll(element, selector).forEach((el) => {
        if (el.isConnected) el.remove();
      });
    });
    const remainingRoots = contentRoots(document);
    safeQueryAll(element, "header, footer, nav, aside, iframe").forEach((el) => {
      if (!el.isConnected) return;
      if (remainingRoots.length && inContent(el, remainingRoots)) return;
      el.remove();
    });
    Array.from(element.children).forEach((child) => {
      if (child.tagName === "HR" || child.tagName === "TABLE") return;
      if (!hasAuthorableContent(child)) child.remove();
    });
    safeQueryAll(element, "*").forEach((el) => {
      Array.from(el.attributes).forEach(({ name }) => {
        if (TRACKING_ATTRIBUTES.test(name)) el.removeAttribute(name);
      });
    });
  }
  var CTA_FORMATS = [
    ["a.primary-cta-button", ["strong"]],
    ["a.primary-button, a.secondary-button, a.secondary-cta-button", ["em"]],
    ["a.cta-arrow-button", ["strong", "em"]]
  ];
  function markCallsToAction(document) {
    CTA_FORMATS.forEach(([selector, tags]) => {
      safeQueryAll(document, selector).forEach((a) => {
        if (a.closest("strong, em, b, i")) return;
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
  var SOURCE_HOST = "www.jackson.com";
  function rewriteLinks(element) {
    safeQueryAll(element, "a[href]").forEach((a) => {
      const href = a.getAttribute("href");
      if (!href || href.startsWith("#") || /^(mailto|tel|javascript):/i.test(href)) return;
      let url;
      try {
        url = new URL(href, `https://${SOURCE_HOST}/`);
      } catch (e) {
        return;
      }
      if (url.hostname !== SOURCE_HOST && url.hostname !== "jackson.com") return;
      const { pathname } = url;
      if (/\.xhtml$/.test(pathname) || /^\/(app|login|registration|content\/dam|pdf)\//.test(pathname) || /\.(pdf|xlsx?|docx?|zip)$/i.test(pathname)) {
        a.setAttribute("href", url.href);
        return;
      }
      let path = pathname.replace(/\/index\.html$/, "/").replace(/\.html$/, "");
      if (path === "") path = "/";
      a.setAttribute("href", `${path}${url.search}${url.hash}`);
    });
  }
  function hasHeaderRow(rows) {
    const first = rows.find((tr) => tr.textContent.replace(/\u00a0/g, " ").trim());
    if (!first) return true;
    if (first.closest("thead") || first.querySelector("th")) return true;
    const cells = [...first.children].filter((c) => c.textContent.replace(/\u00a0/g, " ").trim());
    const norm = (s) => s.replace(/\s+/g, " ").trim();
    return cells.length > 0 && cells.every((c) => {
      const bold = [...c.querySelectorAll("b, strong")].map((b) => b.textContent).join(" ");
      return norm(bold) === norm(c.textContent);
    });
  }
  function convertSourceTables(element, document) {
    safeQueryAll(element, "table[data-source-table]").forEach((table) => {
      if (table.parentElement && table.parentElement.closest("table")) return;
      const rows = [...table.querySelectorAll(":scope > thead > tr, :scope > tbody > tr, :scope > tr, :scope > tfoot > tr")];
      const pending = {};
      const cells = rows.map((tr) => {
        const out = [];
        let col = 0;
        const fillSpans = () => {
          while (pending[col] > 0) {
            out.push(document.createElement("div"));
            pending[col] -= 1;
            col += 1;
          }
        };
        [...tr.children].forEach((cell) => {
          fillSpans();
          const div = document.createElement("div");
          div.append(...cell.childNodes);
          out.push(div);
          const rs = parseInt(cell.getAttribute("rowspan") || "1", 10) || 1;
          const cs = parseInt(cell.getAttribute("colspan") || "1", 10) || 1;
          if (rs > 1) pending[col] = rs - 1;
          col += 1;
          for (let k = 1; k < cs; k += 1) {
            out.push(document.createElement("div"));
            if (rs > 1) pending[col] = rs - 1;
            col += 1;
          }
        });
        fillSpans();
        return out;
      }).filter((row) => row.length);
      if (!cells.length || typeof WebImporter === "undefined") {
        table.removeAttribute("data-source-table");
        return;
      }
      const name = hasHeaderRow(rows) ? "table-comparison" : "table-comparison (dark)";
      const block = WebImporter.Blocks.createBlock(document, { name, cells });
      table.replaceWith(block);
    });
    safeQueryAll(element, "[data-source-table]").forEach((t) => t.removeAttribute("data-source-table"));
  }
  function transform(hookName, element, payload) {
    const document = payload && payload.document || element.ownerDocument;
    if (hookName === "beforeTransform") {
      replayPageCleanup(document, payload);
      applyCleanupRules(document, payload);
      markCallsToAction(document);
      safeQueryAll(document, '.rec-error-handler.hidden, .rec-error-handler[aria-hidden="true"]').forEach((el) => el.remove());
      safeQueryAll(document, "#disclosure").forEach((el) => {
        if (!el.closest(".root.responsivegrid")) el.remove();
      });
      safeQueryAll(document, 'p[class*="__title"]').forEach((p) => {
        if (!p.textContent.trim() || p.closest("table, button, a, label")) return;
        const h = document.createElement("h3");
        h.className = p.className;
        h.append(...p.childNodes);
        p.replaceWith(h);
      });
      safeQueryAll(document, "table").forEach((t) => t.setAttribute("data-source-table", ""));
    }
    if (hookName === "afterTransform") {
      rewriteLinks(element);
      convertSourceTables(element, document);
      safeQueryAll(element, "h1, h2, h3, h4, h5, h6").forEach((h) => {
        if (!h.querySelector(":scope > p")) return;
        if (h.tagName === "H1") {
          const parts = [...h.querySelectorAll(":scope > p")].filter((p) => p.textContent.replace(/\u00a0/g, " ").trim());
          if (parts.length) {
            const kept = [];
            parts.forEach((p, i) => {
              if (i) kept.push(document.createTextNode(" "));
              kept.push(...p.childNodes);
            });
            h.replaceChildren(...kept);
            return;
          }
        }
        h.replaceWith(...h.childNodes);
      });
      safeQueryAll(element, "h1 sup, h2 sup, h3 sup, h4 sup, h5 sup, h6 sup").forEach((sup) => {
        if (/^[\s®™℠©]+$/.test(sup.textContent)) sup.replaceWith(document.createTextNode(sup.textContent.trim()));
      });
      removeChrome(element, document);
    }
  }

  // tools/importer/transformers/jackson-sections.js
  var ROOT_COLUMN_SELECTOR = "div.root.responsivegrid > div.aem-Grid > div";
  var CHROME_SELECTOR = "div.masthead, footer, div.global-footer, div.toggle-container, div.session-timeout-panel, div.session-timeout-dialog__block";
  var MAX_BAND_DEPTH = 5;
  function safeQuery(root, selector) {
    try {
      return root.querySelector(selector);
    } catch (e) {
      return null;
    }
  }
  function safeQueryAll2(root, selector) {
    try {
      return Array.from(root.querySelectorAll(selector));
    } catch (e) {
      return [];
    }
  }
  function safeMatches(el, selector) {
    try {
      return el.matches(selector);
    } catch (e) {
      return false;
    }
  }
  function hasAuthorableContent2(el) {
    return Boolean(el.textContent.trim() || el.querySelector("img, picture, video, iframe, table"));
  }
  function contentWrapperOf(column) {
    return safeQuery(column, ":scope > section > div.content-wrapper") || null;
  }
  function findContentRoots(document) {
    return safeQueryAll2(document, ROOT_COLUMN_SELECTOR).map((column) => ({ column, wrapper: contentWrapperOf(column) })).filter(({ column, wrapper }) => wrapper && !column.matches(CHROME_SELECTOR) && !column.querySelector("div.masthead, div.global-footer") && hasAuthorableContent2(wrapper));
  }
  function toHex(n) {
    return Math.max(0, Math.min(255, Math.round(Number(n)))).toString(16).padStart(2, "0");
  }
  function normalizeColor(value) {
    if (!value) return null;
    const v = value.trim().toLowerCase();
    let hex = null;
    let m = v.match(/#([0-9a-f]{3,8})\b/);
    if (m) {
      let h = m[1];
      if (h.length === 3 || h.length === 4) h = h.slice(0, 3).split("").map((c) => c + c).join("");
      if (h.length === 8 && h.slice(6) === "00") return null;
      hex = h.slice(0, 6);
    } else {
      m = v.match(/rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:[\s,/]+([\d.]+%?))?\s*\)/);
      if (!m) return null;
      if (m[4] !== void 0 && parseFloat(m[4]) === 0) return null;
      hex = `${toHex(m[1])}${toHex(m[2])}${toHex(m[3])}`;
    }
    if (!hex || hex.length !== 6 || hex === "ffffff") return null;
    return hex;
  }
  function inlineBackground(el) {
    const style = el.getAttribute && el.getAttribute("style");
    if (!style) return null;
    const decls = {};
    style.split(";").forEach((decl) => {
      const i = decl.indexOf(":");
      if (i < 0) return;
      decls[decl.slice(0, i).trim().toLowerCase()] = decl.slice(i + 1).trim();
    });
    if (/^(initial|none|transparent|unset)$/i.test(decls.background || "")) return null;
    return normalizeColor(decls["--bg-color"]) || normalizeColor(decls["background-color"]) || normalizeColor(decls.background);
  }
  function bandStyle(child) {
    let node = child;
    for (let depth = 0; node && depth <= MAX_BAND_DEPTH; depth += 1) {
      if (!/^(DIV|SECTION)$/.test(node.tagName)) break;
      if (node.classList && node.classList.contains("disclosure")) return "disclosure";
      if (node.classList && node.classList.contains("article-hero")) return "article-hero";
      if (node.classList && node.classList.contains("no-image-hero")) return "full-width";
      const hex = inlineBackground(node);
      if (hex) return `bg-${hex}`;
      if (node.children.length !== 1) break;
      [node] = node.children;
    }
    return null;
  }
  function templateStyleFor(root, resolved) {
    const match = resolved.find(({ el }) => el === root.column || el === root.wrapper || el.parentElement === root.column && el.tagName === "SECTION");
    return match ? match.section.style || null : null;
  }
  var BACKGROUNDS = {
    white: "ffffff",
    grey: "ebebeb",
    sand: "f1ece9",
    tan: "d4b5a3",
    beige: "dbcfc7",
    blush: "f8f5f4",
    "mid-grey": "e2e2e2",
    silver: "dadada",
    taupe: "e2d8d2",
    "light-taupe": "eae2dd",
    "pale-blush": "f6f0ed",
    plum: "5c2642",
    charcoal: "474546"
  };
  function backgroundFor(hex) {
    const rgb = (h) => [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
    const [r, g, b] = rgb(hex);
    let best = null;
    let bestDistance = Infinity;
    Object.entries(BACKGROUNDS).forEach(([name, value]) => {
      const [r2, g2, b2] = rgb(value);
      const distance = __pow(r - r2, 2) + __pow(g - g2, 2) + __pow(b - b2, 2);
      if (distance < bestDistance) {
        best = name;
        bestDistance = distance;
      }
    });
    return best;
  }
  function metadataCells(style, url) {
    const m = /^bg-([0-9a-f]{6})$/.exec(style);
    if (!m) return { style };
    let fp = false;
    try {
      fp = /\/financial-professional(\/|$)/.test(new URL(url).pathname);
    } catch (e) {
    }
    const cells = {};
    if (fp) cells.style = "full-width";
    cells.background = backgroundFor(m[1]);
    return cells;
  }
  function buildRuns(document, template) {
    const sections = template && template.sections || [];
    const resolved = sections.map((section) => {
      const el = (section.selector || []).map((s) => safeQuery(document, s)).find(Boolean);
      return el ? { section, el } : null;
    }).filter(Boolean);
    const runs = [];
    findContentRoots(document).forEach((root) => {
      const rootStyle = templateStyleFor(root, resolved);
      let current = null;
      Array.from(root.wrapper.children).forEach((child) => {
        if (child.tagName === "HR") return;
        const band = bandStyle(child);
        const style = band || rootStyle;
        const isBand = Boolean(band);
        if (current && current.root === root && current.isBand === isBand && current.style === style && style !== "disclosure") {
          current.elements.push(child);
          return;
        }
        current = { root, style, isBand, elements: [child] };
        runs.push(current);
      });
    });
    const fullWidthSelectors = (template && template.blocks || []).filter((b) => b.name === "tabs-hero").flatMap((b) => b.instances || []);
    runs.forEach((run) => {
      if (run.style) return;
      const hasFullWidthBlock = fullWidthSelectors.some((sel) => run.elements.some((el) => el.matches && safeMatches(el, sel) || safeQuery(el, sel)));
      if (hasFullWidthBlock) run.style = "full-width";
    });
    return runs;
  }
  function transform2(hookName, element, payload) {
    const document = payload && payload.document || element.ownerDocument;
    const template = payload && payload.template;
    const templateSections = template && template.sections;
    if (!template) return;
    if (hookName === "beforeTransform") {
      const runs = buildRuns(document, template);
      for (let i = runs.length - 1; i >= 0; i -= 1) {
        const run = runs[i];
        const first = run.elements[0];
        if (!first || !first.parentElement) continue;
        if (i === 0 && !run.style) continue;
        const hr = document.createElement("hr");
        if (run.style) {
          hr.setAttribute("data-excat-section-id", String(i));
          hr.setAttribute("data-excat-section-style", run.style);
        }
        if (i === 0) hr.setAttribute("data-excat-section-first", "true");
        first.parentElement.insertBefore(hr, first);
      }
    }
    if (hookName === "afterTransform") {
      const markers = safeQueryAll2(element, "hr[data-excat-section-id]");
      for (let i = markers.length - 1; i >= 0; i -= 1) {
        const hr = markers[i];
        const style = hr.getAttribute("data-excat-section-style");
        let next = hr.nextElementSibling;
        while (next && next.tagName !== "HR") next = next.nextElementSibling;
        if (style) {
          const metadata = WebImporter.Blocks.createBlock(document, {
            name: "Section Metadata",
            cells: metadataCells(style, payload.params && payload.params.originalURL)
          });
          if (next) hr.parentElement.insertBefore(metadata, next);
          else hr.parentElement.appendChild(metadata);
        }
        hr.removeAttribute("data-excat-section-id");
        hr.removeAttribute("data-excat-section-style");
        if (hr.hasAttribute("data-excat-section-first")) hr.remove();
      }
    }
  }

  // tools/importer/import-fund-viewer.js
  var PAGE_TEMPLATE = {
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
  var parsers = {
    "fund-viewer": parse
  };
  var sectionTransformers = [transform2];
  var fragmentTransformers = [];
  var lateTransformers = [...sectionTransformers, ...fragmentTransformers];
  var correctionTransformers = [];
  var transformers = [transform, ...lateTransformers, ...correctionTransformers];
  var earlyTransformers = transformers.filter((fn) => !lateTransformers.includes(fn));
  var CATALOG = Boolean(PAGE_TEMPLATE.pageCleanup || PAGE_TEMPLATE.blocks.some((b) => b.pageInstances));
  var FRAGMENT_PARENTS = [];
  var PARSE_FRAGMENT_BLOCKS = false;
  function executeTransformers(hookName, element, payload, list = transformers) {
    var _a, _b;
    const enhancedPayload = __spreadProps(__spreadValues({}, payload), { template: ((_b = (_a = payload.params) == null ? void 0 : _a.targets) == null ? void 0 : _b.template) || PAGE_TEMPLATE });
    list.forEach((fn) => {
      try {
        fn(hookName, element, enhancedPayload);
      } catch (e) {
        console.error(`Transformer failed at ${hookName}:`, e);
      }
    });
  }
  function findBlocksOnPage(document, template, url) {
    const pageBlocks = [];
    const pageKey2 = (u) => {
      try {
        const { origin, pathname } = new URL(u);
        return `${origin}${pathname.replace(/\/$/, "")}`;
      } catch (e) {
        return u;
      }
    };
    const key = pageKey2(url);
    const claim = (blockDef, selector) => {
      let matches = [];
      try {
        matches = document.querySelectorAll(selector);
      } catch (e) {
        return;
      }
      matches.forEach((element) => {
        if (pageBlocks.some((b) => b.element === element || b.element.contains(element) || element.contains(b.element))) return;
        pageBlocks.push({ name: blockDef.name, selector, element });
      });
    };
    template.blocks.forEach((blockDef) => {
      const entry = Object.entries(blockDef.pageInstances || {}).find(([u]) => pageKey2(u) === key);
      (entry ? entry[1] : []).forEach((selector) => claim(blockDef, selector));
    });
    template.blocks.forEach((blockDef) => (blockDef.instances || []).forEach((selector) => claim(blockDef, selector)));
    return pageBlocks;
  }
  var SELECTOR_OWNERS = PAGE_TEMPLATE.blocks.reduce((owners, b) => {
    (b.instances || []).forEach((s) => {
      owners[s] = (owners[s] || 0) + 1;
    });
    return owners;
  }, {});
  function parseFragmentBlocks(fragment, document, url, params) {
    const found = [];
    const claimIn = (name, selector) => {
      let matches = [];
      try {
        matches = fragment.querySelectorAll(selector);
      } catch (e) {
        return;
      }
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
        try {
          matches = fragment.querySelectorAll(selector);
        } catch (e) {
          return;
        }
        matches.forEach((element) => {
          if (found.some((b) => b.element === element || b.element.contains(element) || element.contains(b.element))) return;
          found.push({ name: blockDef.name, selector, element });
        });
      });
    });
    found.forEach((block) => {
      if (!fragment.contains(block.element)) return;
      try {
        parsers[block.name](block.element, { document, url, params });
      } catch (e) {
        console.error(`Failed to parse ${block.name} in fragment:`, e);
      }
    });
    return found.map((b) => b.name);
  }
  function markPageTargets(payload) {
    const { document, params } = payload;
    executeTransformers("beforeTransform", document.body, payload, earlyTransformers);
    const blocks = findBlocksOnPage(document, PAGE_TEMPLATE, params.originalURL).map(({ name, selector, element }, i) => {
      element.setAttribute("data-excat-block", String(i));
      return { name, selector };
    });
    const sections = (PAGE_TEMPLATE.sections || []).map((section, i) => {
      const target = (section.selector || []).map((s) => {
        try {
          return document.querySelector(s);
        } catch (e) {
          return null;
        }
      }).find(Boolean);
      if (!target) return section;
      target.setAttribute("data-excat-section", String(i));
      return __spreadProps(__spreadValues({}, section), { selector: [`[data-excat-section="${i}"]`] });
    });
    params.targets = { blocks, template: __spreadProps(__spreadValues({}, PAGE_TEMPLATE), { sections }) };
  }
  var import_fund_viewer_default = {
    preprocess: (payload) => {
      if (CATALOG) markPageTargets(payload);
    },
    transform: (payload) => {
      const { document, url, params } = payload;
      const main = document.body;
      params.fragments = [];
      if (!params.targets) markPageTargets(payload);
      const pageBlocks = params.targets.blocks.map((block, i) => __spreadProps(__spreadValues({}, block), { element: document.querySelector(`[data-excat-block="${i}"]`) })).filter((block) => block.element);
      executeTransformers("beforeTransform", main, __spreadProps(__spreadValues({}, payload), { pageBlocks }), lateTransformers);
      pageBlocks.forEach((block) => {
        if (!main.contains(block.element)) return;
        const parser = parsers[block.name];
        if (!parser) return;
        try {
          parser(block.element, { document, url, params });
        } catch (e) {
          console.error(`Failed to parse ${block.name} (${block.selector}):`, e);
        }
      });
      executeTransformers("afterTransform", main, payload);
      main.appendChild(document.createElement("hr"));
      WebImporter.rules.createMetadata(main, document);
      WebImporter.rules.transformBackgroundImages(main, document);
      WebImporter.rules.adjustImageUrls(main, url, params.originalURL);
      const fragmentBlocks = [];
      params.fragments.forEach(({ element }) => {
        if (PARSE_FRAGMENT_BLOCKS || PAGE_TEMPLATE.fragmentBlocks) fragmentBlocks.push(...parseFragmentBlocks(element, document, url, params));
        executeTransformers("afterTransform", element, payload, earlyTransformers);
        WebImporter.rules.transformBackgroundImages(element, document);
        WebImporter.rules.adjustImageUrls(element, url, params.originalURL);
      });
      const rawPath = new URL(params.originalURL).pathname.replace(/\/$/, "").replace(/\.html?$/, "");
      const path = WebImporter.FileUtils.sanitizePath(rawPath === "" ? "/index" : rawPath);
      return [{
        element: main,
        path,
        report: {
          title: document.title,
          template: PAGE_TEMPLATE.name,
          blocks: pageBlocks.map((b) => b.name),
          fragmentBlocks
        }
      }, ...params.fragments];
    }
  };
  return __toCommonJS(import_fund_viewer_exports);
})();
