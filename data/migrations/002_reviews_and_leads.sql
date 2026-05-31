-- ═════════════════════════════════════════════════════════════════
-- SUNOVA · 002_reviews_and_leads.sql
-- Adds reviews (moderated testimonials) and leads (contact form
-- submissions) tables. Seeds reviews from the 5 testimonials that
-- were hardcoded into index.html.
-- ═════════════════════════════════════════════════════════════════

CREATE TABLE IF NOT EXISTS reviews (
  id            INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  customer_name VARCHAR(120) NOT NULL,
  customer_role VARCHAR(160) NULL,           -- 'Tiranë — Sistem 10kW'
  text          TEXT         NOT NULL,
  stars         TINYINT      NOT NULL DEFAULT 5,
  approved      BOOLEAN      NOT NULL DEFAULT FALSE,
  sort_order    INT          NOT NULL DEFAULT 0,
  created_at    TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at    TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  INDEX idx_approved_sort (approved, sort_order),
  CHECK (stars BETWEEN 1 AND 5)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS leads (
  id            INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name          VARCHAR(120) NOT NULL,
  phone         VARCHAR(40)  NULL,
  email         VARCHAR(160) NULL,
  product       VARCHAR(160) NULL,            -- selected dropdown option
  message       TEXT         NULL,
  status        ENUM('new','contacted','converted','spam') NOT NULL DEFAULT 'new',
  notes         TEXT         NULL,            -- admin-only notes
  source        VARCHAR(40)  NOT NULL DEFAULT 'web-form',
  ip_address    VARCHAR(45)  NULL,            -- IPv4 or IPv6
  user_agent    VARCHAR(255) NULL,
  created_at    TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  contacted_at  TIMESTAMP    NULL,

  INDEX idx_status_created (status, created_at),
  INDEX idx_created (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ── Seed reviews (the 5 testimonials currently hardcoded) ───────
INSERT IGNORE INTO reviews (id, customer_name, customer_role, text, stars, approved, sort_order)
VALUES
  (1, 'Artan Kelmendi',  'Tiranë — Sistem 10kW',
   'Vendosa panelet SUNOVA. Fatura u ul me 95%. Cilësia e inoksit është supreme — asnjë ndryshk, asnjë problem.',
   5, TRUE, 10),
  (2, 'Mirela Hoxha',    'Durrës — Dush Diellor',
   'Dusha AquaNova — çmim fantastik dhe cilësi europiane. Ekipi SUNOVA instali brenda 4 orëve. Profesionistë të vërtetë!',
   5, TRUE, 20),
  (3, 'Besnik Gjoka',    'Shkodër — Sistem + Baterë',
   '100% të pavarur nga rrjeti. SUNOVA kursen €200/muaj për familjen time. Investimi u kthye brenda 3 viteve!',
   5, TRUE, 30),
  (4, 'Erion Mema',      'Sarandë — Hotelier',
   'Hoteli ynë instaloi 50 dushe SUNOVA. Kursim 70% në energji termike. Inoksi duket si i ri edhe pas 2 vitesh.',
   5, TRUE, 40),
  (5, 'Lulzim Brahimi',  'Korçë — Ngrohës 300L',
   'ThermoSol 300L — uji i nxehtë çdo ditë pa paguar asgjë. Investimi u kthye brenda 14 muajve!',
   5, TRUE, 50);
