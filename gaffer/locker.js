// Gaffer: the careers of the account. Those on the shelf of this browser get a copy there, and those that are only there stand beside them, together with the earlier states the server has kept. The talking is done by account.js; nothing here touches the page.
{
  const G = Gaffer, { Save, Shelf, Account: A } = G, FAR = 'far:', REST = 15000; // REST: milliseconds until the account is asked again when nothing has happened here
  let far = null, whose = null; // what the account said last, { careers, copies }, and which account that was
  let work = null, again = false, asked = 0, news = false;
  const changed = [], tell = () => { for (const f of changed) try { f(); } catch (e) { console.error(e); } };
  /** Above 0 when `a` has been played further than `b`. */
  const further = (a, b) => a.s - b.s || a.p - b.p;
  const me = () => A.user?.id, here = () => G.W?.cal ? { id: G.W.id, s: G.W.season, p: G.W.career.p } : null;
  const theirs = () => (me() && whose === me() && far ? far.careers : []).map(c => ({ k: `${FAR}${c.id}`, id: c.id, c: c.club, s: c.season, p: c.played, at: c.at, far: true }));
  /** All careers but the one that is played, the newest first: like Shelf.list(), and those that are only in the account, or further there, with `far`. */
  async function list() {
    const near = await Shelf.list().catch(() => []), now = here(), out = [...near];
    for (const f of theirs()) {
      if (now && now.id === f.id && further(f, now) <= 0) continue;
      const i = out.findIndex(m => m.id === f.id);
      if (i < 0) out.push(f); else if (further(f, out[i]) > 0) out[i] = { ...f, n: out[i].n, was: out[i].k };
    }
    return out.sort((a, b) => b.at - a.at);
  }
  /** The career that is played has come back from the account, further than its earlier self on the shelf of this browser: that one goes. */
  async function tidy() {
    const id = G.W?.id;
    if (!id || !G.W.cal || Save.failed) return;
    for (const m of await Shelf.list().catch(() => [])) if (m.id === id) {
      const text = await Shelf.raw(m.k).catch(() => null);
      if (G.W?.id !== id) return; // the player has gone on to another one
      if (text && further(m, here()) <= 0 && Save.follows(G.W, text)) await Shelf.drop(m.k).catch(() => {});
    }
    tell();
  }
  /** Asks the account what it has, and sends what it does not have yet. Careers that belong to another account stay here. */
  async function run() {
    const id = me(), still = () => id && me() === id;
    if (!still()) return;
    const first = await A.others();
    if (!still() || !Array.isArray(first.careers)) return;
    const take = r => { far = r; whose = id; tell(); };
    take(first); asked = Date.now(); news = false;
    for (const m of await Shelf.list().catch(() => [])) {
      if (!m.id || (m.u && m.u !== id)) continue;
      const f = theirs().find(x => x.id === m.id);
      if (f ? further(m, f) <= 0 : m.up === id) { if (m.up !== id) await Shelf.mark(m.k, id).catch(() => {}); continue; } // with `up` and not there: somebody has deleted it on another device
      const text = await Shelf.raw(m.k).catch(() => null);
      if (!text) { news = true; continue; } // the storage did not answer: another time
      const r = await A.lay(text);
      if (!still()) return;
      if (Array.isArray(r.careers)) take(r);
      else if (r.error === 'shelf-full') return;
      else if (!['older', 'save'].includes(r.error)) { news = true; return; } // no connection: later
      await Shelf.mark(m.k, id).catch(() => {});
    }
    tell();
  }
  /** Brings both shelves together, one time after the other. */
  function sync(force = false) {
    if (!me()) return Promise.resolve();
    if (work) { again ||= force || news; return work; }
    if (!force && !news && whose === me() && Date.now() - asked < REST) return Promise.resolve();
    return work = run().catch(e => console.error(e)).finally(() => { work = null; if (again) { again = false; sync(true); } });
  }
  /** Plays one of them. The present career goes to the shelf first. 'away' when the account does not answer, or what Shelf.open says. */
  async function open(k) {
    if (!k.startsWith(FAR)) return Shelf.open(k);
    const r = await A.bring(`career=${encodeURIComponent(k.slice(FAR.length))}`);
    return r.error ? 'away' : Shelf.play(r.text);
  }
  /** Deletes a career, here and in the account. 'ok', 'away' or 'no'. */
  async function drop(k) {
    const m = (await list()).find(x => x.k === k);
    if (!m) return 'ok';
    if (me() && m.id && (m.far || m.up === me())) {
      const r = await A.discard(m.id);
      if (!Array.isArray(r.careers)) return 'away'; // first there: or it would come back from the account
      far = r;
    }
    try { for (const q of await Shelf.list()) if (q.k === m.k || q.k === m.was) await Shelf.drop(q.k); return 'ok'; } catch { return 'no'; }
  }
  /** Earlier states that the server has kept: { k, club: its number, season, at }. */
  const copies = () => (me() && whose === me() && far ? far.copies : []).filter(c => c.season !== null).map(c => ({ k: `${FAR}${c.id}`, club: c.club, season: c.season, at: c.at }));
  /** Goes back to a safety copy. `before` puts the present career on the shelf, once the other one is here and can be read; when it says no nothing happens. True when it is done. */
  async function restore(k, before) {
    if (!k.startsWith(FAR)) return await before() && !!await Save.restore(k);
    const r = await A.bring(`copy=${encodeURIComponent(k.slice(FAR.length))}`);
    if (r.error) throw new Error(r.error);
    const w = Save.read(r.text);
    return await before() && !!await Save.adopt(w);
  }
  Shelf.onLay = () => { news = true; sync(); };
  A.onTake(() => { tidy(); }); // only now: whatever the player himself lays there stays
  let last = null, was = '';
  A.onChange(() => {
    if (me() !== last) { last = me(); if (last) sync(); else tell(); }
    else if (news && A.state === 'ok' && was !== 'ok') sync(); // the connection is back
    was = A.state;
  });
  Object.assign(G, { Locker: { list, sync, open, drop, copies, restore, onChange(f) { changed.push(f); } } });
}
