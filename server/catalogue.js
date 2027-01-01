// The clubs and players every new career begins with, in tables of their own. gaffer/data.js fills them (setup.js), the browsers get what is in the tables. Careers that have begun carry their own players and do not change.
const fs = require('fs'), path = require('path'), crypto = require('crypto'), together = require('./together');
const FILE = path.join(__dirname, '../gaffer/data.js'), AT_ONCE = 500, FRESH = 6e4; // rows in one statement; milliseconds until the server looks whether anything was changed
const GIVE_UP = 3e4, rest = ms => new Promise(ok => setTimeout(ok, ms).unref()); // milliseconds after which a question without an answer is asked again
const PATIENCE = 1000; // milliseconds that the first visitor waits for the database: after that he gets the file
const CLUB = ['id', 'name', 'country', 'tier', 'shirt', 'trim_colour', 'ground', 'capacity', 'europe', 'land', 'parent'];
const PLAYER = ['id', 'name', 'born', 'age', 'nation', 'position', 'club', 'value', 'contract', 'foot', 'height', 'lent_by', 'played', 'goals', 'assists', 'overall', 'potential', 'strengths', 'estimated', 'fix', 'fix_potential'];
const orNull = v => v === '' || v === undefined || v === null ? null : v;

/** A line of data.js as a row of the table, and back. `overall` comes from the rules of the game. */
function rowOf(line, id, overall) {
  const [name, born, age, nation, position, club, value, contract, foot, height, lent, last, strengths, potential, estimated, fix, fixPotential] = line.split('|'), [played, goals, assists] = last ? last.split(',').map(Number) : [null, null, null];
  return [id, name, orNull(born), +age, nation, position, +club, +value, +contract, foot, +height, lent === '' ? null : +lent, played, goals, assists, overall, +potential, strengths, estimated === '1', +fix || 0, +fixPotential || 0];
}
const lineOf = p => [p.name, p.born ?? '', p.age, p.nation, p.position, p.club, p.value, p.contract, p.foot, p.height, p.lent_by ?? '', p.played === null ? '' : [p.played, p.goals, p.assists].join(), p.strengths, p.potential, p.estimated ? 1 : 0, +p.fix, p.fix_potential].join('|');
const listOf = c => [c.name, c.country, c.tier, c.shirt, c.trim_colour, c.ground, c.capacity, c.europe, c.land ?? 0, c.parent ?? 0].slice(0, c.parent ? 10 : c.land ? 9 : 8);
/** How good these players are, by the rules of the game `G`. */
function overalls(G, lines) {
  const before = globalThis.GafferData;
  globalThis.GafferData = { clubs: [], players: lines.join('\n') };
  try { return G.parse().players.map(p => p.o); } finally { globalThis.GafferData = before; }
}
const PLAYERS = `SELECT ${PLAYER.map(c => c === 'born' ? "DATE_FORMAT(born, '%Y-%m-%d') AS born" : c).join()} FROM players`;

/** Brings the tables to what gaffer/data.js says, when that file is another one than last time. What was changed by hand stays. `rules` gives the rules of the game, which take a second to load. */
async function fill(db, rules, file = FILE) {
  const source = crypto.createHash('sha256').update(fs.readFileSync(file)).digest('base64url'), [[now]] = await db.query('SELECT source FROM catalogue WHERE id = 1');
  const [[c]] = await db.query('SELECT COUNT(*) AS n, MAX(id) AS last FROM clubs'), [[p]] = await db.query('SELECT COUNT(*) AS n, MAX(id) AS last FROM players');
  if (now?.source === source && [c, p].every(t => t.n && t.n === t.last + 1)) return null; // the same file, and nobody is missing
  const G = rules(), D = globalThis.GafferData, lines = D.players.trim().split('\n'), good = overalls(G, lines);
  const put = async (table, columns, rows) => {
    const keep = columns.slice(1).map(c => `${c} = IF(${table}.edited, ${table}.${c}, n.${c})`).join();
    for (let i = 0; i < rows.length; i += AT_ONCE) await db.query(`INSERT INTO ${table} (${columns.join()}) VALUES ? AS n ON DUPLICATE KEY UPDATE ${keep}`, [rows.slice(i, i + AT_ONCE)]);
  };
  await db.beginTransaction();
  try {
    await put('clubs', CLUB, D.clubs.map((c, id) => [id, ...c.slice(0, 8), c[8] || null, c[9] || null]));
    await put('players', PLAYER, lines.map((l, i) => rowOf(l, i, good[i])));
    await db.query('INSERT INTO catalogue (id, source, as_of, revision) VALUES (1, ?, ?, 1) AS n ON DUPLICATE KEY UPDATE source = n.source, as_of = n.as_of, revision = catalogue.revision + 1', [source, D.asOf]);
    await db.commit();
  } catch (e) { await db.rollback(); throw e; }
  return { clubs: D.clubs.length, players: lines.length };
}

/** For the server: the list as a script, like gaffer/data.js. `text()` gives { key, plain }, or null when the tables have nothing: then the file has to do. */
function catalogue(pool, { now = Date.now, complain = () => {} } = {}) {
  let kept = null, until = 0, work = null, first = null;
  async function make(revision, asOf) {
    const [clubs] = await pool.query(`SELECT ${CLUB.join()} FROM clubs ORDER BY id`), [players] = await pool.query(`${PLAYERS} ORDER BY id`);
    if (!clubs.length || !players.length || [clubs, players].some(l => l.some((r, i) => r.id !== i))) throw new Error('A club or a player is missing: run npm run setup'); // a gap would give everybody after it the wrong number
    return { key: `catalogue ${revision}`, revision, plain: Buffer.from(`// Squads: Wikipedia club pages (CC BY-SA 4.0). Birth dates and market values: transfermarkt-datasets (CC0). Strengths are estimates made for this game, not official ratings.\nwindow.GafferData = ${JSON.stringify({ asOf, clubs: clubs.map(listOf), players: players.map(lineOf).join('\n') })};\n`) };
  }
  async function look() {
    try {
      const [[c]] = await pool.query("SELECT revision, DATE_FORMAT(as_of, '%Y-%m-%d') AS as_of FROM catalogue WHERE id = 1");
      if (!c) kept = null; else if (c.revision !== kept?.revision) kept = await make(c.revision, c.as_of);
    } catch (e) { complain('The players could not be read from the database', e); } // what was there before goes on
    until = now() + FRESH;
    return kept;
  }
  /** Nobody waits for the database but the very first ones, and they not long: a list that is a minute old is as good, and the game has to open when the database does not answer. */
  async function text() {
    if (now() >= until) work ??= Promise.race([look(), rest(GIVE_UP)]).finally(() => { work = null; });
    await (first ??= Promise.race([work, rest(PATIENCE)]));
    return kept;
  }
  return { text };
}
module.exports = { fill, catalogue, rowOf, lineOf, overalls, PLAYER, PLAYERS };
