// What players write to the people who make the game. `npm run notes` shows the newest ones.
const Refusal = require('./refusal'), LEAST = 5, MOST = 1000, ABOUT = 120, ROOM = 20000, SHOWN = 40; // characters in a note and about it; notes in the table; notes on the screen
/** Without signs that do something instead of showing something: a note is read in a terminal. */
const plain = text => text.normalize('NFC').replace(/\r\n?/g, '\n').replace(/[^\P{C}\n]/gu, '').replace(/\n{3,}/g, '\n\n').trim();
/** What somebody sent, checked: { text, about }. `about` says which page it is about and how big the screen is. */
function newNote({ text, about }) {
  if (typeof text !== 'string' || (about !== undefined && typeof about !== 'string')) throw new Refusal(400, 'form');
  const t = plain(text), size = [...t].length;
  if (size < LEAST || size > MOST) throw new Refusal(400, 'text');
  return { text: t, about: [...plain(about || '').replace(/\n/g, ' ')].slice(0, ABOUT).join('') };
}
const notes = pool => ({
  async add(id, { text, about }) {
    const [r] = await pool.execute('INSERT INTO notes (user_id, text, about) SELECT ?, ?, ? FROM DUAL WHERE (SELECT COUNT(*) FROM (SELECT 1 FROM notes LIMIT ?) AS n) < ?', [id ?? null, text, about, String(ROOM), ROOM]);
    if (!r.affectedRows) throw new Refusal(503, 'down'); // full: nobody has cleared it for a long time
  },
  async newest() { return (await pool.query(`SELECT n.id, n.created_at, u.username, n.about, n.text FROM notes n LEFT JOIN users u ON u.id = n.user_id ORDER BY n.id DESC LIMIT ${SHOWN}`))[0]; },
});
module.exports = { notes, newNote };

/** On the command line: the newest notes, the last one at the bottom. */
async function show() {
  const db = require('mysql2/promise').createPool(require('./db').settings().database);
  try {
    const list = await notes(db).newest();
    for (const n of list.reverse()) process.stdout.write(`#${n.id}  ${n.created_at.toISOString().slice(0, 16).replace('T', ' ')} UTC  ${n.username || 'a guest'}  ${n.about}\n${n.text}\n\n`);
    if (!list.length) process.stdout.write('Nobody has written yet.\n');
  } finally { await db.end(); }
}
if (require.main === module) show().catch(e => { process.stderr.write(`${e.code || ''} ${e.message}\n`); process.exitCode = 1; });
