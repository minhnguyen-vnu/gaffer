// For the tests: an empty database for every test file (gaffer_test_login for login.test.js) and a server of its own for every test.
// Which MySQL: DB_HOST, DB_PORT, DB_USER, DB_PASSWORD; `npm test` (run.js) sets them. DB_NAME is never used, so the tests cannot empty a real database.
const fs = require('fs'), http = require('http'), path = require('path'), mysql = require('mysql2/promise'), { createApp } = require('../app');
const NAME = `gaffer_test_${path.basename(require.main.filename, '.test.js').replace(/\W/g, '_')}`, { DB_HOST = '127.0.0.1', DB_PORT = '3306', DB_USER = 'root', DB_PASSWORD = '' } = process.env;
if (!process.env.DB_HOST && !process.env.DB_PORT) throw new Error('Start the tests with `npm test`. Run like this they would use the MySQL of this computer.');
const place = { host: DB_HOST, port: Number(DB_PORT), user: DB_USER, password: DB_PASSWORD };
let pool = null;

/** Begins again with the tables of this SQL, or without a database when there is none. */
async function startOver(sql) {
  await pool?.end();
  const c = await mysql.createConnection({ ...place, multipleStatements: true });
  await c.query(`DROP DATABASE IF EXISTS ${NAME}; ${sql ? `CREATE DATABASE ${NAME}; USE ${NAME}; ${sql}` : ''}`);
  await c.end();
  pool = mysql.createPool({ ...place, database: NAME, timezone: 'Z' });
}
const SCHEMA = fs.readFileSync(path.join(__dirname, '../schema.sql'), 'utf8'), openDatabase = () => startOver(SCHEMA);
const closeDatabase = () => pool.end();
const rows = async (sql, values = []) => (await pool.query(sql, values))[0];

/** A server on a free port and no accounts, unless they are to be kept. It closes when the test `t` ends. */
async function serve(t, { keep = false, ...options } = {}) {
  if (!keep) await pool.query('DELETE FROM users');
  const server = createApp(pool, options);
  await new Promise(ok => server.listen(0, '127.0.0.1', ok));
  t.after(() => { server.stop(); server.closeAllConnections(); return new Promise(ok => server.close(ok)); });
  return { server, ...client(`http://127.0.0.1:${server.address().port}`) };
}
/** Ways to talk to the server at this address. */
function client(base) {
  /** Sends text and bytes as they are and anything else as JSON. `cookie` is a session as `session()` gives it. */
  const send = async (method, url, { body, cookie, type = 'application/json', headers: more } = {}) => {
    const headers = { ...more, ...(body !== undefined && { 'Content-Type': type }), ...(cookie !== undefined && { Cookie: cookie }) };
    const r = await fetch(base + url, { method, headers, body: body === undefined || typeof body === 'string' || body instanceof Uint8Array ? body : JSON.stringify(body) }), text = await r.text();
    let data = null;
    try { data = JSON.parse(text); } catch { /* not JSON: data stays null */ }
    return { status: r.status, headers: r.headers, text, data };
  };
  const post = (url, body, cookie) => send('POST', url, { body, cookie }), get = (url, cookie) => send('GET', url, { cookie });
  /** The status of a JSON post that comes from another address of this computer, such as 127.0.0.2. */
  const postFrom = (localAddress, url, body) => new Promise((ok, no) => http.request(base + url, { method: 'POST', localAddress, headers: { 'Content-Type': 'application/json' } }, r => { r.resume(); ok(r.statusCode); }).on('error', no).end(JSON.stringify(body)));
  /** The answer as it comes, with its body as bytes. Unlike fetch this leaves `..` in the path as it is, unpacks nothing and adds no headers. */
  const raw = (url, { method = 'GET', headers = {}, body } = {}) => new Promise((ok, no) => http.request(base, { path: url, method, headers }, r => {
    const parts = [];
    r.on('data', p => parts.push(p)).on('error', no).on('end', () => ok({ status: r.statusCode, headers: r.headers, body: Buffer.concat(parts) }));
  }).on('error', no).end(body));
  return { base, send, post, postFrom, get, raw };
}
/** The iam_token cookie an answer sets, taken apart: { value, attributes }. Undefined when there is none. */
function setCookie(r) {
  const line = r.headers.getSetCookie().find(c => c.startsWith('iam_token='));
  if (!line) return undefined;
  const [first, ...rest] = line.split(/; */);
  return { value: first.slice('iam_token='.length), attributes: Object.fromEntries(rest.map(a => { const [k, v = true] = a.split('='); return [k.toLowerCase(), v]; })) };
}
/** What a browser would send back after this answer. */
const session = r => { const c = setCookie(r); if (!c?.value) throw new Error(`no session in the answer (${r.status})`); return `iam_token=${c.value}`; };
module.exports = { NAME, SCHEMA, place, startOver, client, openDatabase, closeDatabase, rows, serve, setCookie, session };
