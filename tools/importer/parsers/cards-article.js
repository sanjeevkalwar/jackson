/* eslint-disable */
/* global WebImporter */

/**
 * Parser for cards-article.
 * Source shapes:
 *   - div.carousel-card-container__cards > .article-card (category, date, title, description, duration) -> default
 *   - div.resource-container-wrapper > .resource-listing (asset type, date, h3, p)                      -> (image-magenta-shadow)
 * Model (blocks/cards-article/_cards-article.json): card = image (reference), text (richtext)
 * Rows: one per card, [image, text]; text = meta paragraphs (tag, date) then linked heading, description, duration.
 */
export default function parse(element, { document }) {
  const clean = (s) => (s || '').replace(/\s+/g, ' ').trim();
  const isResource = !!element.querySelector('.resource-listing');
  const items = Array.from(element.querySelectorAll('.article-card, .resource-listing'));

  const cells = [];
  items.forEach((item) => {
    const link = item.querySelector('a[href]');
    const href = link ? link.getAttribute('href') : null;
    const img = item.querySelector('.article-card__image img, .imagery img, img');

    let tag;
    let date;
    let title;
    let desc;
    let extra = [];
    if (isResource) {
      tag = item.querySelector('.asset-type');
      date = item.querySelector('.content .length');
      title = item.querySelector('.content h3, .content h2, .content h4');
      desc = item.querySelector('.content > p');
    } else {
      tag = item.querySelector('.article-card__category');
      date = item.querySelector('.article-card__publish-date');
      title = item.querySelector('.article-card__title');
      desc = item.querySelector('.article-card__description');
      extra = [item.querySelector('.article-card__author'), item.querySelector('.article-card__duration')];
    }

    const imageFrag = document.createDocumentFragment();
    if (img && img.getAttribute('src')) {
      imageFrag.appendChild(document.createComment(' field:image '));
      imageFrag.appendChild(img);
    }

    const nodes = [];
    [tag, date].forEach((el) => {
      if (el && clean(el.textContent)) {
        const p = document.createElement('p');
        p.textContent = clean(el.textContent);
        nodes.push(p);
      }
    });
    if (title && clean(title.textContent)) {
      const h3 = document.createElement('h3');
      if (href) {
        const a = document.createElement('a');
        a.setAttribute('href', href);
        a.textContent = clean(title.textContent);
        h3.appendChild(a);
      } else {
        h3.textContent = clean(title.textContent);
      }
      nodes.push(h3);
    }
    [desc, ...extra].forEach((el) => {
      if (el && clean(el.textContent)) {
        const p = document.createElement('p');
        p.textContent = clean(el.textContent);
        nodes.push(p);
      }
    });

    const textFrag = document.createDocumentFragment();
    if (nodes.length) {
      textFrag.appendChild(document.createComment(' field:text '));
      nodes.forEach((n) => textFrag.appendChild(n));
    }
    cells.push([imageFrag, textFrag]);
  });

  const name = isResource ? 'cards-article (image-magenta-shadow)' : 'cards-article';
  const block = WebImporter.Blocks.createBlock(document, { name, cells });
  element.replaceWith(block);
}
