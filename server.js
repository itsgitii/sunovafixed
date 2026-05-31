#!/usr/bin/env node
/* ═══════════════════════════════════════════════════════════════
   SUNOVA — tiny static dev server with clean URLs.
   No npm dependencies. Just: node server.js  (or npm start)

   Clean routes:
     /            →  index.html
     /products    →  products.html
     /admin       →  admin/index.html         (when admin exists)
     /admin/*     →  admin/*.html             (when admin exists)

   Everything else is served as a static file from the project root
   (css/, js/, assets/, data/, etc.). Missing files render 404.html.

   Env:
     PORT=4000 node server.js   (default 3000)
═══════════════════════════════════════════════════════════════ */
const http = require('http');
const fs   = require('fs');
const path = require('path');
const security = require('./security');   // fingerprint rate-limit + WAF + auto-ban

// Optional DB pool — only loaded if `npm install` has been run and
// db.js can connect. Server still works as plain static if DB is down.
let db = null;
try { db = require('./db'); }
catch (err) { console.log('  [db] not available — /api/* routes disabled (' + err.code + ')'); }

const PORT = process.env.PORT || 3000;
const ROOT = __dirname;

/* ── MIME types ─────────────────────────────────────────────── */
const MIME = {
  '.html':         'text/html; charset=utf-8',
  '.css':          'text/css; charset=utf-8',
  '.js':           'application/javascript; charset=utf-8',
  '.mjs':          'application/javascript; charset=utf-8',
  '.json':         'application/json; charset=utf-8',
  '.svg':          'image/svg+xml',
  '.png':          'image/png',
  '.jpg':          'image/jpeg',
  '.jpeg':         'image/jpeg',
  '.webp':         'image/webp',
  '.gif':          'image/gif',
  '.ico':          'image/x-icon',
  '.woff':         'font/woff',
  '.woff2':        'font/woff2',
  '.ttf':          'font/ttf',
  '.xml':          'application/xml; charset=utf-8',
  '.webmanifest':  'application/manifest+json',
  '.txt':          'text/plain; charset=utf-8',
  '.pdf':          'application/pdf'
};

/* ── Clean URL → file map ───────────────────────────────────
   Sub-pages live in pages/, the homepage stays at the root. */
const ROUTES = {
  '/':         'index.html',
  '/products': 'pages/products.html',
  '/admin':    'pages/admin/index.html'
};
const PAGES_DIR = 'pages';

/* ── Helpers ────────────────────────────────────────────────── */
function safeJoin(reqPath) {
  // Decode, strip query, normalize, block ../ traversal.
  const decoded    = decodeURIComponent(reqPath.split('?')[0]);
  const normalized = path.normalize(decoded).replace(/^([./\\])+/, '');
  return path.join(ROOT, normalized);
}

function mimeFor(filePath) {
  return MIME[path.extname(filePath).toLowerCase()] || 'application/octet-stream';
}

function send404(res, done) {
  const candidates = [
    path.join(ROOT, PAGES_DIR, '404.html'),
    path.join(ROOT, '404.html')
  ];
  (function tryNext(i) {
    if (i >= candidates.length) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('404 Not Found', () => done && done(404));
    }
    fs.readFile(candidates[i], (err, body) => {
      if (err) return tryNext(i + 1);
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(body, () => done && done(404));
    });
  })(0);
}

function serveFile(res, filePath, done) {
  fs.readFile(filePath, (err, data) => {
    if (err) return send404(res, done);
    const ext = path.extname(filePath).toLowerCase();
    const cache = (ext === '.html' || ext === '.json')
      ? 'no-cache'
      : 'public, max-age=3600';
    res.writeHead(200, {
      'Content-Type':  mimeFor(filePath),
      'Cache-Control': cache,
      'X-Content-Type-Options': 'nosniff'
    });
    res.end(data, () => done && done(200));
  });
}

function log(req, status, ms) {
  const ts    = new Date().toISOString().slice(11, 19);
  const color = status >= 500 ? '\x1b[31m'     // red
              : status >= 400 ? '\x1b[33m'     // yellow
              : status >= 300 ? '\x1b[36m'     // cyan
                              : '\x1b[32m';    // green
  const reset = '\x1b[0m';
  console.log(`[${ts}] ${color}${status}${reset} ${req.method.padEnd(4)} ${req.url}  ${ms}ms`);
}

/* ── API ─────────────────────────────────────────────────────
   GET /api/products → MySQL → JSON shaped for products.js
═════════════════════════════════════════════════════════════ */
async function apiGetProducts(res, done) {
  if (!db) {
    res.writeHead(503, { 'Content-Type': 'application/json; charset=utf-8' });
    return res.end(JSON.stringify({ error: 'db unavailable' }), () => done(503));
  }
  try {
    const [rows] = await db.query(
      'SELECT slug, category, name, description, icon, image_url, ' +
        'price_cents, price_currency, price_unit, price_label, ' +
        'badge_text, badge_variant, featured, special_offer, pvis_variant, ' +
        'specs, actions ' +
      'FROM products WHERE active = 1 ORDER BY featured DESC, sort_order ASC'
    );
    const products = rows.map(r => ({
      id:           r.slug,
      category:     r.category,
      name:         r.name,
      description:  r.description,
      icon:         r.icon,
      image:        r.image_url,
      price:        (r.price_currency === 'EUR' ? '€' : r.price_currency + ' ') +
                    (r.price_cents / 100).toLocaleString('en-US'),
      priceUnit:    r.price_unit,
      priceLabel:   r.price_label,
      badge:        r.badge_text ? { text: r.badge_text, variant: r.badge_variant } : null,
      featured:     !!r.featured,
      specialOffer: r.special_offer,
      pvisVariant:  r.pvis_variant,
      specs:        r.specs,
      actions:      r.actions
    }));
    res.writeHead(200, {
      'Content-Type':  'application/json; charset=utf-8',
      'Cache-Control': 'no-cache'
    });
    res.end(JSON.stringify({ products }), () => done(200));
  } catch (err) {
    console.error('  [api/products] ' + err.message);
    res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ error: err.message }), () => done(500));
  }
}

