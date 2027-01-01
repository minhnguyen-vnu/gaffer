// npm run setup: makes the database and its tables. It can be run again at any time and loses nothing.
const fs = require('fs'), path = require('path'), mysql = require('mysql2/promise'), { settings } = require('./db'), { fill } = require('./catalogue');

async function setup() {
  const { database: name, ...server } = settings().database, db = await mysql.createConnection({ ...server, multipleStatements: true }), own = mysql.escapeId(name);
  try {
    await db.query(`CREATE DATABASE IF NOT EXISTS ${own}; USE ${own}; ${fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8')}`);
    const [gmail] = await db.query("SHOW COLUMNS FROM users LIKE 'gmail'"); // tables of the first schema do not have it
    if (!gmail.length) await db.query('ALTER TABLE users ADD COLUMN gmail VARCHAR(254) NULL AFTER password_hash, ADD UNIQUE KEY users_gmail_key (gmail)');
    const [edition] = await db.query("SHOW COLUMNS FROM career_now LIKE 'edition'");
    if (!edition.length) await db.query('ALTER TABLE career_now ADD COLUMN edition TINYINT UNSIGNED NOT NULL DEFAULT 0 AFTER facts');
    const [shows] = await db.query("SHOW COLUMNS FROM settings LIKE 'shows'");
    if (!shows.length) await db.query('ALTER TABLE settings ADD COLUMN shows BOOLEAN NULL AFTER relaxed');
    const [night] = await db.query("SHOW COLUMNS FROM circles LIKE 'night'");
    if (!night.length) await db.query('ALTER TABLE circles ADD COLUMN night DATE NULL AFTER created_at');
    const [level] = await db.query("SHOW COLUMNS FROM managers LIKE 'level'");
    if (!level.length) await db.query('ALTER TABLE managers ADD COLUMN level SMALLINT UNSIGNED NOT NULL DEFAULT 1000 AFTER points, ADD COLUMN duels INT UNSIGNED NOT NULL DEFAULT 0 AFTER level');
    const [minute] = await db.query("SHOW COLUMNS FROM live_matches LIKE 'minute'");
    if (minute.length) await db.query('ALTER TABLE live_matches CHANGE minute ticks SMALLINT UNSIGNED NOT NULL');
    await fill(db, () => require('./rules'));
    const [old] = await db.query("SHOW TABLES LIKE 'signings'"); // `moves` has them now, and more
    if (old.length) { // also after the version before this one has run again for a while: what it stored has to be read once more
      await db.query('UPDATE career_now SET edition = 0');
      await db.query('DROP TABLE signings');
    }
  } finally { await db.end(); }
  return name;
}
setup().then(
  name => process.stdout.write(`The database ${name} is ready.\n`),
  e => { process.stderr.write(`The database is not ready: ${e.code || ''} ${e.message}\nCheck the settings that begin with DB_ in server/.env.\n`); process.exitCode = 1; },
);
