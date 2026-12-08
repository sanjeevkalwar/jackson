/**
 * Hero banner: optional background image row plus a text row
 * (heading, text, call-to-action links).
 * Variants (Options): background-image, centered, gradient, dark, the inset panel looks and
 * no-image (centred text on a solid background, colour from the Background option: bg-*).
 */
export default function decorate(block) {
  const rows = [...block.children];
  let media = null;
  let content = null;
  rows.forEach((row) => {
    const pic = row.querySelector('picture');
    const hasText = [...row.querySelectorAll('h1, h2, h3, h4, h5, h6, p, ul, ol')]
      .some((el) => el.textContent.trim());
    if (pic && !hasText && !media) {
      media = row;
      row.classList.add('hero-banner-media');
    } else if (row.textContent.trim() || row.querySelector('picture')) {
      if (!content) {
        content = row;
        row.classList.add('hero-banner-content');
      } else {
        // fold extra text rows into the content panel
        const target = content.lastElementChild || content;
        while (row.firstElementChild?.firstChild) target.append(row.firstElementChild.firstChild);
        row.remove();
      }
    } else {
      row.remove();
    }
  });

  // "No image" variant (Options): text only, an image authored before the switch is not shown
  if (block.classList.contains('no-image') && media) {
    media.remove();
    media = null;
  }
  // any banner without an image (e.g. Centered without one) keeps a single-column layout
  if (!media) block.classList.add('hero-banner-no-media');

  // split CTA links (button containers) from body copy so inset-panel layouts can place them
  if (content) {
    const inner = content.firstElementChild || content;
    const ctas = [...inner.querySelectorAll(':scope > p.button-container, :scope > p > a:only-child')]
      .map((el) => (el.tagName === 'A' ? el.parentElement : el));
    if (ctas.length) {
      const actions = document.createElement('div');
      actions.className = 'hero-banner-actions';
      ctas.forEach((p) => actions.append(p));
      inner.append(actions);
    }
  }
}
