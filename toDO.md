# SUNOVA — Deployment To-Do

Ordered **least → most necessary** within each tier.
Tier numbers go from polish (Tier 4) to deployment-blocking (Tier 0).

---

## Tier 0 — Gaps introduced or exposed during the May refactor *(read first)*

> These items came out of the QoL pass that added rate limiting, IndexedDB
> lead storage, source-protect, footer wiring, and the visual cleanup.
> Several of them are **silent failures** — the page looks fine but the
> business loses leads or breaks contracts.

### Lead capture is still client-side only
- [ ] **`js/modules/form.js` writes leads to IndexedDB, not to SUNOVA.**
  IndexedDB lives in the *visitor's* browser. The sales team will never see
  a single submission until a real backend is wired. Pick one **today**:
  - Formspree / Web3Forms (5-minute setup, free tier)
  - Netlify Forms (add `netlify` attribute, deploy on Netlify) 
  - Supabase / Firebase Functions endpoint
  - Custom PHP/Node endpoint on the same host
- [ ] Add an **outbox sync**: when the endpoint is wired, the existing
  IndexedDB records should be POSTed on next page load and marked `synced: true`.
  Devs can use `SUNOVA.exportLeads()` in the console right now to dump the
  current backlog as JSON.
- [ ] **Honeypot field** (`<input name="website" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px">`). Solar lead forms get hammered by bots.
- [ ] **GDPR consent checkbox** ("Pranoj që SUNOVA të më kontaktojë në lidhje
  me kërkesën time. [Privacy Policy 2026]") — without this checked, do not
  submit. Cookies Policy already references it.
- [ ] **Email format + Albanian phone format validation** before submit.
  Currently the only check is `type="email"` which accepts `a@b`.

### Rate limiter is client-side only
- [ ] `form.js` rate-limits via localStorage (15s cooldown, 5/hour).
  A determined bot just clears storage. Move the rate limit to the backend
  endpoint once it exists (e.g. Cloudflare WAF rule, or per-IP throttle in
  the function).

### Source-protect is a deterrent, not protection
- [x] ~~`source-protect.js` blocks right-click + F12 + Ctrl+U/Shift+I/J/C/S.~~ shipped
- [ ] **Real obfuscation still pending.** The Node/terser build pipeline
  was rolled back at the team's request. The 9 source files in
  `js/i18n/` and `js/modules/` are still served as-is and visible in
  DevTools Sources. Options when you're ready to revisit:
  - [ ] Minimum: concat the 9 JS files into one and strip comments.
    Even without mangling this hides the module structure.
  - [ ] Better: terser or esbuild for compress + mangle (~15% size cut
    and unreadable variable names).
  - [ ] Maximum: `javascript-obfuscator` for string-array rotation +
    dead-code injection. Costs ~30% runtime perf — rarely worth it.
  - Whatever the team picks, the deploy must **stop uploading the
    `js/i18n/` and `js/modules/` source folders** or the bundling is
    pointless.
- [ ] Same applies for CSS — 13 separate stylesheet requests today.
- [ ] Until a real bundle exists, strip the `SUNOVA.exportLeads` /
  `SUNOVA.clearLeads` debug helpers from `js/modules/form.js` before
  deploy. They expose the IndexedDB schema name.

### Footer links go to anchors, not real pages
- [ ] The footer "Produktet" column now anchors to `#prod-pv`, `#prod-shower`
  etc. — good. But "Rreth Nesh", "Projektet", "Certifikatat", "Partnerët",
  "Karriera" all anchor to `#euroalba` or `#contact` because those sections
  don't exist yet. Either:
  - build the missing sections, or
  - hide the unbacked links until they exist.
- [ ] "Karriera" pointing to `#contact` is misleading. Either build a
  careers section or remove the link.

### Cookie banner still doesn't gate anything
- [ ] (Repeat from Tier 1 — re-emphasised because nothing changed.) The
  "Refuzo" button only hides the banner. The moment you add GA4 / Meta
  Pixel / Hotjar, gate the `<script>` tags on the localStorage choice
  `sunova_cookie_choice_2026 === 'accept'`.

---

## Tier 4 — Polish & Extras *(least necessary, ship later)*

- [x] ~~Inline the small SVG icons into the HTML to cut 12 HTTP requests on first paint~~ — done. Sprite at top of `<body>` with 20 `<symbol>` definitions; icons reference via `<svg class="ic"><use href="#id"/></svg>`. Color now follows CSS `color` (was filter hacks).
- [ ] Add WebP versions of `assets/sunova-logo-photoroom.png` and `images/palace.jpg` (and `<picture>` fallback)
- [ ] Minify CSS and JS for production (`*.min.css`, `*.min.js`) or wire a build step (esbuild / vite) — **see Tier 0: source-protect**
- [ ] Lazy-load `images/palace.jpg` and the testimonials below the fold (`loading="lazy"` on `<img>`, `content-visibility: auto` on `#testi`)
- [ ] Add a savings / ROI calculator widget (input: kWh per month → output: € saved + years to payback)
- [ ] Add a project gallery / portfolio page with real photos
- [ ] Add a downloadable PDF brochure linked from the products section
- [ ] Newsletter signup in the footer (Mailchimp / Brevo)
- [ ] Live chat widget (Tawk.to / Crisp) — optional, can hurt UX if unstaffed
- [ ] Move the 4 legal-document HTML blocks out of `js/modules/legal.js` into `js/legal/*.html` and fetch on open (drops first-paint JS by ~40 KB)

---

## Tier 3 — Quality of Life *(should have before launch)*
  - [ ] Update the JSON-LD `telephone` and `address` once Tier 2 placeholders are real
  - [ ] Add a `Product` JSON-LD block per panel/shower (5 products) for rich snippets
  - [ ] Verify the host (Netlify / Vercel / Cloudflare) is configured to serve `404.html` on 404s. Some hosts need explicit config.
- [ ] **Analytics** — GA4 *or* Plausible (Plausible is GDPR-friendlier, your Cookies Policy already mentions consent)
- [ ] **Accessibility pass**:
  - Run Lighthouse / axe — target ≥ 95 score
  - Confirm tab order through nav → hero → form
  - The fake `<button onclick="setLang('xx')">` should be reachable via keyboard (verify)
  - [ ] Add a **skip-to-content link** at top of `<body>` (`<a class="skip" href="#hero">Kalo te përmbajtja</a>`) for screen reader / keyboard users
  - [ ] Add **visible `:focus-visible` ring** on all interactive elements (the custom cursor obscures hover but keyboard focus is invisible)
- [ ] **Cross-browser test** — Chrome, Safari, Firefox, Edge, plus iOS Safari and Android Chrome
- [ ] **Real device test** — at minimum one iPhone, one Android, one tablet
- [ ] **Translation review** — Albanian native speaker proofread (auto-generated phrasing in legal docs especially)
- [ ] **Arabic RTL review** — verify the form layout, the dropdown alignment, and that the legal modal reads right-to-left correctly
- [ ] **Console error sweep** — open DevTools, click every nav item + every language, confirm zero red errors

---

## Tier 2 — Pre-Launch Essentials *(content must be real)*

- [ ] **Replace placeholder phone number** — currently `+355 00 000 000` appears in 4 places (`nav`, mobile drawer, contact card, footer) and in the CTA band `tel:` link, **plus** the JSON-LD `telephone` field in `<head>`. Decide on a single canonical number, swap everywhere.
- [ ] **Confirm `info@sunova.al`** mailbox actually exists and is monitored, or replace with the real address. It appears in: contact card, footer, *and* all 4 legal documents.
- [ ] **Real street address** — contact card currently says only "Tiranë, Shqipëri". Needs full street + postal code (also goes in T&C, Privacy Policy, **and** the JSON-LD `address.streetAddress` field).
- [ ] **Real social media URLs** — the four footer icons (Facebook / LinkedIn / Instagram / YouTube) all link to `#`. Either point them at real accounts or remove until the accounts exist.
- [ ] **Real product photography** — the 5 product cards currently use SVG icons inside `.pvis`. For paying customers you want actual photos of the panels / showers / inverter / battery. Slot them into `.pvis` as `<img>` (and reduce/remove the spinning `.pvis-ring` overlay so the photo is the hero).
- [ ] **Real testimonials** — the 5 reviews are clearly placeholder. Either:
  - collect 3–5 real ones (with name + city + permission), or
  - remove the section entirely until you have them. Fake testimonials are a legal risk under EU consumer-protection rules.
- [ ] **Verify product prices** — €4,200 / €380 / €2,800 / €1,200 / €850 are hard-coded in `index.html`. Confirm with sales before launch.
- [ ] **Verify the EuroAlba claims** — projects listed (Qasr Al Watan, Reem Mall, Khalifa University, Rixos, Dubai Expo, Villa Milan, Gjinar Resort, Koge Hospital) should be checked against EuroAlba's actual portfolio. False-association claims are actionable.
- [ ] **Replace the Unsplash palace background** — fixed during refactor; `css/euroalba.css` now uses local `../images/palace.jpg`. Confirm SUNOVA owns / has licence for that file.
- [ ] **Special offer "31 Maj 2026 / 12 vende mbeten"** in the CTA band is hard-coded. Either make it dynamic, or set a calendar reminder to update it.
- [ ] **Bestseller / NEW / Premium badges** — confirm with sales which products actually deserve which badge.

---

## Tier 1 — Critical for Deployment *(cannot launch without)*

- [ ] **Hosting & domain**
  - [ ] Register / confirm ownership of `sunova.al`
  - [ ] Pick a host: Netlify, Vercel, Cloudflare Pages, or a VPS (Hetzner / DigitalOcean) — static site, any of these is fine
  - [ ] Point DNS `A` / `CNAME` records to host
  - [ ] **SSL certificate** (automatic on Netlify/Vercel/Cloudflare; manual on a VPS via Let's Encrypt)
  - [ ] Force HTTPS redirect
  - [ ] `www` vs apex — pick one as canonical and redirect the other
  - [ ] Configure the host to serve `/404.html` on missing routes
  - [ ] Add HTTP security headers: `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`. Static-host config (Netlify `_headers`, Vercel `vercel.json`).

- [ ] **The contact form actually works** *(re-cross-reference Tier 0)*
  Currently `js/modules/form.js` writes leads to IndexedDB on the visitor's
  browser. **No email reaches SUNOVA.** Pick a transport before launch:
  - [ ] **Easiest**: Formspree / Getform / Web3Forms — set `<form action="https://formspree.io/f/...">` and have `sf()` POST via fetch instead of (or alongside) IndexedDB
  - [ ] **Netlify-hosted**: add `netlify` attribute on `<form>`
  - [ ] **Backend**: tiny PHP / Node endpoint that emails the lead to sales + writes to a Google Sheet / CRM
  - [ ] Whichever you pick, also send an **autoresponder** to the lead within 2 hours (your form copy promises this)
  - [ ] Add **honeypot or reCAPTCHA** — solar lead forms get hammered by bots
  - [ ] GDPR consent checkbox: "Pranoj që SUNOVA të më kontaktojë…" linked to the Privacy Policy
  - [ ] On successful POST, mark IndexedDB record as `synced: true` so the outbox doesn't double-send

- [ ] **Email infrastructure**
  - [ ] `info@sunova.al` mailbox is live and someone reads it
  - [ ] SPF / DKIM / DMARC records on the domain — otherwise your autoresponder lands in spam
  - [ ] A second address like `sales@sunova.al` for form submissions, separated from `info@`

- [ ] **Legal docs reviewed by an Albanian lawyer**
  The four documents in `js/modules/legal.js` are a solid GDPR-aligned starting template, but they are **not a substitute for a lawyer's review**:
  - [ ] Insert real company registration data — NIPT / VAT number, registered office address — currently blank
  - [ ] Confirm the Albanian DPO contact (Komisioneri për të Drejtën e Informimit dhe Mbrojtjen e të Dhënave Personale) reference is current
  - [ ] If you ship anywhere in the EU, confirm GDPR Art. 27 representative requirement
  - [ ] Warranty terms (25 years on panels, 10 years on batteries, 2 years on installation) must match the **actual** warranty document the customer signs
  - [ ] Prices in EUR/ALL — confirm consumer-protection law compliance (Ligji 9902 për Mbrojtjen e Konsumatorit)

- [ ] **Cookie banner is actually GDPR-compliant**
  Today the banner blocks nothing — clicking "Refuzo" only hides the banner. If you add Google Analytics / Meta Pixel later, those scripts must be **gated** on the accept choice.

- [ ] **Backup & monitoring**
  - [ ] Uptime monitoring (UptimeRobot free tier is enough)
  - [ ] Form-submission alert if no leads arrive for 24h (catches a broken form before sales notices)
  - [ ] Off-site backup of the deployed site (git remote on GitHub is sufficient for a static site)

---

## UX & Performance — Future Improvements *(forward-looking, post-launch)*

Captured during the May 2026 refactor. Roughly ordered by user impact.

### Conversion & lead flow
- [ ] **Sticky mobile bottom CTA bar** — "Merr Ofertë • Telefono" floating above scroll on mobile. Solar buyers research from phones; a thumb-reachable CTA easily doubles form fills.
- [ ] **Single-input lead magnet** in the hero ("Sa kursen ti?" → kWh → instant estimate + email capture). Lower friction than the full form.
- [ ] **WhatsApp deep link** in the contact card (`https://wa.me/355…?text=Përshëndetje%20SUNOVA`). Albanian buyers prefer WhatsApp over email.
- [ ] **Progress indicator on the form** ("Hapi 1 nga 3") — multi-step forms convert better than one wall of fields, and we already have product / property / contact as three natural groups.
- [ ] **Inline field validation** — green check + red error as the user types (Albanian phone regex, email format).
- [ ] **Smart defaults from URL** — `?product=panele` should pre-select the dropdown on the form. Useful for ad campaigns.

### Trust & social proof
- [ ] **Real Google reviews widget** instead of static testimonials (after Tier 2 testimonial work). Auto-syncs new reviews.
- [ ] **"As seen on" press logos strip** above the testimonials if SUNOVA gets any press.
- [ ] **Customer count ticker** ("503 familje sot — bashkohu") that updates from a JSON file rather than the hard-coded "500+".
- [ ] **Project map of Albania** with pins on installed sites (privacy-aware — only city-level).
- [ ] **Warranty PDF download** linked from each product card — converts skeptics.

### Performance
- [ ] **Self-host the Google Fonts** — currently render-blocking from `fonts.googleapis.com`. Saves ~200ms TTI.
- [ ] **Inline critical CSS** in the `<head>` for hero+nav, defer the rest.
- [ ] **Preload the logo** (`<link rel="preload" as="image" href="assets/sunova-logo-photoroom.png">`) — it's the LCP element.
- [ ] **Service worker** caching the shell so repeat visits load instantly + work offline. Static site, so trivial with Workbox.
- [ ] **`content-visibility: auto`** on `#testi`, `#process`, `footer` — skips layout/paint cost when off-screen.
- [ ] **Code-split the legal modal** — the 4 huge legal HTML blocks in `js/modules/legal.js` are loaded for every visitor but opened by <1%. Lazy-fetch on click. (Also in Tier 4.)
- [ ] **Audit the custom cursor on slow devices** — `requestAnimationFrame` lerp at 60fps is fine on desktop but burns CPU on low-end laptops. Add `prefers-reduced-motion` short-circuit (it currently ignores it).

### Discoverability
- [ ] **Per-product pages** (`/produkt/proseries-elite-10kw/`) with full specs, gallery, FAQ, schema.org `Product` markup. Each one becomes an SEO landing page and an ad destination.
- [ ] **Blog / knowledge base** (`/blog/sa-kushton-paneli-diellor-2026/`) — Albanian-language solar search volume is uncontested. 5 articles can carry the whole organic acquisition.
- [ ] **FAQ accordion** at the bottom of contact — schema.org `FAQPage` markup gives "People also ask" placement.
- [ ] **Hreflang URLs that actually resolve** — currently `https://sunova.al/?lang=en` is just a query param the JS reads. Search engines prefer `/en/`, `/it/` subpaths.

### Accessibility (beyond the Tier 3 pass)
- [ ] **Trap focus inside the legal modal** when open; restore focus to the trigger on close. Currently you can tab out behind the backdrop.
- [ ] **Reduced-cursor mode** — the custom cursor breaks Windows High Contrast and is invisible to users who need a large system cursor. Detect `pointer: fine` AND `prefers-reduced-motion: no-preference` before activating.
- [ ] **Captions / transcripts** if any video gets added to the hero.
- [ ] **`lang=""` on translated content blocks** so screen readers switch voices.

### Admin / ops
- [ ] **Lead dashboard** — once a backend exists, build a simple `/admin` (basic-auth protected) listing submissions, CSV export, mark-as-contacted toggle.
- [ ] **A/B test framework** (GrowthBook, PostHog, or a 20-line cookie-based flag) so you can test hero copy, CTA wording, price visibility without redeploying.
- [ ] **Error tracking** (Sentry free tier) — catches the silent JS failures that don't show in your DevTools sweep.
- [ ] **Health check endpoint** that uptime monitoring pings — for a static site this is just `/sitemap.xml` or `/`, but flag this once the form has a backend.

### Code health
- [ ] **Switch to a build step** (esbuild or vite) so we can: import CSS modules, tree-shake, mangle, target modern syntax. Currently every CSS file is a separate request and JS is global IIFEs.
- [ ] **TypeScript on the JS modules** — small project, but `form.js` is now non-trivial. Catches the IndexedDB / localStorage `null` cases.
- [ ] **Stylelint + Prettier + Husky pre-commit** so the next dev can't reintroduce inline `style=""` attributes.
- [ ] **Visual regression tests** (Playwright + percy-style snapshots) — the page has a lot of animation and a lot of breakpoints. One sweep per release prevents the "looks fine on dev's laptop" failure mode.

---

## Quick wins you can knock out in one afternoon

2. Replace `+355 00 000 000` placeholders with the real number (5 places + JSON-LD)
3. Point the 4 social icons at real URLs (or hide them)
4. Wire the form to Formspree (5-minute setup, free tier OK) — **see Tier 0**

After those, you're already 80% of the way to a defensible launch.
