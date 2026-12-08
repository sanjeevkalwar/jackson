/**
 * Hero banner: optional background image row plus a text row
 * (heading, text, call-to-action links).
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

  if (!media) block.classList.add('no-image');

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
