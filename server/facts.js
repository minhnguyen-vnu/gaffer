// What a career says about its manager, read by the game's own rules and put into tables: finished seasons, signings, and the numbers of the ranking. It happens after the answer to the player, one career after the other, and of each player only the newest.
const path = require('path'), { Worker } = require('worker_threads'), together = require('./together'), { tallyOf } = require('./ranking'), { marksIn } = require('./saves');
const PATIENCE = 2e4, REST = 6e4, MEMORY = 384; // milliseconds for one career; milliseconds without work until the thread ends; megabytes it may use
const OLD = 20; // careers from before these tables that are read in one go

/** A thread that reads careers. It begins with the first one and ends when there is nothing to do, or when a career takes too long. */
function reader() {
  let thread = null, wait = null, rest = 0, n = 0;
  function end(why) { clearTimeout(rest); const t = thread, w = wait; thread = wait = null; t?.terminate(); w?.no(why); }
  function begin() {
    const t = thread = new Worker(path.join(__dirname, 'reader.js'), { resourceLimits: { maxOldGenerationSizeMb: MEMORY }, stdout: true, stderr: true });
    t.unref();
    t.on('message', m => { if (t === thread && wait?.n === m.n) { const w = wait; wait = null; if (m.error) w.no(new Error(m.error)); else w.ok(m.facts); } });
    t.on('error', e => { if (t === thread) end(e); });
    t.on('exit', () => { if (t === thread) end(new Error('The reader of careers has ended.')); });
  }
  return {
    end: () => end(new Error('stopped')),
    read: data => {
      clearTimeout(rest);
      if (!thread) begin();
      let clock;
      return new Promise((ok, no) => {
        wait = { n: ++n, ok, no };
        clock = setTimeout(() => end(new Error('The career took too long.')), PATIENCE);
        thread.postMessage({ n, data });
      }).finally(() => { clearTimeout(clock); rest = setTimeout(() => end(), REST); rest.unref(); });
    },
  };
}
/** `changed(id)` is called when something new is in the tables. */
function facts(pool, ranking, changed, complain) {
  const R = reader(), waiting = new Map(); // by account: { version, data, marks }
  let work = null, over = false;
  /** Is there anything new in it? Most saves only change the line-up. */
  async function known(id, { career, club, season, played }) {
    const [[now]] = await pool.execute('SELECT facts, career, club, season, played FROM career_now WHERE user_id = ?', [id]);
    return now?.facts > 0 && last.get(id) === [career, club, season, played].join();
  }
  const last = new Map(); // what was read last, by account
  async function one(id, { version, data, marks }) {
    const sign = [marks?.career, marks?.club, marks?.season, marks?.played].join();
    if (marks && await known(id, marks)) return;
    let f;
    try { f = await R.read(data); } catch (e) { if (over) return; complain('A career could not be read', e); f = null; } // it stays as it is; only the page of the manager knows nothing of it
    const x = f && tallyOf(f.line);
    const fresh = await together(pool, async db => {
      const [[now]] = await db.execute('SELECT version FROM saves WHERE user_id = ? FOR UPDATE', [id]);
      if (now?.version !== version) return false; // a newer one is on its way
      await db.execute('INSERT INTO career_now (user_id, career, club, season, played, facts) VALUES (?, ?, ?, ?, ?, ?) AS n ON DUPLICATE KEY UPDATE career = n.career, club = n.club, season = n.season, played = n.played, facts = n.facts', [id, marks?.career ?? null, marks?.club ?? null, marks?.season ?? null, marks?.played ?? null, version]);
      if (!f) return true;
      for (const table of ['seasons', 'signings']) await db.query(`DELETE FROM ${table} WHERE user_id = ?`, [id]);
      if (f.seasons.length) await db.query('INSERT INTO seasons (user_id, season, club, league, place, teams, played, won, drawn, lost, trophies) VALUES ?', [f.seasons.map(s => [id, ...s])]);
      if (f.signings.length) await db.query('INSERT INTO signings (user_id, season, player, name, fee) VALUES ?', [f.signings.map(s => [id, ...s])]);
      return true;
    });
    if (!fresh) return;
    if (x) await ranking.update(id, x);
    if (last.size > 5000) last.clear();
    last.set(id, sign);
    changed(id);
  }
  async function run() {
    while (waiting.size && !over) {
      const [id, what] = waiting.entries().next().value;
      waiting.delete(id);
      await one(id, what).catch(e => { if (!over) complain('What a career says was not written down', e); });
    }
    work = null;
  }
  /** A career has been stored: it is read when its turn comes. */
  function note(id, version, { data, marks }) { if (waiting.get(id)?.version > version) return; waiting.set(id, { version, data, marks }); work ??= run(); }
  /** Careers that were stored before there was anybody to read them. */
  async function catchUp() {
    const [old] = await pool.query(`SELECT s.user_id AS id, s.version FROM saves s LEFT JOIN career_now n ON n.user_id = s.user_id WHERE n.user_id IS NULL OR n.facts = 0 ORDER BY s.updated_at DESC LIMIT ${OLD}`);
    for (const { id, version } of old) {
      const [[s]] = await pool.execute('SELECT data FROM saves WHERE user_id = ? AND version = ?', [id, version]);
      if (s && !waiting.has(id) && !over) note(id, version, { data: s.data, marks: await marksIn(s.data) });
      await work;
    }
  }
  return { note, catchUp, idle: async () => { while (work) await work; }, stop: () => { over = true; waiting.clear(); R.end(); } };
}
module.exports = { facts };
