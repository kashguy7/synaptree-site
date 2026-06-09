/* Synaptree — focus-area line icons (Photo · Video · Web).
   Single-line glyphs in the spirit of the brand. Monochrome, recolourable.
   Auto-injects into [data-icon] elements:
     <span data-icon="photo" data-size="40" data-color="#4F6142"></span>
   kinds: photo | video | web                                              */
(function () {
  const NS = 'http://www.w3.org/2000/svg';

  function icon(kind, size, color) {
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 120 104');
    svg.setAttribute('width', size);
    svg.setAttribute('height', (size * 104 / 120).toFixed(1));
    svg.setAttribute('fill', 'none');
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', kind);
    const add = (d, w) => {
      const p = document.createElementNS(NS, 'path');
      p.setAttribute('d', d);
      p.setAttribute('stroke', color);
      p.setAttribute('stroke-width', w || 3.4);
      p.setAttribute('stroke-linecap', 'round');
      p.setAttribute('stroke-linejoin', 'round');
      p.setAttribute('fill', 'none');
      svg.appendChild(p);
    };
    const circ = (cx, cy, r, w, fill) => {
      const c = document.createElementNS(NS, 'circle');
      c.setAttribute('cx', cx); c.setAttribute('cy', cy); c.setAttribute('r', r);
      if (fill) { c.setAttribute('fill', color); }
      else { c.setAttribute('fill', 'none'); c.setAttribute('stroke', color); c.setAttribute('stroke-width', w || 3.2); }
      svg.appendChild(c);
    };

    if (kind === 'photo') {
      add('M22 44 Q22 38 28 38 L44 38 L50 28 L70 28 L76 38 L94 38 Q100 38 100 44 L100 74 Q100 80 94 80 L28 80 Q22 80 22 74 Z', 3.2);
      circ(86, 33, 2.6, 2.6);
      circ(61, 59, 15, 3.2);
      circ(61, 59, 7.5, 3);
      add('M16 90 Q40 98 61 92 Q82 86 104 92', 3);
    } else if (kind === 'video') {
      add('M30 30 Q30 24 36 24 L86 24 Q92 24 92 30 L92 66 Q92 72 86 72 L36 72 Q30 72 30 66 Z', 3.2);
      add('M53 38 L53 60 L73 49 Z', 3.2);
      add('M18 86 q-6 -8 2 -11 q7 -2 7 6 q0 6 22 6 l24 0 q22 0 22 -6 q0 -8 7 -6 q8 3 2 11', 3);
    } else if (kind === 'web') {
      add('M34 24 L86 24 Q92 24 92 30 L92 80 L34 80 Q28 80 28 74 L28 30 Q28 24 34 24 Z', 3.2);
      add('M28 44 L92 44', 2.8);
      circ(37, 36, 2.2, 0, true);
      circ(45, 36, 2.2, 0, true);
      circ(53, 36, 2.2, 0, true);
      add('M80 60 L98 69 L89 72 L94 86 L87 83 L83 74 L75 77 Z', 2.8);
      add('M28 76 q-9 5 -11 -2 q-2 -7 8 -5', 2.8);
    }
    return svg;
  }

  function render(root) {
    (root || document).querySelectorAll('[data-icon]').forEach((el) => {
      if (el.dataset.rendered) return;
      el.dataset.rendered = '1';
      el.appendChild(icon(el.dataset.icon, +el.dataset.size || 40, el.dataset.color || '#4F6142'));
    });
  }

  window.SynaptreeIcons = { icon, render };
  if (document.readyState !== 'loading') render();
  else document.addEventListener('DOMContentLoaded', () => render());
})();
