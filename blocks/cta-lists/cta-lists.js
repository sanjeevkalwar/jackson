
export default function decorate(block) {
    console.log(blocks)
  const children = [...block.children];

  // Read the authored fields in the same order as the JSON model.
  const getField = (index) => children[index];

  const getText = (element) => element?.textContent?.trim() || '';

  const getHTML = (element) => element?.innerHTML?.trim() || '';

  const getBoolean = (element, defaultValue = false) => {
    if (!element) return defaultValue;
    const value = getText(element).toLowerCase();
    return value === 'true';
  };

  const headerTitleField = getField(0);
  const lineDesign = getText(getField(1)) || 'vertical';
  const headerLevel = getText(getField(2)) || 'h3';
  const headerLinkUrl = getText(getField(3));
  const headerOpenInNewTab = getBoolean(getField(4));
  const descriptionField = getField(5);
  const addBackgroundColor = getBoolean(getField(6));
  const backgroundColor = getText(getField(7));
  const ctaField = getField(8);

  // Create the main wrapper.
  const wrapper = document.createElement('div');
  wrapper.className = 'cta-lists__content';

  // Apply line design.
  block.classList.add(`cta-lists--${lineDesign}`);

  // Apply background color.
  if (addBackgroundColor) {
    if (backgroundColor === '#ffffff' || backgroundColor === '#dadada') {
      block.style.backgroundColor = backgroundColor;
      block.classList.add('cta-lists--has-background');
    }
  }

  // Create the heading.
  if (headerTitleField && getText(headerTitleField)) {
    const headingTag = ['h3', 'h4', 'h5', 'h6'].includes(headerLevel)
      ? headerLevel
      : 'h3';

    const heading = document.createElement(headingTag);
    heading.className = 'cta-lists__heading';

    // Preserve rich text formatting inside the heading.
    const authoredHeading = headerTitleField.querySelector(
      'h1, h2, h3, h4, h5, h6',
    );

    heading.innerHTML = authoredHeading
      ? authoredHeading.innerHTML
      : getHTML(headerTitleField);

    if (headerLinkUrl) {
      const link = document.createElement('a');
      link.href = headerLinkUrl;

      if (headerOpenInNewTab) {
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
      }

      link.append(heading);
      wrapper.append(link);
    } else {
      wrapper.append(heading);
    }
  }

  // Create the description.
  if (descriptionField && getText(descriptionField)) {
    const description = document.createElement('div');
    description.className = 'cta-lists__description';
    description.innerHTML = getHTML(descriptionField);
    wrapper.append(description);
  }

  // Create CTA container.
  const ctaWrapper = document.createElement('div');
  ctaWrapper.className = 'cta-lists__actions';

  // Read the repeated CTA entries.
  if (ctaField) {
    const rows = [
      ...ctaField.querySelectorAll(
        ':scope > ul > li, :scope > div > ul > li',
      ),
    ];

    rows.forEach((row) => {
      const fields = [...row.children];

      const ctaText = getText(fields[0]);
      const accessibleText = getText(fields[1]);
      let ctaLinkUrl = getText(fields[2]);
      const openInNewTab = getBoolean(fields[3], true);
      const ctaAlign = getText(fields[4]) || 'left';
      const ctaType = getText(fields[5]) || 'primary-button';

      if (!ctaText || !ctaLinkUrl) return;

      // Email link handling.
      if (ctaType === 'email-link' && !ctaLinkUrl.startsWith('mailto:')) {
        ctaLinkUrl = `mailto:${ctaLinkUrl}`;
      }

      const alignment = ['left', 'right', 'center'].includes(ctaAlign)
        ? ctaAlign
        : 'left';

      const allowedTypes = [
        'simple-link',
        'red-arrow-link',
        'primary-button',
        'secondary-button',
        'red-arrow-icon-link',
        'email-link',
      ];

      const type = allowedTypes.includes(ctaType)
        ? ctaType
        : 'primary-button';

      const ctaGroup = document.createElement('div');
      ctaGroup.className = `cta-lists__item cta-lists__item--${alignment}`;

      const link = document.createElement('a');
      link.className = `cta-lists__link cta-lists__link--${type}`;
      link.href = ctaLinkUrl;
      link.textContent = ctaText;

      if (accessibleText) {
        link.setAttribute('aria-label', accessibleText);
      }

      if (openInNewTab && type !== 'email-link') {
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
      }

      ctaGroup.append(link);
      ctaWrapper.append(ctaGroup);
    });
  }

  if (ctaWrapper.children.length) {
    wrapper.append(ctaWrapper);
  }

  // Replace the authoring-generated markup with the final block markup.
  block.replaceChildren(wrapper);
}