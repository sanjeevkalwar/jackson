/*
 * Embed Video Block
 * Embeds a video (YouTube, Vimeo, Brightcove or any iframe-able player URL,
 * or a direct .mp4/.webm file) with an optional placeholder image.
 * Rows: [placeholder image] (optional) and [video link].
 */

const wrap = (inner) => `<div class="embed-video-frame">${inner}</div>`;

const iframe = (src, title, allow = 'autoplay; fullscreen; picture-in-picture; encrypted-media') => wrap(
  `<iframe src="${src}" allow="${allow}" allowfullscreen="" scrolling="no" title="${title}" loading="lazy"></iframe>`,
);

const embedYoutube = (url, autoplay) => {
  const usp = new URLSearchParams(url.search);
  const suffix = autoplay ? '&muted=1&autoplay=1' : '';
  let vid = usp.get('v') ? encodeURIComponent(usp.get('v')) : '';
  if (url.hostname.includes('youtu.be')) [, vid] = url.pathname.split('/');
  const src = `https://www.youtube.com${vid ? `/embed/${vid}?rel=0&v=${vid}${suffix}` : url.pathname}`;
  return iframe(src, 'Content from YouTube');
};

const embedVimeo = (url, autoplay) => {
  const video = url.pathname.split('/').filter(Boolean).pop();
  const suffix = autoplay ? '?muted=1&autoplay=1' : '';
  return iframe(`https://player.vimeo.com/video/${video}${suffix}`, 'Content from Vimeo');
};

const embedFile = (url, autoplay) => wrap(
  `<video controls playsinline preload="metadata"${autoplay ? ' autoplay muted' : ''}><source src="${url.href}"></video>`,
);

const EMBEDS = [
  { type: 'youtube', match: (u) => /youtube\.com|youtu\.be/.test(u.hostname), render: embedYoutube },
  { type: 'vimeo', match: (u) => u.hostname.includes('vimeo'), render: embedVimeo },
  { type: 'file', match: (u) => /\.(mp4|webm|ogg)$/i.test(u.pathname), render: embedFile },
];

function loadEmbed(block, href, autoplay = false) {
  if (block.classList.contains('embed-video-is-loaded')) return;
  const url = new URL(href, window.location.href);
  const config = EMBEDS.find((e) => e.match(url));
  block.innerHTML = config ? config.render(url, autoplay) : iframe(url.href, `Content from ${url.hostname}`);
  if (config) block.classList.add(`embed-video-${config.type}`);
  block.classList.add('embed-video-is-loaded');
}

export default function decorate(block) {
  const placeholder = block.querySelector('picture');
  const anchor = block.querySelector('a');
  const href = anchor ? anchor.href : block.textContent.trim();
  if (!href) return;
  block.textContent = '';

  if (placeholder) {
    const wrapper = document.createElement('div');
    wrapper.className = 'embed-video-placeholder';
    wrapper.innerHTML = '<div class="embed-video-placeholder-play"><button type="button" title="Play video" aria-label="Play video"></button></div>';
    wrapper.prepend(placeholder);
    wrapper.addEventListener('click', () => loadEmbed(block, href, true));
    block.append(wrapper);
  } else {
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        observer.disconnect();
        loadEmbed(block, href);
      }
    });
    observer.observe(block);
  }
}
