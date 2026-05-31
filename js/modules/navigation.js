/* ═══════════════════════════════════════════════════════════════
   NAVIGATION — scroll shadow class + hamburger drawer
═══════════════════════════════════════════════════════════════ */
(function initNav() {
  const nav        = document.getElementById('mainNav');
  const burger     = document.getElementById('navHamburger');
  const mobileMenu = document.getElementById('navMobileMenu');
  if (!nav) return;

  window.addEventListener('scroll', function() {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  if (!burger || !mobileMenu) return;

  // Strip any stale inline style="display:..." that would override the
  // [hidden] toggle (legacy template shipped with style="display:none").
  mobileMenu.style.removeProperty('display');

  function setMenu(open) {
    burger.classList.toggle('open', open);
    mobileMenu.classList.toggle('open', open);
    nav.classList.toggle('menu-open', open);
    mobileMenu.hidden = !open;
    mobileMenu.style.removeProperty('display');  // belt-and-suspenders
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'Mbyll menynë' : 'Hap menynë');
  }

  burger.addEventListener('click', function() {
    setMenu(!burger.classList.contains('open'));
  });

  mobileMenu.querySelectorAll('a').forEach(function(link) {
    link.addEventListener('click', function() { setMenu(false); });
  });

  document.addEventListener('click', function(e) {
    if (!nav.contains(e.target) && !mobileMenu.contains(e.target)) setMenu(false);
  });
})();
