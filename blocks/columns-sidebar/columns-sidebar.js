/**
 * Two-column layout: wide main content column plus a narrower sidebar column
 * (the last cell of each row) for related links and callouts.
 */
export default function decorate(block) {
  const cols = [...(block.firstElementChild?.children || [])];
  block.classList.add(`columns-sidebar-${cols.length}-cols`);

  [...block.children].forEach((row) => {
    const cells = [...row.children];
    cells.forEach((col, i) => {
      if (cells.length > 1 && i === cells.length - 1) {
        col.classList.add('columns-sidebar-aside');
        col.setAttribute('role', 'complementary');
      } else {
        col.classList.add('columns-sidebar-main');
      }
      const pic = col.querySelector('picture');
      if (pic) {
        const picWrapper = pic.closest('div');
        if (picWrapper && picWrapper.children.length === 1) {
          picWrapper.classList.add('columns-sidebar-img-col');
        }
      }
    });
  });
}
