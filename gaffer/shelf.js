// Gaffer: careers side by side. One is played, the others wait on the shelf of this browser (IndexedDB, which has far more room than localStorage). Nothing here touches the career that is being played: save.js does that.
{
  const G = Gaffer, { Save } = G, MOST = 8, LIST = 'shelf', at = k => `shelf:${k}`, WAIT = 2500; // MOST: careers on the shelf; WAIT: how long somebody waits at most for storage that does not answer
  let onLay = () => {}; // for locker.js
  const whole = m => m && typeof m.k === 'string' && [m.c, m.s, m.p, m.at].every(Number.isFinite) && typeof m.n === 'string';
  /** What is on the shelf, the newest first: { k, id, c: club, n: its name, s: season, p: matches, t: trophies, at, u: whose account it was, up: the account that has a copy }. Without the careers themselves, which are big. */
  const sorted = l => (Array.isArray(l) ? l.filter(whole).sort((a, b) => b.at - a.at) : []);
  /** Throws when the storage does not answer: whoever took that for an empty shelf would write an empty one over it. */
  const list = async () => sorted(await Save.ask1(s => s.get(LIST)));
  const raw = k => Save.ask1(s => s.get(at(k)));
  /** Reads the list and writes it anew in one go, so that two tabs or two taps cannot undo each other. `change` gets the store and the list, and gives the new list, or null to leave it. */
  const alter = change => Save.ask1(s => {
    const q = s.get(LIST);
    q.onsuccess = () => { const next = change(s, sorted(q.result)); if (next) s.put(next, LIST); };
    return q;
  }, true);
  const meta = (w, k, now) => ({ k, id: w.id, c: w.me, n: w.clubs[w.me].n, s: w.season, p: w.career.p, t: w.trophies.length, at: Save.when() || now, u: G.Account?.user?.id });
  /**
   * Lays the present career on the shelf, over an earlier state of itself if there is one. 'ok', or 'full', or 'no' when this browser has no room. `taken` is the one that is about to leave the shelf: it does not count.
   * A career in which nothing has been played is not kept, nor a text that nobody can read: it must not lock the others up.
   */
  async function lay(taken) {
    const text = Save.newest(), now = Date.now(), k = `${now.toString(36)}${Math.floor(Math.random() * 1296).toString(36)}`;
    let w, m, full = false;
    try { w = JSON.parse(text); if (!w.career.p) return 'ok'; m = meta(w, k, now); } catch { return 'ok'; }
    try {
      const old = new Set();
      for (const q of await list()) if (!(q.id && w.id && q.id !== w.id)) { const t = await raw(q.k); if (!t || Save.follows(w, t)) old.add(q.k); }
      await alter((s, all) => {
        const rest = all.filter(q => !old.has(q.k));
        full = rest.filter(q => q.k !== taken).length >= MOST;
        if (full) return null;
        s.put(text, at(k)); for (const o of old) s.delete(at(o));
        return [m, ...rest];
      });
      if (!full) onLay();
      return full ? 'full' : 'ok';
    } catch { return 'no'; }
  }
  /** The same, but nobody waits long for it. */
  const layBy = () => Promise.race([lay(), new Promise(ok => setTimeout(ok, WAIT, 'no'))]);
  /** Two tabs: another one has stored another career, and `claim` stores the one of this tab over it. The other one goes to the shelf, and this one, which that tab had put there, leaves it. */
  async function spare(claim) {
    const other = () => { try { return JSON.parse(Save.text()).id !== G.W.id; } catch { return false; } };
    if (other()) await layBy();
    claim();
    if (Save.failed || !G.W.id) return;
    try { for (const m of await list()) if (m.id === G.W.id && Save.follows(G.W, await raw(m.k))) await drop(m.k); } catch { /* then it is there twice: nothing is lost */ }
  }
  const drop = k => alter((s, all) => { s.delete(at(k)); return all.filter(m => m.k !== k); });
  /** Takes a career from the shelf and plays it. The present one goes to the shelf first; without a place for it nothing happens. 'ok', 'full', 'no' or 'bad'. */
  async function open(k) {
    let text;
    try { text = await raw(k); } catch { return 'no'; }
    return play(text, k);
  }
  /** The same with the text of a career that came from somewhere else; `k` is its place on the shelf, if it has one. */
  async function play(text, k) {
    let w;
    try { w = Save.read(text); } catch { return 'bad'; }
    const laid = await lay(k);
    if (laid !== 'ok') return laid;
    await Save.adopt(w);
    if (k && !Save.failed) await drop(k).catch(() => { /* it stays on the shelf as well: nothing is lost */ });
    return 'ok';
  }
  /** The account `id` has a copy of this one. */
  const mark = (k, id) => alter((s, all) => all.map(m => m.k === k ? { ...m, up: id } : m));
  Object.assign(G, { Shelf: { MOST, list, raw, lay: layBy, spare, open, play, drop, mark, set onLay(f) { onLay = f; } } });
}