/* ═══════════════════════════════════════════════════════════════
   SECURITY + I/O HELPERS
═══════════════════════════════════════════════════════════════ */
const crypto = require('crypto');

const ADMIN_USER     = process.env.ADMIN_USER     || '';
const ADMIN_PASS     = process.env.ADMIN_PASSWORD || '';
const SESSION_SECRET = process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');
const SESSION_TTL_MS = 10 * 60 * 1000;             // time we are inactive

if (!ADMIN_PASS) console.warn('  [auth] ⚠ ADMIN_PASSWORD not set in .env — /admin is locked.');
if (!process.env.SESSION_SECRET) console.warn('  [auth] ⚠ SESSION_SECRET not set — sessions invalidate on restart.');


// ORGITO GITI start from here if you wanna check any security parameters
/* ── JSON body (64 KB max) ──────────────────────────────────── */
function readJson(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => {
      body += chunk;
      if (body.length > 64 * 1024) { reject(new Error('payload too large')); req.destroy(); }
    });
    req.on('end', () => {
      if (!body) return resolve({});
      try { resolve(JSON.parse(body)); } catch { reject(new Error('invalid JSON')); }
    });
    req.on('error', reject);
  });
}
function sendJson(res, status, payload, done) {
  res.writeHead(status, {
    'Content-Type':  'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  });
  res.end(JSON.stringify(payload), () => done(status));
}

/* ── Security headers — applied on every response ──────────── */
function applyBaseHeaders(res) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options',        'DENY');
  res.setHeader('Referrer-Policy',        'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy',     'camera=(), microphone=(), geolocation=(), payment=()');
  // HSTS is only meaningful behind HTTPS — the reverse proxy adds it in prod.
}

/* ── Cookies + HMAC-signed sessions ─────────────────────────── */
function parseCookies(req) {
  const out = {};
  (req.headers.cookie || '').split(/;\s*/).forEach(p => {
    const i = p.indexOf('=');
    if (i > 0) out[p.slice(0, i)] = decodeURIComponent(p.slice(i + 1));
  });
  return out;
}
function timingSafeStr(a, b) {
  const ba = Buffer.from(a || ''), bb = Buffer.from(b || '');
  if (ba.length !== bb.length) return false;
  return crypto.timingSafeEqual(ba, bb);
}
function makeSession(user) {
  const exp     = Date.now() + SESSION_TTL_MS;
  const payload = `${user}|${exp}`;
  const sig     = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('hex');
  return Buffer.from(payload).toString('base64url') + '.' + sig;
}
function verifySession(cookie) {
  if (!cookie) return null;
  const i = cookie.lastIndexOf('.');
  if (i <= 0) return null;
  const b64 = cookie.slice(0, i), sig = cookie.slice(i + 1);
  let payload;
  try { payload = Buffer.from(b64, 'base64url').toString('utf8'); } catch { return null; }
  const expected = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('hex');
  if (!timingSafeStr(sig, expected)) return null;
  const [user, expStr] = payload.split('|');
  const exp = +expStr;
  if (!exp || Date.now() > exp) return null;
  return { user, exp };
}
function setSessionCookie(res, cookieValue, opts) {
  if (opts && opts.clear) {
    return res.setHeader('Set-Cookie', 'sunova_sid=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0');
  }
  const parts = [
    'sunova_sid=' + encodeURIComponent(cookieValue),
    'Path=/',
    'HttpOnly',
    'SameSite=Strict',
    'Max-Age=' + Math.floor(SESSION_TTL_MS / 1000)
  ];
  // Mark Secure only when we're sure we're behind HTTPS (header set by reverse proxy)
  // Browsers ignore Secure cookies over plain http://localhost during dev anyway.
  res.setHeader('Set-Cookie', parts.join('; '));
}

/* ── Login brute-force throttle (per IP, in-memory) ─────────── */
const loginAttempts = new Map();
const LOGIN_MAX     = 5;
const LOGIN_LOCK_MS = 15 * 60 * 1000;
function loginLockoutCheck(ip) {
  const rec = loginAttempts.get(ip);
  if (rec && rec.lockUntil && rec.lockUntil > Date.now()) {
    return Math.ceil((rec.lockUntil - Date.now()) / 1000);
  }
  return 0;
}
function loginAttemptFail(ip) {
  const rec = loginAttempts.get(ip) || { count: 0 };
  rec.count++;
  if (rec.count >= LOGIN_MAX) rec.lockUntil = Date.now() + LOGIN_LOCK_MS;
  loginAttempts.set(ip, rec);
}
function loginAttemptOk(ip) { loginAttempts.delete(ip); }

/* ── Lead rate limit per IP (server-side, 5/hour) ──────────── */
const leadHits     = new Map();
const LEAD_WINDOW  = 60 * 60 * 1000;
const LEAD_MAX_IP  = 5;
function leadRateCheck(ip) {
  const now = Date.now();
  const arr = (leadHits.get(ip) || []).filter(t => now - t < LEAD_WINDOW);
  leadHits.set(ip, arr);
  if (arr.length >= LEAD_MAX_IP) {
    return { ok: false, retryMin: Math.ceil((LEAD_WINDOW - (now - arr[0])) / 60000) };
  }
  return { ok: true };
}
function leadRateRecord(ip) {
  const arr = leadHits.get(ip) || [];
  arr.push(Date.now());
  leadHits.set(ip, arr);
}

/* ── CSRF defense: Origin/Referer must match Host on state changes ── */
const STATE_METHODS = new Set(['POST', 'PUT', 'PATCH', 'DELETE']);
function sameOrigin(req) {
  const o = req.headers.origin || req.headers.referer || '';
  if (!o) return true;                     // permit curl / API tools with no Origin
  try { return new URL(o).host === req.headers.host; } catch { return false; }
}

/* ── Misc ───────────────────────────────────────────────────── */
function ipOf(req) {
  return ((req.headers['x-forwarded-for'] || '').toString().split(',')[0].trim() ||
          req.socket.remoteAddress || '').slice(0, 45);
}

/* ── Input validation ───────────────────────────────────────── */
const RE_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const RE_PHONE = /^[+0-9 ()\-]{6,40}$/;

/* ── Audit log (best-effort) ────────────────────────────────── */
async function audit(action, actor, ip, ua, targetType, targetId, metadata) {
  if (!db) return;
  try {
    await db.query(
      'INSERT INTO audit_log (actor, action, target_type, target_id, metadata, ip_address, user_agent) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [actor, action, targetType || null, targetId || null, metadata ? JSON.stringify(metadata) : null, ip, (ua || '').slice(0, 255)]
    );
  } catch (e) { console.error('  [audit] ' + e.message); }
}

/* ═══════════════════════════════════════════════════════════════
   PUBLIC API
═══════════════════════════════════════════════════════════════ */
async function apiPostLead(req, res, done) {
  if (!db) return sendJson(res, 503, { error: 'db unavailable' }, done);
  const ip = ipOf(req), ua = req.headers['user-agent'] || '';

  const rate = leadRateCheck(ip);
  if (!rate.ok) {
    await audit('lead.rate_limited', 'public', ip, ua);
    return sendJson(res, 429, { error: 'Keni dërguar shumë kërkesa. Ju lutemi provoni përsëri pas ' + rate.retryMin + ' minutash.' }, done);
  }
  try {
    const body    = await readJson(req);
    const name    = (body.name    || '').trim().slice(0, 120);
    const phone   = (body.phone   || '').trim().slice(0, 40);
    const email   = (body.email   || '').trim().slice(0, 160);
    const product = (body.product || '').trim().slice(0, 160) || null;
    const message = (body.message || '').trim().slice(0, 2000) || null;

    if (!name)                                     return sendJson(res, 400, { error: 'name required' }, done);
    if (!phone && !email)                          return sendJson(res, 400, { error: 'phone or email required' }, done);
    if (email && !RE_EMAIL.test(email))            return sendJson(res, 400, { error: 'invalid email format' }, done);
    if (phone && !RE_PHONE.test(phone))            return sendJson(res, 400, { error: 'invalid phone format' }, done);

    const [result] = await db.query(
      'INSERT INTO leads (name, phone, email, product, message, ip_address, user_agent) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [name, phone || null, email || null, product, message, ip, ua.slice(0, 255)]
    );
    leadRateRecord(ip);
    await audit('lead.create', 'public', ip, ua, 'lead', result.insertId);
    sendJson(res, 201, { ok: true, id: result.insertId }, done);
  } catch (err) {
    console.error('  [api/leads] ' + err.message);
    sendJson(res, 400, { error: err.message }, done);
  }
}

async function apiGetProductBySlug(res, done, slug) {
  if (!db) return sendJson(res, 503, { error: 'db unavailable' }, done);
  try {
    const [rows] = await db.query(
      'SELECT slug, category, name, description, icon, image_url, images, ' +
        'price_cents, price_currency, price_unit, price_label, ' +
        'badge_text, badge_variant, featured, special_offer, pvis_variant, ' +
        'stock, specs, actions ' +
      'FROM products WHERE slug = ? AND active = 1 LIMIT 1',
      [slug]
    );
    if (!rows.length) return sendJson(res, 404, { error: 'not found' }, done);
    const r = rows[0];
    const product = {
      id:           r.slug,
      slug:         r.slug,
      category:     r.category,
      name:         r.name,
      description:  r.description,
      icon:         r.icon,
      image:        r.image_url,
      images:       Array.isArray(r.images) ? r.images : [],
      price:        (r.price_currency === 'EUR' ? '€' : r.price_currency + ' ') +
                    (r.price_cents / 100).toLocaleString('en-US'),
      priceCents:   r.price_cents,
      priceUnit:    r.price_unit,
      priceLabel:   r.price_label,
      badge:        r.badge_text ? { text: r.badge_text, variant: r.badge_variant } : null,
      featured:     !!r.featured,
      specialOffer: r.special_offer,
      pvisVariant:  r.pvis_variant,
      stock:        r.stock,
      specs:        r.specs,
      actions:      r.actions
    };
    sendJson(res, 200, { product }, done);
  } catch (err) {
    sendJson(res, 500, { error: err.message }, done);
  }
}

async function apiGetReviews(res, done) {
  if (!db) return sendJson(res, 503, { error: 'db unavailable' }, done);
  try {
    const [rows] = await db.query(
      'SELECT id, customer_name AS name, customer_role AS role, text, stars ' +
      'FROM reviews WHERE approved = 1 ORDER BY sort_order ASC, id ASC'
    );
    sendJson(res, 200, { reviews: rows }, done);
  } catch (err) {
    sendJson(res, 500, { error: err.message }, done);
  }
}

/* ═══════════════════════════════════════════════════════════════
   AUTH — cookie-session login / logout
═══════════════════════════════════════════════════════════════ */

// Texts come from the shared i18n dictionary (js/i18n/dictionary.js).
// The page ships in Albanian (default) but every label carries a
// data-i18n key, and lang-switcher.js re-translates client-side into
// any of the 7 languages. Error messages are passed as i18n KEYS, never
// raw strings, so they translate too.
function serveLoginPage(res, done, errorKey) {
  const html = `<!doctype html><html lang="sq"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>Login · SUNOVA Admin</title>
<link rel="icon" type="image/svg+xml" href="/assets/favicon.svg">
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@700;800&family=Inter:wght@400;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/css/base.css"><link rel="stylesheet" href="/css/admin.css">
<style>
 body.login{background:linear-gradient(160deg,#0D1526,#243050);min-height:100vh;display:flex;align-items:center;justify-content:center}
 .login-card{background:#fff;border-radius:12px;padding:32px;width:min(380px,92vw);box-shadow:0 28px 64px rgba(0,0,0,.35)}
 .login-card h1{font-family:'Plus Jakarta Sans',sans-serif;font-size:22px;font-weight:800;color:var(--navy);margin-bottom:4px;letter-spacing:-.4px}
 .login-card .sub{color:var(--muted);font-size:13px;margin-bottom:22px}
 .login-card label{display:block;font-size:11px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;color:var(--text2);margin:14px 0 5px}
 .login-card input{width:100%;padding:11px 13px;border:1px solid #D4D9E2;border-radius:6px;font:14px 'Inter',sans-serif}
 .login-card input:focus{outline:none;border-color:var(--gold);box-shadow:0 0 0 3px rgba(201,168,76,.15)}
 .login-card button{margin-top:18px;width:100%;padding:12px;background:var(--navy);color:#fff;border:none;border-radius:6px;font:700 14px 'Inter',sans-serif;cursor:pointer;transition:background .2s}
 .login-card button:hover{background:var(--navy2)}
 .login-err{color:#991B1B;background:#FEE2E2;padding:9px 12px;border-radius:6px;font-size:13px;margin-top:14px}
 .login-brand{font-family:'Plus Jakarta Sans',sans-serif;font-weight:800;letter-spacing:3px;font-size:11px;color:var(--gold);margin-bottom:18px}
</style></head><body class="login">
<form class="login-card" method="post" action="/admin/login">
 <div class="login-brand" data-i18n="login.brand">SUNOVA · ADMIN</div>
 <h1 data-i18n="login.title">Hyrje</h1>
 <p class="sub" data-i18n="login.sub">Vetëm për stafin e autorizuar.</p>
 <label data-i18n="login.user">Përdoruesi</label>
 <input name="user" autocomplete="username" required autofocus>
 <label data-i18n="login.pass">Fjalëkalimi</label>
 <input name="pass" type="password" autocomplete="current-password" required>
 <button type="submit" data-i18n="login.submit">Hyr</button>
 ${errorKey ? '<div class="login-err" data-i18n="' + errorKey + '"></div>' : ''}
</form>
<script src="/js/i18n/dictionary.js"></script>
<script>
/* Apply the saved language to this server-rendered page (no nav here,
   so lang-switcher.js has nothing to bind to — we translate inline). */
(function(){
  var lang='sq';
  try{var s=localStorage.getItem('sunova-lang');if(s&&window.I18N&&window.I18N[s])lang=s;}catch(e){}
  var t=window.I18N&&window.I18N[lang];if(!t)return;
  document.documentElement.setAttribute('lang',lang);
  document.documentElement.setAttribute('dir',lang==='ar'?'rtl':'ltr');
  document.querySelectorAll('[data-i18n]').forEach(function(el){
    var v=t[el.getAttribute('data-i18n')];
    if(v===undefined)return;
    if(v.indexOf('<')!==-1)el.innerHTML=v;else el.textContent=v;
  });
})();
</script>
</body></html>`;
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(html, () => done(200));
}

async function handleLoginPost(req, res, done) {
  const ip = ipOf(req), ua = req.headers['user-agent'] || '';

  const lockSec = loginLockoutCheck(ip);
  if (lockSec > 0) {
    await audit('login.locked', 'public', ip, ua, null, null, { retryAfterSec: lockSec });
    return serveLoginPage(res, done, 'login.err.locked');
  }

  let body = '';
  for await (const chunk of req) {
    body += chunk;
    if (body.length > 4 * 1024) { req.destroy(); return; }
  }
  const params = new URLSearchParams(body);
  const user = (params.get('user') || '').trim();
  const pass =  params.get('pass') || '';

  if (!ADMIN_PASS) {
    await audit('login.misconfigured', 'public', ip, ua);
    return serveLoginPage(res, done, 'login.err.config');
  }
  const ok = timingSafeStr(user, ADMIN_USER) & timingSafeStr(pass, ADMIN_PASS);
  // bitwise AND so both comparisons run even if first fails (timing protection)
  if (!ok) {
    loginAttemptFail(ip);
    await audit('login.fail', 'public', ip, ua, null, null, { user });
    return serveLoginPage(res, done, 'login.err.credentials');
  }
  loginAttemptOk(ip);
  setSessionCookie(res, makeSession(user));
  await audit('login.success', user, ip, ua);
  res.writeHead(303, { Location: '/admin' });
  res.end(() => done(303));
}

async function handleLogout(req, res, done) {
  const session = verifySession(parseCookies(req).sunova_sid);
  setSessionCookie(res, '', { clear: true });
  await audit('logout', session ? session.user : 'public', ipOf(req), req.headers['user-agent'] || '');
  res.writeHead(303, { Location: '/admin/login' });
  res.end(() => done(303));
}

/* ═══════════════════════════════════════════════════════════════
   ADMIN API — session-protected, audited
═══════════════════════════════════════════════════════════════ */
async function adminListLeads(res, done) {
  const [rows] = await db.query(
    'SELECT id, name, phone, email, product, message, status, notes, source, ' +
    '       ip_address, user_agent, created_at, contacted_at ' +
    'FROM leads ORDER BY created_at DESC LIMIT 500'
  );
  sendJson(res, 200, { leads: rows }, done);
}
async function adminPatchLead(req, res, done, id, ctx) {
  const body = await readJson(req);
  const allowed = ['status', 'notes'];
  const fields = [], values = [];
  for (const k of allowed) if (k in body) { fields.push(`${k} = ?`); values.push(body[k]); }
  if (body.status === 'contacted') fields.push('contacted_at = CURRENT_TIMESTAMP');
  if (!fields.length) return sendJson(res, 400, { error: 'no fields' }, done);
  values.push(id);
  await db.query(`UPDATE leads SET ${fields.join(', ')} WHERE id = ?`, values);
  await audit('lead.update', ctx.user, ctx.ip, ctx.ua, 'lead', id, body);
  sendJson(res, 200, { ok: true }, done);
}
async function adminDeleteLead(res, done, id, ctx) {
  await db.query('DELETE FROM leads WHERE id = ?', [id]);
  await audit('lead.delete', ctx.user, ctx.ip, ctx.ua, 'lead', id);
  sendJson(res, 200, { ok: true }, done);
}

async function adminListReviews(res, done) {
  const [rows] = await db.query(
    'SELECT id, customer_name AS name, customer_role AS role, text, stars, ' +
    '       approved, sort_order, created_at ' +
    'FROM reviews ORDER BY approved ASC, sort_order ASC, id DESC'
  );
  sendJson(res, 200, { reviews: rows }, done);
}
async function adminCreateReview(req, res, done, ctx) {
  const b = await readJson(req);
  const name  = (b.name  || '').trim().slice(0, 120);
  const role  = (b.role  || '').trim().slice(0, 160) || null;
  const text  = (b.text  || '').trim().slice(0, 2000);
  const stars = Math.max(1, Math.min(5, +b.stars || 5));
  const approved = !!b.approved;
  if (!name || !text) return sendJson(res, 400, { error: 'name + text required' }, done);
  const [result] = await db.query(
    'INSERT INTO reviews (customer_name, customer_role, text, stars, approved) VALUES (?, ?, ?, ?, ?)',
    [name, role, text, stars, approved]
  );
  await audit('review.create', ctx.user, ctx.ip, ctx.ua, 'review', result.insertId, { name });
  sendJson(res, 201, { ok: true, id: result.insertId }, done);
}
async function adminPatchReview(req, res, done, id, ctx) {
  const b = await readJson(req);
  const allowed = ['customer_name', 'customer_role', 'text', 'stars', 'approved', 'sort_order'];
  const map = { name: 'customer_name', role: 'customer_role' };
  const fields = [], values = [];
  for (const k of Object.keys(b)) {
    const col = map[k] || k;
    if (allowed.includes(col)) { fields.push(`${col} = ?`); values.push(b[k]); }
  }
  if (!fields.length) return sendJson(res, 400, { error: 'no fields' }, done);
  values.push(id);
  await db.query(`UPDATE reviews SET ${fields.join(', ')} WHERE id = ?`, values);
  await audit('review.update', ctx.user, ctx.ip, ctx.ua, 'review', id, b);
  sendJson(res, 200, { ok: true }, done);
}
async function adminDeleteReview(res, done, id, ctx) {
  await db.query('DELETE FROM reviews WHERE id = ?', [id]);
  await audit('review.delete', ctx.user, ctx.ip, ctx.ua, 'review', id);
  sendJson(res, 200, { ok: true }, done);
}

/* ── PRODUCTS CRUD ─────────────────────────────────────────── */
async function adminListProducts(res, done) {
  // Active first (by sort_order), then inactive (newest first) so the
  // admin sees the catalog top-down with drafts/archived at the bottom.
  const [rows] = await db.query(
    'SELECT id, slug, category, name, description, icon, image_url, images, ' +
    '       price_cents, price_currency, price_unit, price_label, ' +
    '       badge_text, badge_variant, featured, special_offer, pvis_variant, ' +
    '       sort_order, active, stock, specs, actions, created_at, updated_at ' +
    'FROM products ORDER BY active DESC, sort_order ASC, id ASC'
  );
  sendJson(res, 200, { products: rows }, done);
}
function validProductBody(b) {
  if (!b) return 'body required';
  if (b.slug !== undefined        && !/^[a-z0-9-]{2,80}$/.test(b.slug))     return 'slug must be lowercase a-z 0-9 - (2-80 chars)';
  if (b.price_cents !== undefined && (!Number.isInteger(+b.price_cents) || +b.price_cents < 0)) return 'price_cents must be non-negative integer';
  if (b.badge_variant && !['gold','new','sale'].includes(b.badge_variant))   return 'badge_variant must be gold/new/sale';
  if (b.specs   && typeof b.specs   !== 'object')                            return 'specs must be JSON array';
  if (b.actions && typeof b.actions !== 'object')                            return 'actions must be JSON array';
  if (b.images  && !Array.isArray(b.images))                                 return 'images must be JSON array';
  if (b.stock !== undefined && b.stock !== null && (!Number.isInteger(+b.stock) || +b.stock < 0)) return 'stock must be non-negative integer or null';
  return null;
}
async function adminCreateProduct(req, res, done, ctx) {
  const b = await readJson(req);
  const err = validProductBody(b); if (err) return sendJson(res, 400, { error: err }, done);
  if (!b.slug || !b.name || !b.category || b.price_cents === undefined || !b.icon || !b.specs || !b.actions) {
    return sendJson(res, 400, { error: 'slug, name, category, price_cents, icon, specs, actions required' }, done);
  }
  try {
    const [result] = await db.query(
      'INSERT INTO products (slug, category, name, description, icon, image_url, images, ' +
      '  price_cents, price_currency, price_unit, price_label, ' +
      '  badge_text, badge_variant, featured, special_offer, pvis_variant, sort_order, active, stock, specs, actions) ' +
      'VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [
        b.slug, b.category, b.name, b.description || '', b.icon, b.image_url || null,
        b.images ? JSON.stringify(b.images) : null,
        +b.price_cents, b.price_currency || 'EUR', b.price_unit || null, b.price_label || 'Çmimi',
        b.badge_text || null, b.badge_variant || null, b.featured ? 1 : 0, b.special_offer || null, b.pvis_variant || null,
        +b.sort_order || 0, b.active === false ? 0 : 1,
        b.stock === undefined || b.stock === null ? null : +b.stock,
        JSON.stringify(b.specs), JSON.stringify(b.actions)
      ]
    );
    await audit('product.create', ctx.user, ctx.ip, ctx.ua, 'product', result.insertId, { slug: b.slug });
    sendJson(res, 201, { ok: true, id: result.insertId }, done);
  } catch (e) {
    if (e.code === 'ER_DUP_ENTRY') return sendJson(res, 409, { error: 'slug already exists' }, done);
    throw e;
  }
}
async function adminPatchProduct(req, res, done, id, ctx) {
  const b = await readJson(req);
  const err = validProductBody(b); if (err) return sendJson(res, 400, { error: err }, done);
  const cols = {
    slug:'slug', category:'category', name:'name', description:'description',
    icon:'icon', image_url:'image_url', images:'images',
    price_cents:'price_cents', price_currency:'price_currency', price_unit:'price_unit', price_label:'price_label',
    badge_text:'badge_text', badge_variant:'badge_variant',
    featured:'featured', special_offer:'special_offer', pvis_variant:'pvis_variant',
    sort_order:'sort_order', active:'active', stock:'stock',
    specs:'specs', actions:'actions'
  };
  const fields = [], values = [];
  for (const k of Object.keys(b)) {
    if (!(k in cols)) continue;
    let v = b[k];
    if (k === 'specs' || k === 'actions' || k === 'images') v = v === null ? null : JSON.stringify(v);
    if (k === 'featured' || k === 'active')                 v = v ? 1 : 0;
    if (k === 'stock' && v !== null && v !== '')            v = +v;
    if (k === 'stock' && (v === '' || v === undefined))     v = null;
    fields.push(`${cols[k]} = ?`);
    values.push(v);
  }
  if (!fields.length) return sendJson(res, 400, { error: 'no fields' }, done);
  values.push(id);
  try {
    await db.query(`UPDATE products SET ${fields.join(', ')} WHERE id = ?`, values);
    await audit('product.update', ctx.user, ctx.ip, ctx.ua, 'product', id, Object.keys(b));
    sendJson(res, 200, { ok: true }, done);
  } catch (e) {
    if (e.code === 'ER_DUP_ENTRY') return sendJson(res, 409, { error: 'slug already exists' }, done);
    throw e;
  }
}
async function adminDeleteProduct(res, done, id, ctx) {
  await db.query('DELETE FROM products WHERE id = ?', [id]);
  await audit('product.delete', ctx.user, ctx.ip, ctx.ua, 'product', id);
  sendJson(res, 200, { ok: true }, done);
}

