
export default function decorate(block) {
    console.log(block)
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

  console.log(ctaField);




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
    wrapper.append(document.createElement('br')); // added to give an extra space between description and CTA container 
  }

  // Create CTA container.
  const ctaWrapper = document.createElement('div');
  ctaWrapper.className = 'cta-lists__actions';

  // Read the repeated CTA entries.
  if (ctaField) {
    const rows = getCtaRows(ctaField);

    console.log(rows);
    rows.forEach((row) => {
      // const fields = [...row.children];

      const ctaText = row.ctaText;
      const accessibleText = row.accessibleText;
      let ctaLinkUrl = row.ctaLinkUrl;
      const openInNewTab = row.openInNewTab;
      const ctaAlign = row.ctaAlign;
      const ctaType = row.ctaType;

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




function getCtaRows(ctaField) {
  const container = ctaField.querySelector(':scope > div') || ctaField;

  const rows = [];
  let currentRow = [];

  [...container.children].forEach((element) => {
    if (element.tagName === 'HR') {
      if (currentRow.length) {
        rows.push(currentRow);
        currentRow = [];
      }
    } else if (element.tagName === 'P') {
      currentRow.push(element);
    }
  });

  return rows.map((fields) => ({
    ctaText: fields[0]?.textContent.trim() || '',
    accessibleText: fields[1]?.textContent.trim() || '',
    ctaLinkUrl: fields[2]?.querySelector('a')?.getAttribute('href') || '',
    openInNewTab: fields[3]?.textContent.trim().toLowerCase() === 'true',
    ctaAlign: fields[4]?.textContent.trim() || 'left',
    ctaType: fields[5]?.textContent.trim() || 'primary-button',
  }));
}



// export default function decorate(block) { 
//   console.log(block);
// }



