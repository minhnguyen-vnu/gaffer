// Tables of friends: a small ranking that only its members see. Whoever has the code can join. The one who has been in it longest looks after it.
const crypto = require('crypto'), allOrNothing = require('./together'), Refusal = require('./refusal'), { tallyOf } = require('./ranking'), { records } = require('./records'), { feeds } = require('./feed');
const LETTERS = '23456789ABCDEFGHJKMNPQRSTVWXYZ', LENGTH = 6, CODE = new RegExp(`^[${LETTERS}]{${LENGTH}}$`); // without those that look like others
const MINE = 5, MEMBERS = 50, SHORTEST = 2, LONGEST = 30, AGAIN = 5; // tables of one manager; managers in a table; characters in its name; tries for a code nobody has
const newCode = () => Array.from({ length: LENGTH }, () => LETTERS[crypto.randomInt(LETTERS.length)]).join('');

/** What somebody sent for a new table, checked: { name, x }. `x` are his results, or null when he has no career yet. */
function newCircle({ name, tally }) {
  const text = typeof name === 'string' ? name.normalize('NFC').replace(/[\s\p{C}]+/gu, ' ').trim() : '', size = [...text].length;
  if (size < SHORTEST || size > LONGEST) throw new Refusal(400, 'name');
  return { name: text, x: tallyOf(tally) };
}
/** A code as somebody types it: small letters and gaps do not matter. */
function codeOf(code) {
  const text = typeof code === 'string' ? code.replace(/[\s-]/g, '').toUpperCase() : '';
  if (!CODE.test(text)) throw new Refusal(404, 'no-table');
  return text;
}
/** `ranking` keeps the results of everybody, those who are only in tables of friends too. */
function circles(pool, ranking, league = { show: async () => [] }) {
  const together = work => allOrNothing(pool, work);
  /** Puts somebody in. His own row is locked first and then the table, always in this order, so two requests never wait for each other. */
  async function enter(db, id, circle) {
    const [[{ n }]] = await db.execute('SELECT COUNT(*) AS n FROM circle_members WHERE circle_id = ?', [circle]);
    if (n >= MEMBERS) throw new Refusal(409, 'table-full');
    await db.execute('INSERT INTO circle_members (circle_id, user_id) VALUES (?, ?)', [circle, id]);
  }
  async function room(db, id) {
    const [[u]] = await db.execute('SELECT id FROM users WHERE id = ? FOR UPDATE', [id]);
    if (!u) throw new Refusal(401, 'session');
    const [[{ n }]] = await db.execute('SELECT COUNT(*) AS n FROM circle_members WHERE user_id = ?', [id]);
    if (n >= MINE) throw new Refusal(409, 'tables-full');
  }
  async function create(id, { name, x }) {
    for (let i = 1; ; i++) {
      try {
        await together(async db => {
          await room(db, id);
          const [{ insertId }] = await db.execute('INSERT INTO circles (code, name, night) VALUES (?, ?, ?)', [newCode(), name, league.night?.() ?? null]);
          await enter(db, id, insertId);
        });
        break;
      } catch (e) { if (e.code !== 'ER_DUP_ENTRY' || i === AGAIN) throw e; } // somebody has this code already
    }
    if (x) await ranking.note(id, x);
  }
  async function join(id, code, x) {
    await together(async db => {
      const [[known]] = await db.execute('SELECT 1 FROM circle_members m JOIN circles c ON c.id = m.circle_id WHERE c.code = ? AND m.user_id = ?', [code, id]);
      if (known) return;
      await room(db, id);
      const [[c]] = await db.execute('SELECT id FROM circles WHERE code = ? FOR UPDATE', [code]);
      if (!c) throw new Refusal(404, 'no-table');
      await enter(db, id, c.id);
    }).catch(e => { if (e.code !== 'ER_DUP_ENTRY') throw e; }); // a second tap was faster
    if (x) await ranking.note(id, x);
  }
  /** Takes `name` out, or the one who asks when there is no name. Only who looks after the table may send others away. */
  async function part(id, code, name) {
    const gone = await together(async db => {
      const [[c]] = await db.execute('SELECT id FROM circles WHERE code = ? FOR UPDATE', [code]);
      const [members] = c ? await db.execute('SELECT m.user_id, u.username FROM circle_members m JOIN users u ON u.id = m.user_id WHERE m.circle_id = ? ORDER BY m.joined_at, m.user_id', [c.id]) : [[]];
      if (!members.some(m => m.user_id === id)) throw new Refusal(404, 'no-table');
      const who = name === undefined ? members.find(m => m.user_id === id) : members.find(m => m.username === name);
      if (!who) return null; // he has left by himself meanwhile
      if (who.user_id !== id && members[0].user_id !== id) throw new Refusal(403, 'not-yours');
      if (members.length === 1) await db.execute('DELETE FROM circles WHERE id = ?', [c.id]);
      else await db.execute('DELETE FROM circle_members WHERE circle_id = ? AND user_id = ?', [c.id, who.user_id]);
      if (who.user_id !== id) await db.execute('UPDATE circles SET code = ? WHERE id = ?', [newCode(), c.id]); // or he would come back with the old one. When somebody else has this code already, all of it is taken back
      return who.user_id;
    });
    if (gone) await ranking.forget(gone);
  }
  /** Every table somebody is in, each with its members, the best first, and its records. */
  async function list(id) {
    const [found] = await pool.execute(`SELECT c.id, c.code, c.name, u.id AS user_id, u.username, o.joined_at, m.club, m.season, m.played, m.won, m.trophies, m.points
      FROM circle_members me JOIN circles c ON c.id = me.circle_id JOIN circle_members o ON o.circle_id = c.id JOIN users u ON u.id = o.user_id LEFT JOIN managers m ON m.user_id = u.id
      WHERE me.user_id = ? ORDER BY me.joined_at, c.id, m.points IS NULL, m.points DESC, m.played, u.id`, [id]);
    const tables = new Map();
    for (const r of found) tables.set(r.id, [...(tables.get(r.id) || []), r]);
    const lists = [...tables.values()], games = await league.show(id, lists.map(l => ({ id: l[0].id, members: l.map(r => ({ id: r.user_id, name: r.username })) }))), people = lists.map(l => l.map(r => [r.user_id, r.username])), [best, news] = await Promise.all([records(pool, people), feeds(pool, people)]);
    return lists.map((l, i) => {
      const first = [...l].sort((a, b) => a.joined_at - b.joined_at || a.user_id - b.user_id)[0];
      return { code: l[0].code, name: l[0].name, mine: first.user_id === id, members: l.map(r => ({ name: r.username, ...(r.club === null ? { club: null } : { club: r.club, season: r.season, played: r.played, won: r.won, trophies: r.trophies.split('.').map(Number), points: r.points }) })), ...(news[i].length && { news: news[i] }), ...(best[i] && { records: best[i] }), ...(games[i] && { league: games[i] }) };
    });
  }
  /** Who deletes his account leaves without a word: tables that nobody is in any more are cleared away, and results that nobody sees. */
  async function sweep() {
    await pool.query('DELETE c FROM circles c LEFT JOIN circle_members m ON m.circle_id = c.id WHERE m.user_id IS NULL AND c.created_at < UTC_TIMESTAMP() - INTERVAL 1 HOUR');
    await pool.query('DELETE m FROM managers m LEFT JOIN circle_members f ON f.user_id = m.user_id WHERE NOT m.open AND f.user_id IS NULL AND m.updated_at < UTC_TIMESTAMP() - INTERVAL 1 HOUR');
  }
  return { create, join, part, list, sweep };
}
module.exports = { circles, newCircle, codeOf, LETTERS, MINE, MEMBERS };