/* ── Image upload (raw body, no multipart dep) ──────────────
   Front-end sends:
     fetch('/api/admin/upload', { method:'POST',
       headers: { 'Content-Type': file.type, 'X-Filename': file.name },
       body: file })
   Server saves to assets/images/uploads/<random>.<ext> and returns
   { url, bytes }. Allowlists JPEG / PNG / WebP only.
─────────────────────────────────────────────────────────────── */
const UPLOAD_DIR    = path.join(ROOT, 'assets', 'images', 'uploads');
const UPLOAD_MAX_B  = 5 * 1024 * 1024;
const UPLOAD_MIME   = {
  'image/jpeg': '.jpg',
  'image/png':  '.png',
  'image/webp': '.webp'
};

function safeFilenameSlug(name) {
  return String(name || '').toLowerCase()
    .replace(/[^a-z0-9.\-]/g, '-')
    .replace(/-+/g, '-')
    .replace(/^[.\-]+|[.\-]+$/g, '')
    .slice(0, 60) || 'file';
}

async function adminUpload(req, res, done, ctx) {
  const mime = (req.headers['content-type'] || '').split(';')[0].trim().toLowerCase();
  const ext  = UPLOAD_MIME[mime];
  if (!ext) return sendJson(res, 415, { error: 'Only JPEG, PNG, or WebP allowed' }, done);

  // Make sure upload dir exists
  try { fs.mkdirSync(UPLOAD_DIR, { recursive: true }); } catch (_) {}

  // Read body into memory with cap
  let total = 0;
  const chunks = [];
  for await (const chunk of req) {
    total += chunk.length;
    if (total > UPLOAD_MAX_B) { req.destroy(); return sendJson(res, 413, { error: 'file too large (max 5MB)' }, done); }
    chunks.push(chunk);
  }
  if (!total) return sendJson(res, 400, { error: 'empty body' }, done);

  // Random filename + slug of original to keep it human-readable
  const orig = safeFilenameSlug((req.headers['x-filename'] || 'image').replace(/\.[^.]*$/, ''));
  const rand = crypto.randomBytes(6).toString('hex');
  const date = new Date().toISOString().slice(0, 10);
  const fname = `${date}-${orig}-${rand}${ext}`;
  const fpath = path.join(UPLOAD_DIR, fname);

  fs.writeFileSync(fpath, Buffer.concat(chunks));
  const url = '/assets/images/uploads/' + fname;
  await audit('upload', ctx.user, ctx.ip, ctx.ua, null, null, { url, bytes: total, mime });
  sendJson(res, 201, { ok: true, url, bytes: total }, done);
}

