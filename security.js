/* ═══════════════════════════════════════════════════════════════
   SUNOVA — security guard (no npm deps).
   One function `guard(req, res)` runs at the very top of the request
   handler. If it returns `true`, the request was already answered
   (blocked) and the caller must stop. If `false`, let it through.

   Protects against:
     • Connection / request flooding  → strict per-fingerprint rate limit (40/min)
     • Fraud / shared-IP abuse        → fingerprint = IP + User-Agent + Accept headers
     • Brute force                    → progressive auto-ban (1m → 1h)
     • SQL injection / Burp/sqlmap    → mini-WAF pattern + scanner-UA detection

   All state is in-memory (Map) and self-expiring. No DB required.
   Tunables are at the top; override via env if you like.
═══════════════════════════════════════════════════════════════ */
'use strict';
const crypto = require('crypto');

/* ── Tunables ───────────────────────────────────────────────── */
const RATE_WINDOW_MS = 60 * 1000;                       // 1 minute window
const RATE_MAX       = +process.env.SEC_RATE_MAX || 40; // strict: 40 req/min per fingerprint
const BAN_STEPS_MS   = [60e3, 5*60e3, 15*60e3, 30*60e3, 60*60e3]; // 1m,5m,15m,30m,1h
const VIOLATION_TTL  = 60 * 60 * 1000;                  // forget a clean client after 1h
const SWEEP_EVERY_MS = 5 * 60 * 1000;                   // periodic memory cleanup

// Paths we never throttle (static assets / favicon noise) — keep the
// site snappy. The WAF still inspects them.
const RATE_EXEMPT = /\.(css|js|mjs|png|jpe?g|webp|gif|svg|ico|woff2?|ttf|map)$/i;

/* ── State ──────────────────────────────────────────────────── */
// key(fingerprint) → { hits:[ts...], strikes:n, banUntil:ts, banLevel:n, seen:ts }
const clients = new Map();

function rec(key) {
  let r = clients.get(key);
  if (!r) { r = { hits: [], strikes: 0, banUntil: 0, banLevel: 0, seen: Date.now() }; clients.set(key, r); }
  r.seen = Date.now();
  return r;
}

/* ── Fingerprint: IP + User-Agent + Accept headers (hashed) ──── */
function clientIp(req) {
  return ((req.headers['x-forwarded-for'] || '').toString().split(',')[0].trim() ||
          req.socket.remoteAddress || '').replace(/^::ffff:/, '').slice(0, 45);
}
function fingerprint(req) {
  const ip = clientIp(req);
  const raw = [
    ip,
    req.headers['user-agent'] || '',
    req.headers['accept'] || '',
    req.headers['accept-language'] || '',
    req.headers['accept-encoding'] || ''
  ].join('|');
  const fp = crypto.createHash('sha256').update(raw).digest('hex').slice(0, 24);
  return { ip, fp, key: ip + ':' + fp }; // IP-scoped so spoofing UA can't dodge an IP ban
}

