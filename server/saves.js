// Careers: one for every account, kept gzipped. A save names the version it replaces, so that two devices cannot write over each other.
const zlib = require('zlib'), { isUtf8 } = require('buffer'), { promisify } = require('util'), outline = require('./outline'), Refusal = require('./refusal');
const gzip = promisify(zlib.gzip), gunzip = promisify(zlib.gunzip);
const MOST_SENT = 6 * 2 ** 20, MOST_UNPACKED = 12 * 2 ** 20; // bytes; the game itself stays under 3.4 MB
const LIST = 0x5b; // [

/** The career in the body of a request, checked and gzipped. Only the outline is checked: `read` in the game's save.js looks at the rest. */
async function career(body, type = '') {
  const zipped = /^application\/gzip *(;|$)/i.test(type);
  if (zipped || /^application\/json *(;|$)/i.test(type)) try {
    const plain = zipped ? await gunzip(body, { maxOutputLength: MOST_UNPACKED }) : body, at = isUtf8(plain) && outline(plain, ['v', 'clubs', 'players']);
    if (at && /^1[\s,}]/.test(plain.latin1Slice(at.v, at.v + 2)) && plain[at.clubs] === LIST && plain[at.players] === LIST) return await gzip(plain); // the bytes as they came
  } catch { /* refused below */ }
  throw new Refusal(400, 'save');
}
/** The version a save replaces, 0 for the first one. */
function versionOf(text) {
  if (!/^\d{1,10}$/.test(text)) throw new Refusal(400, 'version');
  return Number(text);
}

function saves(pool) {
  const outline = s => s ? { version: s.version, at: s.updated_at.getTime() } : null; // right only when the pool has timezone 'Z'
  /** Which career an account has: { version, at }, or null. Without the career itself, which is big. */
  async function about(id) {
    const [[s]] = await pool.execute('SELECT version, updated_at FROM saves WHERE user_id = ?', [id]);
    return outline(s);
  }
  /** The career too, gzipped: { version, at, data }, or null. */
  async function load(id) {
    const [[s]] = await pool.execute('SELECT version, updated_at, data FROM saves WHERE user_id = ?', [id]);
    return s ? { ...outline(s), data: s.data } : null;
  }
  /** Stores a career over the version it replaces and gives the new version. The database compares, in the same statement, so of two at once only one gets through. */
  async function store(id, version, data) {
    const [{ affectedRows }] = version
      ? await pool.execute('UPDATE saves SET data = ?, version = version + 1, updated_at = UTC_TIMESTAMP() WHERE user_id = ? AND version = ?', [data, id, version])
      : await pool.execute('INSERT INTO saves (user_id, data) VALUES (?, ?)', [id, data]).catch(e => { if (e.code === 'ER_DUP_ENTRY') return [{ affectedRows: 0 }]; throw e; });
    if (!affectedRows) throw new Refusal(409, 'moved-on', { save: await about(id) });
    return version + 1;
  }
  return { about, load, store };
}
module.exports = { saves, career, versionOf, MOST_SENT };
