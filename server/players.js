// npm run players -- saka            shows who has this in his name, or everybody of a club with this name
// npm run players -- 12 value=90000  changes player number 12 for every career that begins from now on; careers that have begun stay as they are
const together = require('./together'), { rowOf, lineOf, overalls, PLAYER, PLAYERS } = require('./catalogue'), SHOWN = 40;
const whole = (from, to) => v => { const n = Number(v); return /^\d+$/.test(v) && n >= from && n <= to ? n : undefined; };
const FIELDS = { name: v => v.trim() && v.length <= 80 && !/[|<>"]/.test(v) ? v.trim() : undefined, age: whole(15, 50), nation: v => /^[A-Z]{3}$/.test(v) ? v : undefined, value: whole(0, 500000), contract: whole(2026, 2040), foot: v => ['left', 'right', 'both'].includes(v) ? v : undefined, height: whole(150, 220), potential: whole(40, 96) };
const key = s => s.toLowerCase().replace(/ /g, '-');

/** Changes one player: `changes` is { field: text }. A strength is what the game will show, so the correction of the list is taken off again. Gives the new row. */
async function change(pool, id, changes, G) {
  return together(pool, async db => {
    const [[p]] = await db.query(`${PLAYERS} WHERE id = ? FOR UPDATE`, [id]);
    if (!p) throw new Error(`There is no player ${id}.`);
    const q = { ...p }, names = (p.position === 'GK' ? G.GK_ATTR : G.ATTR).map(key), strengths = p.strengths.split(',').map(Number);
    for (const [field, text] of Object.entries(changes)) {
      if (names.includes(field)) {
        const n = whole(12, 99)(text);
        if (n === undefined) throw new Error(`${field} has to be a number from 12 to 99.`);
        strengths[names.indexOf(field)] = +(n - p.fix).toFixed(1);
      } else if (field === 'club') {
        const [[c]] = await db.query('SELECT id FROM clubs WHERE name = ? OR id = ? ORDER BY name = ? DESC LIMIT 1', [text, /^\d+$/.test(text) ? text : -1, text]);
        if (!c) throw new Error(`There is no club ${text}.`);
        Object.assign(q, { club: c.id, lent_by: null });
      } else if (field === 'position') {
        if (!G.POS.includes(text) || (text === 'GK') !== (p.position === 'GK')) throw new Error(`The position has to be one of ${G.POS.join(' ')}, and a goalkeeper stays one.`);
        q.position = text;
      } else {
        if (!Object.hasOwn(FIELDS, field)) throw new Error(`There is no ${field}. There are: ${[...Object.keys(FIELDS), 'position', 'club', ...names].join(', ')}.`);
        const v = FIELDS[field](text);
        if (v === undefined) throw new Error(`${field} cannot be ${text}.`);
        q[field] = field === 'potential' ? v - p.fix_potential : v;
      }
    }
    q.strengths = strengths.join();
    const line = lineOf(q), row = rowOf(line, id, overalls(G, [line])[0]);
    await db.query(`UPDATE players SET ${PLAYER.slice(1).map(c => `${c} = ?`).join()}, edited = TRUE WHERE id = ?`, [...row.slice(1), id]);
    await db.query('UPDATE catalogue SET revision = revision + 1 WHERE id = 1');
    return Object.fromEntries(PLAYER.map((c, i) => [c, row[i]]));
  });
}
const find = async (pool, text) => (await pool.query(`SELECT p.id, p.name, p.position, p.age, p.overall, LEAST(p.potential + p.fix_potential, 96) AS potential, p.value, p.contract, c.name AS club, p.edited FROM players p JOIN clubs c ON c.id = p.club WHERE p.name LIKE ? OR c.name = ? ORDER BY p.overall DESC LIMIT ${SHOWN}`, [`%${text.replace(/[\\%_]/g, '\\$&')}%`, text]))[0];
module.exports = { change, find };

async function main([first, ...rest]) {
  if (!first) throw new Error('Say who: npm run players -- saka');
  const pool = require('mysql2/promise').createPool(require('./db').settings().database);
  try {
    if (rest.length && rest.every(x => x.includes('='))) {
      if (!/^\d+$/.test(first)) throw new Error('To change somebody, begin with his number.');
      const p = await change(pool, +first, Object.fromEntries(rest.map(x => { const at = x.indexOf('='); return [x.slice(0, at).toLowerCase(), x.slice(at + 1)]; })), require('./rules'));
      process.stdout.write(`${p.name}: ${p.position}, ${p.overall}. New careers have him like this within a minute.\n`);
    } else console.table((await find(pool, [first, ...rest].join(' '))).map(({ id, edited, ...p }) => ({ number: id, ...p, changed: edited ? 'yes' : '' })));
  } finally { await pool.end(); }
}
if (require.main === module) main(process.argv.slice(2)).catch(e => { process.stderr.write(`${e.code || ''} ${e.message}\n`.trimStart()); process.exitCode = 1; });
