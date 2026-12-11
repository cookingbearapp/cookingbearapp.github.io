/* The floating timer counts down like the real one. Decoration only; skipped under reduced motion. */
(function () {
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var el = document.querySelector('.f3 .t'); if (!el) return;
  var secs = parseInt(el.getAttribute('data-secs'), 10); if (!(secs > 0)) return;
  var left = secs;
  setInterval(function () {
    left = left > 0 ? left - 1 : secs;
    el.textContent = Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0');
  }, 1000);
})();
