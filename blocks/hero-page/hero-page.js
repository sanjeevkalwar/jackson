/**
 * Page hero: heading (and optional intro text) beside an optional image.
 */
export default function decorate(block) {
  let hasImage = false;
  [...block.children].forEach((row) => {
    const pic = row.querySelector('picture');
    const hasText = [...row.querySelectorAll('h1, h2, h3, h4, h5, h6, p')]
      .some((el) => el.textContent.trim());
    if (pic && !hasText) {
      row.classList.add('hero-page-media');
      hasImage = true;
    } else if (row.textContent.trim()) {
      row.classList.add('hero-page-content');
    } else {
      row.remove();
    }
  });
  if (!hasImage) block.classList.add('no-image');
}
