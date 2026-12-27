// Gaffer: saving. The career lives in this browser, can be written to a file and read back, and older saves are brought up to date.
{
  const G = Gaffer, KEY = 'arcade.gaffer.save', AT = 'arcade.gaffer.at', REV = 2;
  let mine = 0;               // when this tab last read or wrote the career
  let blocked = false;        // another tab has moved the career on
  let waiting = null;         // a safety copy that must be stored before the career is overwritten
  let onClash = () => {}, onFull = () => {}, warned = false;
  let later = 0;              // a save that is waiting to be written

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
  const NAMES = { squads: 'From before the squad profiles', update: 'From before the December update', replaced: 'The career you replaced' };
  /** Keep the raw text of a career under a name. Resolves to false when the browser offers no storage. */
  async function keep(name, raw) {
    try {
      const w = JSON.parse(raw);
      await store('readwrite', s => s.put({ raw, at: Date.now(), club: w.clubs[w.me].n, season: w.season }, name));
      return true;
    } catch { return false; }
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
    return europe(w.eu.ucl) && europe(w.eu.uel) && Object.keys(G.LEAGUES).every(k => { const C = w.cup[k]; return C && list(C.alive) && C.alive.every(club) && list(C.rounds) && C.rounds.every(ties); });
  }
  /** Small things in a career that a damaged or edited file can spoil: what is not known is left out. */
  function neat(w) {
    const plain = o => o && typeof o === 'object' && !Array.isArray(o);
    w.inbox = w.inbox.filter(m => plain(m) && (m.k !== 'event' || Object.hasOwn(G.Market.EVENTS, m.id)));
    if (w.build && !(plain(w.build) && Object.hasOwn(G.Club.FACILITIES, w.build.k) && Number.isFinite(w.build.left))) w.build = null;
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
    if (!w.players.every(p => num(p.i) && typeof p.n === 'string' && num(p.age) && num(p.v) && num(p.c) && p.c < n && list(p.a) && p.a.length === 8 && p.a.every(num) && list(p.st) && G.POS.includes(p.pos))) bad('That save is damaged and cannot be opened.');
    if (!cupsSound(w)) bad('That save is damaged and cannot be opened.');
    for (const c of w.clubs) c.tac = G.Tactics.clean(c.tac);
    neat(w);
    G.Annals.clean(w);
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
  /** Text with every non-Latin letter escaped: Safari counts such text at half the size. */
  const pack = w => { const { byId, ...rest } = w; return JSON.stringify(rest).replace(/[\u0080-\uffff]/g, c => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0')); };
  const raw = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
  const stamp = () => { try { return +localStorage.getItem(AT) || 0; } catch { return 0; } };
  function write() {
    try { const t = pack(G.W); localStorage.setItem(KEY, t); mine = Date.now(); localStorage.setItem(AT, mine); return true; }
    catch { if (!warned) { warned = true; onFull(); } return false; }
  }
  function save() {
    clearTimeout(later); later = 0;
    if (!G.W) return false;
    if (G.W.closed) return true; // between two seasons nothing is stored: the next season is saved as a whole
    if (blocked || stamp() > mine) { blocked = true; onClash(); return true; }
    if (waiting) { waiting.then(() => { waiting = null; write(); }); return true; }
    return write();
  }
  // Small changes on the squad page are stored a moment later, all at once, so that dragging and choosing stay smooth.
  const soon = () => { clearTimeout(later); later = setTimeout(flush, 400); };
  function flush() { if (!later) return; clearTimeout(later); later = 0; if (G.W?.cal && !G.W.closed) save(); }
  function load() {
    const text = raw();
    if (!text) return null;
    try {
      const was = JSON.parse(text), w = read(text);
      if (was.rev !== REV) waiting = keep('update', text); else if (!was.plans) waiting = keep('squads', text);
      G.W = w; mine = Math.max(Date.now(), stamp()); blocked = false;
      return w;
    } catch { return null; }
  }
  /** Make this career the current one. The one it replaces is kept as a safety copy, unless `copy` is null. */
  async function adopt(w) {
    const text = raw();
    if (text) await keep('replaced', text);
    waiting = null; blocked = false; mine = Infinity;
    G.W = w;
    if (!write()) mine = Date.now();
    return w;
  }
  /** Before a new career starts, put the present one aside. */
  function shelve() { const text = raw(); if (text) waiting = keep('replaced', text); blocked = false; mine = Infinity; }
  addEventListener('storage', e => { if (e.key === KEY && e.newValue && G.W) { blocked = true; onClash(); } });
  // The browser does not always announce a change made in another tab, so look again when the manager comes back to this one.
  const look = () => { if (G.W && !blocked && document.visibilityState !== 'hidden' && stamp() > mine) { blocked = true; onClash(); } };
  addEventListener('focus', look); addEventListener('visibilitychange', look); addEventListener('pointerdown', look);
  const claim = () => { blocked = false; mine = Infinity; return write(); };
  addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flush(); });
  addEventListener('pagehide', () => { flush(); if (G.W?.cal && !G.W.closed && !blocked && !G.UI?.state.live && G.UI?.state.playing && stamp() <= mine) save(); });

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

  Object.assign(G, { save, soon, load, wipe: shelve, Save: { ask: () => { if (blocked) onClash(); }, read, adopt, copies, restore, toFile, prepare, claim, pack, when: stamp, stored: () => !!raw(), set onClash(f) { onClash = f; }, set onFull(f) { onFull = f; }, get blocked() { return blocked; } } });
}
