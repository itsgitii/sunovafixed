/* ═══════════════════════════════════════════════════════════════
   MySQL connection pool.
   Reads connection details from environment variables (or .env at
   project root). Sensible localhost defaults so it Just Works for
   the dev machine in the MySQL Workbench screenshot.

   Required env vars (or .env):
     DB_HOST     default 'localhost'
     DB_PORT     default 3306
     DB_USER     default 'root'
     DB_PASSWORD default ''         ← set this!
     DB_NAME     default 'sunova'
═══════════════════════════════════════════════════════════════ */
const fs   = require('fs');
const path = require('path');

// Tiny .env loader (no `dotenv` dependency).
const envPath = path.join(__dirname, '.env');
if (fs.existsSync(envPath)) {
  fs.readFileSync(envPath, 'utf8').split(/\r?\n/).forEach(line => {
    const m = line.match(/^\s*([A-Z_][A-Z0-9_]*)\s*=\s*(.*?)\s*$/);
    if (m && !(m[1] in process.env)) {
      process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
    }
  });
}

const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host:               process.env.DB_HOST     || 'localhost',
  port:        +(    process.env.DB_PORT)    || 3306,
  user:               process.env.DB_USER     || 'root',
  password:           process.env.DB_PASSWORD || '',
  database:           process.env.DB_NAME     || 'sunova',
  waitForConnections: true,
  connectionLimit:    10,
  queueLimit:         0,
  charset:            'utf8mb4',
  dateStrings:        false
});

// Surface connection errors loudly on boot so config typos are obvious.
pool.getConnection()
  .then(c => { c.release(); console.log('  [db] connected as ' + (process.env.DB_USER || 'root') + '@' + (process.env.DB_HOST || 'localhost') + '/' + (process.env.DB_NAME || 'sunova')); })
  .catch(err => console.error('  [db] ✗ ' + err.code + ' — ' + err.message));

module.exports = pool;