async function adminStats(res, done) {
  const [[leadsTotal]]     = await db.query('SELECT COUNT(*) AS n FROM leads');
  const [[leadsNew]]       = await db.query("SELECT COUNT(*) AS n FROM leads WHERE status = 'new'");
  const [[leadsToday]]     = await db.query('SELECT COUNT(*) AS n FROM leads WHERE DATE(created_at) = CURRENT_DATE');
  const [[reviewsTotal]]   = await db.query('SELECT COUNT(*) AS n FROM reviews');
  const [[reviewsPending]] = await db.query('SELECT COUNT(*) AS n FROM reviews WHERE approved = 0');
  const [[productsTotal]]  = await db.query('SELECT COUNT(*) AS n FROM products');
  const [[productsActive]] = await db.query('SELECT COUNT(*) AS n FROM products WHERE active = 1');
  sendJson(res, 200, {
    leads:    { total: leadsTotal.n,   new: leadsNew.n, today: leadsToday.n },
    reviews:  { total: reviewsTotal.n, pending: reviewsPending.n },
    products: { total: productsTotal.n, active: productsActive.n }
  }, done);
}

/* ── Admin API (basic auth required) ────────────────────────── */
async function adminListLeads(res, done) {
  const [rows] = await db.query(
    'SELECT id, name, phone, email, product, message, status, notes, source, ' +
    '       ip_address, user_agent, created_at, contacted_at ' +
    'FROM leads ORDER BY created_at DESC LIMIT 500'
  );
  sendJson(res, 200, { leads: rows }, done);
}
async function adminPatchLead(req, res, done, id) {
  const body = await readJson(req);
  const allowed = ['status', 'notes'];
  const fields = [], values = [];
  for (const k of allowed) if (k in body) { fields.push(`${k} = ?`); values.push(body[k]); }
  if (body.status === 'contacted') { fields.push('contacted_at = CURRENT_TIMESTAMP'); }
  if (!fields.length) return sendJson(res, 400, { error: 'no fields' }, done);
  values.push(id);
  await db.query(`UPDATE leads SET ${fields.join(', ')} WHERE id = ?`, values);
  sendJson(res, 200, { ok: true }, done);
}
async function adminDeleteLead(res, done, id) {
  await db.query('DELETE FROM leads WHERE id = ?', [id]);
  sendJson(res, 200, { ok: true }, done);
}

