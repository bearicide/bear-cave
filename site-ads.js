(() => {
  if (window.top !== window.self || document.querySelector('[data-mb-ad-strip]')) return;

  const root = new URL('./', document.currentScript.src);
  const path = location.pathname;
  if (/\/retrocade\/(games\/|admin\.html|network\.html)/.test(path) ||
      /\/(kaoss-command-2|promotions|promo-studio)\.html$/.test(path)) return;

  const cavePath = path.startsWith(root.pathname) ? path.slice(root.pathname.length) : null;
  // The Cave home already features these projects in its discovery grid.
  if (cavePath === '' || cavePath === 'index.html') return;

  const banners = {
    cave: ['1000022197.webp', 1536, 512, 'Explore Bear Cave', './'],
    arcade: ['1000022195.webp', 1536, 864, 'Play Retrocade', 'retrocade/'],
    beats: ['1000022196.webp', 1536, 864, 'Explore BearBeats', 'bearbeats.html'],
    music: ['1000022194.webp', 1536, 865, 'Browse the Cave’s music tools', './#make']
  };

  let banner = banners.cave;
  if (cavePath === null) {
    if (/^\/(MATTBEARCADE|arcade)(\/|\.html$)/.test(path)) banner = banners.arcade;
    if (/^\/(music|music-toys|mattbear-allfalldown)\//.test(path)) banner = banners.beats;
  } else if (/^retrocade\//.test(cavePath) || cavePath === 'bearbeats.html') {
    banner = banners.music;
  } else if (/bearbeat|knock|prismatic|ethereal|tectonic|faultline|drum-machine|citrus_turntable/.test(cavePath)) {
    banner = banners.beats;
  } else {
    banner = banners.arcade;
  }

  const [image, width, height, label, destination] = banner;
  const section = document.createElement('aside');
  section.className = 'mb-site-ad';
  section.dataset.mbAdStrip = '';
  section.setAttribute('aria-label', 'Featured project');
  section.innerHTML = `
    <div class="mb-site-ad__links">
      <a class="mb-site-ad__title"></a>
      <a class="mb-site-ad__gallery">All promotions</a>
    </div>
    <a class="mb-site-ad__image" tabindex="-1" aria-hidden="true">
      <img alt="" loading="lazy" decoding="async" width="${width}" height="${height}">
    </a>`;
  const title = section.querySelector('.mb-site-ad__title');
  const art = section.querySelector('.mb-site-ad__image');
  title.textContent = label;
  title.href = art.href = new URL(destination, root).href;
  section.querySelector('.mb-site-ad__gallery').href = new URL('promotions.html', root).href;
  const img = art.querySelector('img');
  img.addEventListener('error', () => art.remove(), { once: true });
  img.src = new URL('assets/' + image, root).href;

  const style = document.createElement('style');
  style.textContent = `
    .mb-site-ad{box-sizing:border-box;width:min(680px,calc(100% - 24px));margin:24px auto;padding:12px;border:1px solid #4b5662;border-radius:14px;background:#10151c;color:#f0f7ff;font:600 15px/1.4 system-ui,sans-serif;clear:both}
    .mb-site-ad__links{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;column-gap:16px}
    .mb-site-ad__links a{display:inline-flex;align-items:center;min-height:44px;color:#a7f5ff;text-decoration:underline}
    .mb-site-ad__image{display:block;margin-top:4px}
    .mb-site-ad__image img{display:block;width:100%;height:auto;max-height:220px;object-fit:contain;border-radius:8px}
    .mb-site-ad a:focus-visible{outline:3px solid #a7f5ff;outline-offset:3px}
  `;

  const footer = document.querySelector('footer');
  const mount = document.querySelector('[data-mb-featured-promo]');
  document.head.append(style);
  if (mount) mount.replaceWith(section);
  else if (footer) footer.before(section);
  else document.body.append(section);
})();
