/* ═══════════════════════════════════════════════════════════════
   ADMIN — shared helpers for dashboard, leads, reviews pages.
   Calls the /api/admin/* endpoints. Browser holds the basic-auth
   credentials automatically (set once when the user logged in).

   ALL OF THIS CAN BE SHARED TOO BTW, I CAN SPLIT IF NECESSARY GITTO.
═══════════════════════════════════════════════════════════════ */
(function () {

  // ── Fetch wrapper ───────────────────────────────────────────
  async function api(method, path, body) {
    const opts = { method, headers: { 'Accept': 'application/json' }, credentials: 'same-origin' };
    if (body !== undefined) {
      opts.headers['Content-Type'] = 'application/json';
      opts.body = JSON.stringify(body);
    }
    const r = await fetch(path, opts);
    if (r.status === 401) {
      // Session expired — bounce to login, preserve return URL.
      location.href = '/admin/login';
      throw new Error('unauthenticated');
    }
    const data = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(data.error || ('HTTP ' + r.status));
    return data;
  }
  window.ADMIN = { api };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
      .replace(/"/g,'&quot;');
  }
  function when(iso) {
    if (!iso) return '—';
    const d = new Date(iso);
    const now = Date.now();
    const diff = (now - d.getTime()) / 1000;
    if (diff < 60)    return Math.floor(diff) + 's ago';
    if (diff < 3600)  return Math.floor(diff / 60) + 'm ago';
    if (diff < 86400) return Math.floor(diff / 3600) + 'h ago';
    return d.toISOString().slice(0, 16).replace('T', ' ');
  }
  function stars(n) {
    n = Math.max(0, Math.min(5, +n || 0));
    return '<span class="stars">' + '★'.repeat(n) +
           '<span class="stars-dim">' + '★'.repeat(5 - n) + '</span></span>';
  }
  window.ADMIN.esc   = esc;
  window.ADMIN.when  = when;
  window.ADMIN.stars = stars;

  /* ────────────────────────────────────────────────────────────
     PAGE: Dashboard (index.html)
  ──────────────────────────────────────────────────────────── */
  async function initDashboard() {
    const statsBox  = document.getElementById('adm-stats');
    const recentBox = document.getElementById('adm-recent');
    if (!statsBox || !recentBox) return;

    try {
      const [s, l] = await Promise.all([
        api('GET', '/api/admin/stats'),
        api('GET', '/api/admin/leads')
      ]);

      statsBox.innerHTML = [
        ['Leads sot',       s.leads.today,    s.leads.today > 0 ? 'hot' : ''],
        ['Leads të reja',   s.leads.new,      s.leads.new   > 0 ? 'hot' : ''],
        ['Leads gjithsej',  s.leads.total,    ''],
        ['Reviews aktive',  s.reviews.total - s.reviews.pending, ''],
        ['Reviews në pritje', s.reviews.pending, s.reviews.pending > 0 ? 'hot' : ''],
        ['Produkte aktive', s.products.active, '']
      ].map(([k, v, cls]) =>
        '<div class="adm-stat ' + cls + '"><div class="k">' + k + '</div><div class="v">' + v + '</div></div>'
      ).join('');

      const recent = (l.leads || []).slice(0, 8);
      recentBox.innerHTML = recent.length ? recent.map(lead =>
        '<tr>' +
          '<td class="col-id">#' + lead.id + '</td>' +
          '<td>' + esc(lead.name) + '<div class="muted">' + esc(lead.product || '—') + '</div></td>' +
          '<td>' + esc(lead.phone || lead.email || '—') + '</td>' +
          '<td><span class="pill ' + lead.status + '">' + lead.status + '</span></td>' +
          '<td class="col-when">' + when(lead.created_at) + '</td>' +
        '</tr>'
      ).join('') : '<tr><td colspan="5" class="adm-empty">Asnjë lead i ri.</td></tr>';
    } catch (e) {
      statsBox.innerHTML = '<div class="adm-empty">Gabim: ' + esc(e.message) + '</div>';
    }
  }

  /* ────────────────────────────────────────────────────────────
     PAGE: Leads inbox
  ──────────────────────────────────────────────────────────── */
  async function initLeads() {
    const tbody = document.getElementById('adm-leads-body');
    if (!tbody) return;

    async function render() {
      try {
        const { leads } = await api('GET', '/api/admin/leads');
        if (!leads.length) {
          tbody.innerHTML = '<tr><td colspan="6" class="adm-empty">Asnjë lead. (Po pret të parin nga forma e kontaktit.)</td></tr>';
          return;
        }
        tbody.innerHTML = leads.map(l => `
          <tr data-id="${l.id}">
            <td class="col-id">#${l.id}</td>
            <td>${esc(l.name)}<div class="muted">${esc(l.product || '—')}</div></td>
            <td>${esc(l.phone || '—')}<div class="muted">${esc(l.email || '')}</div></td>
            <td>
              <select class="adm-select sm" data-act="status">
                ${['new','contacted','converted','spam'].map(s =>
                  `<option value="${s}" ${s===l.status?'selected':''}>${s}</option>`
                ).join('')}
              </select>
            </td>
            <td class="col-when">${when(l.created_at)}</td>
            <td class="actions">
              <button class="btn ghost sm" data-act="toggle">Detaje</button>
              <button class="btn danger sm" data-act="delete">×</button>
            </td>
          </tr>
          <tr class="adm-detail-row" data-id="${l.id}" hidden>
            <td colspan="6">
              <div class="adm-detail">
                <div class="row"><strong>Email</strong> ${esc(l.email || '—')}</div>
                <div class="row"><strong>Mesazhi</strong> ${esc(l.message || '—')}</div>
                <div class="row"><strong>IP / UA</strong><span class="muted">${esc(l.ip_address || '—')} · ${esc((l.user_agent||'').slice(0,80))}</span></div>
                <div class="row"><strong>Shënime</strong></div>
                <textarea class="adm-input" data-act="notes" placeholder="Shënime të brendshme…">${esc(l.notes || '')}</textarea>
                <div style="margin-top:8px;text-align:right">
                  <button class="btn sm" data-act="save-notes">Ruaj shënimet</button>
                </div>
              </div>
            </td>
          </tr>
        `).join('');
      } catch (e) {
        tbody.innerHTML = '<tr><td colspan="6" class="adm-empty">Gabim: ' + esc(e.message) + '</td></tr>';
      }
    }

    tbody.addEventListener('change', async (e) => {
      const tr = e.target.closest('tr[data-id]');
      if (!tr || e.target.dataset.act !== 'status') return;
      await api('PATCH', '/api/admin/leads/' + tr.dataset.id, { status: e.target.value });
    });

    tbody.addEventListener('click', async (e) => {
      const btn = e.target.closest('button');
      if (!btn) return;
      const tr  = btn.closest('tr[data-id]');
      const id  = tr && tr.dataset.id;
      if (!id) return;

      if (btn.dataset.act === 'toggle') {
        const det = tbody.querySelector('tr.adm-detail-row[data-id="' + id + '"]');
        if (det) det.hidden = !det.hidden;
      }
      if (btn.dataset.act === 'delete') {
        if (!confirm('Fshi këtë lead?')) return;
        await api('DELETE', '/api/admin/leads/' + id);
        await render();
      }
      if (btn.dataset.act === 'save-notes') {
        const det  = tbody.querySelector('tr.adm-detail-row[data-id="' + id + '"]');
        const text = det.querySelector('textarea[data-act="notes"]').value;
        await api('PATCH', '/api/admin/leads/' + id, { notes: text });
        btn.textContent = '✓ Ruajtur';
        setTimeout(() => btn.textContent = 'Ruaj shënimet', 1500);
      }
    });

    render();
  }

  /* ────────────────────────────────────────────────────────────
     PAGE: Reviews moderation
  ──────────────────────────────────────────────────────────── */
  async function initReviews() {
    const tbody = document.getElementById('adm-reviews-body');
    const form  = document.getElementById('adm-review-form');
    if (!tbody) return;

    async function render() {
      try {
        const { reviews } = await api('GET', '/api/admin/reviews');
        if (!reviews.length) {
          tbody.innerHTML = '<tr><td colspan="6" class="adm-empty">Asnjë review.</td></tr>';
          return;
        }
        tbody.innerHTML = reviews.map(r => `
          <tr data-id="${r.id}">
            <td class="col-id">#${r.id}</td>
            <td>${esc(r.name)}<div class="muted">${esc(r.role || '')}</div></td>
            <td>${esc(r.text)}</td>
            <td>${stars(r.stars)}</td>
            <td><span class="pill ${r.approved ? 'approved' : 'pending'}">${r.approved ? 'aktiv' : 'pritje'}</span></td>
            <td class="actions">
              ${r.approved
                ? '<button class="btn ghost sm" data-act="unapprove">Çakt.</button>'
                : '<button class="btn gold sm" data-act="approve">Aprovo</button>'}
              <button class="btn danger sm" data-act="delete">×</button>
            </td>
          </tr>
        `).join('');
      } catch (e) {
        tbody.innerHTML = '<tr><td colspan="6" class="adm-empty">Gabim: ' + esc(e.message) + '</td></tr>';
      }
    }

    tbody.addEventListener('click', async (e) => {
      const btn = e.target.closest('button');
      if (!btn) return;
      const tr = btn.closest('tr[data-id]');
      const id = tr && tr.dataset.id;
      if (!id) return;

      if (btn.dataset.act === 'approve')   await api('PATCH', '/api/admin/reviews/' + id, { approved: true });
      if (btn.dataset.act === 'unapprove') await api('PATCH', '/api/admin/reviews/' + id, { approved: false });
      if (btn.dataset.act === 'delete') {
        if (!confirm('Fshi këtë review?')) return;
        await api('DELETE', '/api/admin/reviews/' + id);
      }
      await render();
    });

    if (form) {
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const fd = new FormData(form);
        await api('POST', '/api/admin/reviews', {
          name:     fd.get('name'),
          role:     fd.get('role'),
          text:     fd.get('text'),
          stars:    +fd.get('stars'),
          approved: !!fd.get('approved')
        });
        form.reset();
        await render();
      });
    }

    render();
  }

  /* ────────────────────────────────────────────────────────────
     PAGE: Products  (modal-driven add + edit, thumbnails, toggle)
  ──────────────────────────────────────────────────────────── */
  async function initProductsModal() {
    const modal     = document.getElementById('pmModal');
    const form      = document.getElementById('pmForm');
    const submitBtn = document.getElementById('pmSubmit');
    const errorsBox = document.getElementById('pmErrors');
    const kicker    = document.getElementById('pmKicker');
    const titleEl   = document.getElementById('pmTitle');
    const heroPrev  = document.getElementById('pmHeroPreview');
    const galleryEl = document.getElementById('pmGallery');
    const galleryUrlInput = document.getElementById('pmGalleryUrl');
    const galleryAddBtn   = document.getElementById('pmGalleryAdd');
    if (!modal || !form) return null;

    let editingId = null;       // null = create, number = update
    let images    = [];         // local gallery state

    function open() {
      modal.hidden = false;
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      setTimeout(() => form.querySelector('input[name="slug"]').focus(), 60);
    }
    function close() {
      modal.hidden = true;
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      form.reset();
      images = [];
      renderGallery();
      heroPrev.hidden = true; heroPrev.style.backgroundImage = '';
      errorsBox.hidden = true; errorsBox.innerHTML = '';
      form.querySelectorAll('.pm-field').forEach(f => f.classList.remove('error'));
      editingId = null;
    }

    function showErrors(list) {
      errorsBox.innerHTML = '<strong>Korrigjoni:</strong><ul>' +
        list.map(m => '<li>' + esc(m) + '</li>').join('') + '</ul>';
      errorsBox.hidden = false;
      errorsBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    function renderGallery() {
      galleryEl.innerHTML = images.map((g, i) =>
        `<div class="pm-gimg${g.primary ? ' primary' : ''}" data-i="${i}" style="background-image:url('${esc(g.url)}')">
           <button class="pm-gimg-x" type="button" data-pm-gx>×</button>
           <button class="pm-gimg-p" type="button" data-pm-gp>${g.primary ? '★ kryesore' : '☆'}</button>
         </div>`).join('');
    }

    function loadProductIntoForm(p) {
      // Reset first
      form.reset();
      images = Array.isArray(p.images) ? p.images.map(g => ({ url: g.url, alt: g.alt || '', primary: !!g.primary })) : [];

      // Map all the fields
      const set = (name, val) => { const el = form.elements[name]; if (el) el.value = (val == null ? '' : val); };
      set('slug',          p.slug);
      set('category',      p.category);
      set('name',          p.name);
      set('description',   p.description);
      set('price_cents',   p.price_cents);
      set('price_unit',    p.price_unit);
      set('price_label',   p.price_label || 'Çmimi');
      set('stock',         p.stock);
      set('sort_order',    p.sort_order || 0);
      set('icon',          p.icon || 'sun');
      set('pvis_variant',  p.pvis_variant || '');
      set('image_url',     p.image_url);
      set('badge_text',    p.badge_text);
      set('badge_variant', p.badge_variant || '');
      set('special_offer', p.special_offer);
      form.elements.featured.checked = !!p.featured;
      form.elements.active.checked   = !!p.active;
      form.elements.specs.value      = JSON.stringify(p.specs   || [], null, 2);
      form.elements.actions.value    = JSON.stringify(p.actions || [{ label: 'Bli Tani', variant: 'primary', href: '#contact' }], null, 2);

      if (p.image_url) {
        heroPrev.hidden = false;
        heroPrev.style.backgroundImage = `url('${p.image_url}')`;
      }
      renderGallery();
    }

    function openForCreate() {
      editingId = null;
      kicker.textContent  = 'Produkt i ri';
      titleEl.textContent = 'Shto produkt të ri';
      submitBtn.textContent = 'Krijo produktin';
      form.elements.icon.value        = 'sun';
      form.elements.price_label.value = 'Çmimi';
      form.elements.sort_order.value  = 0;
      form.elements.active.checked    = false;
      form.elements.specs.value       = '[]';
      form.elements.actions.value     = JSON.stringify(
        [{ label: 'Bli Tani', variant: 'primary', href: '#contact' }], null, 2
      );
      images = [];
      renderGallery();
      open();
    }

    function openForEdit(p) {
      editingId = p.id;
      kicker.textContent  = 'Editim';
      titleEl.textContent = 'Edito: ' + p.name;
      submitBtn.textContent = 'Ruaj ndryshimet';
      loadProductIntoForm(p);
      open();
    }

    /* ── Hero + gallery upload handlers ─────────────────────── */
    async function uploadFile(file) {
      const r = await fetch('/api/admin/upload', {
        method:  'POST',
        headers: { 'Content-Type': file.type, 'X-Filename': file.name },
        body:    file
      });
      if (!r.ok) {
        const e = await r.json().catch(() => ({}));
        throw new Error(e.error || ('upload HTTP ' + r.status));
      }
      return (await r.json()).url;
    }

    modal.addEventListener('change', async (e) => {
      const inp = e.target;
      if (inp.type !== 'file') return;
      const file = inp.files && inp.files[0];
      if (!file) return;
      try {
        const url = await uploadFile(file);
        if (inp.dataset.pmUpload === 'hero') {
          form.elements.image_url.value = url;
          heroPrev.hidden = false;
          heroPrev.style.backgroundImage = `url('${url}')`;
        } else if (inp.dataset.pmUpload === 'gallery') {
          images.push({ url, alt: file.name, primary: images.length === 0 });
          renderGallery();
        }
        inp.value = '';
      } catch (err) { alert('Gabim ngarkimi: ' + err.message); }
    });

    galleryAddBtn.addEventListener('click', () => {
      const url = (galleryUrlInput.value || '').trim();
      if (!url) return;
      images.push({ url, alt: '', primary: images.length === 0 });
      galleryUrlInput.value = '';
      renderGallery();
    });

    galleryEl.addEventListener('click', (e) => {
      const item = e.target.closest('.pm-gimg');
      if (!item) return;
      const i = +item.dataset.i;
      if (e.target.matches('[data-pm-gx]')) {
        images.splice(i, 1);
        if (!images.some(g => g.primary) && images[0]) images[0].primary = true;
        renderGallery();
      } else if (e.target.matches('[data-pm-gp]')) {
        images = images.map((g, idx) => Object.assign({}, g, { primary: idx === i }));
        renderGallery();
      }
    });

    /* ── Hero URL preview live ──────────────────────────────── */
    form.elements.image_url.addEventListener('input', (e) => {
      const v = e.target.value.trim();
      if (v) { heroPrev.hidden = false; heroPrev.style.backgroundImage = `url('${v}')`; }
      else   { heroPrev.hidden = true; }
    });

    /* ── Close handlers ─────────────────────────────────────── */
    modal.querySelectorAll('[data-pm-close]').forEach(el => el.addEventListener('click', close));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !modal.hidden) close(); });

    /* ── Submit ─────────────────────────────────────────────── */
    submitBtn.addEventListener('click', async () => {
      errorsBox.hidden = true; errorsBox.innerHTML = '';
      form.querySelectorAll('.pm-field').forEach(f => f.classList.remove('error'));

      const fd   = new FormData(form);
      const body = {};
      const errs = [];

      function require(name, label) {
        const v = (fd.get(name) || '').toString().trim();
        if (!v) {
          errs.push(label + ' është i detyrueshëm.');
          const fld = form.elements[name].closest('.pm-field');
          if (fld) fld.classList.add('error');
        }
        return v;
      }

      body.slug        = require('slug',        'Slug');
      body.category    = require('category',    'Kategoria');
      body.name        = require('name',        'Emri');
      const priceRaw   = require('price_cents', 'Çmimi në cents');
      body.icon        = require('icon',        'Ikona');
      if (priceRaw && (!/^\d+$/.test(priceRaw) || +priceRaw < 0)) {
        errs.push('Çmimi duhet të jetë numër i plotë jo-negativ (cents).');
        form.elements.price_cents.closest('.pm-field').classList.add('error');
      }
      if (body.slug && !/^[a-z0-9-]{2,80}$/.test(body.slug)) {
        errs.push('Slug duhet të përmbajë vetëm a-z, 0-9 dhe -.');
        form.elements.slug.closest('.pm-field').classList.add('error');
      }

      body.price_cents   = +priceRaw || 0;
      body.description   = (fd.get('description')   || '').toString().trim();
      body.price_unit    = (fd.get('price_unit')    || '').toString().trim() || null;
      body.price_label   = (fd.get('price_label')   || '').toString().trim() || 'Çmimi';
      body.pvis_variant  = (fd.get('pvis_variant')  || '').toString().trim() || null;
      body.image_url     = (fd.get('image_url')     || '').toString().trim() || null;
      body.badge_text    = (fd.get('badge_text')    || '').toString().trim() || null;
      body.badge_variant = (fd.get('badge_variant') || '').toString().trim() || null;
      body.special_offer = (fd.get('special_offer') || '').toString().trim() || null;
      const stockRaw     = (fd.get('stock')         || '').toString().trim();
      body.stock         = stockRaw === '' ? null : +stockRaw;
      body.sort_order    = +(fd.get('sort_order') || 0);
      body.featured      = form.elements.featured.checked;
      body.active        = form.elements.active.checked;
      body.images        = images;

      try { body.specs   = JSON.parse(form.elements.specs.value   || '[]'); }
      catch { errs.push('Specs: JSON i pavlefshëm.'); form.elements.specs.closest('.pm-field').classList.add('error'); }
      try { body.actions = JSON.parse(form.elements.actions.value || '[]'); }
      catch { errs.push('Actions: JSON i pavlefshëm.'); form.elements.actions.closest('.pm-field').classList.add('error'); }
      if (Array.isArray(body.actions) && body.actions.length === 0) {
        body.actions = [{ label: 'Bli Tani', variant: 'primary', href: '#contact' }];
      }

      if (errs.length) { showErrors(errs); return; }

      submitBtn.disabled = true;
      const oldLabel = submitBtn.textContent;
      submitBtn.textContent = 'Duke ruajtur…';
      try {
        if (editingId) {
          await api('PATCH', '/api/admin/products/' + editingId, body);
        } else {
          await api('POST',  '/api/admin/products', body);
        }
        close();
        if (window.SUNOVA_productsRender) await window.SUNOVA_productsRender();
      } catch (err) {
        showErrors([err.message]);
        submitBtn.disabled = false;
        submitBtn.textContent = oldLabel;
      }
    });

    return { openForCreate, openForEdit };
  }

  async function initProducts() {
    const tbody  = document.getElementById('adm-products-body');
    const addBtn = document.getElementById('adm-add-product');
    if (!tbody) return;

    let CACHE = [];

    const priceFmt = (cents, currency) =>
      (currency === 'EUR' ? '€' : (currency + ' ')) + (cents / 100).toLocaleString('en-US');
    const imgSrc = (p) => {
      if (p.image_url) return p.image_url;
      const g = Array.isArray(p.images) ? p.images : [];
      return ((g.find(i => i && i.primary) || g[0]) || {}).url || '';
    };
    const stockBadge = (s) => {
      if (s === null || s === undefined) return '<span class="stock-badge none">pa ndjekje</span>';
      if (s === 0)                        return '<span class="stock-badge zero">0</span>';
      if (s < 5)                          return '<span class="stock-badge low">' + s + '</span>';
      return '<span class="stock-badge">' + s + '</span>';
    };

    function rowHtml(p) {
      const src = imgSrc(p);
      const thumb = src
        ? `<span class="adm-thumb" style="background-image:url('${esc(src)}')"></span>`
        : `<span class="adm-thumb empty"></span>`;
      const badge = p.badge_text
        ? `<span class="pill ${esc(p.badge_variant || 'pending')}">${esc(p.badge_text)}</span>`
        : `<span class="muted">—</span>`;

      return `
        <tr data-id="${p.id}" class="${p.active ? '' : 'inactive'}">
          <td>${thumb}</td>
          <td>
            <strong>${esc(p.name)}</strong>${p.featured ? ' <span class="pill approved">★</span>' : ''}
            <div class="muted" style="font-size:11px;margin-top:2px"><code>${esc(p.slug)}</code></div>
          </td>
          <td class="muted hide-sm">${esc(p.category)}</td>
          <td>${priceFmt(p.price_cents, p.price_currency)}${p.price_unit ? '<div class="muted" style="font-size:11px">' + esc(p.price_unit) + '</div>' : ''}</td>
          <td>${stockBadge(p.stock)}</td>
          <td>${badge}</td>
          <td>
            <button class="toggle" aria-pressed="${p.active ? 'true' : 'false'}" data-act="toggle-active" title="${p.active ? 'Çaktivizo' : 'Aktivizo'}"></button>
          </td>
          <td class="actions">
            <button class="btn ghost sm" data-act="edit">Edito</button>
            <button class="btn danger sm" data-act="delete">×</button>
          </td>
        </tr>`;
    }

    function groupRows(products) {
      const active   = products.filter(p =>  p.active);
      const inactive = products.filter(p => !p.active);
      const out = [];
      if (active.length)   { out.push(`<tr class="adm-group-head"><td colspan="8">Aktiv (${active.length})</td></tr>`);   out.push(active.map(rowHtml).join('')); }
      if (inactive.length) { out.push(`<tr class="adm-group-head"><td colspan="8">Inaktiv (${inactive.length})</td></tr>`); out.push(inactive.map(rowHtml).join('')); }
      return out.join('');
    }

    async function render() {
      try {
        const { products } = await api('GET', '/api/admin/products');
        CACHE = products;
        tbody.innerHTML = products.length ? groupRows(products)
          : '<tr><td colspan="8" class="adm-empty">Asnjë produkt. Klikoni "+ Shto produkt".</td></tr>';
      } catch (e) {
        tbody.innerHTML = '<tr><td colspan="8" class="adm-empty">Gabim: ' + esc(e.message) + '</td></tr>';
      }
    }
    window.SUNOVA_productsRender = render;   // so the modal can refresh after save

    const modalHelpers = await initProductsModal();

    // Row buttons → toggle / delete / open modal
    tbody.addEventListener('click', async (e) => {
      const btn = e.target.closest('button');
      if (!btn) return;
      const tr = btn.closest('tr[data-id]');
      const id = tr && tr.dataset.id;
      if (!id) return;

      try {
        if (btn.dataset.act === 'edit') {
          const p = CACHE.find(x => +x.id === +id);
          if (p && modalHelpers) modalHelpers.openForEdit(p);
          return;
        }
        if (btn.dataset.act === 'toggle-active') {
          const next = btn.getAttribute('aria-pressed') !== 'true';
          btn.setAttribute('aria-pressed', String(next));
          await api('PATCH', '/api/admin/products/' + id, { active: next });
          await render();
          return;
        }
        if (btn.dataset.act === 'delete') {
          if (!confirm('Fshi këtë produkt? Veprim i pakthyeshëm.')) return;
          await api('DELETE', '/api/admin/products/' + id);
          await render();
          return;
        }
      } catch (err) { alert('Gabim: ' + err.message); }
    });

    // + Shto produkt → open modal in create mode
    if (addBtn && modalHelpers) {
      addBtn.addEventListener('click', () => modalHelpers.openForCreate());
    }

    render();
  }

  // Auto-dispatch based on body data attribute
  document.addEventListener('DOMContentLoaded', () => {
    const page = document.body.dataset.admPage;
    if (page === 'dashboard') initDashboard();
    if (page === 'leads')     initLeads();
    if (page === 'reviews')   initReviews();
    if (page === 'products')  initProducts();
  });
})();