async function adminListReviews(res, done) {
  const [rows] = await db.query(
    'SELECT id, customer_name AS name, customer_role AS role, text, stars, ' +
    '       approved, sort_order, created_at ' +
    'FROM reviews ORDER BY approved ASC, sort_order ASC, id DESC'
  );
  sendJson(res, 200, { reviews: rows }, done);
}
async function adminCreateReview(req, res, done) {
  const b = await readJson(req);
  const name  = (b.name  || '').trim().slice(0, 120);
  const role  = (b.role  || '').trim().slice(0, 160) || null;
  const text  = (b.text  || '').trim().slice(0, 2000);
  const stars = Math.max(1, Math.min(5, +b.stars || 5));
  const approved = !!b.approved;
  if (!name || !text) return sendJson(res, 400, { error: 'name + text required' }, done);
  const [result] = await db.query(
    'INSERT INTO reviews (customer_name, customer_role, text, stars, approved) VALUES (?, ?, ?, ?, ?)',
    [name, role, text, stars, approved]
  );
  sendJson(res, 201, { ok: true, id: result.insertId }, done);
}
async function adminPatchReview(req, res, done, id) {
  const b = await readJson(req);
  const allowed = ['customer_name', 'customer_role', 'text', 'stars', 'approved', 'sort_order'];
  const map = { name: 'customer_name', role: 'customer_role' };
  const fields = [], values = [];
  for (const k of Object.keys(b)) {
    const col = map[k] || k;
    if (allowed.includes(col)) { fields.push(`${col} = ?`); values.push(b[k]); }
  }
  if (!fields.length) return sendJson(res, 400, { error: 'no fields' }, done);
  values.push(id);
  await db.query(`UPDATE reviews SET ${fields.join(', ')} WHERE id = ?`, values);
  sendJson(res, 200, { ok: true }, done);
}
async function adminDeleteReview(res, done, id) {
  await db.query('DELETE FROM reviews WHERE id = ?', [id]);
  sendJson(res, 200, { ok: true }, done);
}

