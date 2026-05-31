-- ═════════════════════════════════════════════════════════════════
-- SUNOVA · 001_init.sql
-- Creates the products table and seeds it with the 5 catalog items.
-- Safe to re-run: schema uses IF NOT EXISTS, inserts use INSERT
-- IGNORE so existing rows (and any admin edits) are preserved.
-- Run via:  npm run migrate
-- Or paste into MySQL Workbench against the `sunova` schema.
-- ═════════════════════════════════════════════════════════════════

-- Optional: drop the old experimental table from your first try.
-- DROP TABLE IF EXISTS new_table;

CREATE TABLE IF NOT EXISTS products (
  id              INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  slug            VARCHAR(80)  NOT NULL UNIQUE,
  category        VARCHAR(80)  NOT NULL,
  name            VARCHAR(160) NOT NULL,
  description     TEXT         NOT NULL,
  icon            VARCHAR(40)  NOT NULL,
  image_url       VARCHAR(255) NULL,

  price_cents     INT UNSIGNED NOT NULL,
  price_currency  CHAR(3)      NOT NULL DEFAULT 'EUR',
  price_unit      VARCHAR(40)  NULL,
  price_label     VARCHAR(40)  NULL DEFAULT 'Çmimi',

  badge_text      VARCHAR(40)  NULL,
  badge_variant   ENUM('gold','new','sale') NULL,

  featured        BOOLEAN      NOT NULL DEFAULT FALSE,
  special_offer   VARCHAR(255) NULL,
  pvis_variant    VARCHAR(20)  NULL,
  sort_order      INT          NOT NULL DEFAULT 0,
  active          BOOLEAN      NOT NULL DEFAULT TRUE,

  specs           JSON         NOT NULL,
  actions         JSON         NOT NULL,

  created_at      TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at      TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  INDEX idx_active_sort (active, sort_order),
  INDEX idx_featured    (featured)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ── Seed ────────────────────────────────────────────────────────
INSERT IGNORE INTO products
  (slug, category, name, description, icon,
   price_cents, price_unit, price_label,
   badge_text, badge_variant, featured, special_offer, pvis_variant,
   sort_order, specs, actions)
VALUES
  ('prod-pv', 'Sistem Fotovoltaik', 'SUNOVA ProSeries Elite 10kW',
   'Sistemi më i avancuar me panele monokristaline dhe inverter inteligjent. Strukturë 100% inoks marine, optimizuar për klimën shqiptare.',
   'sun',
   420000, '/ sistemi', 'Çmimi fillon nga',
   'Bestseller', 'gold', TRUE,
   'Ofertë Speciale — Montim <strong>FALAS</strong> sot.', NULL,
   10,
   JSON_ARRAY(
     JSON_OBJECT('k','Fuqia',          'v','10 kWp'),
     JSON_OBJECT('k','Efikasiteti',    'v','22.3%'),
     JSON_OBJECT('k','Materiali',      'v','Inoks 316L'),
     JSON_OBJECT('k','Garancia Panel', 'v','25 Vjet')
   ),
   JSON_ARRAY(
     JSON_OBJECT('label','Bli Tani',   'variant','primary', 'href','#contact'),
     JSON_OBJECT('label','Merr Ofertë','variant','outline', 'href','#contact')
   )),

  ('prod-shower', 'Dush Diellor', 'AquaNova Inox Pro 60L',
   'Dush diellor inoks AISI 304, dizajn minimal italian. Kapacitet 60L, nxehje ultrafast.',
   'shower',
   38000, '/ copë', 'Çmimi',
   'NEW', 'new', FALSE, NULL, NULL,
   20,
   JSON_ARRAY(
     JSON_OBJECT('k','Kapaciteti',  'v','60 Litra'),
     JSON_OBJECT('k','Materiali',   'v','AISI 304'),
     JSON_OBJECT('k','Temperatura', 'v','deri 65°C')
   ),
   JSON_ARRAY(JSON_OBJECT('label','Bli Tani','variant','primary','href','#contact'))),

  ('prod-battery', 'Akumulator Energjie', 'PowerVault 10kWh',
   'Teknologji LiFePO4 — siguri maksimale, 6000+ cikle. Ruaj energjinë diellore për natën.',
   'battery',
   280000, '/ njësi', 'Çmimi',
   NULL, NULL, FALSE, NULL, 'blue',
   30,
   JSON_ARRAY(
     JSON_OBJECT('k','Kapaciteti',  'v','10 kWh'),
     JSON_OBJECT('k','Ciklet',      'v','6,000+'),
     JSON_OBJECT('k','Efikasiteti', 'v','96%')
   ),
   JSON_ARRAY(JSON_OBJECT('label','Bli Tani','variant','primary','href','#contact'))),

  ('prod-inverter', 'Inverter Hibrid', 'SmartWave Hybrid 8kW',
   'Inverter hibrid me WiFi dhe app dedikuar. Monitorim kohë reale nga telefoni.',
   'bolt',
   120000, '/ copë', 'Çmimi',
   NULL, NULL, FALSE, NULL, NULL,
   40,
   JSON_ARRAY(
     JSON_OBJECT('k','Fuqia',       'v','8 kW'),
     JSON_OBJECT('k','Efikasiteti', 'v','98.3%'),
     JSON_OBJECT('k','Monitorimi',  'v','App / WiFi')
   ),
   JSON_ARRAY(JSON_OBJECT('label','Bli Tani','variant','primary','href','#contact'))),

  ('prod-heater', 'Ngrohës Uji Diellor', 'ThermoSol 300L',
   'Kolektorë tubularë nën presion, antifreeze. Ideal për shtëpi dhe hotele. 100% inoks.',
   'leaf',
   85000, '/ sistemi', 'Çmimi',
   'Premium', 'gold', FALSE, NULL, NULL,
   50,
   JSON_ARRAY(
     JSON_OBJECT('k','Kapaciteti', 'v','300 Litra'),
     JSON_OBJECT('k','Sistemi',    'v','Nën Presion'),
     JSON_OBJECT('k','Materiali',  'v','100% Inoks')
   ),
   JSON_ARRAY(JSON_OBJECT('label','Bli Tani','variant','primary','href','#contact')));
