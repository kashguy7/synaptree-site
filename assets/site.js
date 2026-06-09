/* Synaptree site behaviour.
   1. Hero collage — pan the live site screenshot once it loads, play film on click.
   2. Live work previews — pull a server-side screenshot of each domain and keep
      re-requesting until the real capture replaces the warming-up placeholder.
   Screenshots come from WordPress mShots; first request warms up server-side, so
   we re-request the same URL (no cache-buster — that would defeat mShots' caching)
   until naturalWidth shows a real capture has arrived. */
(function () {
  'use strict';

  /* ── Hero collage ────────────────────────────────────────────────────── */
  var heroWeb = document.getElementById('hero-web');
  if (heroWeb) {
    var src = heroWeb.getAttribute('src');
    var tries = 0;
    (function tick() {
      if (heroWeb.naturalWidth >= 600) { heroWeb.classList.add('live'); return; }
      if (tries++ > 40) return;
      heroWeb.src = ''; heroWeb.src = src;
      setTimeout(tick, 3000);
    })();
  }

  var v = document.querySelector('.ctile.video[data-video]');
  if (v) {
    v.addEventListener('click', function () {
      if (v.dataset.played) return;
      v.dataset.played = '1';
      var id = v.getAttribute('data-video') || '';
      v.innerHTML = '<iframe src="https://www.youtube.com/embed/' + id +
        '?autoplay=1&playsinline=1&rel=0" title="Synaptree film" ' +
        'allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>';
    });
  }

  /* ── Film feature — click-to-play inline ─────────────────────────────── */
  var film = document.querySelector('.vframe[data-video]');
  if (film) {
    film.addEventListener('click', function (e) {
      if (film.dataset.played) return;
      e.preventDefault();
      film.dataset.played = '1';
      var id = film.getAttribute('data-video') || '';
      film.innerHTML = '<iframe src="https://www.youtube.com/embed/' + id +
        '?autoplay=1&playsinline=1&rel=0" title="Synaptree film" ' +
        'style="position:absolute;inset:0;width:100%;height:100%;border:0" ' +
        'allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>';
    });
  }

  /* ── Live work previews ──────────────────────────────────────────────── */
  function watch(img) {
    var base = img.getAttribute('data-src');
    if (!base) return;
    var tries = 0;
    img.src = base;
    (function tick() {
      if (img.naturalWidth >= 600) return;   // real screenshot arrived
      if (tries++ > 40) return;               // stop after ~2 min
      img.src = ''; img.src = base;
      setTimeout(tick, 3000);
    })();
  }
  function start() {
    document.querySelectorAll('img.shot[data-src]').forEach(watch);
  }
  if (document.readyState !== 'loading') setTimeout(start, 600);
  else addEventListener('DOMContentLoaded', function () { setTimeout(start, 600); });
})();