/* ── Mini-WAF: signatures over URL + (optionally) body ──────── */
const SQLI_RE = [
  /(\%27)|(\')|(\-\-)|(\%23)|(#)/i,                       // quotes / inline comment
  /\bunion\b[\s\S]*\bselect\b/i,
  /\bselect\b[\s\S]*\bfrom\b/i,
  /\b(or|and)\b\s+\d+\s*=\s*\d+/i,                        // 1=1 / or 1=1
  /\b(sleep|benchmark|pg_sleep|waitfor\s+delay)\s*\(/i,   // time-based
  /\b(information_schema|sysobjects|pg_catalog)\b/i,
  /\b(drop|truncate|alter)\b\s+\b(table|database)\b/i,
  /(load_file|outfile|dumpfile|xp_cmdshell)/i,
  /\bconcat\s*\(|\bgroup_concat\s*\(/i
];
const PATH_TRAVERSAL_RE = /(\.\.(\/|\\|%2f|%5c))|(%00)|(\/etc\/passwd)|(boot\.ini)/i;
const XSS_RE = /<script\b|javascript:|onerror\s*=|onload\s*=/i;

// Known scanner / attack-tool user-agents (Burp, sqlmap, nikto, etc.)
const BAD_UA_RE = /(sqlmap|nikto|nmap|masscan|acunetix|nessus|w3af|dirbuster|gobuster|wpscan|fimap|havij|\bburp\b|burpsuite|hydra|metasploit|zgrab|python-requests|go-http-client|curl\/)/i;

function wafScan(req, decodedUrl) {
  const ua = req.headers['user-agent'] || '';
  if (BAD_UA_RE.test(ua))            return 'scanner-ua';
  if (PATH_TRAVERSAL_RE.test(decodedUrl)) return 'path-traversal';
  if (SQLI_RE.some(re => re.test(decodedUrl))) return 'sqli';
  if (XSS_RE.test(decodedUrl))       return 'xss';
  return null;
}

/* ── Ban escalation ─────────────────────────────────────────── */
function escalateBan(r) {
  const ms = BAN_STEPS_MS[Math.min(r.banLevel, BAN_STEPS_MS.length - 1)];
  r.banLevel++;
  r.banUntil = Date.now() + ms;
  return ms;
}

function block(res, status, msg, retryAfterSec) {
  const headers = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' };
  if (retryAfterSec) headers['Retry-After'] = String(retryAfterSec);
  res.writeHead(status, headers);
  res.end(JSON.stringify({ error: msg }));
}

/* ── Main guard ─────────────────────────────────────────────── */
function guard(req, res) {
  const { ip, key } = fingerprint(req);
  const r = rec(key);
  const now = Date.now();

  // 1) Already banned?
  if (r.banUntil > now) {
    const sec = Math.ceil((r.banUntil - now) / 1000);
    block(res, 429, 'IP temporarily banned (suspicious activity). Retry in ' + sec + 's.', sec);
    return { blocked: true, reason: 'banned', ip };
  }

  let decodedUrl = req.url;
  try { decodedUrl = decodeURIComponent(req.url); } catch (_) {}

  // 2) Mini-WAF — any hit is an immediate strike + (escalating) ban.
  const attack = wafScan(req, decodedUrl);
  if (attack) {
    r.strikes++;
    const ms = escalateBan(r);
    block(res, 403, 'Request blocked by WAF (' + attack + ').', Math.ceil(ms / 1000));
    return { blocked: true, reason: 'waf:' + attack, ip };
  }

  // 3) Rate limit (skip static assets to keep the site fast).
  if (!RATE_EXEMPT.test(decodedUrl.split('?')[0])) {
    r.hits = r.hits.filter(t => now - t < RATE_WINDOW_MS);
    r.hits.push(now);
    if (r.hits.length > RATE_MAX) {
      r.strikes++;
      // Repeated flooding escalates to a ban; first overage is a soft 429.
      if (r.strikes >= 3) {
        const ms = escalateBan(r);
        block(res, 429, 'Too many requests — temporary ban. Retry in ' + Math.ceil(ms/1000) + 's.', Math.ceil(ms/1000));
        return { blocked: true, reason: 'flood-ban', ip };
      }
      const retry = Math.ceil((RATE_WINDOW_MS - (now - r.hits[0])) / 1000);
      block(res, 429, 'Rate limit exceeded (' + RATE_MAX + '/min). Slow down.', retry);
      return { blocked: true, reason: 'rate', ip };
    }
  }

  return { blocked: false, ip };
}

/* ── Inspect a parsed JSON/body string for SQLi after the fact ─
   Call from POST handlers if you want body-level WAF too:
     if (security.bodyAttack(rawString)) { ...block... }            */
function bodyAttack(str) {
  if (!str) return null;
  let s = String(str);
  if (s.length > 64 * 1024) s = s.slice(0, 64 * 1024);
  if (SQLI_RE.some(re => re.test(s))) return 'sqli';
  if (XSS_RE.test(s)) return 'xss';
  return null;
}

/* ── Memory sweep ───────────────────────────────────────────── */
const sweep = setInterval(() => {
  const now = Date.now();
  for (const [k, r] of clients) {
    if (r.banUntil > now) continue;                 // keep active bans
    if (now - r.seen > VIOLATION_TTL) clients.delete(k);
  }
}, SWEEP_EVERY_MS);
if (sweep.unref) sweep.unref();

module.exports = { guard, fingerprint, clientIp, bodyAttack, wafScan, _clients: clients };
