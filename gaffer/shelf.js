// Gaffer: careers side by side. One is played, the others wait on the shelf of this browser (IndexedDB, which has far more room than localStorage). Nothing here touches the career that is being played: save.js does that.
{
  const G = Gaffer, { Save } = G, MOST = 8, LIST = 'shelf', at = k => `shelf:${k}`, WAIT = 2500; // MOST: careers on the shelf; WAIT: how long somebody waits at most for storage that does not answer
  const whole = m => m && typeof m.k === 'string' && [m.c, m.s, m.p, m.at].every(Number.isFinite) && typeof m.n === 'string';
  /** What is on the shelf, the newest first: { k, id, c: club, n: its name, s: season, p: matches, t: trophies, at }. Without the careers themselves, which are big. */
  async function list() {
    try { const l = await Save.ask1(s => s.get(LIST)); return Array.isArray(l) ? l.filter(whole).sort((a, b) => b.at - a.at) : []; } catch { return []; }
  }
  const raw = k => Save.ask1(s => s.get(at(k)));
  /** Lays the present career on the shelf, over an earlier state of itself if there is one. 'ok', or 'full', or 'no' when this browser has no room. A career in which nothing has been played is not kept. */
  async function lay() {
    const text = Save.newest();
    if (!text) return 'ok';
    try {
      const w = JSON.parse(text), all = await list(), old = [];
      if (!w.career?.p) return 'ok';
      for (const m of all) if (!(m.id && w.id && m.id !== w.id)) { const t = await raw(m.k); if (!t || Save.follows(w, t)) old.push(m.k); }
      const rest = all.filter(m => !old.includes(m.k));
      if (rest.length >= MOST) return 'full';
      const now = Date.now(), k = `${now.toString(36)}${Math.floor(Math.random() * 1296).toString(36)}`, meta = { k, id: w.id, c: w.me, n: w.clubs[w.me].n, s: w.season, p: w.career.p, t: w.trophies.length, at: Save.when() || now };
      await Save.ask1(s => { s.put(text, at(k)); for (const o of old) s.delete(at(o)); return s.put([meta, ...rest], LIST); }, true); // all of it or nothing
      return 'ok';
    } catch { return 'no'; }
  }
  /** The same, but nobody waits long for it. */
  const layBy = () => Promise.race([lay(), new Promise(ok => setTimeout(ok, WAIT, 'no'))]);
  const drop = async k => { const all = await list(); await Save.ask1(s => { s.delete(at(k)); return s.put(all.filter(m => m.k !== k), LIST); }, true); };
  /** Takes a career from the shelf and plays it. The present one goes to the shelf first; without a place for it nothing happens. 'ok', 'full', 'no' or 'bad'. */
  async function open(k) {
    let w;
    try { w = Save.read(await raw(k)); } catch { return 'bad'; }
    const all = await list(), free = all.length >= MOST; // the one that is taken makes room for the other
    if (free) await Save.ask1(s => s.put(all.filter(m => m.k !== k), LIST), true).catch(() => {});
    const laid = await lay();
    if (laid !== 'ok') { if (free) await Save.ask1(s => s.put(all, LIST), true).catch(() => {}); return laid; }
    await Save.adopt(w);
    if (!Save.failed) await drop(k).catch(() => { /* it stays on the shelf as well: nothing is lost */ });
    return 'ok';
  }
  Object.assign(G, { Shelf: { MOST, list, lay: layBy, open, drop } });
}
