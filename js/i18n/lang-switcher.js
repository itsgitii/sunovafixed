/* ═══════════════════════════════════════════════════════════════
   LANG SWITCHER — dropdown UI + applyTranslations for [data-i18n]
                   and [data-i18n-ph] (placeholder). Handles RTL for
                   Arabic and persists choice in localStorage.

   Depends on: window.I18N (see js/i18n/dictionary.js)
   Exposes:    window.setLang(lang)
═══════════════════════════════════════════════════════════════ */
(function initLang() {
  const langBtn      = document.getElementById('langBtn');
  const langDropdown = document.getElementById('langDropdown');
  const langCode     = document.getElementById('langCode');
  if (!langBtn || !langDropdown) return;

  const CODES = { sq:'SQ', en:'EN', it:'IT', de:'DE', fr:'FR', ar:'عر', es:'ES' };

  langBtn.addEventListener('click', function(e) {
    e.stopPropagation();
    langDropdown.classList.toggle('open');
  });
  document.addEventListener('click', function() {
    langDropdown.classList.remove('open');
  });

  function applyTranslations(lang) {
    const t = window.I18N && window.I18N[lang];
    if (!t) return;

    // Text / inline-HTML keys
    document.querySelectorAll('[data-i18n]').forEach(function(el) {
      const key = el.getAttribute('data-i18n');
      if (t[key] === undefined) return;
      const val = t[key];
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = val;
      } else if (val.indexOf('<') !== -1) {
        el.innerHTML = val;
      } else {
        el.textContent = val;
      }
    });

    // Placeholder-only keys (input/textarea)
    document.querySelectorAll('[data-i18n-ph]').forEach(function(el) {
      const key = el.getAttribute('data-i18n-ph');
      if (t[key]) el.placeholder = t[key];
    });
  }

  window.setLang = function(lang) {
    if (!window.I18N || !window.I18N[lang]) return;
    langDropdown.classList.remove('open');
    langCode.textContent = CODES[lang] || lang.toUpperCase();

    // RTL handling
    document.documentElement.setAttribute('dir',  lang === 'ar' ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', lang);

    // Active dropdown item
    document.querySelectorAll('.lang-opt').forEach(function(o) {
      o.classList.toggle('active', o.getAttribute('data-lang') === lang);
    });

    applyTranslations(lang);
    try { localStorage.setItem('sunova-lang', lang); } catch (e) {}
  };

  // Restore saved language (skip default sq — page already renders in sq)
  try {
    const saved = localStorage.getItem('sunova-lang');
    if (saved && window.I18N[saved] && saved !== 'sq') {
      setTimeout(function() { window.setLang(saved); }, 150);
    }
  } catch (e) {}
})();
