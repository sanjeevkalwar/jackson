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

/**
 * Derives a poster image URL for the video, when the provider exposes one.
 * IBM Video (Ustream) publishes thumbnails through its public, CORS-enabled API.
 */
async function posterUrl(href) {
  const url = new URL(href, window.location.href);
  if (/youtu\.?be/.test(url.hostname)) {
    const id = /youtu\.be/.test(url.hostname)
      ? url.pathname.slice(1)
      : url.searchParams.get('v') || url.pathname.split('/').pop();
    return id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : null;
  }
  const ibm = /(?:video\.ibm\.com|ustream\.tv)\/(?:embed\/)?recorded\/(\d+)/.exec(url.href);
  if (!ibm) return null;
  const resp = await fetch(`https://api.ustream.tv/videos/${ibm[1]}.json`);
  if (!resp.ok) return null;
  const { video } = await resp.json();
  const thumbs = video?.thumbnail || {};
  return thumbs.image_1920x1080 || thumbs.image_640x360 || thumbs.default || null;
}

async function addPoster(media, href) {
  try {
    const src = await posterUrl(href);
    if (!src || !media.querySelector('.columns-feature-play')) return;
    const img = document.createElement('img');
    img.src = src;
    img.alt = '';
    img.loading = 'lazy';
    img.className = 'columns-feature-poster';
    media.prepend(img);
  } catch {
    // no poster: the CSS fallback gradient stays behind the play button
  }
}

function playVideo(container, href, title) {
  let player;
  if (/\.mp4($|\?)/i.test(href)) {
    player = document.createElement('video');
    player.src = href;
    player.controls = true;
    player.autoplay = true;
    player.playsInline = true;
  } else {
    player = document.createElement('iframe');
    player.src = embedUrl(href);
    player.title = title || 'Video';
    player.allow = 'autoplay; fullscreen; picture-in-picture; encrypted-media';
    player.allowFullscreen = true;
  }
  container.replaceChildren(player);
}

/**
 * A column whose only content is a video link (optionally with a poster picture)
 * becomes a click-to-play media column.
 */
function decorateVideoCol(col) {
  const links = [...col.querySelectorAll('a[href]')];
  const link = links.find((a) => VIDEO_RE.test(a.href));
  if (!link || links.length > 1) return false;
  const headings = col.querySelector('h1, h2, h3, h4, h5, h6, ul, ol');
  if (headings) return false;
  const media = document.createElement('div');
  media.className = 'columns-feature-video';
  const poster = col.querySelector('picture');
  if (poster) media.append(poster);
  else addPoster(media, link.href);
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'columns-feature-play';
  button.setAttribute('aria-label', `Play video: ${link.textContent.trim() || 'video'}`);
  media.append(button);
  const { href } = link;
  const title = link.textContent.trim();
  button.addEventListener('click', () => playVideo(media, href, title));
  col.replaceChildren(media);
  col.classList.add('columns-feature-media-col');
  return true;
}

/* financial professional pages use the FP design system (feature-50-50, flexible rows) */
const FP_PATH = /\/financial-professional(\/|$)/;
const LOOKS = ['alt', 'video-right', 'dark', 'grey', 'stats', 'wide-text', 'wide-media', 'wide-media-2'];

export default function decorate(block) {
  const cols = [...(block.firstElementChild?.children || [])];
  block.classList.add(`columns-feature-${cols.length}-cols`);

  [...block.children].forEach((row) => {
    [...row.children].forEach((col) => {
      if (decorateVideoCol(col)) return;
      const pic = col.querySelector('picture');
      if (pic) {
        const picWrapper = pic.closest('div');
        if (picWrapper && picWrapper.children.length === 1) {
          picWrapper.classList.add('columns-feature-img-col', 'columns-feature-media-col');
        }
      }
    });
  });

  if (FP_PATH.test(window.location.pathname)) {
    block.classList.add('columns-feature-fp');
    const hasImageCol = cols.some((col) => col.classList.contains('columns-feature-img-col'));
    const otherLook = LOOKS.some((look) => block.classList.contains(look));
    // a text cell beside an image cell is the FP full-bleed 50/50 feature
    if (cols.length === 2 && hasImageCol && !otherLook) block.classList.add('feature-50-50');
  }
}
