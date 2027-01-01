// Careers: one for every account, kept gzipped. A save names the version it replaces, so that two devices cannot write over each other.
const zlib = require('zlib'), { isUtf8 } = require('buffer'), { promisify } = require('util'), outline = require('./outline'), together = require('./together'), Refusal = require('./refusal');
const gzip = promisify(zlib.gzip), gunzip = promisify(zlib.gunzip);
const MOST_SENT = 6 * 2 ** 20, MOST_UNPACKED = 12 * 2 ** 20; // bytes; the game itself stays under 3.4 MB
const LIST = 0x5b; // [
const COPIES = 4, APART = 12, DAYS = 30, STAY = 2; // earlier states that are kept for one account; hours between two of them; after so many days only the newest few stay
const SHELF = 12, ROOM = 8 * 2 ** 20; // careers beside the one that is played; bytes for them, and as many again for the earlier states: a real career takes less than one million, and the disk of the server is small

/** What a career says about itself: { career, club, season, played }, null for what is not there. It is read off the bytes, without building anything from them. */
function marksOf(plain, at) {
  const some = (name, form, most) => at[name] === undefined ? null : form.exec(plain.latin1Slice(at[name], Math.min(plain.length, at[name] + most)))?.[1] ?? null, number = (name, form = /^(\d{1,5})[,}\s]/) => { const n = some(name, form, 40); return n === null || n > 65535 ? null : Number(n); };
  return { career: some('id', /^"([a-z0-9]{1,16})"/, 20), club: number('me'), season: number('season'), played: number('career', /^\{\s*"p"\s*:\s*(\d{1,5})[,}\s]/) };
}
/** The career in the body of a request, checked: { data, marks }, `data` is gzipped. Only the outline is checked: `read` in the game's save.js looks at the rest. */
async function career(body, type = '') {
  const zipped = /^application\/gzip *(;|$)/i.test(type);
  if (zipped || /^application\/json *(;|$)/i.test(type)) try {
    const plain = zipped ? await gunzip(body, { maxOutputLength: MOST_UNPACKED }) : body, at = isUtf8(plain) && outline(plain, ['v', 'clubs', 'players', 'id', 'me', 'season', 'career']);
    if (at && /^1[\s,}]/.test(plain.latin1Slice(at.v, at.v + 2)) && plain[at.clubs] === LIST && plain[at.players] === LIST) return { data: await gzip(plain), marks: marksOf(plain, at) }; // the bytes as they came
  } catch { /* refused below */ }
  throw new Refusal(400, 'save');
}
/** The same for a career that is stored already; null when nobody can read it. */
async function marksIn(zipped) {
  try { const plain = await gunzip(zipped, { maxOutputLength: MOST_UNPACKED }), at = outline(plain, ['id', 'me', 'season', 'career']); return at ? marksOf(plain, at) : null; } catch { return null; }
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
  /** Writes down what the career now is. `facts` goes back to 0 when something has happened in it: then it has to be read again. The line-up alone changes nothing. MySQL works from left to right, so `facts` still sees the old values. */
  const mark = (db, id, m) => db.execute('INSERT INTO career_now (user_id, career, club, season, played) VALUES (?, ?, ?, ?, ?) AS n ON DUPLICATE KEY UPDATE facts = IF(career_now.career <=> n.career AND career_now.club <=> n.club AND career_now.season <=> n.season AND career_now.played <=> n.played, career_now.facts, 0), career = n.career, club = n.club, season = n.season, played = n.played', [id, m.career, m.club, m.season, m.played]);
  /** Accounts from before `career_now`: what they have stored is looked at once, before it is replaced. */
  async function known(db, id) {
    const [[n]] = await db.execute('SELECT season FROM career_now WHERE user_id = ?', [id]);
    if (n && n.season !== null) return;
    const [[s]] = await db.execute('SELECT data FROM saves WHERE user_id = ?', [id]), m = await marksIn(s.data);
    if (m) await mark(db, id, m);
  }
  /** Keeps the state that is about to be replaced, when the last one is old enough, a season is over, another career comes, or the player goes back to an earlier state. */
  async function keep(db, id, m) {
    const [made] = await db.execute(`INSERT INTO save_history (user_id, club, season, played, data, saved_at) SELECT s.user_id, n.club, n.season, n.played, s.data, s.updated_at FROM saves s LEFT JOIN career_now n ON n.user_id = s.user_id
      WHERE s.user_id = ? AND (n.user_id IS NULL OR NOT (n.career <=> ?) OR NOT (n.season <=> ?) OR n.played > ? OR NOT EXISTS (SELECT 1 FROM save_history h WHERE h.user_id = s.user_id AND h.saved_at > UTC_TIMESTAMP() - INTERVAL ${APART} HOUR))`, [id, m.career, m.season, m.played ?? 0]);
    if (!made.affectedRows) return;
    const [all] = await db.execute('SELECT id, LENGTH(data) AS n FROM save_history WHERE user_id = ? ORDER BY id DESC', [id]);
    let sum = 0;
    const old = all.filter(({ n }, i) => { sum += n; return i >= COPIES || (i > 0 && sum > ROOM); });
    if (old.length) await db.query('DELETE FROM save_history WHERE id IN (?)', [old.map(o => o.id)]);
  }
  /** Another career takes the place of the one that is played: that one goes to the shelf, unless it is there already, nothing has been played in it, or the shelf is full. Then it is still among the earlier states. */
  const toShelf = (db, id, m) => db.execute(`INSERT IGNORE INTO shelf (user_id, career, club, season, played, data, updated_at) SELECT s.user_id, n.career, n.club, n.season, n.played, s.data, s.updated_at FROM saves s JOIN career_now n ON n.user_id = s.user_id
    WHERE s.user_id = ? AND n.career IS NOT NULL AND NOT (n.career <=> ?) AND n.club IS NOT NULL AND n.season IS NOT NULL AND n.played > 0 AND (SELECT COUNT(*) FROM shelf x WHERE x.user_id = ?) < ${SHELF} AND LENGTH(s.data) + (SELECT COALESCE(SUM(LENGTH(y.data)), 0) FROM shelf y WHERE y.user_id = ?) <= ${ROOM}`, [id, m.career, id, id]);
  /** Stores a career over the version it replaces and gives the new version. The row is locked first, so of two at once only one gets through. */
  async function store(id, version, { data, marks }) {
    const done = await together(pool, async db => {
      if (!version) await db.execute('INSERT INTO saves (user_id, data) VALUES (?, ?)', [id, data]);
      else {
        const [[now]] = await db.execute('SELECT version FROM saves WHERE user_id = ? FOR UPDATE', [id]);
        if (now?.version !== version) return false;
        await known(db, id);
        await keep(db, id, marks);
        await toShelf(db, id, marks);
        await db.execute('UPDATE saves SET data = ?, version = version + 1, updated_at = UTC_TIMESTAMP() WHERE user_id = ?', [data, id]);
      }
      await mark(db, id, marks);
      if (marks.career) await db.execute('DELETE FROM shelf WHERE user_id = ? AND career = ? AND (season < ? OR (season = ? AND played <= ?))', [id, marks.career, marks.season, marks.season, marks.played]); // it is played now
      return true;
    }).catch(e => { if (e.code === 'ER_DUP_ENTRY') return false; throw e; });
    if (!done) throw new Refusal(409, 'moved-on', { save: await about(id) });
    return version + 1;
  }

  // ---------- the other careers, and earlier states ----------
  const line = ({ career, id, club, season, played, at }) => ({ id: career ?? id, club, season, played, at: at.getTime() });
  /** What else the account has, without the careers themselves: { careers, copies }, the newest first. */
  async function others(id) {
    const [careers] = await pool.execute('SELECT career, club, season, played, updated_at AS at FROM shelf WHERE user_id = ? ORDER BY updated_at DESC, career', [id]);
    const [copies] = await pool.execute('SELECT id, club, season, played, saved_at AS at FROM save_history WHERE user_id = ? ORDER BY id DESC', [id]);
    return { careers: careers.map(line), copies: copies.map(line) };
  }
  /** Lays a career on the shelf, over an earlier state of itself. One that has been played further stays: then it is 'older'. */
  const lay = (id, { data, marks: m }) => together(pool, async db => {
    if ([m.career, m.club, m.season, m.played].includes(null)) throw new Refusal(400, 'save');
    const [[u]] = await db.execute('SELECT id FROM users WHERE id = ? FOR UPDATE', [id]), [all] = await db.execute('SELECT career, season, played, LENGTH(data) AS n FROM shelf WHERE user_id = ?', [id]), same = all.find(c => c.career === m.career), further = c => c.season > m.season || (c.season === m.season && c.played > m.played);
    if (!u) throw new Refusal(401, 'session');
    const [[now]] = await db.execute('SELECT season, played FROM career_now WHERE user_id = ? AND career = ?', [id, m.career]); // it may be the one that is played, on another device
    if ((same && further(same)) || (now && further(now))) throw new Refusal(409, 'older');
    if ((!same && all.length >= SHELF) || data.length + all.reduce((sum, c) => sum + (c === same ? 0 : c.n), 0) > ROOM) throw new Refusal(409, 'shelf-full');
    await db.execute('REPLACE INTO shelf (user_id, career, club, season, played, data) VALUES (?, ?, ?, ?, ?, ?)', [id, m.career, m.club, m.season, m.played, data]);
  });
  const drop = (id, name) => pool.execute('DELETE FROM shelf WHERE user_id = ? AND career = ?', [id, String(name)]);
  /** One of them, gzipped. */
  async function other(id, { career: name, copy }) {
    const [[r]] = name ? await pool.execute('SELECT data FROM shelf WHERE user_id = ? AND career = ?', [id, name]) : await pool.execute('SELECT data FROM save_history WHERE user_id = ? AND id = ?', [id, /^\d{1,15}$/.test(copy) ? copy : 0]);
    if (!r) throw new Refusal(404, 'no-save');
    return r.data;
  }
  /** Earlier states of long ago take room and help nobody: only the newest few of each account stay. The month begins when a state was replaced, which is when the next one was written. */
  const sweep = () => pool.query(`DELETE h FROM save_history h JOIN (SELECT id, ROW_NUMBER() OVER w AS place, LAG(saved_at) OVER w AS replaced FROM save_history WINDOW w AS (PARTITION BY user_id ORDER BY id DESC)) r ON r.id = h.id WHERE r.place > ${STAY} AND r.replaced < UTC_TIMESTAMP() - INTERVAL ${DAYS} DAY`);
  return { about, load, store, others, lay, drop, other, sweep };
}
module.exports = { saves, career, versionOf, marksIn, MOST_SENT, COPIES, SHELF, ROOM, STAY };
