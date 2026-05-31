/* ═══════════════════════════════════════════════════════════════
   PRODUCTS RENDERER
   Reads data/products.json and renders the .pgrid grid in #products.
   Source of truth lives in JSON so sales / marketing can edit prices,
   names and badges without touching HTML.
═══════════════════════════════════════════════════════════════ */
(function () {
  const grid = document.getElementById('pgrid');
  if (!grid) return;

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function badge(b) {
    if (!b) return '';
    const cls = b.variant === 'gold' ? 'badge-gold'
              : b.variant === 'new'  ? 'badge-new'
              : b.variant === 'sale' ? 'badge-sale'
              : 'badge-gold';
    return '<div class="pc-badge ' + cls + '">' + esc(b.text) + '</div>';
  }

  function specs(arr) {
    if (!arr || !arr.length) return '';
    return '<div class="pspecs">' + arr.map(function (s) {
      return '<div class="srow"><span class="k">' + esc(s.k) + '</span><span class="v">' + esc(s.v) + '</span></div>';
    }).join('') + '</div>';
  }

  // On the dedicated catalog page (body.products-page), the entire card
  // is clickable — see grid click-delegation at the bottom of the file.
  const CARD_AS_LINK = document.body && document.body.classList.contains('products-page');

  function actions(arr, featured) {
    if (!arr || !arr.length) return '';
    const btns = arr.map(function (a) {
      const cls = a.variant === 'outline' ? 'btn-buy-outline' : 'btn-buy';
      return '<a href="' + esc(a.href || '#contact') + '" class="' + cls + '">' + esc(a.label) + '</a>';
    }).join('');
    return featured && arr.length > 1
      ? '<div class="pfoot-actions">' + btns + '</div>'
      : btns;
  }

  function specialOffer(html) {
    if (!html) return '';
    return '<div class="special-offer">' + html + '</div>';
  }

  function productImage(p) {
    if (p.image) return p.image;
    if (p.image_url) return p.image_url;
    const gallery = Array.isArray(p.images) ? p.images : [];
    const primary = gallery.find(function (g) { return g && g.primary && g.url; });
    return (primary && primary.url) || (gallery[0] && gallery[0].url) || '';
  }

  function card(p, i) {
    const featured  = !!p.featured;
    const pvisClass = p.pvisVariant ? 'pvis pvis-' + esc(p.pvisVariant) : 'pvis';
    const rvDelay   = i === 0 ? 'rv' : 'rv d' + Math.min(i, 3);
    const cls       = 'pc ' + (featured ? 'feat ' : '') + rvDelay;
    const rings     = featured
      ? '<div class="pvis-ring r1"></div><div class="pvis-ring r2"></div>'
      : '<div class="pvis-ring r1"></div>';
    // p.icon is now a sprite id (e.g. "sun", "shower"). Legacy
    // ".svg" paths are auto-mapped to a best-guess sprite id.
    const iconId = esc((p.icon || 'sun').replace(/^.*\//, '').replace(/-svgrepo-com\.svg$/, '').replace(/^solar-battery-4$/, 'sun').replace(/^solar-battery-1$/, 'battery').replace(/^energy-saving-light-bulb$/, 'bolt').replace(/^green1$/, 'leaf'));
    const imgSrc = productImage(p);
    const visual = imgSrc
      ? '<img class="p-photo" src="' + esc(imgSrc) + '" alt="' + esc(p.iconAlt || p.name) + '" loading="lazy">'
      : '<div class="p-icon"><svg class="ic" aria-hidden="true"><use href="#' + iconId + '"/></svg></div>';

    const cardAttrs = CARD_AS_LINK
      ? ` data-slug="${esc(p.id)}" tabindex="0" role="link" aria-label="${esc(p.name)} — shiko detajet"`
      : '';

    return ''
      + '<div class="' + cls + '" id="' + esc(p.id) + '"' + cardAttrs + '>'
      +   '<div class="' + pvisClass + '"' + (imgSrc ? ' style="--product-bg:url(' + esc(imgSrc) + ')"' : '') + '>'
      +     '<div class="pvis-glow"></div>'
      +     rings
      +     visual
      +     badge(p.badge)
      +   '</div>'
      +   '<div class="pbody">'
      +     '<p class="pcat">' + esc(p.category) + '</p>'
      +     '<h3 class="pname">' + esc(p.name) + '</h3>'
      +     (featured ? specialOffer(p.specialOffer) : '')
      +     '<p class="pdesc">' + esc(p.description) + '</p>'
      +     specs(p.specs)
      +     '<div class="pfoot">'
      +       '<div class="pprice">'
      +         '<span class="price-label">' + esc(p.priceLabel || 'Çmimi') + '</span>'
      +         '<span class="price-val">' + esc(p.price) + ' <small>' + esc(p.priceUnit || '') + '</small></span>'
      +       '</div>'
      +       actions(p.actions, featured)
      +     '</div>'
      +   '</div>'
      + '</div>';
  }

  // Try the live API first; fall back to the static JSON if the
  // backend isn't running (e.g. opened directly from file://, or
  // dev hasn't started node server yet).
  function loadProducts() {
    return fetch('/api/products', { cache: 'no-cache' })
      .then(function (r) {
        if (!r.ok) throw new Error('api HTTP ' + r.status);
        return r.json();
      })
      .catch(function () {
        return fetch('data/products.json', { cache: 'no-cache' })
          .then(function (r) {
            if (!r.ok) throw new Error('json HTTP ' + r.status);
            return r.json();
          });
      });
  }

  loadProducts()
    .then(function (data) {
      const products = (data && data.products) || [];
      grid.innerHTML = products.map(card).join('');
      if (window.SUNOVA_observeReveal) window.SUNOVA_observeReveal(grid);
    })
    .catch(function (err) {
      console.warn('[sunova] failed to load products:', err.message);
      grid.innerHTML = '<p style="text-align:center;color:var(--muted);padding:24px">Produktet nuk u ngarkuan. Ju lutemi rifreskoni faqen.</p>';
    });

  /* ── Card-as-link delegation (catalog page only) ─────────────
     Clicking anywhere on a .pc[data-slug] navigates to its detail
     page, except when the click landed on a real <a>/<button>
     inside (so the existing Bli Tani button still works).
  ─────────────────────────────────────────────────────────── */
  if (CARD_AS_LINK) {
    function navigateToCard(card, opts) {
      const slug = card.dataset.slug;
      if (!slug) return;
      const url = '/product/' + slug;
      if (opts && opts.newTab) window.open(url, '_blank');
      else                     location.href = url;
    }

    grid.addEventListener('click', function (e) {
      if (e.target.closest('a, button, input, select, textarea, label')) return;
      const card = e.target.closest('.pc[data-slug]');
      if (!card) return;
      navigateToCard(card, { newTab: e.metaKey || e.ctrlKey });
    });

    // Keyboard: Enter or Space on focused card navigates
    grid.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const card = e.target.closest('.pc[data-slug]');
      if (!card || card !== e.target) return;
      e.preventDefault();
      navigateToCard(card);
    });
  }
})();
