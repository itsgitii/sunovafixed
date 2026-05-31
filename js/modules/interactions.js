/* ═══════════════════════════════════════════════════════════════
   INTERACTIONS — scroll reveal, counter animations,
                  smooth anchor scrolling, 3D card tilt
═══════════════════════════════════════════════════════════════ */

/* ── Scroll reveal (.rv → .rv.on) ──────────────────────────── */
(function initReveal() {
  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) entry.target.classList.add('on');
    });
  }, { threshold: 0.07 });

  function observeAll(root) {
    (root || document).querySelectorAll('.rv').forEach(function(el) {
      observer.observe(el);
    });
  }
  observeAll();

  // Expose so dynamically-rendered sections (products.js, etc.) can opt in.
  window.SUNOVA_observeReveal = observeAll;
})();

/* ── Counter animations (.counter[data-t]) ─────────────────── */
(function initCounters() {
  document.querySelectorAll('.counter').forEach(function(el) {
    new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting && !entry.target.dataset.done) {
          entry.target.dataset.done = '1';
          const target = +entry.target.dataset.t;
          const step   = target / 90;
          let current  = 0;
          const timer  = setInterval(function() {
            current += step;
            if (current >= target) {
              current = target;
              clearInterval(timer);
            }
            entry.target.textContent = Math.floor(current);
          }, 18);
        }
      });
    }, { threshold: 0.5 }).observe(el);
  });
})();

/* ── Smooth anchor links ───────────────────────────────────── */
(function initSmoothAnchors() {
  document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
})();
