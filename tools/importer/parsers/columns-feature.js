/* eslint-disable */
/* global WebImporter */

/**
 * Parser for columns-feature.
 * Source shapes (one row, one cell per column, no field hints - Columns block):
 *  - div.comparison-highlight-layout (or its inner div): .main-content + .secondary-content
 *      -> [main, secondary]; media position decides the variant
 *         video in main -> alt, image in main -> image-left, video in secondary -> video-right
 *  - div.background-container with div.three-column of div.cta-list -> one column per cta-list (dark)
 *  - div.partial-width-image-hero -> [card content, image] (image-left when block has image-left)
 *  - div.feature-accordion -> [title + cards, image] (image-left)
 * Media columns hold only the image / video link so blocks/columns-feature/columns-feature.js
 * marks them as media columns.
 */
export default function parse(element, { document }) {
  const isEmptyNode = (el) => !el.textContent.replace(/ /g, ' ').trim()
    && !el.querySelector('img, picture, video, iframe, table');

  const appendChildrenOf = (container, target) => {
    if (!container) return;
    [...container.children].forEach((child) => {
      if (/^(P|DIV|SPAN)$/.test(child.tagName) && isEmptyNode(child)) return;
      target.push(child);
    });
  };

  const makeLinkPara = (a) => {
    const p = document.createElement('p');
    const link = document.createElement('a');
    link.setAttribute('href', a.getAttribute('href'));
    link.textContent = a.textContent.replace(/\s+/g, ' ').trim();
    p.appendChild(link);
    return p;
  };

  const makeHeading = (src, tag) => {
    const h = document.createElement(tag || src.tagName.toLowerCase());
    h.textContent = src.textContent.replace(/\s+/g, ' ').trim();
    return h;
  };

  const videoLink = (iframe) => {
    const src = iframe.getAttribute('src') || iframe.getAttribute('data-src');
    if (!src) return null;
    const a = document.createElement('a');
    a.setAttribute('href', src);
    a.textContent = iframe.getAttribute('data-content-title') || iframe.getAttribute('title') || src;
    const p = document.createElement('p');
    p.appendChild(a);
    return p;
  };

  const HEADINGS = 'h1, h2, h3, h4, h5, h6';

  const flattenCtaList = (cta, target) => {
    const heading = cta.querySelector(`.cta-list__header:is(${HEADINGS}), .cta-list__header :is(${HEADINGS})`);
    if (heading && heading.textContent.trim()) target.push(makeHeading(heading));
    const desc = cta.querySelector('.cta-list__description');
    if (desc && !desc.children.length && desc.textContent.trim()) {
      const p = document.createElement('p');
      p.innerHTML = desc.innerHTML.trim();
      target.push(p);
    } else appendChildrenOf(desc, target);
    cta.querySelectorAll('.cta-list__links a[href]').forEach((a) => target.push(makeLinkPara(a)));
  };

  const flattenHeader = (header, target) => {
    const heading = header.querySelector(`.subpage-header-block .title :is(${HEADINGS})`);
    if (heading && heading.textContent.trim()) target.push(heading);
    appendChildrenOf(header.querySelector('.subpage-header-block .description'), target);
    header.querySelectorAll('.small-links a[href]').forEach((a) => target.push(makeLinkPara(a)));
    const childItems = header.querySelector('.child-items');
    if (childItems) [...childItems.children].forEach((c) => flattenChild(c, target));
  };

  const flattenIconCard = (card, target) => {
    const icon = card.querySelector('.icon-image img');
    if (icon && icon.getAttribute('src')) {
      const p = document.createElement('p');
      p.appendChild(icon);
      target.push(p);
    }
    const title = card.querySelector('.card-content .title');
    if (title && title.textContent.trim()) {
      const inner = title.querySelector(HEADINGS);
      target.push(makeHeading(inner || title, inner ? null : 'h3'));
    }
    appendChildrenOf(card.querySelector('.card-content .description'), target);
    card.querySelectorAll('.card-content .cta-arrow-button-wrapper a[href], .card-content > a[href]')
      .forEach((a) => target.push(makeLinkPara(a)));
  };

  function flattenChild(child, target) {
    if (child.matches('.cta-list')) flattenCtaList(child, target);
    else if (child.matches('.header') || (child.querySelector('.subpage-header-block') && !child.querySelector('.cta-list, .cta-icon-card'))) flattenHeader(child, target);
    else if (child.matches('.rte')) appendChildrenOf(child.querySelector('.cmp-text') || child, target);
    else if (child.matches('.cta-icon-card')) flattenIconCard(child, target);
    else if (child.querySelector('iframe') && !child.textContent.trim()) {
      const p = videoLink(child.querySelector('iframe'));
      if (p) target.push(p);
    } else if (child.matches('.image') || (child.querySelector('img') && !child.textContent.trim())) {
      const img = child.querySelector('img');
      if (img && img.getAttribute('src')) target.push(img);
    } else if (!isEmptyNode(child)) target.push(child);
  }

  const columnContent = (container) => {
    const out = [];
    if (container) [...container.children].forEach((c) => flattenChild(c, out));
    return out;
  };

  const hasVideo = (el) => !!(el && el.querySelector('iframe, video'));
  const hasImageOnly = (el) => !!(el && el.querySelector('img') && !el.textContent.trim());

  let columns = [];
  let variant = null;

  const main = element.querySelector('.main-content');
  const secondary = element.querySelector('.secondary-content');
  const pwHero = element.matches('.partial-width-image-hero__block')
    ? element : element.querySelector('.partial-width-image-hero__block');
  const featureAcc = element.querySelector('.feature-accordion__block');
  const ctaLists = [...element.querySelectorAll('.cta-list')];
  const f5050 = element.matches('.feature-50-50') ? element : element.querySelector('.feature-50-50');
  const flexCols = [...element.querySelectorAll('.flexible-width-container__column')]
    .filter((c, i, all) => !all.some((o) => o !== c && o.contains(c)));
  const statSpot = element.matches('.stat-spotlight') ? element : element.querySelector('.stat-spotlight');

  // FP content area (title is a styled <p>), shared by feature-50-50 cards and flexible columns
  const flexArea = (area, prefix, out) => {
    const title = area.querySelector(`.${prefix}__title`);
    if (title && title.textContent.trim()) {
      const inner = title.matches(HEADINGS) ? title : title.querySelector(HEADINGS);
      out.push(makeHeading(inner || title, inner ? null : 'h2'));
    }
    const desc = area.querySelector(`.${prefix}__description`);
    if (desc) {
      if (!desc.children.length && desc.textContent.trim()) {
        const p = document.createElement('p');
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
    if (hasVideo(main)) variant = 'alt';
    else if (hasImageOnly(main)) variant = 'image-left';
    else if (hasVideo(secondary)) variant = 'video-right';
  } else if (pwHero) {
    const text = [];
    const title = pwHero.querySelector('.partial-width-image-hero__title');
    if (title && title.textContent.trim()) text.push(makeHeading(title));
    appendChildrenOf(pwHero.querySelector('.partial-width-image-hero__description'), text);
    pwHero.querySelectorAll('.partial-width-image-hero__card a[href]').forEach((a) => {
      if (!a.closest('.partial-width-image-hero__description')) text.push(makeLinkPara(a));
    });
    const img = pwHero.querySelector('.partial-width-image-hero__image img');
    columns = [text, img ? [img] : []];
    if (pwHero.classList.contains('image-left')) variant = 'image-left';
  } else if (featureAcc) {
    const text = [];
    const title = featureAcc.querySelector('.feature-accordion__title');
    if (title && title.textContent.trim()) text.push(makeHeading(title));
    featureAcc.querySelectorAll('.feature-accordion__card').forEach((card) => {
      const cardTitle = card.querySelector('.feature-accordion__card-title, .feature-accordion__card-header');
      if (cardTitle && cardTitle.textContent.trim()) text.push(makeHeading(cardTitle, 'h3'));
      const desc = card.querySelector('.feature-accordion__card-description');
      if (desc && desc.textContent.trim()) {
        const p = document.createElement('p');
        p.innerHTML = desc.innerHTML.trim();
        text.push(p);
      }
      card.querySelectorAll('.feature-accordion__card-cta a[href]').forEach((a) => text.push(makeLinkPara(a)));
    });
    const img = featureAcc.querySelector('.feature-accordion__image img');
    columns = [text, img ? [img] : []];
    variant = 'image-left';
  } else if (f5050) {
    // FP feature-50-50: text card beside a full-height image
    const text = [];
    flexArea(f5050, 'feature-50-50', text);
    const img = f5050.querySelector('.feature-50-50__image img');
    const content = f5050.querySelector('.feature-50-50__content');
    const imageLeft = content && content.classList.contains('image-left');
    columns = imageLeft ? [img ? [img] : [], text] : [text, img ? [img] : []];
    if (imageLeft) variant = 'image-left';
  } else if (flexCols.length > 1) {
    // FP flexible-width-container: columns of content areas, videos or images
    columns = flexCols.map((col) => {
      const out = [];
      const area = col.querySelector('.flexible-content-area');
      if (area) flexArea(area, 'flexible-content-area', out);
      else if (col.querySelector('iframe')) {
        const p = videoLink(col.querySelector('iframe'));
        if (p) out.push(p);
      } else if (col.querySelector('img')) out.push(col.querySelector('img'));
      else [...col.children].forEach((c) => flattenChild(c, out));
      return out;
    });
    if (hasVideo(flexCols[flexCols.length - 1])) variant = 'video-right';
    else if (hasVideo(flexCols[0])) variant = 'alt';
  } else if (statSpot) {
    // stat spotlight: text column + stats column (stat heading + description pairs)
    const text = [];
    const block = statSpot.querySelector('.stat-spotlight-content') || statSpot;
    [...block.children].forEach((c) => {
      if (c.matches(HEADINGS)) text.push(makeHeading(c));
      else if (c.matches('.description')) appendChildrenOf(c, text);
      else if (c.matches('.action')) {
        // keep each call to action in its own paragraph so it renders as a button
        c.querySelectorAll('a[href]').forEach((a) => {
          const p = document.createElement('p');
          const wrap = a.closest('strong, em') ? a.closest('strong, em').cloneNode(false) : null;
          const link = makeLinkPara(a).firstChild;
          if (wrap) { wrap.appendChild(link); p.appendChild(wrap); } else p.appendChild(link);
          text.push(p);
        });
      } else if (!isEmptyNode(c)) text.push(c);
    });
    const stats = [];
    statSpot.querySelectorAll('.stats-container .stat-header, .stats-container .stat-description').forEach((n) => {
      if (n.matches('.stat-header')) {
        const h = n.querySelector(HEADINGS);
        if (h && h.textContent.trim()) {
          const nh = document.createElement(h.tagName.toLowerCase());
          nh.innerHTML = h.innerHTML.replace(/\s+/g, ' ').trim();
          nh.querySelectorAll(':not(sup, b, strong, br)').forEach((x) => x.replaceWith(...x.childNodes));
          stats.push(nh);
        }
      } else appendChildrenOf(n, stats);
    });
    columns = [text, stats];
    variant = 'stats';
  } else if (ctaLists.length) {
    columns = ctaLists.map((cta) => {
      const out = [];
      flattenCtaList(cta, out);
      return out;
    });
    variant = 'dark';
  } else {
    columns = [columnContent(element)];
  }

  const cells = [columns.map((c) => (c.length ? c : ''))];
  const name = variant ? `columns-feature (${variant})` : 'columns-feature';
  const block = WebImporter.Blocks.createBlock(document, { name, cells });
  element.replaceWith(block);
}
