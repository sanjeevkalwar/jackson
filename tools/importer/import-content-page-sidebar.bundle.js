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

  // tools/importer/import-content-page-sidebar.js
  var import_content_page_sidebar_exports = {};
  __export(import_content_page_sidebar_exports, {
    default: () => import_content_page_sidebar_default
  });

  // tools/importer/parsers/columns-sidebar.js
  function parse(element, { document }) {
    const isEmptyNode = (el) => !el.textContent.replace(/ /g, " ").trim() && !el.querySelector("img, picture, video, iframe, table");
    const appendChildrenOf = (container, target) => {
      if (!container) return;
      [...container.children].forEach((child) => {
        if (/^(P|DIV|SPAN)$/.test(child.tagName) && isEmptyNode(child)) return;
        target.push(child);
      });
    };
    const flattenHero = (hero, target) => {
      const title = hero.querySelector(".card-content .title, h1");
      const desc = hero.querySelector(".card-content .description");
      const img = hero.querySelector(".image img, img");
      if (img && img.getAttribute("src")) {
        const p = document.createElement("p");
        p.appendChild(img);
        target.push(p);
      }
      if (title && title.textContent.trim()) {
        const h1 = document.createElement("h1");
        h1.textContent = title.textContent.trim();
        target.push(h1);
      }
      if (desc && !isEmptyNode(desc)) {
        const p = document.createElement("p");
        p.innerHTML = desc.innerHTML.trim();
        target.push(p);
      }
    };
    const flattenRte = (rte, target) => {
      const text = rte.querySelector(".cmp-text") || rte;
      appendChildrenOf(text, target);
    };
    const flattenHeader = (header, target) => {
      const heading = header.querySelector(".subpage-header-block .title h1, .subpage-header-block .title h2, .subpage-header-block .title h3, .subpage-header-block .title h4, .subpage-header-block .title h5, .subpage-header-block .title h6");
      if (heading && heading.textContent.trim()) target.push(heading);
      appendChildrenOf(header.querySelector(".subpage-header-block .description"), target);
      const childItems = header.querySelector(".child-items");
      if (childItems) {
        [...childItems.children].forEach((child) => flattenMainChild(child, target));
      }
    };
    function flattenMainChild(child, target) {
      if (child.matches("table")) {
        element.before(child);
        return;
      }
      if (child.matches(".herospace")) flattenHero(child, target);
      else if (child.matches(".header")) flattenHeader(child, target);
      else if (child.matches(".rte")) flattenRte(child, target);
      else if (!isEmptyNode(child)) target.push(child);
    }
    const flattenCtaList = (cta, target) => {
      const heading = cta.querySelector("h1.cta-list__header, h2.cta-list__header, h3.cta-list__header, h4.cta-list__header, h5.cta-list__header, h6.cta-list__header, .cta-list__header h1, .cta-list__header h2, .cta-list__header h3, .cta-list__header h4, .cta-list__header h5, .cta-list__header h6");
      if (heading && heading.textContent.trim()) {
        const h = document.createElement(heading.tagName.toLowerCase());
        h.textContent = heading.textContent.trim();
        target.push(h);
      }
      const desc = cta.querySelector(".cta-list__description");
      if (desc && !desc.children.length && desc.textContent.trim()) {
        const p = document.createElement("p");
        p.innerHTML = desc.innerHTML.trim();
        target.push(p);
      } else appendChildrenOf(desc, target);
      cta.querySelectorAll(".cta-list__links a[href]").forEach((a) => {
        const p = document.createElement("p");
        const link = document.createElement("a");
        link.setAttribute("href", a.getAttribute("href"));
        link.textContent = a.textContent.trim();
        p.appendChild(link);
        target.push(p);
      });
    };
    const main = element.querySelector(":scope > .content-area > .main-content, .main-content");
    const aside = element.querySelector(":scope > .content-area > aside.secondary-content, aside.secondary-content, aside");
    const mainCell = [];
    if (main) [...main.children].forEach((child) => flattenMainChild(child, mainCell));
    const asideCell = [];
    if (aside) {
      [...aside.children].forEach((child) => {
        if (child.matches(".cta-list")) flattenCtaList(child, asideCell);
        else if (child.matches(".rte")) flattenRte(child, asideCell);
        else if (!isEmptyNode(child)) asideCell.push(child);
      });
    }
    const cells = [[mainCell.length ? mainCell : "", asideCell.length ? asideCell : ""]];
    const block = WebImporter.Blocks.createBlock(document, { name: "columns-sidebar", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-product.js
  function parse2(element, { document }) {
    const isEmpty = (el) => !el || !el.textContent.replace(/ /g, " ").trim() && !el.querySelector("img, picture");
    const text = (el) => el ? el.textContent.replace(/\s+/g, " ").trim() : "";
    const linkPara = (href, label) => {
      const p = document.createElement("p");
      const a = document.createElement("a");
      a.setAttribute("href", href);
      a.textContent = label;
      p.appendChild(a);
      return p;
    };
    const heading = (label, href, tag = "h3") => {
      const h = document.createElement(tag);
      if (href) {
        const a = document.createElement("a");
        a.setAttribute("href", href);
        a.textContent = label;
        h.appendChild(a);
      } else {
        h.textContent = label;
      }
      return h;
    };
    const richHeading = (src, href, tag = "h3") => {
      const h = heading(text(src), href, tag);
      if (src && src.querySelector("sup")) {
        const target = h.querySelector("a") || h;
        target.innerHTML = src.innerHTML.replace(/\s+/g, " ").trim();
        target.querySelectorAll(":not(sup, b, strong, i, em, br)").forEach((n) => n.replaceWith(...n.childNodes));
      }
      return h;
    };
    const description = (desc, out) => {
      if (!desc) return;
      const clone = desc.cloneNode(true);
      clone.querySelectorAll(".action, a.product-line-card__action").forEach((n) => n.remove());
      const blocks = [...clone.children].filter((c) => /^(P|UL|OL|H[1-6]|TABLE|BLOCKQUOTE)$/.test(c.tagName));
      if (blocks.length) {
        blocks.forEach((c) => {
          if (!isEmpty(c)) out.push(c);
        });
      } else if (!isEmpty(clone)) {
        const p = document.createElement("p");
        p.innerHTML = clone.innerHTML.trim();
        out.push(p);
      }
    };
    const cardSelector = ".logo-card, .cta-list, .promo-card, .product-line-card, .cta-product-card, .be-list-item, .icon-card, .product-card, .feature-card";
    const cards = [...element.querySelectorAll(cardSelector)].filter((c) => !c.parentElement.closest(cardSelector));
    let variant = null;
    if (element.querySelector(".logo-card")) variant = "alt";
    else if (element.querySelector(".promo-card")) variant = "magenta";
    else if (element.querySelector(".cta-list .list-header.vertical-line")) variant = "alt";
    else if (element.querySelector(".cta-product-card")) variant = "link-columns";
    else if (element.querySelector(".be-list-item")) variant = "related";
    else if (element.querySelector('.icon-card [class*="color-grad"]')) variant = "gradient";
    else if (element.matches(".carousel-card-container__cards") && element.querySelector(".feature-card")) variant = "grey";
    const cells = [];
    cards.forEach((card) => {
      if (isEmpty(card)) return;
      if (card.matches(".hidden") || card.querySelector(":scope > .content-area > .hidden, :scope > .hidden")) return;
      let img = null;
      const textNodes = [];
      if (card.matches(".logo-card")) {
        img = card.querySelector(".logo-image img, img");
        const title = card.querySelector(".title");
        if (title && text(title)) textNodes.push(heading(text(title)));
      } else if (card.matches(".cta-list")) {
        const h = card.querySelector("h1.cta-list__header, h2.cta-list__header, h3.cta-list__header, h4.cta-list__header, h5.cta-list__header, h6.cta-list__header, .cta-list__header h1, .cta-list__header h2, .cta-list__header h3, .cta-list__header h4, .cta-list__header h5, .cta-list__header h6");
        if (h && text(h)) {
          const hh = document.createElement("h3");
          hh.innerHTML = (h.querySelector("span > div") || h.querySelector("span") || h).innerHTML.trim();
          textNodes.push(hh);
        }
        description(card.querySelector(".cta-list__description"), textNodes);
        card.querySelectorAll(".cta-list__links a[href]").forEach((a) => textNodes.push(linkPara(a.getAttribute("href"), text(a))));
      } else if (card.matches(".icon-card")) {
        const link = card.querySelector("a.icon-card__link[href]");
        const title = card.querySelector(".icon-card__title");
        if (text(title)) textNodes.push(richHeading(title.querySelector("p") || title, link ? link.getAttribute("href") : null));
        description(card.querySelector(".icon-card__description"), textNodes);
      } else if (card.matches(".product-card")) {
        img = card.querySelector(".product-card__image img");
        const line = card.querySelector(".product-card__product-line");
        if (text(line)) {
          const p = document.createElement("p");
          p.textContent = text(line);
          textNodes.push(p);
        }
        const name2 = card.querySelector(".product-card__product-name");
        if (text(name2)) textNodes.push(richHeading(name2));
        description(card.querySelector(".product-card__product-description"), textNodes);
        card.querySelectorAll(".product-card__cta-section a[href]").forEach((a) => {
          if (text(a)) textNodes.push(linkPara(a.getAttribute("href"), text(a)));
        });
      } else if (card.matches(".feature-card")) {
        img = card.querySelector(".feature-card__image img");
        const title = card.querySelector(".feature-card__title");
        if (text(title)) textNodes.push(richHeading(title));
        description(card.querySelector(".feature-card__description"), textNodes);
        card.querySelectorAll(".feature-card__links a[href]").forEach((a) => {
          if (text(a)) textNodes.push(linkPara(a.getAttribute("href"), text(a)));
        });
      } else if (card.matches(".be-list-item")) {
        const a = card.querySelector("a.be-related-link[href], a[href]");
        if (a && text(a)) textNodes.push(heading(text(a), a.getAttribute("href")));
        const desc = card.querySelector(".be-related-meta-desc");
        if (desc && text(desc)) {
          const p = document.createElement("p");
          p.textContent = text(desc);
          textNodes.push(p);
        }
      } else if (card.matches(".cta-product-card")) {
        const title = card.querySelector(".card-content .title, .title");
        if (text(title)) {
          const h = heading(text(title));
          if (title.querySelector("sup")) {
            h.innerHTML = (title.querySelector("h1, h2, h3, h4, h5, h6") || title).innerHTML.replace(/\s+/g, " ").trim();
            h.querySelectorAll(":not(sup, b, strong, i, em, br)").forEach((n) => n.replaceWith(...n.childNodes));
          }
          textNodes.push(h);
        }
        description(card.querySelector(".card-content .description"), textNodes);
        const groups = [...card.querySelectorAll(".small-links")];
        (groups.length ? groups : [card]).forEach((group) => {
          const links = [...group.querySelectorAll("a[href]")].filter((a) => text(a));
          if (!links.length) return;
          const ul = document.createElement("ul");
          links.forEach((a) => {
            const li = document.createElement("li");
            const na = document.createElement("a");
            na.setAttribute("href", a.getAttribute("href"));
            na.textContent = text(a);
            li.appendChild(na);
            ul.appendChild(li);
          });
          textNodes.push(ul);
        });
      } else if (card.matches(".promo-card")) {
        img = card.querySelector(".promo-image img");
        const title = card.querySelector(".card-content .title");
        if (text(title)) textNodes.push(heading(text(title)));
        description(card.querySelector(".card-content .description"), textNodes);
        card.querySelectorAll(".card-content .action a[href]").forEach((a) => textNodes.push(linkPara(a.getAttribute("href"), text(a))));
      } else {
        img = card.querySelector("img");
        const overlay = card.querySelector("a.product-line-card__cta");
        const title = card.querySelector(".product-line-card__title");
        if (text(title)) textNodes.push(heading(text(title), overlay ? overlay.getAttribute("href") : null));
        description(card.querySelector(".product-line-card__description"), textNodes);
        card.querySelectorAll("a.product-line-card__action[href]").forEach((a) => textNodes.push(linkPara(a.getAttribute("href"), text(a))));
      }
      const imageCell = document.createDocumentFragment();
      if (img && img.getAttribute("src")) {
        imageCell.appendChild(document.createComment(" field:image "));
        imageCell.appendChild(img);
      }
      const textCell = document.createDocumentFragment();
      if (textNodes.length) {
        textCell.appendChild(document.createComment(" field:text "));
        textNodes.forEach((n) => textCell.appendChild(n));
      }
      if (!imageCell.childNodes.length && !textCell.childNodes.length) return;
      cells.push([imageCell, textCell]);
    });
    if (!cells.length) return;
    const name = variant ? `cards-product (${variant})` : "cards-product";
    const block = WebImporter.Blocks.createBlock(document, { name, cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-tool.js
  function parse3(element, { document }) {
    const clean = (el) => el ? el.textContent.replace(/\s+/g, " ").trim() : "";
    const isEmpty = (el) => !el.textContent.replace(/ /g, " ").trim() && !el.querySelector("img");
    const cards = [...element.querySelectorAll(".promo-card-block")];
    const cells = [];
    cards.forEach((card) => {
      const img = card.querySelector(".promo-image img");
      const content = card.querySelector(".card-content") || card;
      const title = content.querySelector(".title");
      const desc = content.querySelector(".description");
      const links = [...content.querySelectorAll(".action a[href]")];
      const textNodes = [];
      if (clean(title)) {
        const h = document.createElement("h3");
        h.textContent = clean(title);
        textNodes.push(h);
      }
      if (desc) {
        const blocks = [...desc.children].filter((c) => /^(P|UL|OL)$/.test(c.tagName));
        if (blocks.length) {
          blocks.forEach((b) => {
            if (!isEmpty(b)) textNodes.push(b);
          });
        } else if (!isEmpty(desc)) {
          const p = document.createElement("p");
          p.innerHTML = desc.innerHTML.trim();
          textNodes.push(p);
        }
      }
      links.forEach((a) => {
        const p = document.createElement("p");
        const link = document.createElement("a");
        link.setAttribute("href", a.getAttribute("href"));
        link.textContent = clean(a);
        p.appendChild(link);
        textNodes.push(p);
      });
      const imageCell = document.createDocumentFragment();
      if (img && img.getAttribute("src")) {
        imageCell.appendChild(document.createComment(" field:image "));
        imageCell.appendChild(img);
      }
      const textCell = document.createDocumentFragment();
      if (textNodes.length) {
        textCell.appendChild(document.createComment(" field:text "));
        textNodes.forEach((n) => textCell.appendChild(n));
      }
      if (!imageCell.childNodes.length && !textCell.childNodes.length) return;
      cells.push([imageCell, textCell]);
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-tool", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/hero-page.js
  function parse4(element, { document }) {
    const img = element.querySelector(".subpage-herospace-block .image img, .image img");
    const title = [...element.querySelectorAll(".card-content .title, h1, h2")].find((t) => t.textContent.replace(/\u00a0/g, " ").trim());
    const description = element.querySelector(".card-content .description") || element.querySelector(".hero-content-container .cmp-text, .hero-content-container .content p");
    const cells = [];
    const imageFrag = document.createDocumentFragment();
    if (img && img.getAttribute("src")) {
      imageFrag.appendChild(document.createComment(" field:image "));
      imageFrag.appendChild(img);
    }
    cells.push([imageFrag]);
    const textFrag = document.createDocumentFragment();
    const textNodes = [];
    if (title && title.textContent.trim()) {
      const h1 = document.createElement("h1");
      h1.textContent = title.textContent.trim();
      textNodes.push(h1);
    }
    if (description && description.textContent.trim()) {
      const paras = [...description.querySelectorAll("p")].filter((p) => p.textContent.trim() && !(title && p.contains(title)));
      if (paras.length) {
        paras.forEach((p) => {
          const np = document.createElement("p");
          np.innerHTML = p.innerHTML.trim();
          textNodes.push(np);
        });
      } else if (!(title && description.contains(title))) {
        const p = document.createElement("p");
        p.innerHTML = description.innerHTML.trim();
        textNodes.push(p);
      }
    }
    if (textNodes.length) {
      textFrag.appendChild(document.createComment(" field:text "));
      textNodes.forEach((n) => textFrag.appendChild(n));
    }
    cells.push([textFrag]);
    const block = WebImporter.Blocks.createBlock(document, { name: "hero-page", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/contact-form.js
  function parse5(element, { document }) {
    const form = element.querySelector("form");
    const variant = form ? "alt" : null;
    const cells = [];
    const introNodes = [];
    const header = element.querySelector(".main-content .subpage-header-block, .subpage-header-block");
    const flexAreas = header ? [] : [...element.querySelectorAll(".flexible-content-area__content")];
    const isBlank = (n) => !n.textContent.replace(/\u00a0/g, " ").trim();
    if (header) {
      const t = header.querySelector(".title h1, .title h2, .title h3, h2, h3, h4");
      if (t && t.textContent.trim()) {
        const h = document.createElement(t.tagName.toLowerCase());
        h.textContent = t.textContent.trim();
        introNodes.push(h);
      }
      header.querySelectorAll(".description p").forEach((p) => {
        if (isBlank(p)) return;
        p.removeAttribute("style");
        introNodes.push(p);
      });
    } else if (flexAreas.length) {
      flexAreas.forEach((area) => {
        const t = area.querySelector("h1, h2, h3, h4, .flexible-content-area__title");
        if (t && !isBlank(t)) {
          const h = document.createElement(/^H[1-6]$/.test(t.tagName) ? t.tagName.toLowerCase() : "h3");
          h.textContent = t.textContent.replace(/\s+/g, " ").trim();
          introNodes.push(h);
        }
        area.querySelectorAll(".flexible-content-area__description > p, .flexible-content-area__description > ul, .flexible-content-area__description > ol").forEach((n) => {
          if (isBlank(n)) return;
          n.removeAttribute("style");
          introNodes.push(n);
        });
        area.querySelectorAll(".flexible-content-area__links a[href], .flexible-content-area__link a[href]").forEach((a) => {
          if (isBlank(a)) return;
          const p = document.createElement("p");
          const link = document.createElement("a");
          link.setAttribute("href", a.getAttribute("href"));
          link.textContent = a.textContent.replace(/\s+/g, " ").trim();
          p.appendChild(link);
          introNodes.push(p);
        });
      });
    }
    element.querySelectorAll(".contact-form__description p").forEach((p) => {
      if (isBlank(p) || introNodes.includes(p)) return;
      p.removeAttribute("style");
      introNodes.push(p);
    });
    if (!header && !flexAreas.length) {
      element.querySelectorAll(".accordion-item").forEach((item) => {
        const btn = item.querySelector(".accordion-title button, .accordion-title");
        if (btn && btn.textContent.trim()) {
          const h = document.createElement("h3");
          h.textContent = btn.textContent.trim();
          introNodes.push(h);
        }
        item.querySelectorAll(".accordion-description .description p").forEach((p) => {
          if (!p.textContent.replace(/ /g, " ").trim()) return;
          p.innerHTML = p.innerHTML.replace(/<br\s*\/?>\s*(&nbsp;| )?\s*$/i, "").trim();
          introNodes.push(p);
        });
        item.querySelectorAll(".accordion-description .cta-arrow-button-wrapper a").forEach((a) => {
          const p = document.createElement("p");
          const link = document.createElement("a");
          link.href = a.getAttribute("href");
          link.textContent = a.textContent.trim();
          p.appendChild(link);
          introNodes.push(p);
        });
      });
      const img = element.querySelector(".secondary-content .image img");
      if (img && img.getAttribute("src")) {
        const p = document.createElement("p");
        p.appendChild(img);
        introNodes.push(p);
      }
    }
    const introFrag = document.createDocumentFragment();
    if (introNodes.length) {
      introFrag.appendChild(document.createComment(" field:text "));
      introNodes.forEach((n) => introFrag.appendChild(n));
    }
    cells.push([introFrag]);
    const submitBtn = form && form.querySelector('button[type="submit"], .mktoButton, input[type="submit"]');
    const submitText = submitBtn ? submitBtn.textContent.trim() || submitBtn.getAttribute("value") || "" : "";
    const submitFrag = document.createDocumentFragment();
    if (submitText) {
      submitFrag.appendChild(document.createComment(" field:submitLabel "));
      submitFrag.appendChild(document.createTextNode(submitText));
    }
    cells.push([submitFrag]);
    const resetBtn = form && form.querySelector('button[type="reset"], input[type="reset"]');
    const resetText = resetBtn ? resetBtn.textContent.trim() || resetBtn.getAttribute("value") || "" : "";
    const resetFrag = document.createDocumentFragment();
    if (resetText) {
      resetFrag.appendChild(document.createComment(" field:resetLabel "));
      resetFrag.appendChild(document.createTextNode(resetText));
    }
    cells.push([resetFrag]);
    const textCell = (name2, value) => {
      const frag = document.createDocumentFragment();
      if (value) {
        frag.appendChild(document.createComment(` field:${name2} `));
        frag.appendChild(document.createTextNode(value));
      }
      return frag;
    };
    if (form) {
      const seenGroups = /* @__PURE__ */ new Set();
      form.querySelectorAll("input, textarea, select").forEach((ctrl) => {
        const type = (ctrl.getAttribute("type") || "").toLowerCase();
        const name2 = ctrl.getAttribute("name") || "";
        if (["hidden", "submit", "reset", "button", "image"].includes(type)) return;
        if (ctrl.closest(".g-recaptcha, .grecaptcha-badge") || /recaptcha/i.test(name2)) return;
        let kind = "text";
        if (ctrl.tagName === "TEXTAREA") kind = "textarea";
        else if (ctrl.tagName === "SELECT") kind = "select";
        else if (["email", "tel", "number", "date", "radio", "checkbox"].includes(type)) kind = type;
        if ((kind === "radio" || kind === "checkbox") && name2) {
          if (seenGroups.has(name2)) return;
          seenGroups.add(name2);
        }
        const id = ctrl.getAttribute("id");
        const lbl = id ? form.querySelector(`label[for="${id}"]`) : null;
        const lblText = lbl ? lbl.textContent.replace(/\*/g, "").trim() : "";
        const label = lblText || (ctrl.getAttribute("placeholder") || "").trim() || (ctrl.getAttribute("aria-label") || "").trim() || name2;
        if (!label) return;
        let options = "";
        if (kind === "select") {
          options = [...ctrl.querySelectorAll("option")].filter((o) => o.getAttribute("value")).map((o) => o.textContent.trim()).filter(Boolean).join(", ");
        } else if ((kind === "radio" || kind === "checkbox") && name2) {
          options = [...form.querySelectorAll(`input[name="${name2}"]`)].map((r) => {
            const rl = r.id ? form.querySelector(`label[for="${r.id}"]`) : null;
            return (rl ? rl.textContent : r.getAttribute("value") || "").replace(/\*/g, "").trim();
          }).filter(Boolean).join(", ");
        }
        const instr = id ? form.querySelector(`#Instruct${id}`) : null;
        const help = instr ? instr.textContent.trim() : "";
        cells.push([
          textCell("label", label),
          textCell("kind", kind),
          textCell("options", options),
          textCell("help", help)
        ]);
      });
    }
    const name = variant ? `contact-form (${variant})` : "contact-form";
    const block = WebImporter.Blocks.createBlock(document, { name, cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/embed-video.js
  function parse6(element, { document }) {
    const frame = element.querySelector("iframe");
    const video = element.querySelector("video source, video");
    let src = "";
    if (frame) src = frame.getAttribute("src") || frame.getAttribute("data-src") || "";
    else if (video) src = video.getAttribute("src") || "";
    if (!src) {
      const a = element.querySelector("a[href]");
      if (a) src = a.getAttribute("href");
    }
    const poster = element.querySelector("img");
    const frag = document.createDocumentFragment();
    if (poster && poster.getAttribute("src")) {
      frag.appendChild(document.createComment(" field:embed_placeholder "));
      frag.appendChild(poster);
    }
    if (src) {
      frag.appendChild(document.createComment(" field:embed_uri "));
      const link = document.createElement("a");
      link.href = src;
      link.textContent = src;
      frag.appendChild(link);
    }
    const cells = [[frag]];
    const block = WebImporter.Blocks.createBlock(document, { name: "embed-video", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/hero-banner.js
  function parse7(element, { document }) {
    let bgUrl = null;
    element.querySelectorAll("style").forEach((style) => {
      if (bgUrl) return;
      const m = style.textContent.match(/url\(\s*["']?([^"')]+)["']?\s*\)/);
      if (m) bgUrl = m[1];
    });
    if (!bgUrl) {
      const styled = element.querySelector('[style*="url("]');
      if (styled) {
        const m = styled.getAttribute("style").match(/url\(\s*["']?([^"')]+)["']?\s*\)/);
        if (m) bgUrl = m[1];
      }
    }
    const heroImg = element.querySelector(".image-herospace__image img, .home-page-hero__image img, .product-header__image img");
    if (!bgUrl && heroImg && heroImg.getAttribute("src")) bgUrl = heroImg.getAttribute("src");
    const noImageHero = element.matches(".no-image-hero") || Boolean(element.querySelector(":scope > .no-image-hero__wrapper"));
    if (noImageHero) bgUrl = null;
    let variant = bgUrl ? "background-image" : "centered";
    if (noImageHero) variant = "no-image";
    if (element.matches(".product-header") || element.querySelector(".product-header__block")) variant = "background-image-inset-panel";
    else if (element.matches(".flexible-content-area") || element.querySelector(":scope > .flexible-content-area__wrapper")) variant = "gradient";
    const content = element.querySelector(".no-image-hero__content, .spotlight-wrapper, .cta-icon-card-block .card-content, .card-content, .image-herospace__content") || element;
    const titleEl = content.querySelector(".title h1, .title h2, .title h3, .title h4, h1, h2, h3, h4");
    const ctas = [...content.querySelectorAll(".action a, .cta-arrow-button-wrapper a, a.primary-cta-button, .image-herospace__cta a, .product-header__link a, .no-image-hero__link a")].filter((a, i, arr) => arr.indexOf(a) === i && a.textContent.trim());
    const paras = [...content.querySelectorAll(".header > p, .description p, .description, .image-herospace__description p, .image-herospace__description, .home-page-hero__description p, .product-header__description p, .flexible-content-area__description p, .no-image-hero__description p")].filter((p) => p.tagName === "P" || !p.querySelector("p")).filter((p) => p.textContent.replace(/ /g, " ").trim()).filter((p) => !ctas.some((a) => p.contains(a)));
    const cells = [];
    const imageFrag = document.createDocumentFragment();
    if (bgUrl) {
      const img = document.createElement("img");
      img.src = bgUrl;
      img.alt = heroImg && heroImg.getAttribute("alt") || "";
      imageFrag.appendChild(document.createComment(" field:image "));
      imageFrag.appendChild(img);
    }
    cells.push([imageFrag]);
    const textFrag = document.createDocumentFragment();
    const nodes = [];
    if (titleEl && titleEl.textContent.trim()) {
      const h = document.createElement(titleEl.tagName.toLowerCase());
      h.textContent = titleEl.textContent.trim();
      nodes.push(h);
    }
    paras.forEach((p) => {
      const np = document.createElement("p");
      np.innerHTML = p.innerHTML.replace(/<br\s*\/?>\s*(&nbsp;| )?\s*$/i, "").trim();
      np.querySelectorAll("span").forEach((s) => s.replaceWith(...s.childNodes));
      nodes.push(np);
    });
    ctas.forEach((a) => {
      const p = document.createElement("p");
      const link = document.createElement("a");
      link.href = a.getAttribute("href");
      link.textContent = a.textContent.trim();
      p.appendChild(link);
      nodes.push(p);
    });
    if (nodes.length) {
      textFrag.appendChild(document.createComment(" field:text "));
      nodes.forEach((n) => textFrag.appendChild(n));
    }
    cells.push([textFrag]);
    const block = WebImporter.Blocks.createBlock(document, { name: `hero-banner (${variant})`, cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-feature.js
  function parse8(element, { document }) {
    const isEmptyNode = (el) => !el.textContent.replace(/ /g, " ").trim() && !el.querySelector("img, picture, video, iframe, table");
    const appendChildrenOf = (container, target) => {
      if (!container) return;
      [...container.children].forEach((child) => {
        if (/^(P|DIV|SPAN)$/.test(child.tagName) && isEmptyNode(child)) return;
        target.push(child);
      });
    };
    const makeLinkPara = (a) => {
      const p = document.createElement("p");
      const link = document.createElement("a");
      link.setAttribute("href", a.getAttribute("href"));
      link.textContent = a.textContent.replace(/\s+/g, " ").trim();
      p.appendChild(link);
      return p;
    };
    const makeHeading = (src, tag) => {
      const h = document.createElement(tag || src.tagName.toLowerCase());
      h.textContent = src.textContent.replace(/\s+/g, " ").trim();
      return h;
    };
    const videoLink = (iframe) => {
      const src = iframe.getAttribute("src") || iframe.getAttribute("data-src");
      if (!src) return null;
      const a = document.createElement("a");
      a.setAttribute("href", src);
      a.textContent = iframe.getAttribute("data-content-title") || iframe.getAttribute("title") || src;
      const p = document.createElement("p");
      p.appendChild(a);
      return p;
    };
    const HEADINGS = "h1, h2, h3, h4, h5, h6";
    const flattenCtaList = (cta, target) => {
      const heading = cta.querySelector(`.cta-list__header:is(${HEADINGS}), .cta-list__header :is(${HEADINGS})`);
      if (heading && heading.textContent.trim()) target.push(makeHeading(heading));
      const desc = cta.querySelector(".cta-list__description");
      if (desc && !desc.children.length && desc.textContent.trim()) {
        const p = document.createElement("p");
        p.innerHTML = desc.innerHTML.trim();
        target.push(p);
      } else appendChildrenOf(desc, target);
      cta.querySelectorAll(".cta-list__links a[href]").forEach((a) => target.push(makeLinkPara(a)));
    };
    const flattenHeader = (header, target) => {
      const heading = header.querySelector(`.subpage-header-block .title :is(${HEADINGS})`);
      if (heading && heading.textContent.trim()) target.push(heading);
      appendChildrenOf(header.querySelector(".subpage-header-block .description"), target);
      header.querySelectorAll(".small-links a[href]").forEach((a) => target.push(makeLinkPara(a)));
      const childItems = header.querySelector(".child-items");
      if (childItems) [...childItems.children].forEach((c) => flattenChild(c, target));
    };
    const flattenIconCard = (card, target) => {
      const icon = card.querySelector(".icon-image img");
      if (icon && icon.getAttribute("src")) {
        const p = document.createElement("p");
        p.appendChild(icon);
        target.push(p);
      }
      const title = card.querySelector(".card-content .title");
      if (title && title.textContent.trim()) {
        const inner = title.querySelector(HEADINGS);
        target.push(makeHeading(inner || title, inner ? null : "h3"));
      }
      appendChildrenOf(card.querySelector(".card-content .description"), target);
      card.querySelectorAll(".card-content .cta-arrow-button-wrapper a[href], .card-content > a[href]").forEach((a) => target.push(makeLinkPara(a)));
    };
    function flattenChild(child, target) {
      if (child.matches(".cta-list")) flattenCtaList(child, target);
      else if (child.matches(".header") || child.querySelector(".subpage-header-block") && !child.querySelector(".cta-list, .cta-icon-card")) flattenHeader(child, target);
      else if (child.matches(".rte")) appendChildrenOf(child.querySelector(".cmp-text") || child, target);
      else if (child.matches(".cta-icon-card")) flattenIconCard(child, target);
      else if (child.querySelector("iframe") && !child.textContent.trim()) {
        const p = videoLink(child.querySelector("iframe"));
        if (p) target.push(p);
      } else if (child.matches(".image") || child.querySelector("img") && !child.textContent.trim()) {
        const img = child.querySelector("img");
        if (img && img.getAttribute("src")) target.push(img);
      } else if (!isEmptyNode(child)) target.push(child);
    }
    const columnContent = (container) => {
      const out = [];
      if (container) [...container.children].forEach((c) => flattenChild(c, out));
      return out;
    };
    const hasVideo = (el) => !!(el && el.querySelector("iframe, video"));
    const hasImageOnly = (el) => !!(el && el.querySelector("img") && !el.textContent.trim());
    let columns = [];
    let variant = null;
    const main = element.querySelector(".main-content");
    const secondary = element.querySelector(".secondary-content");
    const pwHero = element.matches(".partial-width-image-hero__block") ? element : element.querySelector(".partial-width-image-hero__block");
    const featureAcc = element.querySelector(".feature-accordion__block");
    const ctaLists = [...element.querySelectorAll(".cta-list")];
    const f5050 = element.matches(".feature-50-50") ? element : element.querySelector(".feature-50-50");
    const flexCols = [...element.querySelectorAll(".flexible-width-container__column")].filter((c, i, all) => !all.some((o) => o !== c && o.contains(c)));
    const statSpot = element.matches(".stat-spotlight") ? element : element.querySelector(".stat-spotlight");
    const flexArea = (area, prefix, out) => {
      const title = area.querySelector(`.${prefix}__title`);
      if (title && title.textContent.trim()) {
        const inner = title.matches(HEADINGS) ? title : title.querySelector(HEADINGS);
        out.push(makeHeading(inner || title, inner ? null : "h2"));
      }
      const desc = area.querySelector(`.${prefix}__description`);
      if (desc) {
        if (!desc.children.length && desc.textContent.trim()) {
          const p = document.createElement("p");
          p.innerHTML = desc.innerHTML.trim();
          out.push(p);
        } else appendChildrenOf(desc, out);
      }
      area.querySelectorAll(`.${prefix}__links a[href], .${prefix}__link a[href]`).forEach((a) => {
        if (a.textContent.trim()) out.push(makeLinkPara(a));
      });
    };
    if (main && secondary) {
      columns = [columnContent(main), columnContent(secondary)];
      if (hasVideo(main)) variant = "alt";
      else if (hasImageOnly(main)) variant = "image-left";
      else if (hasVideo(secondary)) variant = "video-right";
    } else if (pwHero) {
      const text = [];
      const title = pwHero.querySelector(".partial-width-image-hero__title");
      if (title && title.textContent.trim()) text.push(makeHeading(title));
      appendChildrenOf(pwHero.querySelector(".partial-width-image-hero__description"), text);
      pwHero.querySelectorAll(".partial-width-image-hero__card a[href]").forEach((a) => {
        if (!a.closest(".partial-width-image-hero__description")) text.push(makeLinkPara(a));
      });
      const img = pwHero.querySelector(".partial-width-image-hero__image img");
      columns = [text, img ? [img] : []];
      if (pwHero.classList.contains("image-left")) variant = "image-left";
    } else if (featureAcc) {
      const text = [];
      const title = featureAcc.querySelector(".feature-accordion__title");
      if (title && title.textContent.trim()) text.push(makeHeading(title));
      featureAcc.querySelectorAll(".feature-accordion__card").forEach((card) => {
        const cardTitle = card.querySelector(".feature-accordion__card-title, .feature-accordion__card-header");
        if (cardTitle && cardTitle.textContent.trim()) text.push(makeHeading(cardTitle, "h3"));
        const desc = card.querySelector(".feature-accordion__card-description");
        if (desc && desc.textContent.trim()) {
          const p = document.createElement("p");
          p.innerHTML = desc.innerHTML.trim();
          text.push(p);
        }
        card.querySelectorAll(".feature-accordion__card-cta a[href]").forEach((a) => text.push(makeLinkPara(a)));
      });
      const img = featureAcc.querySelector(".feature-accordion__image img");
      columns = [text, img ? [img] : []];
      variant = "image-left";
    } else if (f5050) {
      const text = [];
      flexArea(f5050, "feature-50-50", text);
      const img = f5050.querySelector(".feature-50-50__image img");
      const content = f5050.querySelector(".feature-50-50__content");
      const imageLeft = content && content.classList.contains("image-left");
      columns = imageLeft ? [img ? [img] : [], text] : [text, img ? [img] : []];
      if (imageLeft) variant = "image-left";
    } else if (flexCols.length > 1) {
      columns = flexCols.map((col) => {
        const out = [];
        const area = col.querySelector(".flexible-content-area");
        if (area) flexArea(area, "flexible-content-area", out);
        else if (col.querySelector("iframe")) {
          const p = videoLink(col.querySelector("iframe"));
          if (p) out.push(p);
        } else if (col.querySelector("img")) out.push(col.querySelector("img"));
        else [...col.children].forEach((c) => flattenChild(c, out));
        return out;
      });
      if (hasVideo(flexCols[flexCols.length - 1])) variant = "video-right";
      else if (hasVideo(flexCols[0])) variant = "alt";
    } else if (statSpot) {
      const text = [];
      const block2 = statSpot.querySelector(".stat-spotlight-content") || statSpot;
      [...block2.children].forEach((c) => {
        if (c.matches(HEADINGS)) text.push(makeHeading(c));
        else if (c.matches(".description")) appendChildrenOf(c, text);
        else if (c.matches(".action")) {
          c.querySelectorAll("a[href]").forEach((a) => {
            const p = document.createElement("p");
            const wrap = a.closest("strong, em") ? a.closest("strong, em").cloneNode(false) : null;
            const link = makeLinkPara(a).firstChild;
            if (wrap) {
              wrap.appendChild(link);
              p.appendChild(wrap);
            } else p.appendChild(link);
            text.push(p);
          });
        } else if (!isEmptyNode(c)) text.push(c);
      });
      const stats = [];
      statSpot.querySelectorAll(".stats-container .stat-header, .stats-container .stat-description").forEach((n) => {
        if (n.matches(".stat-header")) {
          const h = n.querySelector(HEADINGS);
          if (h && h.textContent.trim()) {
            const nh = document.createElement(h.tagName.toLowerCase());
            nh.innerHTML = h.innerHTML.replace(/\s+/g, " ").trim();
            nh.querySelectorAll(":not(sup, b, strong, br)").forEach((x) => x.replaceWith(...x.childNodes));
            stats.push(nh);
          }
        } else appendChildrenOf(n, stats);
      });
      columns = [text, stats];
      variant = "stats";
    } else if (ctaLists.length) {
      columns = ctaLists.map((cta) => {
        const out = [];
        flattenCtaList(cta, out);
        return out;
      });
      variant = "dark";
    } else {
      columns = [columnContent(element)];
    }
    const cells = [columns.map((c) => c.length ? c : "")];
    const name = variant ? `columns-feature (${variant})` : "columns-feature";
    const block = WebImporter.Blocks.createBlock(document, { name, cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-icon.js
  function parseDisclosures(element, document) {
    const sections = [...element.querySelectorAll(".cta-section")].filter((el, i, all) => !all.some((o) => o !== el && o.contains(el)));
    const cells = [];
    sections.forEach((section) => {
      const nodes = [];
      const parts = [...section.querySelectorAll("h1, h2, h3, h4, h5, h6, p, ul, ol, a[href]")].filter((el) => !el.parentElement.closest("p, ul, ol, h1, h2, h3, h4, h5, h6") || !section.contains(el.parentElement.closest("p, ul, ol, h1, h2, h3, h4, h5, h6")));
      parts.forEach((el) => {
        const text = el.textContent.replace(/\s+/g, " ").trim();
        if (!text) return;
        if (/^H[1-6]$/.test(el.tagName)) {
          const level = Math.min(6, Math.max(3, Number(el.tagName[1]) - 2));
          const h = document.createElement(`h${level}`);
          h.textContent = text;
          nodes.push(h);
        } else if (el.tagName === "A") {
          const p = document.createElement("p");
          const a = document.createElement("a");
          a.setAttribute("href", el.getAttribute("href"));
          a.textContent = text;
          p.appendChild(a);
          nodes.push(p);
        } else {
          const n = document.createElement(el.tagName.toLowerCase());
          n.innerHTML = el.innerHTML.trim();
          nodes.push(n);
        }
      });
      if (!nodes.length) return;
      const textFrag = document.createDocumentFragment();
      textFrag.appendChild(document.createComment(" field:text "));
      nodes.forEach((n) => textFrag.appendChild(n));
      cells.push([document.createDocumentFragment(), textFrag]);
    });
    return cells;
  }
  function parse9(element, { document }) {
    if (element.matches(".va-disclosures") || element.querySelector(":scope > .content-area > .va-disclosures-block")) {
      const cells2 = parseDisclosures(element, document);
      if (!cells2.length) return;
      element.replaceWith(WebImporter.Blocks.createBlock(document, { name: "cards-icon", cells: cells2 }));
      return;
    }
    let items;
    const ITEM = ".cta-icon-card, .icon-feature, .cta-list, .content-image-card, .icon-card, .product-line-card";
    if (element.matches(ITEM)) {
      items = [element];
    } else {
      items = Array.from(element.querySelectorAll(ITEM)).filter((el, i, all) => !all.some((o) => o !== el && o.contains(el)));
    }
    if (!items.length) return;
    let variant = null;
    if (element.querySelector(".icon-layout-top") || element.matches(".icon-layout-top")) variant = "icon-top";
    else if (element.matches(".cta-icon-card")) variant = "icon-left-2";
    else if (element.querySelector(":scope > .main-content, :scope > .secondary-content")) variant = "icon-left-3";
    const cells = [];
    items.forEach((item) => {
      const img = item.querySelector(".icon-image img, .icon-feature__image img, .promo-image img, .icon-card__icon img, .product-line-card__image img");
      const titleEl = item.querySelector(".card-content .title, .icon-feature__title, .cta-list__header, .icon-card__title, .product-line-card__title");
      const descEl = item.querySelector(".card-content .description, .icon-feature__description, .cta-list__description, .icon-card__description, .product-line-card__description");
      const ctas = Array.from(item.querySelectorAll(".cta-arrow-button-wrapper a[href], .icon-feature__link a[href], .cta-list__links a[href], a.product-line-card__action[href]"));
      const cardLink = item.querySelector("a.icon-card__link[href], a.product-line-card__cta[href]");
      const imageFrag = document.createDocumentFragment();
      if (img && img.getAttribute("src")) {
        imageFrag.appendChild(document.createComment(" field:image "));
        imageFrag.appendChild(img);
      }
      const nodes = [];
      if (titleEl && titleEl.textContent.trim()) {
        const h3 = document.createElement("h3");
        if (titleEl.querySelector("sup")) {
          h3.innerHTML = titleEl.innerHTML.replace(/\s+/g, " ").trim();
          h3.querySelectorAll(":not(sup, b, strong, i, em, br)").forEach((n) => n.replaceWith(...n.childNodes));
        } else {
          h3.textContent = titleEl.textContent.replace(/\s+/g, " ").trim();
        }
        if (cardLink) {
          const a = document.createElement("a");
          a.setAttribute("href", cardLink.getAttribute("href"));
          a.append(...h3.childNodes);
          h3.append(a);
        }
        nodes.push(h3);
      }
      if (descEl) {
        const paras = Array.from(descEl.querySelectorAll("p, ul, ol")).filter((el) => {
          const outer = el.parentElement.closest("p, ul, ol");
          return !outer || !descEl.contains(outer);
        });
        if (paras.length) {
          paras.forEach((p) => {
            if (!p.textContent.replace(/ /g, " ").trim()) return;
            const np = document.createElement(p.tagName.toLowerCase());
            np.innerHTML = p.innerHTML.trim();
            nodes.push(np);
          });
        } else if (descEl.textContent.trim()) {
          const np = document.createElement("p");
          np.innerHTML = descEl.innerHTML.trim();
          nodes.push(np);
        }
      }
      ctas.forEach((cta) => {
        if (!cta.textContent.trim()) return;
        const p = document.createElement("p");
        const a = document.createElement("a");
        a.setAttribute("href", cta.getAttribute("href"));
        a.textContent = cta.textContent.replace(/\s+/g, " ").trim();
        p.appendChild(a);
        nodes.push(p);
      });
      const textFrag = document.createDocumentFragment();
      if (nodes.length) {
        textFrag.appendChild(document.createComment(" field:text "));
        nodes.forEach((n) => textFrag.appendChild(n));
      }
      cells.push([imageFrag, textFrag]);
    });
    const name = variant ? `cards-icon (${variant})` : "cards-icon";
    const block = WebImporter.Blocks.createBlock(document, { name, cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-video.js
  function parse10(element, { document }) {
    let items = Array.from(element.querySelectorAll(".main-content, .secondary-content"));
    if (!items.length) items = Array.from(element.querySelectorAll(".ibm-video")).map((v) => v.parentElement);
    const cells = [];
    items.forEach((item) => {
      const iframe = item.querySelector("iframe");
      const poster = item.querySelector(".video-container img, .ibm-video img");
      const textRoot = item.querySelector(".rte .cmp-text, .cmp-text, .rte");
      const imageFrag = document.createDocumentFragment();
      if (poster && poster.getAttribute("src")) {
        imageFrag.appendChild(document.createComment(" field:image "));
        imageFrag.appendChild(poster);
      }
      const nodes = [];
      const videoSrc = iframe && (iframe.getAttribute("src") || iframe.getAttribute("data-src"));
      if (videoSrc) {
        const p = document.createElement("p");
        const a = document.createElement("a");
        a.setAttribute("href", videoSrc);
        a.textContent = videoSrc;
        p.appendChild(a);
        nodes.push(p);
      }
      if (textRoot) {
        Array.from(textRoot.children).forEach((child) => {
          if (!child.textContent.trim()) return;
          if (/^H[1-6]$/.test(child.tagName)) {
            const h = document.createElement(child.tagName);
            h.textContent = child.textContent.replace(/\s+/g, " ").trim();
            nodes.push(h);
          } else {
            nodes.push(child);
          }
        });
      }
      const textFrag = document.createDocumentFragment();
      if (nodes.length) {
        textFrag.appendChild(document.createComment(" field:text "));
        nodes.forEach((n) => textFrag.appendChild(n));
      }
      cells.push([imageFrag, textFrag]);
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-video", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/tabs-section.js
  function slugify(text) {
    return (text || "").toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  }
  function pageSlug(document) {
    const candidates = [
      document.querySelector('meta[property="og:url"]'),
      document.querySelector('link[rel="canonical"]')
    ].map((el) => el && (el.getAttribute("content") || el.getAttribute("href")));
    try {
      if (document.URL && /^https?:/.test(document.URL)) candidates.push(document.URL);
    } catch (e) {
    }
    for (const c of candidates) {
      if (!c) continue;
      try {
        const { pathname } = new URL(c, "https://www.jackson.com/");
        const p = pathname.replace(/\.html?$/, "").replace(/^\/+|\/+$/g, "");
        if (p) return p.split("/").map(slugify).filter(Boolean).join("/");
      } catch (e) {
      }
    }
    return "";
  }
  function parse11(element, { document, params }) {
    const fragments = params && params.fragments || null;
    const v1 = element.matches(".tab-container.v1") ? element : element.querySelector(".tab-container.v1");
    const root = v1 || element.querySelector(".tab.v4") || element;
    let tabs = Array.from(root.querySelectorAll('.tab-container ul[role="tablist"] > li[role="tab"]'));
    let panels = Array.from(root.querySelectorAll('.tab-content-wrappper > .tab-content[role="tabpanel"]'));
    const before = [];
    if (v1 && !panels.length) {
      const v1Tabs = Array.from(root.querySelectorAll(".tab-container__tabs ul > li"));
      if (v1Tabs.length) tabs = v1Tabs;
      panels = Array.from(root.querySelectorAll(".tab-container__contents > .tab-container__tab-content"));
      const intro = root.querySelector(".tab-container__text");
      if (intro && intro.textContent.trim()) {
        intro.querySelectorAll("h1, h2, h3, h4, h5, h6, p, ul, ol").forEach((n) => {
          if (n.parentElement.closest("p, ul, ol, h1, h2, h3, h4, h5, h6")) return;
          if (n.textContent.trim()) before.push(n);
        });
      }
    }
    const base = pageSlug(document) || slugify(tabs[0] && tabs[0].id || "tabs");
    const used = /* @__PURE__ */ new Set();
    const cells = [];
    tabs.forEach((tab, i) => {
      const controls = tab.getAttribute("aria-controls");
      const panel = panels.find((p) => controls && p.id === controls) || panels[i];
      const labelSrc = tab.cloneNode(true);
      labelSrc.querySelectorAll(".hidden").forEach((n) => n.remove());
      const label = labelSrc.textContent.replace(/\s+/g, " ").trim() || `Tab ${i + 1}`;
      const titleFrag = document.createDocumentFragment();
      titleFrag.appendChild(document.createComment(" field:title "));
      titleFrag.appendChild(document.createTextNode(label));
      const contentFrag = document.createDocumentFragment();
      if (panel) {
        let tabSlug = slugify(label) || slugify(tab.id) || `tab-${i + 1}`;
        while (used.has(tabSlug)) tabSlug = `${tabSlug}-${i + 1}`;
        used.add(tabSlug);
        const path = `/fragments/${base}/${tabSlug}`;
        const container = document.createElement("div");
        container.append(...panel.childNodes);
        if (fragments) {
          fragments.push({ element: container, path });
          const link = document.createElement("a");
          link.setAttribute("href", path);
          link.textContent = path;
          contentFrag.appendChild(document.createComment(" field:content_richtext "));
          contentFrag.appendChild(link);
        } else {
          contentFrag.appendChild(document.createComment(" field:content_richtext "));
          contentFrag.appendChild(container);
        }
      }
      cells.push([titleFrag, contentFrag]);
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "tabs-section", cells });
    const target = v1 && v1 !== element && element.contains(v1) ? v1 : element;
    target.replaceWith(...before, block);
  }

  // tools/importer/parsers/accordion-tiles.js
  function parse12(element, { document }) {
    const items = Array.from(element.querySelectorAll(".promo-area, .accordion-item"));
    const cells = [];
    items.forEach((item) => {
      const img = item.querySelector(".promo-area__image-wrapper img");
      const labelEl = item.querySelector(".promo-area__heading, .accordion-title button, .accordion-title");
      const bodyEls = Array.from(item.querySelectorAll(".promo-area__description, .promo-area__action, .accordion-description"));
      const imageFrag = document.createDocumentFragment();
      if (img && img.getAttribute("src")) {
        imageFrag.appendChild(document.createComment(" field:image "));
        imageFrag.appendChild(img);
      }
      const summaryFrag = document.createDocumentFragment();
      const label = labelEl ? labelEl.textContent.replace(/\s+/g, " ").trim() : "";
      if (label) {
        summaryFrag.appendChild(document.createComment(" field:summary "));
        if (labelEl.querySelector("sup")) {
          const span = document.createElement("span");
          span.innerHTML = labelEl.innerHTML.replace(/\s+/g, " ").trim();
          span.querySelectorAll(":not(sup, b, strong, i, em, br)").forEach((n) => n.replaceWith(...n.childNodes));
          summaryFrag.append(...span.childNodes);
        } else {
          summaryFrag.appendChild(document.createTextNode(label));
        }
      }
      const textFrag = document.createDocumentFragment();
      const body = [];
      bodyEls.forEach((el) => {
        const src = el.querySelector(".cmp-text") || el;
        Array.from(src.childNodes).forEach((n) => {
          if (n.nodeType === 1) {
            if (n.tagName === "UL" && !n.children.length) return;
            if (!n.textContent.trim() && !n.querySelector("img")) return;
            body.push(n);
          } else if (n.nodeType === 3 && n.textContent.trim()) {
            const p = document.createElement("p");
            p.textContent = n.textContent.trim();
            body.push(p);
          }
        });
      });
      if (body.length) {
        textFrag.appendChild(document.createComment(" field:text "));
        body.forEach((n) => textFrag.appendChild(n));
      }
      cells.push([imageFrag, summaryFrag, textFrag]);
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "accordion-tiles", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/product-match-gate.js
  function parse13(element, { document }) {
    const img = element.querySelector(".feature-understanding__image img, img");
    const title = element.querySelector(".feature-understanding__title h1, .feature-understanding__title h2, .feature-understanding__title h3, h2");
    const desc = element.querySelector(".feature-understanding__description");
    const ackLabel = element.querySelector(".feature-understanding__checkbox-item label, label");
    const cta = element.querySelector(".feature-understanding__link a, .feature-understanding__links a");
    const cells = [];
    const imageFrag = document.createDocumentFragment();
    if (img && img.getAttribute("src")) {
      imageFrag.appendChild(document.createComment(" field:image "));
      imageFrag.appendChild(img);
    }
    cells.push([imageFrag]);
    const textFrag = document.createDocumentFragment();
    const nodes = [];
    if (title && title.textContent.trim()) {
      const h = document.createElement(title.tagName.toLowerCase());
      h.textContent = title.textContent.trim();
      nodes.push(h);
    }
    if (desc) {
      [...desc.children].forEach((child) => {
        if (child.textContent.replace(/ /g, " ").trim()) nodes.push(child);
      });
    }
    if (nodes.length) {
      textFrag.appendChild(document.createComment(" field:text "));
      nodes.forEach((n) => textFrag.appendChild(n));
    }
    cells.push([textFrag]);
    const ackFrag = document.createDocumentFragment();
    const ackText = ackLabel ? ackLabel.textContent.trim() : "";
    if (ackText) {
      ackFrag.appendChild(document.createComment(" field:acknowledgement "));
      ackFrag.appendChild(document.createTextNode(ackText));
    }
    cells.push([ackFrag]);
    const linkFrag = document.createDocumentFragment();
    const ctaText = cta ? cta.textContent.replace(/\s+/g, " ").trim() : "";
    if (ctaText) {
      const a = document.createElement("a");
      a.href = cta.getAttribute("href") || "#";
      a.textContent = ctaText;
      linkFrag.appendChild(document.createComment(" field:link "));
      linkFrag.appendChild(a);
    }
    cells.push([linkFrag]);
    const block = WebImporter.Blocks.createBlock(document, { name: "product-match-gate", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-article.js
  function parse14(element, { document }) {
    const clean = (s) => (s || "").replace(/\s+/g, " ").trim();
    const isResource = !!element.querySelector(".resource-listing");
    const items = Array.from(element.querySelectorAll(".article-card, .resource-listing"));
    const cells = [];
    items.forEach((item) => {
      const link = item.querySelector("a[href]");
      const href = link ? link.getAttribute("href") : null;
      const img = item.querySelector(".article-card__image img, .imagery img, img");
      let tag;
      let date;
      let title;
      let desc;
      let extra = [];
      if (isResource) {
        tag = item.querySelector(".asset-type");
        date = item.querySelector(".content .length");
        title = item.querySelector(".content h3, .content h2, .content h4");
        desc = item.querySelector(".content > p");
      } else {
        tag = item.querySelector(".article-card__category");
        date = item.querySelector(".article-card__publish-date");
        title = item.querySelector(".article-card__title");
        desc = item.querySelector(".article-card__description");
        extra = [item.querySelector(".article-card__author"), item.querySelector(".article-card__duration")];
      }
      const imageFrag = document.createDocumentFragment();
      if (img && img.getAttribute("src")) {
        imageFrag.appendChild(document.createComment(" field:image "));
        imageFrag.appendChild(img);
      }
      const nodes = [];
      [tag, date].forEach((el) => {
        if (el && clean(el.textContent)) {
          const p = document.createElement("p");
          p.textContent = clean(el.textContent);
          nodes.push(p);
        }
      });
      if (title && clean(title.textContent)) {
        const h3 = document.createElement("h3");
        if (href) {
          const a = document.createElement("a");
          a.setAttribute("href", href);
          a.textContent = clean(title.textContent);
          h3.appendChild(a);
        } else {
          h3.textContent = clean(title.textContent);
        }
        nodes.push(h3);
      }
      [desc, ...extra].forEach((el) => {
        if (el && clean(el.textContent)) {
          const p = document.createElement("p");
          p.textContent = clean(el.textContent);
          nodes.push(p);
        }
      });
      const textFrag = document.createDocumentFragment();
      if (nodes.length) {
        textFrag.appendChild(document.createComment(" field:text "));
        nodes.forEach((n) => textFrag.appendChild(n));
      }
      cells.push([imageFrag, textFrag]);
    });
    const name = isResource ? "cards-article (image-magenta-shadow)" : "cards-article";
    const block = WebImporter.Blocks.createBlock(document, { name, cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/table-comparison.js
  var MAX_COLS = 12;
  function isEmptyCell(cell) {
    if (!cell) return true;
    const text = cell.textContent.replace(/\u00a0/g, " ").trim();
    return !text && !cell.querySelector("img, picture, a[href]");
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
  function parse15(element, { document }) {
    const table = element.querySelector("table");
    const cells = [];
    const keyValue = table ? !hasHeaderRow(Array.from(table.rows)) : false;
    if (table) {
      const srcRows = Array.from(table.rows);
      const grid = [];
      const pending = {};
      srcRows.forEach((tr) => {
        const row = [];
        let col = 0;
        const placeSpans = () => {
          while (pending[col] > 0) {
            row[col] = null;
            pending[col] -= 1;
            col += 1;
          }
        };
        Array.from(tr.cells).forEach((td) => {
          placeSpans();
          row[col] = td;
          const rs = parseInt(td.getAttribute("rowspan") || "1", 10) || 1;
          const cs = parseInt(td.getAttribute("colspan") || "1", 10) || 1;
          if (rs > 1) pending[col] = rs - 1;
          col += 1;
          for (let k = 1; k < cs; k += 1) {
            row[col] = null;
            if (rs > 1) pending[col] = rs - 1;
            col += 1;
          }
        });
        placeSpans();
        grid.push(row);
      });
      table.querySelectorAll("img").forEach((img) => {
        if (/sprite|ui-icons|javax\.faces\.resource/i.test(img.getAttribute("src") || "")) img.remove();
      });
      [...table.querySelectorAll("[class]")].filter((el) => /icon|sprite/i.test(el.getAttribute("class"))).forEach((el) => {
        if (!el.textContent.replace(/\u00a0/g, " ").trim() && !el.querySelector('img[src]:not([src*="sprite"])')) el.remove();
      });
      table.querySelectorAll("a").forEach((a) => {
        if (!a.textContent.replace(/\u00a0/g, " ").trim() && !a.querySelector("img")) a.remove();
      });
      const bodyRows = grid.filter((r, i) => i > 0 || !hasHeaderRow(srcRows));
      const fullWidth = Math.max(1, ...grid.map((r) => r.length));
      const dropCols = /* @__PURE__ */ new Set();
      if (bodyRows.length > 1) {
        for (let c = 0; c < fullWidth; c += 1) {
          const owners = bodyRows.map((r) => r[c]);
          if (owners.every((td) => td !== null && isEmptyCell(td))) dropCols.add(c);
        }
      }
      if (dropCols.size && dropCols.size < fullWidth) {
        grid.forEach((row, ri) => {
          grid[ri] = row.filter((_, c) => !dropCols.has(c));
        });
      }
      const width = Math.min(MAX_COLS, Math.max(1, ...grid.map((r) => r.length)));
      grid.forEach((row) => {
        if (row.every((c) => isEmptyCell(c))) return;
        const out = [];
        for (let c = 0; c < width; c += 1) {
          const td = row[c];
          const frag = document.createDocumentFragment();
          if (td && !isEmptyCell(td)) {
            frag.appendChild(document.createComment(` field:column${c + 1}text `));
            td.querySelectorAll("p").forEach((p) => {
              if (!p.textContent.replace(/\u00a0/g, " ").trim() && !p.querySelector("img, a")) p.remove();
            });
            const wrap = document.createElement("div");
            wrap.append(...td.childNodes);
            const trimEdge = (pick) => {
              let n = pick();
              while (n && (n.nodeType === 3 && !n.textContent.replace(/\u00a0/g, " ").trim() || n.nodeType === 1 && n.tagName === "BR")) {
                n.remove();
                n = pick();
              }
            };
            trimEdge(() => wrap.firstChild);
            trimEdge(() => wrap.lastChild);
            if (td.tagName === "TH" && !wrap.querySelector("b, strong, h1, h2, h3, h4, h5, h6")) {
              const strong = document.createElement("strong");
              strong.append(...wrap.childNodes);
              wrap.append(strong);
            }
            frag.append(...wrap.childNodes);
          }
          out.push(frag);
        }
        cells.push(out);
      });
    }
    const striped = !keyValue && Boolean(element.closest("div.table.v4") || element.querySelector("div.table.v4"));
    const name = keyValue ? "table-comparison (dark)" : `table-comparison${striped ? " (striped)" : ""}`;
    const block = WebImporter.Blocks.createBlock(document, { name, cells });
    let target = element;
    if (table && table !== element) {
      const rest = element.cloneNode(true);
      const own = rest.querySelector("table");
      if (own) own.remove();
      if (rest.textContent.replace(/\u00a0/g, " ").trim() || rest.querySelector("img, picture, video, iframe")) {
        target = table;
        let node = table;
        while (node.parentElement && node.parentElement !== element && node.parentElement.children.length === 1) node = node.parentElement;
        target = node;
      }
    }
    target.replaceWith(block);
  }

  // tools/importer/parsers/integration-filter.js
  function parse16(element, { document }) {
    const cells = [];
    const toggle = element.querySelector(".deselect-all-text");
    const toggleText = toggle ? toggle.textContent.replace(/\s+/g, " ").trim() : "";
    const toggleFrag = document.createDocumentFragment();
    if (toggleText) {
      toggleFrag.appendChild(document.createComment(" field:toggleLabel "));
      toggleFrag.appendChild(document.createTextNode(toggleText));
    }
    cells.push([toggleFrag]);
    const items = Array.from(element.querySelectorAll(".select-integration-type-container .filter_header"));
    items.forEach((item) => {
      const label = item.querySelector("label");
      if (!label) return;
      const countEl = label.querySelector("span");
      const count = countEl ? countEl.textContent.replace(/[()\s]/g, "") : "";
      const clone = label.cloneNode(true);
      clone.querySelectorAll("span").forEach((s) => s.remove());
      const name = clone.textContent.replace(/\s+/g, " ").trim();
      if (!name) return;
      const labelFrag = document.createDocumentFragment();
      labelFrag.appendChild(document.createComment(" field:label "));
      labelFrag.appendChild(document.createTextNode(name));
      const countFrag = document.createDocumentFragment();
      if (count) {
        countFrag.appendChild(document.createComment(" field:count "));
        countFrag.appendChild(document.createTextNode(count));
      }
      cells.push([labelFrag, countFrag]);
    });
    const block = WebImporter.Blocks.createBlock(document, {
      name: "integration-filter (light-blue-orange-magenta)",
      cells
    });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-partner.js
  function parse17(element, { document }) {
    const clean = (s) => (s || "").replace(/\s+/g, " ").trim();
    const items = Array.from(element.querySelectorAll(".resource-filter-listing__block"));
    const cells = [];
    items.forEach((item) => {
      const img = item.querySelector(".logo-image-container img, img.logo-image");
      const label = item.querySelector(".resource-filter-listing__header-text");
      const titleText = item.querySelector(".card-title-additional .card-title__text, .card-title .card-title__text");
      const cta = titleText ? titleText.querySelector("a[href]") : null;
      let partnerName = "";
      if (titleText) {
        partnerName = clean(Array.from(titleText.childNodes).filter((n) => n.nodeType === 3).map((n) => n.textContent).join(" "));
      }
      const imageFrag = document.createDocumentFragment();
      if (img && img.getAttribute("src")) {
        imageFrag.appendChild(document.createComment(" field:image "));
        imageFrag.appendChild(img);
      }
      const nodes = [];
      if (label && clean(label.textContent)) {
        const p = document.createElement("p");
        p.textContent = clean(label.textContent);
        nodes.push(p);
      }
      if (partnerName) {
        const h3 = document.createElement("h3");
        h3.textContent = partnerName;
        nodes.push(h3);
      }
      if (cta && clean(cta.textContent)) {
        const p = document.createElement("p");
        const a = document.createElement("a");
        a.setAttribute("href", cta.getAttribute("href"));
        a.textContent = clean(cta.textContent);
        p.appendChild(a);
        nodes.push(p);
      }
      const textFrag = document.createDocumentFragment();
      if (nodes.length) {
        textFrag.appendChild(document.createComment(" field:text "));
        nodes.forEach((n) => textFrag.appendChild(n));
      }
      cells.push([imageFrag, textFrag]);
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-partner", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/office-locations.js
  function parse18(element, { document }) {
    const cells = [];
    const columns = Array.from(element.querySelectorAll(":scope > .locations-column"));
    columns.forEach((col) => {
      const img = col.querySelector(".location-image img");
      const nameEl = col.querySelector(".location-name");
      const desc = col.querySelector(".location-description");
      const imageFrag = document.createDocumentFragment();
      if (img && img.getAttribute("src")) {
        imageFrag.appendChild(document.createComment(" field:image "));
        imageFrag.appendChild(img);
      }
      const titleFrag = document.createDocumentFragment();
      const name = nameEl ? nameEl.textContent.replace(/\s+/g, " ").trim() : "";
      if (name) {
        titleFrag.appendChild(document.createComment(" field:title "));
        titleFrag.appendChild(document.createTextNode(name));
      }
      const textFrag = document.createDocumentFragment();
      if (desc) {
        desc.querySelectorAll("a").forEach((a) => {
          if (!a.textContent.trim() && !a.querySelector("img")) a.remove();
        });
        const nodes = Array.from(desc.children).filter(
          (n) => n.textContent.replace(/ /g, " ").trim() || n.querySelector("img")
        );
        if (nodes.length) {
          textFrag.appendChild(document.createComment(" field:text "));
          nodes.forEach((n) => textFrag.appendChild(n));
        }
      }
      if (!name && !img && !textFrag.childNodes.length) return;
      cells.push([imageFrag, titleFrag, textFrag]);
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "office-locations", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-leader.js
  function parse19(element, { document }) {
    const clean = (s) => (s || "").replace(/ /g, " ").replace(/\s+/g, " ").trim();
    const items = element.matches(".cta-icon-card") ? [element] : Array.from(element.querySelectorAll(".cta-icon-card"));
    const cells = [];
    items.forEach((item) => {
      const img = item.querySelector(".icon-image img");
      const title = item.querySelector(".card-content .title");
      const desc = item.querySelector(".card-content .description");
      const name = title ? clean(title.textContent) : "";
      const descParas = desc ? Array.from(desc.querySelectorAll("p")) : [];
      const roles = descParas.length ? descParas.map((p) => ({ text: clean(p.textContent), bold: !!p.querySelector("b, strong") })) : [{ text: desc ? clean(desc.textContent) : "", bold: false }];
      const realRoles = roles.filter((r) => r.text);
      if (!(img && img.getAttribute("src")) && !name && !realRoles.length) return;
      const imageFrag = document.createDocumentFragment();
      if (img && img.getAttribute("src")) {
        imageFrag.appendChild(document.createComment(" field:image "));
        imageFrag.appendChild(img);
      }
      const nodes = [];
      if (name) {
        const h3 = document.createElement("h3");
        h3.textContent = name;
        nodes.push(h3);
      }
      realRoles.forEach((r) => {
        const p = document.createElement("p");
        if (r.bold) {
          const strong = document.createElement("strong");
          strong.textContent = r.text;
          p.appendChild(strong);
        } else {
          p.textContent = r.text;
        }
        nodes.push(p);
      });
      const textFrag = document.createDocumentFragment();
      if (nodes.length) {
        textFrag.appendChild(document.createComment(" field:text "));
        nodes.forEach((n) => textFrag.appendChild(n));
      }
      cells.push([imageFrag, textFrag]);
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-leader", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/news-filter.js
  function parse20(element, { document }) {
    const clean = (t) => (t || "").replace(/\s+/g, " ").trim();
    const heading = element.querySelector(".page-title, h1, h2, h3, h4");
    const label = element.querySelector(".year-filter label, label");
    const options = Array.from(element.querySelectorAll("select option")).map((o) => clean(o.textContent)).filter(Boolean);
    const textCell = (field, value) => {
      const frag = document.createDocumentFragment();
      if (value) {
        frag.appendChild(document.createComment(` field:${field} `));
        frag.appendChild(document.createTextNode(value));
      }
      return frag;
    };
    const cells = [
      [textCell("title", clean(heading && heading.textContent))],
      [textCell("label", clean(label && label.textContent))],
      [textCell("options", options.join(", "))]
    ];
    const block = WebImporter.Blocks.createBlock(document, { name: "news-filter", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/accordion-toggle.js
  function bodyNodes(desc, document) {
    const out = [];
    if (!desc) return out;
    const pushChildren = (src) => {
      Array.from(src.childNodes).forEach((n) => {
        if (n.nodeType === 1) {
          if (/^(UL|OL)$/.test(n.tagName) && !n.children.length) return;
          if (!n.textContent.trim() && !n.querySelector("img")) return;
          out.push(n);
        } else if (n.nodeType === 3 && n.textContent.trim()) {
          const p = document.createElement("p");
          p.textContent = n.textContent.trim();
          out.push(p);
        }
      });
    };
    const ctaLists = Array.from(desc.querySelectorAll(".cta-list"));
    if (ctaLists.length) {
      ctaLists.forEach((list) => {
        list.querySelectorAll("h1.cta-list__header, h2.cta-list__header, h3.cta-list__header, h4.cta-list__header, h5.cta-list__header, h6.cta-list__header, .cta-list__header h1, .cta-list__header h2, .cta-list__header h3, .cta-list__header h4, .cta-list__header h5, .cta-list__header h6").forEach((h) => {
          const nh = document.createElement(h.tagName);
          nh.textContent = h.textContent.replace(/\s+/g, " ").trim();
          if (nh.textContent) out.push(nh);
        });
        list.querySelectorAll(".cta-list__description").forEach(pushChildren);
        list.querySelectorAll(".cta-list__links a[href]").forEach((a) => {
          const p = document.createElement("p");
          p.appendChild(a);
          out.push(p);
        });
      });
    } else {
      const texts = Array.from(desc.querySelectorAll(".cmp-text"));
      if (texts.length) texts.forEach(pushChildren);
      else pushChildren(desc);
    }
    return out;
  }
  function parse21(element, { document }) {
    const items = Array.from(element.querySelectorAll(".accordion-item"));
    const cells = [];
    items.forEach((item) => {
      const labelEl = item.querySelector(".accordion-title button, .accordion-title");
      const desc = item.querySelector(".accordion-description");
      const summaryFrag = document.createDocumentFragment();
      const label = labelEl ? labelEl.textContent.replace(/\s+/g, " ").trim() : "";
      if (label) {
        summaryFrag.appendChild(document.createComment(" field:summary "));
        summaryFrag.appendChild(document.createTextNode(label));
      }
      const textFrag = document.createDocumentFragment();
      const body = bodyNodes(desc, document);
      if (body.length) {
        textFrag.appendChild(document.createComment(" field:text "));
        body.forEach((n) => textFrag.appendChild(n));
      }
      cells.push([summaryFrag, textFrag]);
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "accordion-toggle", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/account-form.js
  function parse22(element, { document }) {
    const form = element.querySelector("form") || element;
    const cells = [];
    const textCell = (name, value) => {
      const frag = document.createDocumentFragment();
      if (value) {
        frag.appendChild(document.createComment(` field:${name} `));
        frag.appendChild(document.createTextNode(value));
      }
      return frag;
    };
    const introNodes = [];
    [...element.querySelectorAll("h1, h2, h3, h4, form > p, .form > p")].forEach((n) => {
      if (n.closest("fieldset, .field, .actions")) return;
      if (n.textContent.trim()) introNodes.push(n);
    });
    const introFrag = document.createDocumentFragment();
    if (introNodes.length) {
      introFrag.appendChild(document.createComment(" field:text "));
      introNodes.forEach((n) => introFrag.appendChild(n));
    }
    cells.push([introFrag]);
    const buttons = [...form.querySelectorAll('button, input[type="submit"], input[type="reset"]')];
    const btnText = (b) => b ? (b.textContent.trim() || b.getAttribute("value") || "").trim() : "";
    const isReset = (b) => /reset/i.test(b.getAttribute("name") || "") || /reset/i.test(b.getAttribute("type") || "") || !!b.closest(".reset");
    const resetBtn = buttons.find(isReset);
    const WIDGET = /datepicker|trigger|ui-icon/i;
    const isWidget = (b) => WIDGET.test(b.getAttribute("class") || "") || /^ui-button$/i.test(btnText(b));
    const submitBtn = buttons.find((b) => !isReset(b) && !isWidget(b) && (/submit/i.test(b.getAttribute("type") || "") || /primary/i.test(b.getAttribute("class") || ""))) || buttons.find((b) => !isReset(b) && !isWidget(b));
    cells.push([textCell("submitLabel", btnText(submitBtn))]);
    cells.push([textCell("resetLabel", btnText(resetBtn))]);
    const seenGroups = /* @__PURE__ */ new Set();
    form.querySelectorAll("input, textarea, select").forEach((ctrl) => {
      const type = (ctrl.getAttribute("type") || "").toLowerCase();
      const name = ctrl.getAttribute("name") || "";
      if (["hidden", "submit", "reset", "button", "image"].includes(type)) return;
      if (/recaptcha/i.test(name) || ctrl.closest("#recaptcha, .g-recaptcha")) return;
      let kind = "text";
      if (ctrl.tagName === "TEXTAREA") kind = "textarea";
      else if (ctrl.tagName === "SELECT") kind = "select";
      else if (["email", "tel", "number", "date", "radio", "checkbox"].includes(type)) kind = type;
      else if (/email/i.test(name)) kind = "email";
      else if (/phone/i.test(name) && !/extension/i.test(name)) kind = "tel";
      if ((kind === "radio" || kind === "checkbox") && name) {
        if (seenGroups.has(name)) return;
        seenGroups.add(name);
      }
      const id = ctrl.getAttribute("id");
      const lbl = id ? form.querySelector(`label[for="${id}"]`) : null;
      const isGroup = kind === "radio" || kind === "checkbox" && name && form.querySelectorAll(`input[name="${name}"]`).length > 1;
      const groupLabel = () => {
        if (!isGroup) return "";
        const set = ctrl.closest("fieldset");
        const legend = set && set.querySelector("legend");
        if (legend && legend.textContent.trim()) return legend.textContent;
        const box = ctrl.closest(".row, .form-group, .field, div");
        const head = box && box.parentElement && box.parentElement.querySelector(".row-heading, .ui-outputlabel, h3, h4, strong");
        return head && !head.contains(ctrl) ? head.textContent : "";
      };
      const nearLabel = () => {
        const box = ctrl.closest("li, .form-group, .field, td, div");
        const l = box && box.querySelector("label.ui-outputlabel, label:not([for]), .label");
        return l && !l.contains(ctrl) ? l.textContent : "";
      };
      const tidy = (t) => (t || "").replace(/\*/g, "").replace(/\s+/g, " ").replace(/:$/, "").trim();
      const label = tidy(groupLabel()) || tidy(lbl ? lbl.textContent : "") || tidy(ctrl.getAttribute("placeholder")) || tidy(ctrl.getAttribute("aria-label")) || tidy(nearLabel()) || name;
      if (!label) return;
      let options = "";
      if (kind === "select") {
        options = [...ctrl.querySelectorAll("option")].filter((o) => o.getAttribute("value") && !o.hasAttribute("disabled")).map((o) => o.textContent.trim()).filter(Boolean).join(", ");
      } else if ((kind === "radio" || kind === "checkbox") && name) {
        const group = [...form.querySelectorAll(`input[name="${name}"]`)];
        if (group.length > 1) {
          options = group.map((r) => {
            const rl = r.id ? form.querySelector(`label[for="${r.id}"]`) : null;
            return (rl ? rl.textContent : r.getAttribute("value") || "").trim();
          }).filter(Boolean).join(", ");
        }
      }
      const fieldWrap = ctrl.closest(".field, .cmp-form-text, .cmp-form-options");
      const helpEl = fieldWrap ? fieldWrap.querySelector(".cmp-form-text__help-block, .help-block") : null;
      const help = helpEl ? helpEl.textContent.replace(/\s+/g, " ").trim() : "";
      cells.push([
        textCell("label", label),
        textCell("kind", kind),
        textCell("options", options),
        textCell("help", help)
      ]);
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "account-form", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/accordion-image.js
  function bodyNodes2(desc, document) {
    const out = [];
    if (!desc) return out;
    const pushChildren = (src) => {
      Array.from(src.childNodes).forEach((n) => {
        if (n.nodeType === 1) {
          if (/^(UL|OL)$/.test(n.tagName) && !n.children.length) return;
          if (!n.textContent.trim() && !n.querySelector("img")) return;
          out.push(n);
        } else if (n.nodeType === 3 && n.textContent.trim()) {
          const p = document.createElement("p");
          p.textContent = n.textContent.trim();
          out.push(p);
        }
      });
    };
    const cards = Array.from(desc.querySelectorAll(".card-content"));
    if (cards.length) {
      cards.forEach((card) => {
        card.querySelectorAll(".title").forEach((t) => {
          if (!t.textContent.trim()) return;
          const p = document.createElement("p");
          const strong = document.createElement("strong");
          strong.textContent = t.textContent.replace(/\s+/g, " ").trim();
          p.appendChild(strong);
          out.push(p);
        });
        card.querySelectorAll(".description").forEach(pushChildren);
        card.querySelectorAll(".cta-arrow-button-wrapper a[href], .cta-section a[href]").forEach((a) => {
          const p = document.createElement("p");
          p.appendChild(a);
          out.push(p);
        });
      });
    } else {
      const texts = Array.from(desc.querySelectorAll(".cmp-text"));
      if (texts.length) texts.forEach(pushChildren);
      else pushChildren(desc);
    }
    return out;
  }
  function parse23(element, { document }) {
    const cells = [];
    const img = element.querySelector(".secondary-content .image img, .secondary-content img");
    const imageFrag = document.createDocumentFragment();
    if (img && img.getAttribute("src")) {
      imageFrag.appendChild(document.createComment(" field:image "));
      imageFrag.appendChild(img);
    }
    cells.push([imageFrag]);
    const items = Array.from(element.querySelectorAll(".accordion-item"));
    items.forEach((item) => {
      const labelEl = item.querySelector(".accordion-title button, .accordion-title");
      const desc = item.querySelector(".accordion-description");
      const summaryFrag = document.createDocumentFragment();
      const label = labelEl ? labelEl.textContent.replace(/\s+/g, " ").trim() : "";
      if (label) {
        summaryFrag.appendChild(document.createComment(" field:summary "));
        summaryFrag.appendChild(document.createTextNode(label));
      }
      const textFrag = document.createDocumentFragment();
      const body = bodyNodes2(desc, document);
      if (body.length) {
        textFrag.appendChild(document.createComment(" field:text "));
        body.forEach((n) => textFrag.appendChild(n));
      }
      cells.push([summaryFrag, textFrag]);
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "accordion-image", cells });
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
  function hasHeaderRow2(rows) {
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
      const name = hasHeaderRow2(rows) ? "table-comparison" : "table-comparison (dark)";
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

  // tools/importer/import-content-page-sidebar.js
  var PAGE_TEMPLATE = {
    "name": "content-page-sidebar",
    "urls": [
      "https://www.jackson.com/annuities.html",
      "https://www.jackson.com/annuities/benefits-of-annuities.html",
      "https://www.jackson.com/annuities/benefits-of-annuities/growth-potential.html",
      "https://www.jackson.com/annuities/benefits-of-annuities/income-protection.html",
      "https://www.jackson.com/annuities/benefits-of-annuities/legacy-benefits.html",
      "https://www.jackson.com/annuities/benefits-of-annuities/tax-deferral.html",
      "https://www.jackson.com/annuities/fixed-annuities.html",
      "https://www.jackson.com/annuities/fixed-index-annuities.html",
      "https://www.jackson.com/annuities/variable-annuities.html",
      "https://www.jackson.com/annuities/variable-annuities/investment-options.html",
      "https://www.jackson.com/cyber-security.html",
      "https://www.jackson.com/financial-professional/annuity-products.html",
      "https://www.jackson.com/financial-professional/annuity-products/product-match-pro.html",
      "https://www.jackson.com/financial-professional/get-appointed.html",
      "https://www.jackson.com/financial-professional/resources.html",
      "https://www.jackson.com/financial-professional/why-jackson.html",
      "https://www.jackson.com/financial-professionals.html",
      "https://www.jackson.com/financial-professionals/client-conversation-resources.html",
      "https://www.jackson.com/financial-professionals/insurance-professionals.html",
      "https://www.jackson.com/financial-professionals/tools/tax-deferral-calculator.html",
      "https://www.jackson.com/ria-and-wealth-managers.html",
      "https://www.jackson.com/ria-and-wealth-managers/fee-based-annuity-solutions.html",
      "https://www.jackson.com/ria-and-wealth-managers/integration-with-your-practice.html",
      "https://www.jackson.com/ria-and-wealth-managers/making-it-easier-to-do-business.html",
      "https://www.jackson.com/ria-and-wealth-managers/planning-tools-for-your-journey.html",
      "https://www.jackson.com/supplier-management.html",
      "https://www.jackson.com/the-jackson-difference.html",
      "https://www.jackson.com/the-jackson-difference/careers.html",
      "https://www.jackson.com/the-jackson-difference/corporate-responsibility.html",
      "https://www.jackson.com/the-jackson-difference/supporting-our-community.html",
      "https://www.jackson.com/the-jackson-difference/supporting-our-community/grant-application.html",
      "https://www.jackson.com/the-jackson-difference/who-we-are.html",
      "https://www.jackson.com/the-jackson-difference/who-we-are/jnam.html",
      "https://www.jackson.com/the-jackson-difference/who-we-are/jnam/investment-due-diligence.html",
      "https://www.jackson.com/the-jackson-difference/who-we-are/leaders.html",
      "https://www.jackson.com/the-jackson-difference/who-we-are/news.html",
      "https://www.jackson.com/your-financial-future.html",
      "https://www.jackson.com/your-financial-future/calculators-and-tools.html",
      "https://www.jackson.com/your-financial-future/educational-resources.html",
      "https://www.jackson.com/your-financial-future/how-to-plan-for-retirement.html",
      "https://www.jackson.com/your-financial-future/retirement-statistics.html",
      "https://www.jackson.com/annuities/registered-index-linked-annuities.html",
      "https://www.jackson.com/financial-professionals/tools.html",
      "https://www.jackson.com/supplier-management/supplier-registration.html",
      "https://www.jackson.com/supplier-management/supplier-update-profile.html",
      "https://www.jackson.com/the-jackson-difference/environmental-social-governance.html",
      "https://www.jackson.com/the-jackson-difference/financial-strength.html",
      "https://www.jackson.com/the-jackson-difference/inclusion-and-engagement.html",
      "https://www.jackson.com/your-financial-future/how-to-plan-for-retirement/create-income-for-life.html",
      "https://www.jackson.com/your-financial-future/how-to-plan-for-retirement/grow-your-retirement-assets.html",
      "https://www.jackson.com/your-financial-future/how-to-plan-for-retirement/manage-market-volatility.html",
      "https://www.jackson.com/your-financial-future/how-to-plan-for-retirement/principal-protection.html",
      "https://www.jackson.com/your-financial-future/your-journey-to-financial-freedom.html",
      "https://www.jackson.com/financial-professionals/get-appointed.html"
    ],
    "description": "Standard content page with an image-and-title header beside a right-hand sidebar of links, followed by card grids, image promos and disclosure text",
    "blocks": [
      {
        "name": "columns-sidebar",
        "instances": [
          "div.aside-layout"
        ],
        "pageInstances": {
          "https://www.jackson.com/annuities.html": [
            "body > div.responsive.brandEvolution > div > div > div:nth-child(4) > section > div > div.aside-layout"
          ],
          "https://www.jackson.com/the-jackson-difference/supporting-our-community.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.aside-layout"
          ],
          "https://www.jackson.com/the-jackson-difference/financial-strength.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.aside-layout"
          ],
          "https://www.jackson.com/the-jackson-difference/inclusion-and-engagement.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.aside-layout"
          ]
        }
      },
      {
        "name": "cards-product",
        "instances": [
          "div.three-column"
        ],
        "pageInstances": {
          "https://www.jackson.com/annuities.html": [
            "body > div.responsive.brandEvolution > div > div > div:nth-child(4) > section > div > div:nth-child(2) > div > div.two-column"
          ],
          "https://www.jackson.com/annuities/benefits-of-annuities/tax-deferral.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3) > div > div > div > div > div"
          ],
          "https://www.jackson.com/financial-professional/annuity-products.html": [
            "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4) > div > div > div.card-container__cards"
          ],
          "https://www.jackson.com/ria-and-wealth-managers/making-it-easier-to-do-business.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(5) > div > div > div.layout-container > div > div.three-column"
          ],
          "https://www.jackson.com/ria-and-wealth-managers/planning-tools-for-your-journey.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(2) > div > div.three-column"
          ],
          "https://www.jackson.com/the-jackson-difference/careers.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3)"
          ],
          "https://www.jackson.com/your-financial-future/calculators-and-tools.html": [
            "body > div.responsive.brandEvolution > div > div > div:nth-child(4) > section > div > div:nth-child(2) > div > div > div > div > div.three-column"
          ],
          "https://www.jackson.com/annuities/registered-index-linked-annuities.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(7)"
          ],
          "https://www.jackson.com/financial-professionals/tools.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(2) > div > div.three-column"
          ]
        }
      },
      {
        "name": "cards-tool",
        "instances": [],
        "pageInstances": {
          "https://www.jackson.com/annuities.html": [
            "body > div.responsive.brandEvolution > div > div > div:nth-child(4) > section > div > div:nth-child(3)"
          ],
          "https://www.jackson.com/annuities/benefits-of-annuities/growth-potential.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.layout-container > div > div"
          ],
          "https://www.jackson.com/annuities/benefits-of-annuities/income-protection.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.layout-container > div > div"
          ],
          "https://www.jackson.com/annuities/benefits-of-annuities/legacy-benefits.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.layout-container > div > div"
          ],
          "https://www.jackson.com/annuities/benefits-of-annuities/tax-deferral.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.layout-container > div > div"
          ],
          "https://www.jackson.com/annuities/fixed-annuities.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(7)"
          ],
          "https://www.jackson.com/annuities/fixed-index-annuities.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(7)"
          ],
          "https://www.jackson.com/annuities/variable-annuities.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(8)"
          ],
          "https://www.jackson.com/financial-professionals/client-conversation-resources.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(6)"
          ],
          "https://www.jackson.com/financial-professionals/tools/tax-deferral-calculator.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.layout-container > div > div.two-column"
          ],
          "https://www.jackson.com/ria-and-wealth-managers.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(6) > div > div.two-column"
          ],
          "https://www.jackson.com/ria-and-wealth-managers/making-it-easier-to-do-business.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(6) > div > div"
          ],
          "https://www.jackson.com/the-jackson-difference/careers.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(8) > div > div"
          ],
          "https://www.jackson.com/the-jackson-difference/supporting-our-community.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3)"
          ],
          "https://www.jackson.com/the-jackson-difference/who-we-are.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(5) > div > div"
          ],
          "https://www.jackson.com/your-financial-future/calculators-and-tools.html": [
            "body > div.responsive.brandEvolution > div > div > div:nth-child(4) > section > div > div.layout-container"
          ],
          "https://www.jackson.com/your-financial-future/educational-resources.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.layout-container"
          ],
          "https://www.jackson.com/your-financial-future/how-to-plan-for-retirement.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.layout-container > div > div"
          ],
          "https://www.jackson.com/your-financial-future/retirement-statistics.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.layout-container > div > div"
          ],
          "https://www.jackson.com/the-jackson-difference/financial-strength.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.layout-container"
          ],
          "https://www.jackson.com/your-financial-future/how-to-plan-for-retirement/create-income-for-life.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.layout-container > div > div"
          ],
          "https://www.jackson.com/your-financial-future/how-to-plan-for-retirement/grow-your-retirement-assets.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.layout-container > div > div"
          ],
          "https://www.jackson.com/your-financial-future/how-to-plan-for-retirement/manage-market-volatility.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.layout-container > div > div"
          ],
          "https://www.jackson.com/your-financial-future/how-to-plan-for-retirement/principal-protection.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.layout-container > div > div"
          ],
          "https://www.jackson.com/your-financial-future/your-journey-to-financial-freedom.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.layout-container > div > div"
          ],
          "https://www.jackson.com/financial-professionals/get-appointed.html": [
            "body > div.responsive.brandEvolution > div > div > div:nth-child(4) > section > div > div:nth-child(4)"
          ]
        }
      },
      {
        "name": "hero-page",
        "instances": [
          "div.herospace"
        ],
        "pageInstances": {
          "https://www.jackson.com/annuities/benefits-of-annuities.html": [
            "body > div.responsive.brandEvolution > div > div > div:nth-child(4) > section > div > div.herospace"
          ],
          "https://www.jackson.com/annuities/benefits-of-annuities/growth-potential.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
          ],
          "https://www.jackson.com/annuities/benefits-of-annuities/income-protection.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
          ],
          "https://www.jackson.com/annuities/benefits-of-annuities/legacy-benefits.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
          ],
          "https://www.jackson.com/annuities/benefits-of-annuities/tax-deferral.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
          ],
          "https://www.jackson.com/annuities/fixed-annuities.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
          ],
          "https://www.jackson.com/annuities/fixed-index-annuities.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
          ],
          "https://www.jackson.com/annuities/variable-annuities.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
          ],
          "https://www.jackson.com/annuities/variable-annuities/investment-options.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
          ],
          "https://www.jackson.com/cyber-security.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
          ],
          "https://www.jackson.com/financial-professionals.html": [
            "body > div.responsive.brandEvolution > div > div > div:nth-child(4) > section > div > div.herospace"
          ],
          "https://www.jackson.com/financial-professionals/client-conversation-resources.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
          ],
          "https://www.jackson.com/financial-professionals/insurance-professionals.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
          ],
          "https://www.jackson.com/financial-professionals/tools/tax-deferral-calculator.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
          ],
          "https://www.jackson.com/ria-and-wealth-managers.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
          ],
          "https://www.jackson.com/ria-and-wealth-managers/fee-based-annuity-solutions.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
          ],
          "https://www.jackson.com/ria-and-wealth-managers/integration-with-your-practice.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
          ],
          "https://www.jackson.com/ria-and-wealth-managers/making-it-easier-to-do-business.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
          ],
          "https://www.jackson.com/ria-and-wealth-managers/planning-tools-for-your-journey.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
          ],
          "https://www.jackson.com/supplier-management.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
          ],
          "https://www.jackson.com/the-jackson-difference.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div > section > div > div.herospace"
          ],
          "https://www.jackson.com/the-jackson-difference/careers.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
          ],
          "https://www.jackson.com/the-jackson-difference/corporate-responsibility.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
          ],
          "https://www.jackson.com/the-jackson-difference/supporting-our-community/grant-application.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
          ],
          "https://www.jackson.com/the-jackson-difference/who-we-are.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
          ],
          "https://www.jackson.com/the-jackson-difference/who-we-are/jnam.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
          ],
          "https://www.jackson.com/the-jackson-difference/who-we-are/jnam/investment-due-diligence.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
          ],
          "https://www.jackson.com/the-jackson-difference/who-we-are/leaders.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
          ],
          "https://www.jackson.com/the-jackson-difference/who-we-are/news.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.aside-layout > div > div > div.herospace"
          ],
          "https://www.jackson.com/your-financial-future.html": [
            "body > div.responsive.brandEvolution > div > div > div:nth-child(4) > section > div > div.herospace",
            "body > div.responsive.brandEvolution > div > div > div:nth-child(4) > section > div > div:nth-child(3)",
            "body > div.responsive.brandEvolution > div > div > div:nth-child(4) > section > div > div:nth-child(4)",
            "body > div.responsive.brandEvolution > div > div > div:nth-child(4) > section > div > div:nth-child(5)",
            "body > div.responsive.brandEvolution > div > div > div:nth-child(4) > section > div > div:nth-child(6)"
          ],
          "https://www.jackson.com/your-financial-future/calculators-and-tools.html": [
            "body > div.responsive.brandEvolution > div > div > div:nth-child(4) > section > div > div.herospace"
          ],
          "https://www.jackson.com/your-financial-future/educational-resources.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
          ],
          "https://www.jackson.com/your-financial-future/how-to-plan-for-retirement.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
          ],
          "https://www.jackson.com/your-financial-future/retirement-statistics.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
          ],
          "https://www.jackson.com/annuities/registered-index-linked-annuities.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
          ],
          "https://www.jackson.com/financial-professionals/tools.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
          ],
          "https://www.jackson.com/supplier-management/supplier-registration.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
          ],
          "https://www.jackson.com/supplier-management/supplier-update-profile.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
          ],
          "https://www.jackson.com/the-jackson-difference/environmental-social-governance.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
          ],
          "https://www.jackson.com/your-financial-future/how-to-plan-for-retirement/create-income-for-life.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
          ],
          "https://www.jackson.com/your-financial-future/how-to-plan-for-retirement/grow-your-retirement-assets.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
          ],
          "https://www.jackson.com/your-financial-future/how-to-plan-for-retirement/manage-market-volatility.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
          ],
          "https://www.jackson.com/your-financial-future/how-to-plan-for-retirement/principal-protection.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
          ],
          "https://www.jackson.com/your-financial-future/your-journey-to-financial-freedom.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.herospace"
          ]
        }
      },
      {
        "name": "contact-form",
        "instances": [
          "div.background-container.base-version"
        ],
        "pageInstances": {
          "https://www.jackson.com/ria-and-wealth-managers.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(7)"
          ],
          "https://www.jackson.com/ria-and-wealth-managers/fee-based-annuity-solutions.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(9)"
          ],
          "https://www.jackson.com/ria-and-wealth-managers/integration-with-your-practice.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(5)"
          ],
          "https://www.jackson.com/ria-and-wealth-managers/making-it-easier-to-do-business.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(7)"
          ],
          "https://www.jackson.com/ria-and-wealth-managers/planning-tools-for-your-journey.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(8)"
          ]
        }
      },
      {
        "name": "embed-video",
        "instances": [
          "div.external.v1"
        ],
        "pageInstances": {
          "https://www.jackson.com/annuities/benefits-of-annuities.html": [
            "body > div.responsive.brandEvolution > div > div > div:nth-child(4) > section > div > div.layout-container > div > div.one-column"
          ],
          "https://www.jackson.com/financial-professional/annuity-products.html": [
            "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.flexible-width-container.v1 > div > div > div.flexible-width-container__columns.full-width"
          ],
          "https://www.jackson.com/financial-professionals/client-conversation-resources.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3) > div > div.one-column"
          ],
          "https://www.jackson.com/financial-professionals/tools/tax-deferral-calculator.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.background-container.base-version > div > div > div.external.v1"
          ]
        }
      },
      {
        "name": "hero-banner",
        "instances": [
          "div.background-container.base-version",
          "div.background-container",
          "div.step-progress-bar.base-version"
        ],
        "pageInstances": {
          "https://www.jackson.com/annuities/benefits-of-annuities.html": [
            "body > div.responsive.brandEvolution > div > div > div:nth-child(4) > section > div > div:nth-child(6)"
          ],
          "https://www.jackson.com/annuities/benefits-of-annuities/tax-deferral.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(5)"
          ],
          "https://www.jackson.com/annuities/variable-annuities.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.background-container.base-version"
          ],
          "https://www.jackson.com/financial-professionals/insurance-professionals.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4)"
          ],
          "https://www.jackson.com/ria-and-wealth-managers.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.step-progress-bar.base-version"
          ],
          "https://www.jackson.com/ria-and-wealth-managers/fee-based-annuity-solutions.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(6)"
          ],
          "https://www.jackson.com/ria-and-wealth-managers/integration-with-your-practice.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4)"
          ],
          "https://www.jackson.com/ria-and-wealth-managers/making-it-easier-to-do-business.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4)"
          ],
          "https://www.jackson.com/ria-and-wealth-managers/planning-tools-for-your-journey.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4)"
          ],
          "https://www.jackson.com/the-jackson-difference.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div > section > div > div.background-container"
          ],
          "https://www.jackson.com/the-jackson-difference/supporting-our-community/grant-application.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3)"
          ],
          "https://www.jackson.com/the-jackson-difference/who-we-are.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.background-container.base-version"
          ],
          "https://www.jackson.com/the-jackson-difference/who-we-are/jnam.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(5)"
          ],
          "https://www.jackson.com/the-jackson-difference/who-we-are/leaders.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(5)"
          ],
          "https://www.jackson.com/your-financial-future/calculators-and-tools.html": [
            "body > div.responsive.brandEvolution > div > div > div:nth-child(4) > section > div > div:nth-child(3)"
          ],
          "https://www.jackson.com/financial-professionals/tools.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4)"
          ],
          "https://www.jackson.com/the-jackson-difference/inclusion-and-engagement.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4)"
          ],
          "https://www.jackson.com/your-financial-future/how-to-plan-for-retirement/create-income-for-life.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4)"
          ],
          "https://www.jackson.com/your-financial-future/how-to-plan-for-retirement/grow-your-retirement-assets.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4)"
          ],
          "https://www.jackson.com/your-financial-future/how-to-plan-for-retirement/principal-protection.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4)"
          ]
        }
      },
      {
        "name": "columns-feature",
        "instances": [
          "div.background-container.base-version",
          "div.comparison-highlight-layout",
          "div.partial-width-image-hero.v1",
          "div.feature-accordion.v1",
          "div.comparison-highlight-layout > div > div"
        ],
        "pageInstances": {
          "https://www.jackson.com/annuities/benefits-of-annuities/growth-potential.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.background-container.base-version",
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.comparison-highlight-layout"
          ],
          "https://www.jackson.com/annuities/benefits-of-annuities/income-protection.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.background-container.base-version",
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.comparison-highlight-layout"
          ],
          "https://www.jackson.com/annuities/benefits-of-annuities/legacy-benefits.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.background-container.base-version",
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.comparison-highlight-layout"
          ],
          "https://www.jackson.com/annuities/fixed-annuities.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(2)",
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4) > div > div"
          ],
          "https://www.jackson.com/annuities/fixed-index-annuities.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(2)",
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4) > div > div",
            "#expVar-892326235 > div > div > div > div > div > div > div:nth-child(1)",
            "#expVar-892326235 > div > div > div > div > div > div > div:nth-child(6)",
            "#expVar-892326235 > div > div > div > div > div > div > div:nth-child(8)",
            "#expVar-892326235 > div > div > div > div > div > div > div:nth-child(13)"
          ],
          "https://www.jackson.com/annuities/variable-annuities.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(2)",
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4) > div > div"
          ],
          "https://www.jackson.com/financial-professional/annuity-products.html": [
            "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.partial-width-image-hero.v1",
            "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3)",
            "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(6)",
            "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(8)"
          ],
          "https://www.jackson.com/financial-professional/annuity-products/product-match-pro.html": [
            "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.partial-width-image-hero.v1"
          ],
          "https://www.jackson.com/financial-professional/get-appointed.html": [
            "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.partial-width-image-hero.v1",
            "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(2)",
            "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.feature-accordion.v1",
            "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(6)",
            "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(7)"
          ],
          "https://www.jackson.com/financial-professional/resources.html": [
            "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.partial-width-image-hero.v1",
            "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(2)",
            "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3)",
            "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.flexible-width-container.v1"
          ],
          "https://www.jackson.com/financial-professional/why-jackson.html": [
            "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.partial-width-image-hero.v1",
            "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(2)",
            "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3)"
          ],
          "https://www.jackson.com/financial-professionals.html": [
            "body > div.responsive.brandEvolution > div > div > div:nth-child(4) > section > div > div:nth-child(3)",
            "body > div.responsive.brandEvolution > div > div > div:nth-child(4) > section > div > div:nth-child(4)"
          ],
          "https://www.jackson.com/financial-professionals/insurance-professionals.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3)"
          ],
          "https://www.jackson.com/ria-and-wealth-managers.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4)",
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.comparison-highlight-layout > div > div"
          ],
          "https://www.jackson.com/ria-and-wealth-managers/fee-based-annuity-solutions.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.comparison-highlight-layout",
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(7)",
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(8)"
          ],
          "https://www.jackson.com/ria-and-wealth-managers/making-it-easier-to-do-business.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3) > div > div > div:nth-child(1)",
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3) > div > div > div:nth-child(2)"
          ],
          "https://www.jackson.com/the-jackson-difference/corporate-responsibility.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3) > div > div > div.comparison-highlight-layout",
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4) > div > div > div.comparison-highlight-layout",
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(5) > div > div > div.comparison-highlight-layout",
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(6) > div > div > div.comparison-highlight-layout"
          ],
          "https://www.jackson.com/the-jackson-difference/supporting-our-community/grant-application.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(2)",
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4)"
          ],
          "https://www.jackson.com/the-jackson-difference/who-we-are/leaders.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3)"
          ],
          "https://www.jackson.com/your-financial-future/how-to-plan-for-retirement.html": [
            "#header_copy-1169627654 > div.child-items"
          ],
          "https://www.jackson.com/annuities/registered-index-linked-annuities.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(2)",
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4) > div > div"
          ],
          "https://www.jackson.com/the-jackson-difference/environmental-social-governance.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3) > div > div > div.comparison-highlight-layout",
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4) > div > div > div.comparison-highlight-layout",
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(5) > div > div > div.comparison-highlight-layout",
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(6) > div > div > div.comparison-highlight-layout"
          ],
          "https://www.jackson.com/the-jackson-difference/inclusion-and-engagement.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3)"
          ],
          "https://www.jackson.com/your-financial-future/how-to-plan-for-retirement/create-income-for-life.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(2)",
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3)"
          ],
          "https://www.jackson.com/your-financial-future/how-to-plan-for-retirement/grow-your-retirement-assets.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(2)",
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3)"
          ],
          "https://www.jackson.com/your-financial-future/how-to-plan-for-retirement/manage-market-volatility.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(2)",
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.background-container.base-version"
          ],
          "https://www.jackson.com/your-financial-future/how-to-plan-for-retirement/principal-protection.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(2)",
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3)"
          ],
          "https://www.jackson.com/your-financial-future/your-journey-to-financial-freedom.html": [
            "#header_copy-1169627654 > div.child-items"
          ],
          "https://www.jackson.com/financial-professionals/get-appointed.html": [
            "body > div.responsive.brandEvolution > div > div > div:nth-child(4) > section > div > div.background-container.base-version"
          ],
          "https://www.jackson.com/your-financial-future/educational-resources.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.background-container.base-version"
          ]
        }
      },
      {
        "name": "cards-icon",
        "instances": [
          "div.comparison-highlight-layout > div > div",
          "div.three-column",
          "div.carousel-card-container__content",
          "div.comparison-highlight-layout"
        ],
        "pageInstances": {
          "https://www.jackson.com/annuities/benefits-of-annuities/tax-deferral.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4) > div > div > div.comparison-highlight-layout > div > div"
          ],
          "https://www.jackson.com/annuities/fixed-annuities.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3) > div > div"
          ],
          "https://www.jackson.com/annuities/fixed-index-annuities.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3) > div > div",
            "#jfia5-card > div > div > div.cta-section",
            "#jfiaa5-card > div > div > div.cta-section",
            "#jfia7-card > div > div > div.cta-section",
            "#jfiaa7-card > div > div > div.cta-section",
            "#jpa-card > div > div > div.cta-section",
            "#jia7-card > div > div > div.cta-section",
            "#jiaa7-card > div > div > div.cta-section",
            "#jia10-card > div > div > div.cta-section",
            "#jiaa10-card > div > div > div.cta-section",
            "#mp-card > div > div > div.cta-section",
            "#mpa-card > div > div > div.cta-section"
          ],
          "https://www.jackson.com/annuities/variable-annuities.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3) > div > div"
          ],
          "https://www.jackson.com/financial-professional/get-appointed.html": [
            "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.card-container.v1"
          ],
          "https://www.jackson.com/financial-professional/resources.html": [
            "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.card-container.v1",
            "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.carousel-card-container.v1 > div > div > div.carousel-card-container__content"
          ],
          "https://www.jackson.com/financial-professional/why-jackson.html": [
            "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.card-container.v1"
          ],
          "https://www.jackson.com/financial-professionals.html": [
            "body > div.responsive.brandEvolution > div > div > div:nth-child(4) > section > div > div.layout-container > div > div.two-column"
          ],
          "https://www.jackson.com/financial-professionals/insurance-professionals.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.layout-container"
          ],
          "https://www.jackson.com/ria-and-wealth-managers.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(2) > div > div"
          ],
          "https://www.jackson.com/ria-and-wealth-managers/making-it-easier-to-do-business.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(2) > div > div.three-column"
          ],
          "https://www.jackson.com/ria-and-wealth-managers/planning-tools-for-your-journey.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(5) > div > div > div > div > div.three-column",
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(6) > div > div",
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(7)"
          ],
          "https://www.jackson.com/the-jackson-difference.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div > section > div > div:nth-child(3)",
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div > section > div > div:nth-child(4)",
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div > section > div > div:nth-child(5)",
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div > section > div > div:nth-child(6)"
          ],
          "https://www.jackson.com/the-jackson-difference/careers.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.background-container.base-version > div > div > div > div > div.three-column"
          ],
          "https://www.jackson.com/the-jackson-difference/corporate-responsibility.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3) > div > div > div.layout-container",
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4) > div > div > div.layout-container",
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(5) > div > div > div.layout-container",
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(6) > div > div > div.layout-container"
          ],
          "https://www.jackson.com/the-jackson-difference/supporting-our-community.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(2)"
          ],
          "https://www.jackson.com/the-jackson-difference/supporting-our-community/grant-application.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(5) > div > div > div.layout-container > div > div"
          ],
          "https://www.jackson.com/the-jackson-difference/who-we-are.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4) > div > div.two-column"
          ],
          "https://www.jackson.com/the-jackson-difference/who-we-are/jnam.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3) > div > div > div > div > div"
          ],
          "https://www.jackson.com/the-jackson-difference/who-we-are/jnam/investment-due-diligence.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3) > div > div.three-column",
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.background-container.base-version > div > div > div > div > div.two-column",
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(6) > div > div"
          ],
          "https://www.jackson.com/the-jackson-difference/who-we-are/leaders.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.layout-container"
          ],
          "https://www.jackson.com/annuities/registered-index-linked-annuities.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3) > div > div"
          ],
          "https://www.jackson.com/financial-professionals/tools.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(5) > div > div > div > div > div.three-column",
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(6) > div > div",
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(7)"
          ],
          "https://www.jackson.com/the-jackson-difference/environmental-social-governance.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3) > div > div > div.layout-container",
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4) > div > div > div.layout-container",
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(5) > div > div > div.layout-container",
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(6) > div > div > div.layout-container"
          ],
          "https://www.jackson.com/the-jackson-difference/inclusion-and-engagement.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.layout-container > div > div.three-column"
          ],
          "https://www.jackson.com/financial-professionals/get-appointed.html": [
            "body > div.responsive.brandEvolution > div > div > div:nth-child(4) > section > div > div.comparison-highlight-layout",
            "body > div.responsive.brandEvolution > div > div > div:nth-child(4) > section > div > div:nth-child(3) > div > div"
          ]
        }
      },
      {
        "name": "cards-video",
        "instances": [
          "div.background-container.base-version"
        ],
        "pageInstances": {
          "https://www.jackson.com/annuities/benefits-of-annuities/tax-deferral.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4) > div > div > div.background-container.base-version"
          ]
        }
      },
      {
        "name": "tabs-section",
        "instances": [
          "div.tab.v4.event-setup",
          "div.tab-container.v4"
        ],
        "pageInstances": {
          "https://www.jackson.com/annuities/fixed-annuities.html": [
            "#expVar-1936343968 > div > div > div > div.tab.v4.event-setup"
          ],
          "https://www.jackson.com/annuities/variable-annuities.html": [
            "#expVar-1023500558 > div > div > div > div.tab.v4.event-setup"
          ],
          "https://www.jackson.com/cyber-security.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.tab-container.v4"
          ],
          "https://www.jackson.com/financial-professionals/client-conversation-resources.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.tab-container.v4"
          ],
          "https://www.jackson.com/the-jackson-difference/careers.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.tab-container.v4 > div > div.tab.v4.event-setup"
          ],
          "https://www.jackson.com/your-financial-future/retirement-statistics.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.tab-container.v4 > div > div.tab.v4.event-setup"
          ],
          "https://www.jackson.com/annuities/registered-index-linked-annuities.html": [
            "#expVar-278421067 > div > div > div > div.tab.v4.event-setup"
          ]
        }
      },
      {
        "name": "accordion-tiles",
        "instances": [
          "div.three-column"
        ],
        "pageInstances": {
          "https://www.jackson.com/annuities/variable-annuities/investment-options.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.layout-container > div > div.three-column"
          ],
          "https://www.jackson.com/supplier-management.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(2) > div > div.two-column"
          ]
        }
      },
      {
        "name": "product-match-gate",
        "instances": [
          "div.understanding-feature.v1"
        ],
        "pageInstances": {
          "https://www.jackson.com/financial-professional/annuity-products/product-match-pro.html": [
            "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.understanding-feature.v1"
          ]
        }
      },
      {
        "name": "cards-article",
        "instances": [
          "div.carousel-card-container__cards",
          "div.resource-container-wrapper"
        ],
        "pageInstances": {
          "https://www.jackson.com/financial-professional/resources.html": [
            "body > div.responsive > div > div > div.content-wrapper.v1.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.carousel-card-container.v1 > div > div > div.carousel-card-container__cards"
          ],
          "https://www.jackson.com/your-financial-future/educational-resources.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.resource-filters-gallery.base-version > div > div:nth-child(2) > div.resource-container-wrapper"
          ]
        }
      },
      {
        "name": "table-comparison",
        "instances": [
          "div.table.v3"
        ],
        "pageInstances": {
          "https://www.jackson.com/financial-professionals/insurance-professionals.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(2) > div > div > div.table.v3"
          ],
          "https://www.jackson.com/ria-and-wealth-managers/fee-based-annuity-solutions.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.table.v3"
          ],
          "https://www.jackson.com/the-jackson-difference/careers.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(6) > div > div.two-column"
          ]
        }
      },
      {
        "name": "integration-filter",
        "instances": [
          "div.integrations-filter-container"
        ],
        "pageInstances": {
          "https://www.jackson.com/ria-and-wealth-managers/integration-with-your-practice.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3) > div > div > div > div > div.integrations-filter-container"
          ]
        }
      },
      {
        "name": "cards-partner",
        "instances": [
          "div.resource-filter-listing__block-wrapper",
          "div.resource-filter-listing__additional-options-block-wrapper"
        ],
        "pageInstances": {
          "https://www.jackson.com/ria-and-wealth-managers/integration-with-your-practice.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3) > div > div > div > div > div.resource-filter-listing__main-container > div.resource-filter-listing__block-wrapper",
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(3) > div > div > div > div > div.resource-filter-listing__main-container > div.resource-filter-listing__additional-options-block-wrapper"
          ]
        }
      },
      {
        "name": "office-locations",
        "instances": [
          "div.locations-row"
        ],
        "pageInstances": {
          "https://www.jackson.com/the-jackson-difference/careers.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.jackson-locations.base-version > div > div > div.locations-row"
          ]
        }
      },
      {
        "name": "cards-leader",
        "instances": [],
        "pageInstances": {
          "https://www.jackson.com/the-jackson-difference/who-we-are/jnam.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.layout-container > div > div"
          ]
        }
      },
      {
        "name": "news-filter",
        "instances": [
          "div.header-block"
        ],
        "pageInstances": {
          "https://www.jackson.com/the-jackson-difference/who-we-are/news.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.aside-layout > div > div > div.press-release-list.base-version > div > div > div.header-block"
          ]
        }
      },
      {
        "name": "accordion-toggle",
        "instances": [
          "div.accordion.base-version"
        ],
        "pageInstances": {
          "https://www.jackson.com/your-financial-future/educational-resources.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.accordion.base-version"
          ]
        }
      },
      {
        "name": "account-form",
        "instances": [
          "div.form"
        ],
        "pageInstances": {
          "https://www.jackson.com/supplier-management/supplier-registration.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.layout-container > div > div.one-column > div > div > div > div > div.form"
          ],
          "https://www.jackson.com/supplier-management/supplier-update-profile.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div.layout-container > div > div.one-column > div > div > div > div > div.form"
          ]
        }
      },
      {
        "name": "accordion-image",
        "instances": [],
        "pageInstances": {
          "https://www.jackson.com/annuities/benefits-of-annuities.html": [
            "body > div.responsive.brandEvolution > div > div > div:nth-child(4) > section > div > div:nth-child(3)"
          ],
          "https://www.jackson.com/your-financial-future/how-to-plan-for-retirement/create-income-for-life.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(5) > div > div"
          ],
          "https://www.jackson.com/your-financial-future/how-to-plan-for-retirement/grow-your-retirement-assets.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(5) > div > div"
          ],
          "https://www.jackson.com/your-financial-future/how-to-plan-for-retirement/manage-market-volatility.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(4) > div > div"
          ],
          "https://www.jackson.com/your-financial-future/how-to-plan-for-retirement/principal-protection.html": [
            "body > div.responsive.brandEvolution > div > div > div.body-content.base-version.aem-GridColumn.aem-GridColumn--default--12 > section > div > div:nth-child(5) > div > div"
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
        "name": "div",
        "selector": [
          "body > div:nth-of-type(4)"
        ],
        "style": null,
        "blocks": [],
        "defaultContent": []
      },
      {
        "id": "s5",
        "name": "body-content",
        "selector": [
          "div.body-content.base-version"
        ],
        "style": null,
        "blocks": [],
        "defaultContent": []
      },
      {
        "id": "s6",
        "name": "content-wrapper",
        "selector": [
          "div.content-wrapper.v1"
        ],
        "style": null,
        "blocks": [],
        "defaultContent": []
      },
      {
        "id": "s7",
        "name": "section",
        "selector": [
          "#background-mask"
        ],
        "style": null,
        "blocks": [],
        "defaultContent": []
      },
      {
        "id": "s8",
        "name": "section",
        "selector": [
          "#cludoSearchProperties"
        ],
        "style": null,
        "blocks": [],
        "defaultContent": []
      },
      {
        "id": "s9",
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
      "https://www.jackson.com/annuities.html": [
        "#onetrust-banner-sdk",
        "html > body:nth-child(2) > div:nth-child(26)",
        "#QSIFeedbackButton-target-container",
        "#onetrust-style",
        "#onetrust-consent-sdk"
      ],
      "https://www.jackson.com/annuities/benefits-of-annuities.html": [
        "#onetrust-banner-sdk",
        "html > body:nth-child(2) > div:nth-child(28)",
        "#QSIFeedbackButton-target-container",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cookie-consent__placeholder.hidden"
      ],
      "https://www.jackson.com/annuities/benefits-of-annuities/growth-potential.html": [
        "#onetrust-banner-sdk",
        "html > body:nth-child(2) > div:nth-child(26)",
        "#QSIFeedbackButton-target-container",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cookie-consent__placeholder.hidden"
      ],
      "https://www.jackson.com/annuities/benefits-of-annuities/income-protection.html": [
        "#onetrust-banner-sdk",
        "html > body:nth-child(2) > div:nth-child(26)",
        "#QSIFeedbackButton-target-container",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cookie-consent__placeholder.hidden"
      ],
      "https://www.jackson.com/annuities/benefits-of-annuities/legacy-benefits.html": [
        "#onetrust-banner-sdk",
        "html > body:nth-child(2) > div:nth-child(26)",
        "#QSIFeedbackButton-target-container",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cookie-consent__placeholder.hidden"
      ],
      "https://www.jackson.com/annuities/benefits-of-annuities/tax-deferral.html": [
        "#onetrust-banner-sdk",
        "html > body:nth-child(2) > div:nth-child(26)",
        "#QSIFeedbackButton-target-container",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.body-content.base-version > section:nth-child(1) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3)",
        "div.cookie-consent__placeholder.hidden"
      ],
      "https://www.jackson.com/annuities/fixed-annuities.html": [
        "#onetrust-banner-sdk",
        "html > body:nth-child(2) > div:nth-child(28)",
        "#QSIFeedbackButton-target-container",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cookie-consent__placeholder.hidden"
      ],
      "https://www.jackson.com/annuities/fixed-index-annuities.html": [
        "#onetrust-banner-sdk",
        "html > body:nth-child(2) > div:nth-child(28)",
        "#QSIFeedbackButton-target-container",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cookie-consent__placeholder.hidden"
      ],
      "https://www.jackson.com/annuities/variable-annuities.html": [
        "#onetrust-banner-sdk",
        "html > body:nth-child(2) > div:nth-child(28)",
        "#QSIFeedbackButton-target-container",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cookie-consent__placeholder.hidden"
      ],
      "https://www.jackson.com/annuities/variable-annuities/investment-options.html": [
        "#onetrust-banner-sdk",
        "html > body:nth-child(2) > div:nth-child(26)",
        "#QSIFeedbackButton-target-container",
        "#onetrust-style",
        "#onetrust-consent-sdk"
      ],
      "https://www.jackson.com/cyber-security.html": [
        "#onetrust-banner-sdk",
        "html > body:nth-child(2) > div:nth-child(25)",
        "#QSIFeedbackButton-target-container",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.contents.bg-color > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(4) > div:nth-child(1) > div:nth-child(3)",
        "div.cookie-consent__placeholder.hidden"
      ],
      "https://www.jackson.com/financial-professional/annuity-products.html": [
        "#onetrust-banner-sdk",
        "html > body:nth-child(2) > div:nth-child(25)",
        "#QSIFeedbackButton-target-container",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cookie-consent__placeholder.hidden"
      ],
      "https://www.jackson.com/financial-professional/annuity-products/product-match-pro.html": [
        "#onetrust-banner-sdk",
        "html > body:nth-child(2) > div:nth-child(28)",
        "#QSIFeedbackButton-target-container",
        "#onetrust-style",
        "#onetrust-consent-sdk"
      ],
      "https://www.jackson.com/financial-professional/get-appointed.html": [
        "#onetrust-banner-sdk",
        "html > body:nth-child(2) > div:nth-child(25)",
        "#QSIFeedbackButton-target-container",
        "#onetrust-style",
        "#onetrust-consent-sdk"
      ],
      "https://www.jackson.com/financial-professional/resources.html": [
        "#onetrust-banner-sdk",
        "html > body:nth-child(2) > div:nth-child(25)",
        "#QSIFeedbackButton-target-container",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cookie-consent__placeholder.hidden"
      ],
      "https://www.jackson.com/financial-professional/why-jackson.html": [
        "#onetrust-banner-sdk",
        "html > body:nth-child(2) > div:nth-child(25)",
        "#QSIFeedbackButton-target-container",
        "#onetrust-style",
        "#onetrust-consent-sdk"
      ],
      "https://www.jackson.com/financial-professionals.html": [
        "#onetrust-banner-sdk",
        "html > body:nth-child(2) > div:nth-child(25)",
        "#QSIFeedbackButton-target-container",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cookie-consent__placeholder.hidden"
      ],
      "https://www.jackson.com/financial-professionals/client-conversation-resources.html": [
        "#onetrust-banner-sdk",
        "html > body:nth-child(2) > div:nth-child(25)",
        "#QSIFeedbackButton-target-container",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "#trust-owned-annuities-for-trustees",
        "div.cookie-consent__placeholder.hidden"
      ],
      "https://www.jackson.com/financial-professionals/insurance-professionals.html": [
        "#onetrust-banner-sdk",
        "html > body:nth-child(2) > div:nth-child(25)",
        "#QSIFeedbackButton-target-container",
        "#onetrust-style",
        "#onetrust-consent-sdk"
      ],
      "https://www.jackson.com/financial-professionals/tools/tax-deferral-calculator.html": [
        "#onetrust-banner-sdk",
        "html > body:nth-child(2) > div:nth-child(25)",
        "#QSIFeedbackButton-target-container",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cookie-consent__placeholder.hidden"
      ],
      "https://www.jackson.com/ria-and-wealth-managers.html": [
        "#onetrust-banner-sdk",
        "html > body:nth-child(2) > div:nth-child(28)",
        "#QSIFeedbackButton-target-container",
        "#onetrust-style",
        "#onetrust-consent-sdk"
      ],
      "https://www.jackson.com/ria-and-wealth-managers/fee-based-annuity-solutions.html": [
        "#onetrust-banner-sdk",
        "html > body:nth-child(2) > div:nth-child(28)",
        "#QSIFeedbackButton-target-container",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cookie-consent__placeholder.hidden"
      ],
      "https://www.jackson.com/ria-and-wealth-managers/integration-with-your-practice.html": [
        "#onetrust-banner-sdk",
        "html > body:nth-child(2) > div:nth-child(28)",
        "#QSIFeedbackButton-target-container",
        "#onetrust-style",
        "#onetrust-consent-sdk"
      ],
      "https://www.jackson.com/ria-and-wealth-managers/making-it-easier-to-do-business.html": [
        "#onetrust-banner-sdk",
        "html > body:nth-child(2) > div:nth-child(28)",
        "#QSIFeedbackButton-target-container",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.body-content.base-version > section:nth-child(1) > div:nth-child(1) > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(3)",
        "div.cookie-consent__placeholder.hidden"
      ],
      "https://www.jackson.com/ria-and-wealth-managers/planning-tools-for-your-journey.html": [
        "#onetrust-banner-sdk",
        "html > body:nth-child(2) > div:nth-child(28)",
        "#QSIFeedbackButton-target-container",
        "#onetrust-style",
        "#onetrust-consent-sdk"
      ],
      "https://www.jackson.com/supplier-management.html": [
        "#onetrust-banner-sdk",
        "html > body:nth-child(2) > div:nth-child(25)",
        "#QSIFeedbackButton-target-container",
        "#onetrust-style",
        "#onetrust-consent-sdk"
      ],
      "https://www.jackson.com/the-jackson-difference.html": [
        "#onetrust-banner-sdk",
        "html > body:nth-child(2) > div:nth-child(25)",
        "#QSIFeedbackButton-target-container",
        "#onetrust-style",
        "#onetrust-consent-sdk"
      ],
      "https://www.jackson.com/the-jackson-difference/careers.html": [
        "#onetrust-banner-sdk",
        "html > body:nth-child(2) > div:nth-child(25)",
        "#QSIFeedbackButton-target-container",
        "#onetrust-style",
        "#onetrust-consent-sdk"
      ],
      "https://www.jackson.com/the-jackson-difference/corporate-responsibility.html": [
        "#onetrust-banner-sdk",
        "html > body:nth-child(2) > div:nth-child(25)",
        "#QSIFeedbackButton-target-container",
        "#onetrust-style",
        "#onetrust-consent-sdk"
      ],
      "https://www.jackson.com/the-jackson-difference/supporting-our-community.html": [
        "#onetrust-banner-sdk",
        "html > body:nth-child(2) > div:nth-child(25)",
        "#QSIFeedbackButton-target-container",
        "#onetrust-style",
        "#onetrust-consent-sdk"
      ],
      "https://www.jackson.com/the-jackson-difference/supporting-our-community/grant-application.html": [
        "#onetrust-banner-sdk",
        "html > body:nth-child(2) > div:nth-child(25)",
        "#QSIFeedbackButton-target-container",
        "#onetrust-style",
        "#onetrust-consent-sdk"
      ],
      "https://www.jackson.com/the-jackson-difference/who-we-are.html": [
        "#onetrust-banner-sdk",
        "html > body:nth-child(2) > div:nth-child(25)",
        "#QSIFeedbackButton-target-container",
        "#onetrust-style",
        "#onetrust-consent-sdk"
      ],
      "https://www.jackson.com/the-jackson-difference/who-we-are/jnam.html": [
        "#onetrust-banner-sdk",
        "html > body:nth-child(2) > div:nth-child(25)",
        "#QSIFeedbackButton-target-container",
        "#onetrust-style",
        "#onetrust-consent-sdk"
      ],
      "https://www.jackson.com/the-jackson-difference/who-we-are/jnam/investment-due-diligence.html": [
        "#onetrust-banner-sdk",
        "html > body:nth-child(2) > div:nth-child(25)",
        "#QSIFeedbackButton-target-container",
        "#onetrust-style",
        "#onetrust-consent-sdk"
      ],
      "https://www.jackson.com/the-jackson-difference/who-we-are/leaders.html": [
        "#onetrust-banner-sdk",
        "html > body:nth-child(2) > div:nth-child(25)",
        "#QSIFeedbackButton-target-container",
        "#onetrust-style",
        "#onetrust-consent-sdk"
      ],
      "https://www.jackson.com/the-jackson-difference/who-we-are/news.html": [
        "#onetrust-banner-sdk",
        "html > body:nth-child(2) > div:nth-child(25)",
        "#QSIFeedbackButton-target-container",
        "#onetrust-style",
        "#onetrust-consent-sdk"
      ],
      "https://www.jackson.com/your-financial-future.html": [
        "#onetrust-banner-sdk",
        "html > body:nth-child(2) > div:nth-child(25)",
        "#QSIFeedbackButton-target-container",
        "#onetrust-style",
        "#onetrust-consent-sdk"
      ],
      "https://www.jackson.com/your-financial-future/calculators-and-tools.html": [
        "#onetrust-banner-sdk",
        "html > body:nth-child(2) > div:nth-child(25)",
        "#QSIFeedbackButton-target-container",
        "#onetrust-style",
        "#onetrust-consent-sdk"
      ],
      "https://www.jackson.com/your-financial-future/educational-resources.html": [
        "#onetrust-banner-sdk",
        "html > body:nth-child(2) > div:nth-child(26)",
        "#QSIFeedbackButton-target-container",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cookie-consent__placeholder.hidden"
      ],
      "https://www.jackson.com/your-financial-future/how-to-plan-for-retirement.html": [
        "#onetrust-banner-sdk",
        "html > body:nth-child(2) > div:nth-child(25)",
        "#QSIFeedbackButton-target-container",
        "#onetrust-style",
        "#onetrust-consent-sdk"
      ],
      "https://www.jackson.com/your-financial-future/retirement-statistics.html": [
        "#onetrust-banner-sdk",
        "html > body:nth-child(2) > div:nth-child(25)",
        "#QSIFeedbackButton-target-container",
        "#onetrust-style",
        "#onetrust-consent-sdk"
      ],
      "https://www.jackson.com/annuities/registered-index-linked-annuities.html": [
        "#onetrust-banner-sdk",
        "html > body:nth-child(2) > div:nth-child(28)",
        "#QSIFeedbackButton-target-container",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cookie-consent__placeholder.hidden"
      ],
      "https://www.jackson.com/financial-professionals/tools.html": [
        "#onetrust-banner-sdk",
        "html > body:nth-child(2) > div:nth-child(25)",
        "#QSIFeedbackButton-target-container",
        "#onetrust-style",
        "#onetrust-consent-sdk"
      ],
      "https://www.jackson.com/supplier-management/supplier-registration.html": [
        "#onetrust-banner-sdk",
        "html > body:nth-child(2) > div:nth-child(19)",
        "html > body:nth-child(2) > div:nth-child(25)",
        "#QSIFeedbackButton-target-container",
        "#onetrust-style",
        "#onetrust-consent-sdk"
      ],
      "https://www.jackson.com/supplier-management/supplier-update-profile.html": [
        "#onetrust-banner-sdk",
        "html > body:nth-child(2) > div:nth-child(20)",
        "html > body:nth-child(2) > div:nth-child(25)",
        "#QSIFeedbackButton-target-container",
        "#onetrust-style",
        "#onetrust-consent-sdk"
      ],
      "https://www.jackson.com/the-jackson-difference/environmental-social-governance.html": [
        "#onetrust-banner-sdk",
        "html > body:nth-child(2) > div:nth-child(27)",
        "#QSIFeedbackButton-target-container",
        "#onetrust-style",
        "#onetrust-consent-sdk"
      ],
      "https://www.jackson.com/the-jackson-difference/financial-strength.html": [
        "#onetrust-banner-sdk",
        "html > body:nth-child(2) > div:nth-child(27)",
        "#QSIFeedbackButton-target-container",
        "#onetrust-style",
        "#onetrust-consent-sdk"
      ],
      "https://www.jackson.com/the-jackson-difference/inclusion-and-engagement.html": [
        "#onetrust-banner-sdk",
        "html > body:nth-child(2) > div:nth-child(25)",
        "#QSIFeedbackButton-target-container",
        "#onetrust-style",
        "#onetrust-consent-sdk"
      ],
      "https://www.jackson.com/your-financial-future/how-to-plan-for-retirement/create-income-for-life.html": [
        "#onetrust-banner-sdk",
        "html > body:nth-child(2) > div:nth-child(25)",
        "#QSIFeedbackButton-target-container",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cookie-consent__placeholder.hidden"
      ],
      "https://www.jackson.com/your-financial-future/how-to-plan-for-retirement/grow-your-retirement-assets.html": [
        "#onetrust-banner-sdk",
        "html > body:nth-child(2) > div:nth-child(25)",
        "#QSIFeedbackButton-target-container",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cookie-consent__placeholder.hidden"
      ],
      "https://www.jackson.com/your-financial-future/how-to-plan-for-retirement/manage-market-volatility.html": [
        "#onetrust-banner-sdk",
        "html > body:nth-child(2) > div:nth-child(25)",
        "#QSIFeedbackButton-target-container",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cookie-consent__placeholder.hidden"
      ],
      "https://www.jackson.com/your-financial-future/how-to-plan-for-retirement/principal-protection.html": [
        "#onetrust-banner-sdk",
        "html > body:nth-child(2) > div:nth-child(25)",
        "#QSIFeedbackButton-target-container",
        "#onetrust-style",
        "#onetrust-consent-sdk",
        "div.cookie-consent__placeholder.hidden"
      ],
      "https://www.jackson.com/your-financial-future/your-journey-to-financial-freedom.html": [
        "#onetrust-banner-sdk",
        "html > body:nth-child(2) > div:nth-child(25)",
        "#QSIFeedbackButton-target-container",
        "#onetrust-style",
        "#onetrust-consent-sdk"
      ],
      "https://www.jackson.com/financial-professionals/get-appointed.html": [
        "#onetrust-banner-sdk",
        "html > body:nth-child(2) > div:nth-child(25)",
        "#QSIFeedbackButton-target-container",
        "#onetrust-style",
        "#onetrust-consent-sdk"
      ]
    },
    "fragmentBlocks": [
      {
        "name": "cards-product",
        "selector": "div.cta-product-card-wrapper"
      }
    ]
  };
  var parsers = {
    "columns-sidebar": parse,
    "cards-product": parse2,
    "cards-tool": parse3,
    "hero-page": parse4,
    "contact-form": parse5,
    "embed-video": parse6,
    "hero-banner": parse7,
    "columns-feature": parse8,
    "cards-icon": parse9,
    "cards-video": parse10,
    "tabs-section": parse11,
    "accordion-tiles": parse12,
    "product-match-gate": parse13,
    "cards-article": parse14,
    "table-comparison": parse15,
    "integration-filter": parse16,
    "cards-partner": parse17,
    "office-locations": parse18,
    "cards-leader": parse19,
    "news-filter": parse20,
    "accordion-toggle": parse21,
    "account-form": parse22,
    "accordion-image": parse23
  };
  var sectionTransformers = [transform2];
  var fragmentTransformers = [];
  var lateTransformers = [...sectionTransformers, ...fragmentTransformers];
  var correctionTransformers = [];
  var transformers = [transform, ...lateTransformers, ...correctionTransformers];
  var earlyTransformers = transformers.filter((fn) => !lateTransformers.includes(fn));
  var CATALOG = Boolean(PAGE_TEMPLATE.pageCleanup || PAGE_TEMPLATE.blocks.some((b) => b.pageInstances));
  var FRAGMENT_PARENTS = ["tabs-section", "tabs-product", "tabs-hero"];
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
  var import_content_page_sidebar_default = {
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
  return __toCommonJS(import_content_page_sidebar_exports);
})();
