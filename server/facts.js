// What a career says about its manager, read by the game's own rules and put into tables: finished seasons, who came and left, the team, the matches, and the numbers of the ranking. It happens after the answer to the player, one career after the other, and at most once a minute for each player.
const together = require('./together'), { tallyOf } = require('./ranking'), { marksIn } = require('./saves'), sync = require('./sync'), { thread } = require('./thread'), { keep } = require('./feed');
const EDITION = 3; // goes up when more is read out of a career: then every career is read once more
const OLD = 20; // careers from before these tables that are read in one go

/** A career without a whole team plays no matches against others. */
const keepTeam = (db, id, version, club, team) => !team ? db.execute('DELETE FROM teams WHERE user_id = ?', [id]) : db.execute('INSERT INTO teams (user_id, club, strength, version, side) VALUES (?, ?, ?, ?, ?) AS n ON DUPLICATE KEY UPDATE club = n.club, strength = n.strength, version = n.version, side = n.side', [id, club, team.strength, version, JSON.stringify(team)]);
/** `changed(id)` is called when something new is in the tables. `pause`: milliseconds in which saves are gathered, so that one account is read at most once in that time. Careers that wait are not kept in memory: `facts` is 0 in the database until they have been read, also after a restart. */
function facts(pool, ranking, changed, complain, pause = 0, R = thread()) {
  const waiting = new Set(); // accounts
  let work = null, clock = null, over = false;
  /** What there is to read of an account: { version, data, marks }, or null when nothing has happened in its career since the last time. Most saves only change the line-up. */
  async function news(id) {
    const [[now]] = await pool.execute('SELECT s.version, n.facts, n.edition, n.career, n.club, n.season, n.played FROM saves s LEFT JOIN career_now n ON n.user_id = s.user_id WHERE s.user_id = ?', [id]);
    if (!now || (now.facts > 0 && now.edition === EDITION)) return null;
    const [[s]] = await pool.execute('SELECT data FROM saves WHERE user_id = ? AND version = ?', [id, now.version]);
    return s ? { version: now.version, data: s.data, marks: now.season === null ? await marksIn(s.data) : now } : null; // without `s` a newer one has just come, and has been noted
  }
  async function one(id) {
    const n = await news(id);
    if (!n) return;
    let f;
    try { f = await R.ask({ data: n.data }); } catch (e) { if (over) return; complain('A career could not be read', e); f = null; } // it stays as it is; only the page of the manager knows nothing of it
    const x = f && tallyOf(f.line), { marks, version } = n;
    const fresh = await together(pool, async db => {
      const [[now]] = await db.execute('SELECT version FROM saves WHERE user_id = ? FOR UPDATE', [id]);
      if (now?.version !== version) return false; // a newer one is on its way
      await db.execute('INSERT INTO career_now (user_id, career, club, season, played, facts, edition) VALUES (?, ?, ?, ?, ?, ?, ?) AS n ON DUPLICATE KEY UPDATE career = n.career, club = n.club, season = n.season, played = n.played, facts = n.facts, edition = n.edition', [id, marks?.career ?? null, marks?.club ?? null, marks?.season ?? null, marks?.played ?? null, version, EDITION]);
      if (!f) return true;
      await sync(db, 'seasons', { user_id: id }, ['season', 'club', 'league', 'place', 'teams', 'played', 'won', 'drawn', 'lost', 'trophies'], f.seasons);
      await sync(db, 'moves', { user_id: id }, ['n', 'season', 'way', 'player', 'name', 'other', 'fee', 'club'], f.moves);
      await sync(db, 'squads', { user_id: id }, ['player', 'name', 'position', 'age', 'shirt', 'captain', 'overall', 'value', 'played', 'goals', 'assists', 'rating'], f.squad);
      await sync(db, 'yearbook', { user_id: id }, ['season', 'club', 'player', 'name', 'position', 'played', 'goals', 'assists', 'rating'], f.years);
      await keepTeam(db, id, version, f.now.club, f.team);
      await keep(db, id, marks?.career ?? '', f);
      const w = f.now; // matches of earlier seasons stay, unless this is another career or he has gone back to an earlier state
      await db.query('DELETE FROM results WHERE user_id = ? AND (NOT career <=> ? OR season > ? OR (season = ? AND step > ?))', [id, w.career, w.season, w.season, w.step]);
      const parts = new Map([[`${w.season} ${w.club}`, []]]); // by season and club: what is there of another club in the same year stays
      for (const r of f.results) { const k = `${r[0]} ${r[5]}`; parts.set(k, [...(parts.get(k) || []), r]); }
      for (const [k, rows] of parts) await sync(db, 'results', { user_id: id, season: +k.split(' ')[0], club: +k.split(' ')[1] }, ['season', 'step', 'career', 'day', 'competition', 'club', 'opponent', 'home', 'scored', 'conceded', 'pens_for', 'pens_against'], rows);
      return true;
    });
    if (!fresh) return;
    if (x) await ranking.update(id, x);
    changed(id);
  }
  async function run() {
    const turn = [...waiting];
    waiting.clear(); // whoever comes from now on has the next turn
    for (const id of turn) {
      if (over) break;
      await one(id).catch(e => { if (!over) complain('What a career says was not written down', e); });
    }
    work = null;
    soon();
  }
  function soon() { if (!over && !work && waiting.size) (clock ??= setTimeout(begin, pause)).unref(); }
  function begin() { clearTimeout(clock); clock = null; if (waiting.size) work ??= run(); }
  /** A career has been stored: it is read when its turn comes. */
  function note(id) { waiting.add(id); soon(); }
  /** Careers that nobody has read yet, because the server was stopped or because they are older than these tables. */
  async function catchUp() {
    const [old] = await pool.query(`SELECT s.user_id AS id FROM saves s LEFT JOIN career_now n ON n.user_id = s.user_id WHERE n.user_id IS NULL OR n.facts = 0 OR n.edition <> ${EDITION} ORDER BY s.updated_at DESC LIMIT ${OLD}`);
    for (const { id } of old) note(id);
  }
  return { note, catchUp, idle: async () => { begin(); while (work) { await work; begin(); } }, stop: () => { over = true; clearTimeout(clock); waiting.clear(); R.end(); } };
}
module.exports = { facts, keepTeam };
