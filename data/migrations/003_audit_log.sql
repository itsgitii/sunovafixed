-- ═════════════════════════════════════════════════════════════════
-- SUNOVA · 003_audit_log.sql
-- Server-side audit log: every admin action, every login attempt
-- (success or failure), every state change. Read-only from the
-- admin UI later; here we just write to it.
-- ═════════════════════════════════════════════════════════════════

CREATE TABLE IF NOT EXISTS audit_log (
  id            BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  actor         VARCHAR(80)  NOT NULL,            -- 'admin' or 'public'
  action        VARCHAR(80)  NOT NULL,            -- 'login.success','lead.update', etc.
  target_type   VARCHAR(40)  NULL,                -- 'lead','review','product','session'
  target_id     INT UNSIGNED NULL,
  metadata      JSON         NULL,                -- per-action context
  ip_address    VARCHAR(45)  NULL,
  user_agent    VARCHAR(255) NULL,
  created_at    TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,

  INDEX idx_action_created (action, created_at),
  INDEX idx_actor_created  (actor, created_at),
  INDEX idx_target         (target_type, target_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
