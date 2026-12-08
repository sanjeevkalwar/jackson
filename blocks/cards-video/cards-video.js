import { createOptimizedPicture } from '../../scripts/aem.js';
import { moveInstrumentation } from '../../scripts/scripts.js';

const VIDEO_RE = /youtube\.com|youtu\.be|vimeo\.com|video\.ibm\.com|ustream\.tv|brightcove|vidyard|wistia|\.mp4($|\?)/i;

function embedUrl(href) {
  const url = new URL(href, window.location.href);
  if (/youtu\.be/.test(url.hostname)) return `https://www.youtube.com/embed/${url.pathname.slice(1)}?autoplay=1`;
  if (/youtube\.com/.test(url.hostname)) {
    const id = url.searchParams.get('v') || url.pathname.split('/').pop();
    return `https://www.youtube.com/embed/${id}?autoplay=1`;
  }
  if (/vimeo\.com/.test(url.hostname) && !/player\./.test(url.hostname)) {
    return `https://player.vimeo.com/video/${url.pathname.split('/').pop()}?autoplay=1`;
  }
  return url.href;
}

function createPlayer(href, title, autoplay) {
  let player;
  if (/\.mp4($|\?)/i.test(href)) {
    player = document.createElement('video');
    player.src = href;
    player.controls = true;
    player.autoplay = autoplay;
    player.playsInline = true;
  } else {
    player = document.createElement('iframe');
    const src = embedUrl(href);
    player.src = autoplay ? src : src.replace(/([?&])autoplay=1&?/, '$1').replace(/[?&]$/, '');
    player.title = title || 'Video';
    player.allow = 'autoplay; fullscreen; picture-in-picture; encrypted-media';
    player.allowFullscreen = true;
    player.loading = 'lazy';
  }
  return player;
}

function playVideo(container, href, title) {
  container.replaceChildren(createPlayer(href, title, true));
}

function decorateVideo(li) {
  const link = [...li.querySelectorAll('a[href]')].find((a) => VIDEO_RE.test(a.href));
  if (!link) return;
  const media = document.createElement('div');
  media.className = 'cards-video-media';
  const poster = li.querySelector('.cards-video-card-image picture');
  const { href } = link;
  const title = li.querySelector('h1, h2, h3, h4, h5, h6')?.textContent.trim();
  if (poster) {
    // poster authored: click-to-play
    media.append(poster);
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'cards-video-play';
    button.setAttribute('aria-label', `Play video: ${title || link.title || 'video'}`);
    media.append(button);
    button.addEventListener('click', () => playVideo(media, href, title));
  } else {
    // no poster: embed the player directly (as the source does), lazily loaded
    media.append(createPlayer(href, title, false));
  }
  const imageCell = li.querySelector('.cards-video-card-image');
  if (imageCell) imageCell.replaceChildren(media);
  else li.prepend(media);
  const p = link.closest('p');
  link.remove();
  if (p && !p.textContent.trim() && !p.children.length) p.remove();
}

export default function decorate(block) {
  const ul = document.createElement('ul');
  ul.className = 'cards-video-list';
  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    li.className = 'cards-video-card';
    moveInstrumentation(row, li);
    while (row.firstElementChild) li.append(row.firstElementChild);
    [...li.children].forEach((div) => {
      if (div.children.length === 1 && div.querySelector('picture')) div.className = 'cards-video-card-image';
      else div.className = 'cards-video-card-body';
    });
    [...li.children].forEach((div) => { if (!div.textContent.trim() && !div.querySelector('picture')) div.remove(); });
    ul.append(li);
  });
  ul.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    const optimizedPic = createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]);
    moveInstrumentation(img, optimizedPic.querySelector('img'));
    img.closest('picture').replaceWith(optimizedPic);
  });
  ul.querySelectorAll('li').forEach(decorateVideo);
  block.replaceChildren(ul);
}
