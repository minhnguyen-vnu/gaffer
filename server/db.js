// The settings of the server and the way to its database. They come from the environment or from .env, and the environment wins.
const path = require('path');
const HERE = ['127.0.0.1', 'localhost', '::1'], AWAY = ['ER_ACCESS_DENIED_ERROR', 'ER_DBACCESS_DENIED_ERROR', 'ER_BAD_DB_ERROR', 'ER_CON_COUNT_ERROR', 'ER_SERVER_SHUTDOWN'];

function yes(name) {
  const text = (process.env[name] || 'false').trim().toLowerCase();
  if (!['true', 'false'].includes(text)) throw new Error(`${name} must be true or false, not "${text}"`); // a slip here would silently switch off a protection
  return text === 'true';
}
/** All settings. `database` is what mysql2 needs to connect. */
function settings() {
  try { process.loadEnvFile(path.join(__dirname, '.env')); } catch (e) { if (e.code !== 'ENOENT') throw e; } // leaves alone what the environment already has
  const { HOST, PORT, DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME } = process.env, host = DB_HOST || '127.0.0.1';
  return {
    host: HOST || undefined, port: Number(PORT || 3000), secure: yes('COOKIE_SECURE'), proxy: yes('TRUST_PROXY'),
    database: {
      host, port: Number(DB_PORT || 3306), user: DB_USER || 'gaffer', password: DB_PASSWORD || '', database: DB_NAME || 'gaffer', connectTimeout: 5000,
      timezone: 'Z', // the tables hold UTC. Without this every time shifts by the time zone of this computer
      allowPublicKeyRetrieval: HERE.includes(host), // MySQL 8 asks for its key to hide the password in after every restart. Only on this computer nobody can come between and send another key
    },
  };
}
/** Whether an error means that the database cannot be reached or does not let us in, and not that a query is wrong. */
const down = e => e.fatal === true || AWAY.includes(e.code);
module.exports = { settings, down };
