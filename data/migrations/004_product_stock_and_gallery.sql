-- ═════════════════════════════════════════════════════════════════
-- SUNOVA · 004_product_stock_and_gallery.sql
-- Two new columns on products:
--   stock   INT NULL  — total units (NULL = not tracked)
--   images  JSON NULL — gallery [{ "url":..., "alt":... }, …]
--                       image_url is the hero; this list is extra.
-- The runner ignores ER_DUP_FIELDNAME so re-running is safe.
-- ═════════════════════════════════════════════════════════════════

ALTER TABLE products ADD COLUMN stock  INT UNSIGNED NULL AFTER active;
ALTER TABLE products ADD COLUMN images JSON         NULL AFTER image_url;
