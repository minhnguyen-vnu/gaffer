// What players write to the people who make the game. `npm run notes` shows the newest ones.
const again = require('./again'), Refusal = require('./refusal'), LEAST = 5, MOST = 1000, ABOUT = 120, ROOM = 20000, CLEARED = 100, SHOWN = 40; // characters in a note and about it; notes in the table; how many go when it is full; notes on the screen
/** Without signs that do something instead of showing something: a note is read in a terminal. */
const plain = text => text.normalize('NFC').replace(/\r\n?/g, '\n').replace(/[^\P{C}\n]/gu, '').replace(/\n{3,}/g, '\n\n').trim();
/** What somebody sent, checked: { text, about }. `about` says which page it is about and how big the screen is. */
function newNote({ text, about }) {
  if (typeof text !== 'string' || (about !== undefined && typeof about !== 'string')) throw new Refusal(400, 'form');
  const t = plain(text), size = [...t].length;
  if (size < LEAST || size > MOST) throw new Refusal(400, 'text');
  return { text: t, about: [...plain(about || '').replace(/\n/g, ' ')].slice(0, ABOUT).join('') };
}
const notes = (pool, room = ROOM) => ({
  async add(id, { text, about }) {
    const full = async () => (await pool.query('SELECT COUNT(*) AS n FROM notes'))[0][0].n >= room; // counted by itself: together with the writing it would lock the notes of others
    if (await full()) await again(() => pool.query('DELETE FROM notes WHERE user_id IS NULL ORDER BY id LIMIT ?', [CLEARED])); // the oldest ones of guests make room, or one stranger could close the box for everybody
    if (await full()) throw new Refusal(503, 'down');
    await pool.execute('INSERT INTO notes (user_id, text, about) VALUES (?, ?, ?)', [id ?? null, text, about]);
  },
  async newest() { return (await pool.query(`SELECT n.id, n.created_at, u.username, n.about, n.text FROM notes n LEFT JOIN users u ON u.id = n.user_id ORDER BY n.id DESC LIMIT ${SHOWN}`))[0]; },
});
module.exports = { notes, newNote };

/** On the command line: the newest notes, the last one at the bottom. What somebody wrote stands further in, so that nobody can write a line that looks like the head of another note. */
async function show() {
  const db = require('mysql2/promise').createPool(require('./db').settings().database);
  try {
    const list = await notes(db).newest();
    for (const n of list.reverse()) process.stdout.write(`#${n.id}  ${n.created_at.toISOString().slice(0, 16).replace('T', ' ')} UTC  ${n.username || 'a guest'}  ${n.about}\n${n.text.replace(/^/gm, '    ')}\n\n`);
    if (!list.length) process.stdout.write('Nobody has written yet.\n');
  } finally { await db.end(); }
}
if (require.main === module) show().catch(e => { process.stderr.write(`${e.code || ''} ${e.message}\n`); process.exitCode = 1; });