async function adminStats(res, done) {
  const [[leadsTotal]]      = await db.query('SELECT COUNT(*) AS n FROM leads');
  const [[leadsNew]]        = await db.query("SELECT COUNT(*) AS n FROM leads WHERE status = 'new'");
  const [[leadsToday]]      = await db.query('SELECT COUNT(*) AS n FROM leads WHERE DATE(created_at) = CURRENT_DATE');
  const [[reviewsTotal]]    = await db.query('SELECT COUNT(*) AS n FROM reviews');
  const [[reviewsPending]]  = await db.query('SELECT COUNT(*) AS n FROM reviews WHERE approved = 0');
  const [[productsActive]]  = await db.query('SELECT COUNT(*) AS n FROM products WHERE active = 1');
  sendJson(res, 200, {
    leads:    { total: leadsTotal.n,   new: leadsNew.n, today: leadsToday.n },
    reviews:  { total: reviewsTotal.n, pending: reviewsPending.n },
    products: { active: productsActive.n }
  }, done);
}

/* ── Request handler ────────────────────────────────────────── */
const server = http.createServer(async (req, res) => {
  const t0       = Date.now();
  const pathname = new URL(req.url, 'http://localhost').pathname;
  const done     = (status) => log(req, status, Date.now() - t0);

  // Security headers on EVERY response
  applyBaseHeaders(res);

  // ─── Security guard: fingerprint rate-limit + WAF + progressive ban ───
  // Runs before everything. If it blocks, the response is already sent.
  const g = security.guard(req, res);
  if (g.blocked) {
    if (db && /^(waf:|flood|banned)/.test(g.reason)) {
      audit('security.block', 'public', g.ip, req.headers['user-agent'] || '', null, null, { reason: g.reason, url: req.url });
    }
    return done(res.statusCode || 403);
  }

  // CSRF cheap defense: state-changing methods need same-origin
  if (STATE_METHODS.has(req.method) && !sameOrigin(req)) {
    return sendJson(res, 403, { error: 'cross-origin requests blocked' }, done);
  }

  // ─── Public API ─────────────────────────────────────────────
  if (pathname === '/api/products' && req.method === 'GET')  return apiGetProducts(res, done);
  if (pathname === '/api/reviews'  && req.method === 'GET')  return apiGetReviews(res, done);
  if (pathname === '/api/leads'    && req.method === 'POST') return apiPostLead(req, res, done);

  // Single-product lookup: /api/products/<slug>
  const apiProdSlug = pathname.match(/^\/api\/products\/([a-z0-9-]{2,80})$/);
  if (apiProdSlug && req.method === 'GET') return apiGetProductBySlug(res, done, apiProdSlug[1]);

  // Product detail page: /product/<slug> → serve the template (JS reads
  // the slug from window.location and fetches the data).
  const pageProdSlug = pathname.match(/^\/product\/([a-z0-9-]{2,80})$/);
  if (pageProdSlug) return serveFile(res, path.join(ROOT, PAGES_DIR, 'product.html'), done);

  // ─── Auth endpoints (no session required) ───────────────────
  if (pathname === '/admin/login') {
    if (req.method === 'GET')  return serveLoginPage(res, done);
    if (req.method === 'POST') return handleLoginPost(req, res, done);
    return sendJson(res, 405, { error: 'method not allowed' }, done);
  }
  if (pathname === '/admin/logout' && req.method === 'POST') return handleLogout(req, res, done);

  // ─── Gated zone ─────────────────────────────────────────────
  const isAdminPath = pathname === '/admin' || pathname.startsWith('/admin/') || pathname.startsWith('/api/admin/');
  if (isAdminPath) {
    const session = verifySession(parseCookies(req).sunova_sid);
    if (!session) {
      if (pathname.startsWith('/api/admin/')) return sendJson(res, 401, { error: 'unauthenticated' }, done);
      res.writeHead(303, { Location: '/admin/login', 'Cache-Control': 'no-store' });
      return res.end(() => done(303));
    }
    // Sliding expiry: re-issue cookie on every authenticated request
    setSessionCookie(res, makeSession(session.user));
    const ctx = { user: session.user, ip: ipOf(req), ua: req.headers['user-agent'] || '' };

    if (!db && pathname.startsWith('/api/admin/')) return sendJson(res, 503, { error: 'db unavailable' }, done);

    try {
      if (pathname === '/api/admin/stats'    && req.method === 'GET')  return adminStats(res, done);
      if (pathname === '/api/admin/leads'    && req.method === 'GET')  return adminListLeads(res, done);
      if (pathname === '/api/admin/reviews'  && req.method === 'GET')  return adminListReviews(res, done);
      if (pathname === '/api/admin/reviews'  && req.method === 'POST') return adminCreateReview(req, res, done, ctx);
      if (pathname === '/api/admin/products' && req.method === 'GET')  return adminListProducts(res, done);
      if (pathname === '/api/admin/products' && req.method === 'POST') return adminCreateProduct(req, res, done, ctx);
      if (pathname === '/api/admin/upload'   && req.method === 'POST') return adminUpload(req, res, done, ctx);

      const leadM = pathname.match(/^\/api\/admin\/leads\/(\d+)$/);
      if (leadM) {
        const id = +leadM[1];
        if (req.method === 'PATCH')  return adminPatchLead(req, res, done, id, ctx);
        if (req.method === 'DELETE') return adminDeleteLead(res, done, id, ctx);
      }
      const revM = pathname.match(/^\/api\/admin\/reviews\/(\d+)$/);
      if (revM) {
        const id = +revM[1];
        if (req.method === 'PATCH')  return adminPatchReview(req, res, done, id, ctx);
        if (req.method === 'DELETE') return adminDeleteReview(res, done, id, ctx);
      }
      const prodM = pathname.match(/^\/api\/admin\/products\/(\d+)$/);
      if (prodM) {
        const id = +prodM[1];
        if (req.method === 'PATCH')  return adminPatchProduct(req, res, done, id, ctx);
        if (req.method === 'DELETE') return adminDeleteProduct(res, done, id, ctx);
      }
      // Admin HTML pages fall through to the page lookup below
    } catch (e) {
      console.error('  [api/admin]', e.message);
      return sendJson(res, 500, { error: e.message }, done);
    }
  }

  if (ROUTES[pathname]) {
    return serveFile(res, path.join(ROOT, ROUTES[pathname]), done);
  }

  // 2. Generic clean URL → pages/<name>.html
  //    /about → pages/about.html, /admin/leads → pages/admin/leads.html
  if (pathname !== '/' && !path.extname(pathname)) {
    const pagePath = path.join(ROOT, PAGES_DIR, pathname.replace(/\/$/, '') + '.html');
    return fs.stat(pagePath, (err, stat) => {
      if (!err && stat.isFile()) return serveFile(res, pagePath, done);
      // fall through to static lookup
      staticLookup();
    });
  }

  staticLookup();

  function staticLookup() {
    const filePath = safeJoin(pathname);
    fs.stat(filePath, (err, stat) => {
      if (err) return send404(res, done);
      if (stat.isDirectory()) {
        const indexPath = path.join(filePath, 'index.html');
        return fs.stat(indexPath, (err2, stat2) => {
          if (!err2 && stat2.isFile()) return serveFile(res, indexPath, done);
          send404(res, done);
        });
      }
      serveFile(res, filePath, done);
    });
  }
});

/* -- Boot ----------------------------------------------------- */
server.listen(PORT, () => {
  console.log('');
  console.log('  \x1b[1m\x1b[33mSUNOVA\x1b[0m dev server');
  console.log('  --------------------------------------');
  console.log('  ->  http://localhost:' + PORT + '/');
  console.log('  ->  http://localhost:' + PORT + '/products');
  console.log('');
  console.log('  Stop with Ctrl+C');
  console.log('');
});

process.on('SIGINT', () => {
  console.log('\n  bye');
  process.exit(0);
});
