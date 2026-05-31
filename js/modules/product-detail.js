/* ═══════════════════════════════════════════════════════════════
   PRODUCT DETAIL PAGE
   - Reads slug from /product/<slug> URL
   - Fetches /api/products/<slug>
   - Renders Amazon-style gallery + info
   - "Bli Tani" opens a contact modal pre-filled with product name
   - Modal POSTs to /api/leads (same endpoint as the home form)
═══════════════════════════════════════════════════════════════ */
(function () {
  const SLUG = (location.pathname.match(/^\/product\/([a-z0-9-]+)/) || [])[1];
  const root = document.getElementById('pd-root');
  if (!root) return;

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
      .replace(/"/g,'&quot;');
  }

  function stockLabel(stock) {
    if (stock === null || stock === undefined) return { cls: 'ok',   txt: 'Në magazinë',                   meta: '' };
    if (stock === 0)                            return { cls: 'out',  txt: 'Nuk ka në magazinë',                         meta: 'Njoftohuni kur të rikthehet' };
    if (stock < 5)                              return { cls: 'low',  txt: 'Vetëm ' + stock + ' copë',      meta: 'Porositni shpejt, sasia është e kufizuar' };
    return                                            { cls: 'ok',   txt: 'Në magazinë',                      meta: stock + ' copë të disponueshme' };
  }

  function splitPrice(priceStr) {
    // "€4,200" → { currency: '€', amount: '4,200' }
    const m = String(priceStr || '').match(/^(\D*)(.*)$/);
    return { currency: (m && m[1] || '').trim(), amount: (m && m[2] || '').trim() };
  }

  function badgeHtml(badge) {
    if (!badge) return '';
    const cls = ['gold','new','sale'].includes(badge.variant) ? badge.variant : 'gold';
    return `<span class="pd-badge ${cls}">${esc(badge.text)}</span>`;
  }

  function galleryImages(p) {
    const list = [];
    const seen = new Set();
    function add(url, alt) {
      if (!url || seen.has(url)) return;
      seen.add(url);
      list.push({ url: url, alt: alt || p.name });
    }
    add(p.image, p.name);
    add(p.image_url, p.name);
    (p.images || []).forEach(g => {
      if (g && g.url) add(g.url, g.alt || p.name);
    });
    return list;
  }

  function iconFallback(iconId) {
    // Reuse the public SVG so we get the same gold solar/shower glyph
    return `<svg class="ic" width="110" height="110"><use href="/assets/svg/${esc(iconId || 'sun')}-svgrepo-com.svg"/></svg>`
      // Browsers won't dereference cross-document <use href="…svg#fragment">
      // without a fragment id. The home page uses an inline sprite. As a
      // fallback for this page, just show an emoji-free placeholder.
      .replace(/^.*$/, '<span class="muted" style="font-family:Plus Jakarta Sans;font-size:48px;font-weight:800">' + esc((iconId || '').toUpperCase()) + '</span>');
  }

  function render(p) {
    document.title = p.name + ' · SUNOVA';
    const crumb = document.getElementById('pd-crumb-name');
    if (crumb) crumb.textContent = p.name;
    document.querySelector('meta[name="description"]')
      .setAttribute('content', p.name + ' — ' + (p.description || '').slice(0, 150));

    const imgs    = galleryImages(p);
    const heroSrc = imgs[0] && imgs[0].url;
    const stk     = stockLabel(p.stock);
    const sold    = p.stock === 0;
    const price   = splitPrice(p.price);

    // ─ Col 1: thumb strip + hero ────────────────────────────
    const thumbsHtml = imgs.length
      ? imgs.map((g, i) => `
          <button type="button" class="pd-thumb${i === 0 ? ' active' : ''}" data-i="${i}" data-src="${esc(g.url)}" aria-label="Foto ${i + 1}">
            <img src="${esc(g.url)}" alt="${esc(g.alt)}" loading="lazy"/>
          </button>`).join('')
      : '';

    const galleryHtml = `
      <section class="pd-gallery">
        ${thumbsHtml ? `<div class="pd-thumbs-col">${thumbsHtml}</div>` : '<div></div>'}
        <div class="pd-hero${heroSrc ? ' is-zoomable' : ''}" ${heroSrc ? 'role="button" tabindex="0" aria-label="Shiko foton e plote"' : ''}>
          ${badgeHtml(p.badge)}
          ${heroSrc
              ? `<img id="pdHeroImg" src="${esc(heroSrc)}" alt="${esc(p.name)}"/>`
              : `<div class="icon-fallback">${esc((p.icon || 'SUNOVA').toUpperCase())}</div>`}
        </div>
      </section>`;

    // ─ Col 2: title + specs + description ───────────────────
    const infoHtml = `
      <section class="pd-info">
        <p class="pd-brand">SUNOVA <small>· ${esc(p.category)}</small></p>
        <h1>${esc(p.name)}</h1>

        <div class="pd-rating">
          <span class="pd-stars" aria-label="5 yje">★★★★★</span>
          <a href="#reviews" class="pd-stars-num">5.0 (74 vlerësime)</a>
          <span class="pd-rating-sep">|</span>
          <a href="#reviews" class="pd-stars-num">${p.badge ? esc(p.badge.text) : 'Zgjedhje SUNOVA'}</a>
        </div>

        <div class="pd-mobile-price">${esc(p.price)}${p.priceUnit ? `<small>${esc(p.priceUnit)}</small>` : ''}</div>

        ${p.specialOffer ? `<div class="pd-special" style="margin-bottom:18px">${p.specialOffer}</div>` : ''}

        ${p.description ? `
          <div class="pd-section">
            <h3>Përshkrimi</h3>
            <div class="pd-desc">${esc(p.description)}</div>
          </div>` : ''}

        ${(p.specs && p.specs.length) ? `
          <div class="pd-section">
            <h3>Specifikimet</h3>
            <div class="pd-specs">
              ${p.specs.map(s => `
                <div class="pd-spec-row">
                  <div class="k">${esc(s.k)}</div>
                  <div class="v">${esc(s.v)}</div>
                </div>`).join('')}
            </div>
          </div>` : ''}
      </section>`;

    // ─ Col 3: sticky buy box ────────────────────────────────
    const buyboxHtml = `
      <aside class="pd-buybox">
        <div class="pd-price">
          <span class="currency">${esc(price.currency)}</span><span class="amount">${esc(price.amount)}</span>
          ${p.priceUnit ? `<small>${esc(p.priceUnit)}</small>` : ''}
        </div>

        <div class="pd-ship-line">${esc(p.priceLabel || 'Çmimi i sistemit')}</div>
        <div class="pd-ship-line"><strong>Konsultë falas</strong> · ofertë brenda 2 orësh</div>

        <div class="pd-stock-line ${stk.cls}">${esc(stk.txt)}</div>
        ${stk.meta ? `<div class="pd-stock-meta">${esc(stk.meta)}</div>` : ''}

        <button class="pd-buy-btn" id="pdBuyBtn" ${sold ? 'disabled' : ''}>
          ${sold ? 'Njoftomë kur të vijë' : 'Bli tani'}
        </button>
        <a class="pd-cart-btn" href="tel:+355000000000">📞 Telefono direkt</a>

        <hr>

        <ul class="pd-buy-meta">
          <li><span class="lbl">Shitësi</span><span class="val">SUNOVA sh.p.k.</span></li>
          <li><span class="lbl">Garanci</span><span class="val">25 vjet</span></li>
          <li><span class="lbl">Montim</span><span class="val">brenda 48 orësh</span></li>
          <li><span class="lbl">Kthim</span><span class="val">14 ditë</span></li>
          <li><span class="lbl">Pagesa</span><span class="val">0% këste</span></li>
        </ul>
      </aside>`;

    root.innerHTML = galleryHtml + infoHtml + buyboxHtml;

    // ─ Wire thumbnail swap
    if (imgs.length) {
      root.querySelectorAll('.pd-thumb').forEach(t => {
        t.addEventListener('click', () => {
          root.querySelectorAll('.pd-thumb').forEach(x => x.classList.remove('active'));
          t.classList.add('active');
          const hero = document.getElementById('pdHeroImg');
          if (hero) hero.src = t.dataset.src;
        });
      });
      const heroBox = root.querySelector('.pd-hero.is-zoomable');
      const heroImg = document.getElementById('pdHeroImg');
      if (heroBox && heroImg) {
        const openFullPhoto = () => openLightbox(heroImg.src, heroImg.alt || p.name);
        heroBox.addEventListener('click', openFullPhoto);
        heroBox.addEventListener('keydown', e => {
          if (e.key !== 'Enter' && e.key !== ' ') return;
          e.preventDefault();
          openFullPhoto();
        });
      }
    }

    // ─ Buy button → modal
    const buyBtn = document.getElementById('pdBuyBtn');
    if (buyBtn && !sold) buyBtn.addEventListener('click', () => openModal(p));
  }

  function renderError(msg) {
    document.title = 'Nuk u gjet · SUNOVA';
    root.innerHTML = `
      <div class="pd-error">
        <h2>Produkti nuk u gjet</h2>
        <p>${esc(msg || 'Produkti mund të jetë hequr ose lidhja mund të jetë e pasaktë.')}</p>
        <a href="/products">← Kthehu te të gjitha produktet</a>
      </div>`;
  }

  /* ── Contact modal ───────────────────────────────────────── */
  const modal       = document.getElementById('pdModal');
  const modalForm   = document.getElementById('pdForm');
  const productHid  = document.getElementById('pdFormProduct');
  const submitBtn   = document.getElementById('pdSubmit');
  const titleEl     = document.getElementById('pdModalTitle');
  const subEl       = document.getElementById('pdModalSub');

  function openModal(p) {
    if (productHid) productHid.value = p.name + ' (' + p.price + ')';
    if (titleEl)    titleEl.textContent = 'Bli ' + p.name;
    if (subEl)      subEl.textContent = 'Plotësoni formularin dhe një ekspert do t\'ju kontaktojë brenda 2 orësh për ' + p.name + '.';
    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    setTimeout(() => modalForm.querySelector('input[name="name"]').focus(), 60);
  }
  function closeModal() {
    modal.hidden = true;
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function openLightbox(src, alt) {
    if (!src) return;
    let box = document.getElementById('pdLightbox');
    if (!box) {
      box = document.createElement('div');
      box.id = 'pdLightbox';
      box.className = 'pd-lightbox';
      box.innerHTML = '<button type="button" aria-label="Mbyll foton">×</button><img alt="">';
      document.body.appendChild(box);
      box.addEventListener('click', e => {
        if (e.target === box || e.target.tagName === 'BUTTON') closeLightbox();
      });
      document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && box.classList.contains('open')) closeLightbox();
      });
    }
    const img = box.querySelector('img');
    img.src = src;
    img.alt = alt || 'Foto produkti';
    box.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    const box = document.getElementById('pdLightbox');
    if (box) box.classList.remove('open');
    if (!modal || modal.hidden) document.body.style.overflow = '';
  }
  if (modal) {
    modal.querySelectorAll('[data-pd-close]').forEach(el => el.addEventListener('click', closeModal));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !modal.hidden) closeModal(); });
  }

  if (modalForm) {
    modalForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(modalForm).entries());
      if (!data.name || (!data.phone && !data.email)) {
        submitBtn.classList.add('error');
        submitBtn.textContent = 'Plotësoni emrin dhe telefonin';
        setTimeout(() => { submitBtn.classList.remove('error'); submitBtn.textContent = 'Dërgo kërkesën'; }, 2500);
        return;
      }
      submitBtn.disabled = true;
      submitBtn.textContent = 'Duke dërguar...';
      try {
        const r = await fetch('/api/leads', {
          method:  'POST',
          headers: { 'Content-Type': 'application/json' },
          body:    JSON.stringify(data)
        });
        if (!r.ok) throw new Error((await r.json().catch(() => ({}))).error || ('HTTP ' + r.status));
        submitBtn.classList.add('success');
        submitBtn.textContent = '✓ Kërkesa u dërgua!';
        setTimeout(() => {
          modalForm.reset();
          submitBtn.disabled = false;
          submitBtn.classList.remove('success');
          submitBtn.textContent = 'Dërgo kërkesën';
          closeModal();
        }, 2200);
      } catch (err) {
        submitBtn.classList.add('error');
        submitBtn.textContent = 'Gabim: ' + err.message;
        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.classList.remove('error');
          submitBtn.textContent = 'Dërgo kërkesën';
        }, 3500);
      }
    });
  }

  /* ── Bootstrap ──────────────────────────────────────────── */
  if (!SLUG) return renderError('Slug i munguar.');
  fetch('/api/products/' + encodeURIComponent(SLUG), { cache: 'no-cache' })
    .then(async r => {
      if (r.status === 404) throw new Error('Produkti nuk ekziston ose nuk është aktiv.');
      if (!r.ok)            throw new Error('HTTP ' + r.status);
      return r.json();
    })
    .then(d => render(d.product))
    .catch(function () {
      return fetch('/data/products.json', { cache: 'no-cache' })
        .then(function (r) {
          if (!r.ok) throw new Error('Produktet nuk u ngarkuan.');
          return r.json();
        })
        .then(function (data) {
          const product = ((data && data.products) || []).find(function (p) {
            return p.id === SLUG;
          });
          if (!product) throw new Error('Produkti nuk ekziston ose nuk është aktiv.');
          render(product);
        })
        .catch(function (err) {
          renderError(err.message);
        });
    });
})();
