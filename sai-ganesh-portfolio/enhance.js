/* enhance.js — optional extras that go with enhance.css:
   scroll progress bar, card spotlight, cursor-reactive background,
   hero depth/parallax and "magnetic" buttons.
   To go back to the plain design, delete the "enhance.js" line in index.html. */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---------- Scroll progress bar ---------- */
  var bar = document.createElement('div');
  bar.className = 'scroll-progress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);

  var ticking = false;
  function updateBar() {
    var max = root.scrollHeight - root.clientHeight;
    bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(root.scrollTop / max, 1) : 0) + ')';
    ticking = false;
  }
  function onScroll() {
    if (!ticking) { ticking = true; requestAnimationFrame(updateBar); }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  updateBar();

  /* ---------- Everything below is for mouse users only ---------- */
  if (!fine) return;

  /* Card spotlight: tell each card where the mouse is, so its glow follows. */
  document.addEventListener('pointermove', function (e) {
    if (!e.target.closest) return;
    var card = e.target.closest('.card');
    if (!card) return;
    var r = card.getBoundingClientRect();
    card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    card.style.setProperty('--my', (e.clientY - r.top) + 'px');
  }, { passive: true });

  if (reduce) return;

  /* ---------- Cursor-reactive background + hero depth ---------- */
  var fx = document.createElement('div');
  fx.className = 'cursor-fx';
  fx.setAttribute('aria-hidden', 'true');
  fx.innerHTML = '<span class="cursor-glow"></span><span class="cursor-dots"></span>';
  document.body.appendChild(fx);

  var mx = 0, my = 0, raf = 0;
  function frame() {
    raf = 0;
    root.style.setProperty('--cx', mx + 'px');
    root.style.setProperty('--cy', my + 'px');
    // -1 … 1 across the window, used for the hero depth effect
    root.style.setProperty('--px', ((mx / window.innerWidth) * 2 - 1).toFixed(3));
    root.style.setProperty('--py', ((my / window.innerHeight) * 2 - 1).toFixed(3));
  }

  /* ---------- Magnetic buttons ---------- */
  var MAGNET = '.btn, .icon-btn, .socials a, .to-top';
  var magnet = null;
  function release(el) {
    if (!el) return;
    el.style.removeProperty('--tx');
    el.style.removeProperty('--ty');
  }

  document.addEventListener('pointermove', function (e) {
    if (e.pointerType === 'touch') return;
    mx = e.clientX; my = e.clientY;
    fx.classList.add('on');
    if (!raf) raf = requestAnimationFrame(frame);

    var el = e.target.closest ? e.target.closest(MAGNET) : null;
    if (el !== magnet) { release(magnet); magnet = el; }
    if (el) {
      var r = el.getBoundingClientRect();
      var dx = (e.clientX - (r.left + r.width / 2)) * 0.22;
      var dy = (e.clientY - (r.top + r.height / 2)) * 0.22;
      el.style.setProperty('--tx', Math.max(-7, Math.min(7, dx)).toFixed(1) + 'px');
      el.style.setProperty('--ty', Math.max(-5, Math.min(5, dy)).toFixed(1) + 'px');
    }
  }, { passive: true });

  // Pointer left the window: fade the glow out and let everything settle back.
  root.addEventListener('mouseleave', function () {
    fx.classList.remove('on');
    release(magnet); magnet = null;
    root.style.setProperty('--px', '0');
    root.style.setProperty('--py', '0');
  });
})();
