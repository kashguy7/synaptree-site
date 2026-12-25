/* Synaptree site behaviour: click-to-play for the hero film tile and the film feature.
   Site previews are static captures in assets/ (work-*.webp). */
(function () {
  'use strict';

  /* ── Hero collage — play film on click ──────────────────────────────── */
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
})();
