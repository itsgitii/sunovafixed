#!/usr/bin/env node
/* ═══════════════════════════════════════════════════════════════
   SUNOVA — migration runner.
   Reads every *.sql in data/migrations/ in alphabetical order and
   runs each statement against the configured MySQL database.

   Usage:  npm run migrate
═══════════════════════════════════════════════════════════════ */
const fs   = require('fs');
const path = require('path');
const pool = require('../db');

const MIGRATIONS_DIR = path.join(__dirname, '..', 'data', 'migrations');

(async () => {
  const files = fs.readdirSync(MIGRATIONS_DIR)
    .filter(f => f.endsWith('.sql'))
    .sort();

  if (!files.length) {
    console.log('No migrations found in', MIGRATIONS_DIR);
    process.exit(0);
  }

  for (const file of files) {
    const sql = fs.readFileSync(path.join(MIGRATIONS_DIR, file), 'utf8');

    // Split on ; that isn't inside quotes/comments — naive but fine for
    // our handwritten migration files.
    const statements = sql
      .split(/;\s*[\r\n]/)
      .map(s => s.replace(/--.*$/gm, '').trim())
      .filter(Boolean);

    // Errors that mean "this already happened" — fine to ignore so
    // migrations stay idempotent without needing IF NOT EXISTS support.
    const IGNORE = new Set([
      'ER_DUP_FIELDNAME',     // ALTER ADD COLUMN — already exists
      'ER_DUP_KEYNAME',       // CREATE INDEX — already exists
      'ER_TABLE_EXISTS_ERROR',// CREATE TABLE — already exists (we use IF NOT EXISTS but covers re-CREATEs)
      'ER_CANT_DROP_FIELD_OR_KEY' // DROP COLUMN/INDEX — wasn't there
    ]);

    console.log('▶ running ' + file + ' (' + statements.length + ' stmts)');
    let skipped = 0;
    for (const stmt of statements) {
      try { await pool.query(stmt); }
      catch (err) {
        if (IGNORE.has(err.code)) { skipped++; continue; }
        console.error('  ✗ ' + (err.code || 'ERR') + ' — ' + err.message);
        console.error('    while running: ' + stmt.slice(0, 80) + '…');
        await pool.end();
        process.exit(1);
      }
    }
    console.log('  ✓ ' + file + (skipped ? '  (skipped ' + skipped + ' already-applied)' : ''));
  }

  // Quick verify
  const [rows] = await pool.query('SELECT COUNT(*) AS n FROM products');
  console.log('  ' + rows[0].n + ' products in catalog');
  await pool.end();
})().catch(err => { console.error(err); process.exit(1); });
