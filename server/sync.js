// Brings the rows of one manager to what they should be and touches only those that differ: most of them are the same after every match, and everything that is written also goes into the log of MySQL.
const same = (ours, theirs) => ours === null || theirs === null ? ours === theirs : theirs instanceof Date ? ours === theirs.toISOString().slice(0, 10) : typeof ours === 'string' ? ours === theirs : Number(ours) === Number(theirs);
/** `where`: { column: value }, which rows these are. `columns`: their names, `rows`: lists in the same order. The pool has to have timezone 'Z'. */
module.exports = async (db, table, where, columns, rows) => {
  const names = Object.keys(where), mine = names.map(c => `${c} = ?`).join(' AND '), values = Object.values(where);
  const [[keys], [have]] = [await db.query(`SHOW KEYS FROM ${table} WHERE Key_name = 'PRIMARY'`), await db.query(`SELECT ${columns.join()} FROM ${table} WHERE ${mine}`, values)], key = keys.map(k => k.Column_name).filter(c => columns.includes(c)), at = key.map(c => columns.indexOf(c));
  const nameOf = list => at.map(i => list[i]).join(), there = new Map(have.map(r => { const l = columns.map(c => r[c]); return [nameOf(l), l]; })), wanted = new Map(rows.map(l => [nameOf(l), l]));
  const gone = [...there].filter(([k]) => !wanted.has(k)).map(([, l]) => at.map(i => l[i])), fresh = [...wanted].filter(([k, l]) => !there.get(k)?.every((v, i) => same(l[i], v))).map(([, l]) => l);
  if (gone.length) await db.query(`DELETE FROM ${table} WHERE user_id = ? AND (${key.join()}) IN (?)`, [where.user_id, gone]);
  if (fresh.length) await db.query(`INSERT INTO ${table} (user_id, ${columns.join()}) VALUES ? AS n ON DUPLICATE KEY UPDATE ${columns.map(c => `${c} = n.${c}`).join()}`, [fresh.map(l => [where.user_id, ...l])]);
  return { gone: gone.length, fresh: fresh.length };
};
