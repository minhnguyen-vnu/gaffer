// npm run setup: makes the database and its tables. It can be run again at any time and loses nothing.
const fs = require('fs'), path = require('path'), mysql = require('mysql2/promise'), { settings } = require('./db');

async function setup() {
  const { database: name, ...server } = settings().database, db = await mysql.createConnection({ ...server, multipleStatements: true }), own = mysql.escapeId(name);
  try {
    await db.query(`CREATE DATABASE IF NOT EXISTS ${own}; USE ${own}; ${fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8')}`);
    const [gmail] = await db.query("SHOW COLUMNS FROM users LIKE 'gmail'"); // tables of the first schema do not have it
    if (!gmail.length) await db.query('ALTER TABLE users ADD COLUMN gmail VARCHAR(254) NULL AFTER password_hash, ADD UNIQUE KEY users_gmail_key (gmail)');
  } finally { await db.end(); }
  return name;
}
setup().then(
  name => process.stdout.write(`The database ${name} is ready.\n`),
  e => { process.stderr.write(`The database is not ready: ${e.code || ''} ${e.message}\nCheck the settings that begin with DB_ in server/.env.\n`); process.exitCode = 1; },
);
