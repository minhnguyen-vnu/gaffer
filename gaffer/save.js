// Gaffer: saving. The career lives in this browser, can be written to a file and read back, and older saves are brought up to date.
{
  const G = Gaffer, KEY = 'arcade.gaffer.save', AT = 'arcade.gaffer.at', REV = 2;
  let mine = 0;               // when this tab last read or wrote the career
  let blocked = false;        // another tab has moved the career on
  let waiting = null;         // a safety copy that must be stored before the career is overwritten
  let held = null;            // a career that was to be saved and still waits for that copy: until then it is only in memory
  let onClash = () => {}, onFull = () => {}, warned = false;
  let later = 0;              // a save that is waiting to be written
  let base = 0;               // the stamp of the stored career that the one in memory goes on from
  let failed = false;         // the last write did not get through: the career in memory is newer than the stored one
  let onWrite = () => {}, onLoad = () => {}, onBegin = () => {}; // for account.js, which must never throw here

  // ---------- safety copies (IndexedDB has far more room than localStorage) ----------
  const db = () => new Promise((ok, no) => {
    const r = indexedDB.open('gaffer', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('copies');
    r.onsuccess = () => ok(r.result);
    r.onerror = () => no(r.error);
  });
  async function store(mode, work) {
    const d = await db();
    try {
      return await new Promise((ok, no) => {
        const t = d.transaction('copies', mode), q = work(t.objectStore('copies'));
        t.oncomplete = () => ok(q.result);
        t.onabort = t.onerror = () => no(t.error);
      });
    } finally { d.close(); }
  }
  const PATIENCE = 10000;     // some browsers now and then never answer when asked for their storage
  /** One question to the storage for shelf.js, or something to write. */
  const ask1 = (work, write) => inTime(store(write ? 'readwrite' : 'readonly', work));
  const inTime = work => { let clock; return Promise.race([work, new Promise((_, no) => { clock = setTimeout(no, PATIENCE, new Error('no answer')); })]).finally(() => clearTimeout(clock)); };
  // `replaced` is only for what the player replaced himself. What the game puts aside on its own goes to `auto`.
  const NAMES = {
    squads: 'From before the squad profiles', update: 'From before the December update', replaced: 'The career you replaced',
    other: 'The career you did not choose', other2: 'The career you did not choose before that', auto: 'The career that was here before', auto2: 'An older career that was here',
  };
  /** Does this career go on from the older one in the text? Careers have no name, but nobody else has the same fixtures and results. */
  function follows(w, text) {
    try {
      const old = JSON.parse(text), like = (a, b) => JSON.stringify(a) === JSON.stringify(b), n = old.history.length;
      if (w.career.p < old.career.p || w.season < old.season) return false;
      if (w.season > old.season) {
        const men = new Map(w.players.map(p => [p.i, p])), done = q => G.Annals.past(q).filter(x => x.s === old.season);
        // The season they share is over in this one, so nobody can have played or scored less in it than he had by then.
        return w.history.length > n && like(w.history.slice(w.history.length - n), old.history) && old.players.every(p => { const q = men.get(p.i); return !p.st[0] || q?.n !== p.n || ['m', 'g', 'a'].every((k, i) => G.sum(done(q), x => x[k]) >= p.st[i]); });
      }
      return w.step >= old.step && Object.entries(old.lg).every(([k, l]) => l.rounds.every((r, i) => r.every((f, j) => like(f, w.lg[k].rounds[i][j].slice(0, f.length)))));
    } catch { return false; }
  }
  /** Keep the raw text of a career under a name. Where there is a second place, another career that has the first one moves there. Resolves to false, with nothing changed, when that is not possible. */
  async function keep(name, raw) {
    try {
      const w = JSON.parse(raw), second = `${name}2`, copy = { raw, at: Date.now(), club: w.clubs[w.me].n, season: w.season };
      await inTime(store('readwrite', s => {
        if (!NAMES[second]) return s.put(copy, name);
        const q = s.get(name);
        q.onsuccess = () => { if (q.result && !follows(w, q.result.raw)) s.put(q.result, second); s.put(copy, name); };
        return q;
      }));
      return true;
    } catch { return false; }
  }
  /** Is there room for a copy of this career? Only trying tells. */
  async function room(raw) {
    const ok = await keep('trial', raw); // not in NAMES, so nobody sees it
    if (ok) store('readwrite', s => s.delete('trial')).catch(() => {}); // it may take its time
    return ok;
  }
  async function copies() {
    const out = [];
    for (const k of Object.keys(NAMES)) try { const c = await store('readonly', s => s.get(k)); if (c) out.push({ k, title: NAMES[k], at: c.at, club: c.club, season: c.season }); } catch { /* no copies in this browser */ }
    return out;
  }
  async function restore(k) {
    const c = await store('readonly', s => s.get(k));
    return adopt(read(c.raw)); // the present career becomes a safety copy itself
  }

  // ---------- reading ----------
  const bad = why => { throw new Error(why); };
  /** Are the cups of a career whole? Every tie needs two clubs that exist. */
  function cupsSound(w) {
    const list = Array.isArray, club = i => Number.isInteger(i) && !!w.clubs[i], ties = l => list(l) && l.length > 0 && l.every(t => t && club(t.a) && club(t.b) && (t.w == null || t.w === t.a || t.w === t.b));
    const europe = E => E && list(E.teams) && E.teams.length > 0 && E.teams.every(club) && E.tab && E.teams.every(i => E.tab[i]) && list(E.ko) && E.ko.every(k => ties(k?.ties));
    return europe(w.eu.ucl) && europe(w.eu.uel) && G.leagues(w).filter(k => G.LEAGUES[k].cup).every(k => { const C = w.cup[k]; return C && list(C.alive) && C.alive.every(club) && list(C.rounds) && C.rounds.every((r, i) => ties(r) || (!i && list(r) && !r.length)); });
  }
  /** The leagues of a career: known ones, the first five always among them, each with its clubs, fixtures and table. */
  function leaguesSound(w) {
    const list = Array.isArray, all = G.leagues(w), has = o => k => Object.hasOwn(o, k);
    if (!list(all) || new Set(all).size !== all.length || !all.every(has(G.LEAGUES)) || !G.FIRST_LEAGUES.every(k => all.includes(k))) return false;
    return Object.keys(w.lg).every(k => all.includes(k)) && all.every(k => { const L = w.lg[k]; return L && list(L.teams) && L.teams.length > 1 && L.teams.every(i => w.clubs[i] && L.tab?.[i]) && list(L.rounds) && G.Season.ROUNDS.includes(L.rounds.length) && L.rounds.every(r => list(r) && r.every(f => list(f) && w.clubs[f[0]] && w.clubs[f[1]])); });
  }
  /** Small things in a career that a damaged or edited file can spoil: what is not known is left out. */
  function neat(w) {
    const plain = o => o && typeof o === 'object' && !Array.isArray(o);
    w.inbox = w.inbox.filter(m => plain(m) && (m.k !== 'event' || Object.hasOwn(G.Market.EVENTS, m.id)));
    if (w.build && !(plain(w.build) && Object.hasOwn(G.Club.FACILITIES, w.build.k) && Number.isFinite(w.build.left))) w.build = null;
    if (w.id !== undefined && !/^[a-z0-9]{1,16}$/.test(w.id)) delete w.id;
    if (w.diary) w.diary = plain(w.diary) ? Object.fromEntries(Object.entries(w.diary).filter(([d, l]) => Number.isInteger(+d) && Array.isArray(l))) : {};
  }
  /** Turn text into a career, or throw an error whose message can be shown. Files are untrusted: markup is stripped and the shape is checked. */
  function read(text) {
    let s;
    try { s = JSON.parse(text, (k, v) => typeof v === 'string' ? v.replace(/[<>"]/g, '') : v); } catch { bad('That file is not a Gaffer save.'); }
    const w = s?.game === 'gaffer' ? s.world : s, list = Array.isArray, num = Number.isFinite;
    if (w?.v !== 1 || !list(w.players) || !list(w.clubs) || !list(w.cal)) bad('That file is not a Gaffer save.');
    const n = w.clubs.length;
    if (!w.clubs[w.me] || !w.cal[w.step] || !w.lg || !w.cup || !w.eu || !w.target || !num(w.season) || !['news', 'inbox', 'history', 'shortlist', 'trophies'].every(k => list(w[k]))) bad('That save is damaged and cannot be opened.');
    if (!w.clubs.every((c, i) => c.id === i && typeof c.n === 'string' && num(c.budget) && c.tac)) bad('That save is damaged and cannot be opened.');
    w.players = w.players.map(full);
    if (!w.players.every(p => num(p.i) && typeof p.n === 'string' && num(p.age) && num(p.v) && num(p.c) && p.c < n && list(p.a) && p.a.length === 8 && p.a.every(num) && list(p.st) && G.POS.includes(p.pos))) bad('That save is damaged and cannot be opened.');
    if (!leaguesSound(w) || !cupsSound(w)) bad('That save is damaged and cannot be opened.');
    for (const c of w.clubs) c.tac = G.Tactics.clean(c.tac);
    neat(w);
    w.history = w.history.filter(r => r && typeof r === 'object');
    G.Annals.clean(w); G.Ledger.clean(w); G.Medals.clean(w); G.Friendly.clean(w); G.Staff.clean(w); G.Captain.clean(w); G.Settle.clean(w); G.Nations.clean(w); G.Selector.clean(w); G.Shadow.clean(w); G.Caps.clean(w); G.Weekly.clean(w); G.Clause.clean(w); G.Ailing.clean(w); G.Speech.clean(w); G.Ultimatum.clean(w); G.Dugout.clean(w); G.Foresight.clean(w); G.Stories.clean(w); G.Globe.clean(w); G.Fans.clean(w);
    return upgrade(w);
  }
  /** Bring an older career up to date: the December 2026 ability review is applied to the players as they are now, so growth is kept. */
  function upgrade(w) {
    if (w.rev >= REV) return w;
    const rows = window.GafferData.players.trim().split('\n');
    for (const p of w.players) {
      const f = rows[p.i]?.split('|');
      if (f && f[0].replace(/[<>"]/g, '') === p.n) G.correct(p, +f[15] || 0, +f[16] || 0);
      else G.correct(p, -2, -2);
    }
    w.talks = {};
    w.rev = REV;
    w.news.unshift({ t: 'Your scouts have re-checked every player. Many ratings have changed, yours included.', me: 1, w: w.step, s: w.season });
    const before = G.W;
    G.W = w;
    for (const c of w.clubs) c.rep = +G.reputation(c.id).toFixed(1);
    G.W = before;
    return w;
  }

  // ---------- the career in this browser ----------
  // What is true of most players is not written down, and fractions keep two places: ten thousand players have to fit into the 5 MB of a browser.
  const USUAL = { lp: -1, paid: 0, free: 0, listed: 0, inj: 0, ban: 0, y: 0, est: 0, foot: 'right' }, KEPT = new Set(['lp', 'y']); // a version of before December 2026 cannot do without these two
  const lean = p => { const o = {}; for (const k in p) if (p[k] !== USUAL[k] || KEPT.has(k)) o[k] = p[k]; return o; };
  const full = p => ({ ...p, ...Object.fromEntries(Object.entries(USUAL).filter(([k]) => p?.[k] === undefined)) });
  const short = (k, v) => typeof v === 'number' && !Number.isInteger(v) ? Math.round(v * 100) / 100 : v;
  /** Text with every non-Latin letter escaped, so that it can be stored with one byte for each letter: see `slim`. */
  const pack = w => { const { byId, ...rest } = w; return JSON.stringify({ ...rest, players: w.players.map(lean) }, short).replace(/[\u0080-\uffff]/g, c => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0')); };
  /** The same text in one byte for each letter. Safari counts bytes, and a text that once had other letters in it keeps two for each, so that only 2.6 million fit instead of 5.2. */
  const slim = text => new TextDecoder().decode(new TextEncoder().encode(text));
  const raw = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
  const stamp = () => { try { return +localStorage.getItem(AT) || 0; } catch { return 0; } };
  /** The newest text of the career: from memory when it could not be stored. */
  const newest = () => (failed || (held && held === G.W)) && G.W?.cal && !G.W.closed ? pack(G.W) : raw();
  /** What is only different when something has happened. A page may work out the line-up of an opponent again: that is no reason to store the career, because the account would take it for a career that somebody has played on. */
  const happened = () => { const W = G.W; return JSON.stringify([W.season, W.step, W.day, W.me, W.conf, W.clubs[W.me].budget, W.career, W.news.length, W.news[0], W.inbox.length, W.players.length]); };
  let last = ''; // that, when the career was stored or loaded
  function write() {
    const before = stamp(), goesOn = before === base;
    held = null;
    try {
      localStorage.setItem(KEY, slim(pack(G.W)));
      mine = Date.now();
      if (mine === before) mine++; // no two writes have the same stamp: account.js tells by it whether something has changed
      localStorage.setItem(AT, mine);
      base = mine; failed = false; last = happened();
    } catch { failed = true; if (!warned) { warned = true; onFull(); } }
    onWrite(!failed, goesOn);
    return !failed;
  }
  function save() {
    clearTimeout(later); later = 0;
    if (!G.W) return false;
    if (G.W.closed) return true; // between two seasons nothing is stored: the next season is saved as a whole
    if (blocked || stamp() > mine) { blocked = true; onClash(); return true; }
    if (waiting) { if (held !== G.W) { const w = held = G.W, copy = waiting; copy.then(() => { if (waiting === copy) waiting = null; if (held === w && G.W === w) save(); }); } return true; }
    return write();
  }
  // Small changes on the squad page are stored a moment later, all at once, so that dragging and choosing stay smooth.
  const soon = () => { clearTimeout(later); later = setTimeout(flush, 400); };
  function flush() { if (!later) return; clearTimeout(later); later = 0; if (G.W?.cal && !G.W.closed) save(); }
  function load() {
    if (held && held === G.W && !blocked) return G.W; // what is stored is the career before this one
    const text = raw();
    if (!text) return null;
    try {
      const was = JSON.parse(text), w = read(text);
      if (was.rev !== REV) waiting = keep('update', text); else if (!was.plans) waiting = keep('squads', text);
      G.W = w; if (!w.clauses) G.Clause.write(); mine = Math.max(Date.now(), stamp()); blocked = false; base = stamp(); failed = false; last = happened();
      onLoad();
      return w;
    } catch { return null; }
  }
  /** While the career in memory could not be stored, what is stored may be another one, from another tab. It would give way without anybody having seen it. */
  const foreign = () => { const text = raw(); return text && text !== newest() && (blocked || stamp() !== base) ? text : null; };
  /** The player replaces the present career: a safety copy of it, with the matches that could not be stored. */
  async function replace() {
    const now = newest(), beside = foreign();
    onBegin();
    if (beside) await keep('auto', beside);
    return !!now && keep('replaced', now);
  }
  /** Make this career the current one. The one it replaces is kept as a safety copy. */
  async function adopt(w) {
    await replace();
    return put(w);
  }
  /** The same without a copy and at once: only for a career that goes on from the present one, or when there is a copy already. */
  function put(w) {
    waiting = null; blocked = false; mine = Infinity;
    G.W = w; if (!w.clauses) G.Clause.write(); // an older career: from now on the others have them
    if (!write()) { mine = Date.now(); base = NaN; } // what is stored is another career
    return w;
  }
  /** Take the present career away, but only once there is a copy of it under this name. */
  async function aside(name) {
    let at;
    do { at = stamp(); const beside = foreign(); if ((beside && !(await keep('auto', beside))) || !(await keep(name, newest()))) return false; } while (at !== stamp());
    clearTimeout(later); later = 0;
    try { localStorage.removeItem(KEY); localStorage.removeItem(AT); } catch { return false; }
    G.W = null; waiting = null; blocked = failed = false; mine = base = 0;
    return true;
  }
  /** Before a new career starts, put the present one aside. */
  function shelve() { const copied = replace(); if (newest()) waiting = copied; blocked = false; mine = Infinity; }
  addEventListener('storage', e => { if (e.key === KEY && e.newValue && G.W) { blocked = true; onClash(); } });
  // The browser does not always announce a change made in another tab, so look again when the manager comes back to this one.
  const look = () => { if (G.W && !blocked && document.visibilityState !== 'hidden' && stamp() > mine) { blocked = true; onClash(); } };
  addEventListener('focus', look); addEventListener('visibilitychange', look); addEventListener('pointerdown', look);
  /** The manager goes on in this tab. What the other one stored may have come from another device, so a copy of it is kept. */
  const claim = () => { const text = raw(); if (text) keep('auto', text); blocked = false; mine = Infinity; return write(); };
  addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flush(); });
  addEventListener('pagehide', () => { flush(); if (G.W?.cal && !G.W.closed && !blocked && !G.UI?.state.live && G.UI?.state.playing && stamp() <= mine && (failed || happened() !== last)) save(); });

  // ---------- files ----------
  let downloads = null;
  const prepare = () => { downloads = window.claude?.use ? Promise.resolve(window.claude.use('downloads')).catch(() => null) : null; };
  const fileName = () => { const d = new Date(), two = n => String(n).padStart(2, '0'), club = G.club(G.W.me).n.normalize('NFD').replace(/[^\w ]/g, '').trim().replace(/ +/g, '-').toLowerCase(); return `gaffer-${club}-${G.W.season}-saved-${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}-${two(d.getHours())}h${two(d.getMinutes())}.json`; };
  /** Write the career to a file on this computer. Resolves to the file name, or null when the page may not hand out files. */
  async function toFile() {
    flush();
    const name = fileName(), text = `{"game":"gaffer","saved":${JSON.stringify(new Date().toISOString())},"world":${pack(G.W)}}`;
    if (downloads) {
      const d = await Promise.race([downloads, new Promise(ok => setTimeout(ok, 4000, null))]);
      if (!d) return null;
      await d.save({ filename: name, data: text });
      return name;
    }
    if (window.top !== window) return null;
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
    a.download = name;
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 60000);
    return name;
  }

  Object.assign(G, { save, soon, load, wipe: shelve, Save: { ask: () => { if (blocked) onClash(); }, read, adopt, copies, restore, toFile, prepare, claim, pack, when: stamp, stored: () => !!raw(), keep, room, put, aside, foreign, follows, ask1, flush, newest, text: raw, get failed() { return failed; }, get current() { return stamp() === base; }, set onWrite(f) { onWrite = f; }, set onLoad(f) { onLoad = f; }, set onBegin(f) { onBegin = f; }, set onClash(f) { onClash = f; }, set onFull(f) { onFull = f; }, get blocked() { return blocked; } } });
}
