/* ═══════════════════════════════════════════════════════════════
   FORM HANDLER
   - Rate limiting (15s cooldown, 5 submissions per hour) via
     localStorage
   - Local persistence into IndexedDB (`sunova-leads.submissions`)
     so leads survive page reload until a real backend is wired.
     NOTE: this is client-side only. See toDO.md → Tier 1 for the
     real backend wiring (Formspree / Netlify / custom endpoint).
   - Wired in HTML via onsubmit="sf(event)" on the contact form
═══════════════════════════════════════════════════════════════ */
(function () {
  const COOLDOWN_MS    = 15 * 1000;        // 15 seconds between submits
  const HOURLY_LIMIT   = 5;                // max submits per rolling hour
  const HOURLY_WINDOW  = 60 * 60 * 1000;
  const RATE_KEY       = 'sunova_rate_2026';
  const DB_NAME        = 'sunova-leads';
  const STORE_NAME     = 'submissions';

  /* ── Rate limiter (localStorage) ─────────────────────────── */
  function getRateState() {
    try   { return JSON.parse(localStorage.getItem(RATE_KEY) || '{}'); }
    catch { return {}; }
  }
  function setRateState(s) {
    try { localStorage.setItem(RATE_KEY, JSON.stringify(s)); } catch (_) {}
  }
  function checkRateLimit() {
    const now    = Date.now();
    const state  = getRateState();
    const recent = (state.times || []).filter(function (t) { return now - t < HOURLY_WINDOW; });

    if (state.last && now - state.last < COOLDOWN_MS) {
      return { ok: false, retryIn: Math.ceil((COOLDOWN_MS - (now - state.last)) / 1000), unit: 's' };
    }
    if (recent.length >= HOURLY_LIMIT) {
      const oldest = recent[0];
      return { ok: false, retryIn: Math.ceil((HOURLY_WINDOW - (now - oldest)) / 60000), unit: 'min' };
    }
    return { ok: true };
  }
  function recordSubmit() {
    const now    = Date.now();
    const state  = getRateState();
    const recent = (state.times || []).filter(function (t) { return now - t < HOURLY_WINDOW; });
    recent.push(now);
    setRateState({ last: now, times: recent });
  }

  /* ── IndexedDB ───────────────────────────────────────────── */
  function openDB() {
    return new Promise(function (resolve, reject) {
      if (!('indexedDB' in window)) { reject(new Error('no-idb')); return; }
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = function () {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, { keyPath: 'id', autoIncrement: true });
        }
      };
      req.onsuccess = function () { resolve(req.result); };
      req.onerror   = function () { reject(req.error); };
    });
  }
  function saveSubmission(payload) {
    return openDB().then(function (db) {
      return new Promise(function (resolve, reject) {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).add({
          createdAt: new Date().toISOString(),
          synced:    false,
          payload:   payload
        });
        tx.oncomplete = function () { resolve(); };
        tx.onerror    = function () { reject(tx.error); };
      });
    }).catch(function (err) {
      console.warn('[sunova] IndexedDB save failed:', err && err.message);
    });
  }

  /* ── Collect form data with friendly keys ───────────────── */
  function collectPayload(form) {
    const out = {};
    form.querySelectorAll('input, select, textarea').forEach(function (field, i) {
      const label = (field.previousElementSibling && field.previousElementSibling.tagName === 'LABEL')
        ? field.previousElementSibling.textContent.trim()
        : (field.name || field.placeholder || ('field_' + i));
      out[label] = field.value;
    });
    out._page = location.href;
    out._ua   = navigator.userAgent;
    return out;
  }

  /* ── UI helpers ─────────────────────────────────────────── */
  function flash(btn, text, bg, color) {
    btn.textContent       = text;
    btn.style.background  = bg   || '';
    btn.style.color       = color || '';
  }
  function restore(btn, originalHTML) {
    btn.innerHTML        = originalHTML;
    btn.style.background = '';
    btn.style.color      = '';
  }

  /* ── Map our friendly-label payload to the API schema ────── */
  function shapeForApi(form) {
    const get = (sel) => {
      const el = form.querySelector(sel);
      return el ? el.value.trim() : '';
    };
    return {
      name:    get('input[type="text"]')   || get('[name="name"]'),
      phone:   get('input[type="tel"]')    || get('[name="phone"]'),
      email:   get('input[type="email"]')  || get('[name="email"]'),
      product: (form.querySelector('select') || {}).value || '',
      message: (form.querySelector('textarea') || {}).value || ''
    };
  }

  /* ── POST to /api/leads, fall back to local IndexedDB ────── */
  async function sendToBackend(apiPayload, localPayload) {
    try {
      const r = await fetch('/api/leads', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify(apiPayload)
      });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      // Backend accepted — record locally too for audit, marked synced.
      saveSubmission(Object.assign({ synced: true }, localPayload));
      return { ok: true };
    } catch (err) {
      // Offline / API down — queue locally.
      saveSubmission(Object.assign({ synced: false, error: err.message }, localPayload));
      return { ok: false, error: err.message };
    }
  }

  /* ── Submit handler (exposed as window.sf) ──────────────── */
  window.sf = function (e) {
    e.preventDefault();
    const form        = e.target;
    const btn         = form.querySelector('.bsub');
    if (!btn) return;
    const originalHTML = btn.innerHTML;

    // 1) Rate limit
    const rl = checkRateLimit();
    if (!rl.ok) {
      const msg = rl.unit === 'min'
        ? 'Ju lutemi provoni pas ' + rl.retryIn + ' min'
        : 'Ju lutemi provoni pas ' + rl.retryIn + ' s';
      flash(btn, msg, '#dc2626', '#fff');
      setTimeout(function () { restore(btn, originalHTML); }, 3500);
      return;
    }
    recordSubmit();

    // 2) Send (API first, IndexedDB as audit/fallback)
    flash(btn, 'Duke dërguar...', '');
    sendToBackend(shapeForApi(form), collectPayload(form)).then(function (result) {
      if (result.ok) {
        flash(btn, '✓ Kërkesa u dërgua. Do t’ju kontaktojmë së shpejti.',
              'linear-gradient(135deg, #16a34a, #15803d)', '#fff');
      } else {
        flash(btn, '✓ Kërkesa u ruajt. Do ta dërgojmë sapo të rikthehet lidhja.',
              'linear-gradient(135deg, #f59e0b, #d97706)', '#fff');
      }
      setTimeout(function () {
        restore(btn, originalHTML);
        form.reset();
      }, 4000);
    });
  };

  /* ── Dev helper — call SUNOVA.exportLeads() in console ─── */
  window.SUNOVA = window.SUNOVA || {};
  window.SUNOVA.exportLeads = function () {
    return openDB().then(function (db) {
      return new Promise(function (resolve, reject) {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const req = tx.objectStore(STORE_NAME).getAll();
        req.onsuccess = function () { resolve(req.result); };
        req.onerror   = function () { reject(req.error); };
      });
    });
  };
  window.SUNOVA.clearLeads = function () {
    return openDB().then(function (db) {
      return new Promise(function (resolve, reject) {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).clear();
        tx.oncomplete = function () { resolve(true); };
        tx.onerror    = function () { reject(tx.error); };
      });
    });
  };
})();
