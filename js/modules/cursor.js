/* ═══════════════════════════════════════════════════════════════
   CUSTOM CURSOR — gold dot + ring on desktop, hidden on touch
═══════════════════════════════════════════════════════════════ 
(function initCursor() {
  const cur  = document.getElementById('cur');
  const ring = document.getElementById('curRing');
  if (!cur || !ring) return;

  if ('ontouchstart' in window) {
    cur.style.display  = 'none';
    ring.style.display = 'none';
    return;
  }

  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', function(e) {
    mx = e.clientX;
    my = e.clientY;
    cur.style.left = mx - 4 + 'px';
    cur.style.top  = my - 4 + 'px';
  });

  (function animateRing() {
    rx += (mx - rx) * 0.13;
    ry += (my - ry) * 0.13;
    ring.style.left = rx - 16 + 'px';
    ring.style.top  = ry - 16 + 'px';
    requestAnimationFrame(animateRing);
  })();

  document.querySelectorAll('a, button, .pc').forEach(function(el) {
    el.addEventListener('mouseenter', function() {
      cur.style.transform    = 'scale(2)';
      ring.style.transform   = 'scale(1.5)';
      ring.style.borderColor = 'rgba(201,168,76,.7)';
    });
    el.addEventListener('mouseleave', function() {
      cur.style.transform    = 'scale(1)';
      ring.style.transform   = 'scale(1)';
      ring.style.borderColor = 'rgba(201,168,76,.5)';
    });
  });
})();

*/