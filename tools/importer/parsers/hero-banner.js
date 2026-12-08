/* eslint-disable */
/* global WebImporter */

/**
 * Parser for hero-banner.
 * Source shapes:
 *  - background-image: div.background-container with inline <style> background url(...)
 *    + .spotlight-block (.header .title h2, .header p, .action a.primary-cta-button)
 *  - centered: div.background-container (bg-color) or div.step-progress-bar wrapping one,
 *    + .cta-icon-card-block (.card-content .title h3, .description p, a.primary-cta-button)
 *  - no-image: div.no-image-hero (FP pages: grey band, centred h1 title, description, optional
 *    link button): .no-image-hero__title, .no-image-hero__description p, .no-image-hero__link a
 * Model (blocks/hero-banner/_hero-banner.json): image (reference), text (richtext)
 * Rows: [image], [text]
 */
export default function parse(element, { document }) {
  // Background image from inline <style> rule
  let bgUrl = null;
  element.querySelectorAll('style').forEach((style) => {
    if (bgUrl) return;
    const m = style.textContent.match(/url\(\s*["']?([^"')]+)["']?\s*\)/);
    if (m) bgUrl = m[1];
  });
  if (!bgUrl) {
    const styled = element.querySelector('[style*="url("]');
    if (styled) {
      const m = styled.getAttribute('style').match(/url\(\s*["']?([^"')]+)["']?\s*\)/);
      if (m) bgUrl = m[1];
    }
  }
  // image-herospace (product tab panels) / home-page-hero (FP home): photo as an <img>, text box beside it
  const heroImg = element.querySelector('.image-herospace__image img, .home-page-hero__image img, .product-header__image img');
  if (!bgUrl && heroImg && heroImg.getAttribute('src')) bgUrl = heroImg.getAttribute('src');
  const noImageHero = element.matches('.no-image-hero') || Boolean(element.querySelector(':scope > .no-image-hero__wrapper'));
  if (noImageHero) bgUrl = null;
  let variant = bgUrl ? 'background-image' : 'centered';
  if (noImageHero) variant = 'no-image';
  // FP site looks: product header (photo with an inset text panel), flexible content area on a gradient
  if (element.matches('.product-header') || element.querySelector('.product-header__block')) variant = 'background-image-inset-panel';
  else if (element.matches('.flexible-content-area') || element.querySelector(':scope > .flexible-content-area__wrapper')) variant = 'gradient';

  const content = element.querySelector('.no-image-hero__content, .spotlight-wrapper, .cta-icon-card-block .card-content, .card-content, .image-herospace__content') || element;
  const titleEl = content.querySelector('.title h1, .title h2, .title h3, .title h4, h1, h2, h3, h4');
  const ctas = [...content.querySelectorAll('.action a, .cta-arrow-button-wrapper a, a.primary-cta-button, .image-herospace__cta a, .product-header__link a, .no-image-hero__link a')]
    .filter((a, i, arr) => arr.indexOf(a) === i && a.textContent.trim());
  const paras = [...content.querySelectorAll('.header > p, .description p, .description, .image-herospace__description p, .image-herospace__description, .home-page-hero__description p, .product-header__description p, .flexible-content-area__description p, .no-image-hero__description p')]
    .filter((p) => p.tagName === 'P' || !p.querySelector('p'))
    .filter((p) => p.textContent.replace(/ /g, ' ').trim())
    .filter((p) => !ctas.some((a) => p.contains(a)));

  const cells = [];

  // Row 1: image
  const imageFrag = document.createDocumentFragment();
  if (bgUrl) {
    const img = document.createElement('img');
    img.src = bgUrl;
    img.alt = (heroImg && heroImg.getAttribute('alt')) || '';
    imageFrag.appendChild(document.createComment(' field:image '));
    imageFrag.appendChild(img);
  }
  cells.push([imageFrag]);

  // Row 2: text
  const textFrag = document.createDocumentFragment();
  const nodes = [];
  if (titleEl && titleEl.textContent.trim()) {
    const h = document.createElement(titleEl.tagName.toLowerCase());
    h.textContent = titleEl.textContent.trim();
    nodes.push(h);
  }
  paras.forEach((p) => {
    const np = document.createElement('p');
    np.innerHTML = p.innerHTML.replace(/<br\s*\/?>\s*(&nbsp;| )?\s*$/i, '').trim();
    // unwrap colour spans
    np.querySelectorAll('span').forEach((s) => s.replaceWith(...s.childNodes));
    nodes.push(np);
  });
  ctas.forEach((a) => {
    const p = document.createElement('p');
    const link = document.createElement('a');
    link.href = a.getAttribute('href');
    link.textContent = a.textContent.trim();
    p.appendChild(link);
    nodes.push(p);
  });
  if (nodes.length) {
    textFrag.appendChild(document.createComment(' field:text '));
    nodes.forEach((n) => textFrag.appendChild(n));
  }
  cells.push([textFrag]);

  const block = WebImporter.Blocks.createBlock(document, { name: `hero-banner (${variant})`, cells });
  element.replaceWith(block);
}
