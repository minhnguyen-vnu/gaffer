// Gaffer: the youth day. Once a season, in March, the academy presents its best boys and the manager chooses who gets a contract.
{
  const G = Gaffer, S = G.Season, M = G.Market, BOYS = 5, STEP_UP = 3, GAP = 4;
  const num = Number.isFinite, sound = p => p && typeof p === 'object' && typeof p.n === 'string' && G.POS.includes(p.pos) && Array.isArray(p.a) && p.a.length === 8 && Array.isArray(p.st) && p.st.length === 4 && [...p.a, ...p.st, p.o, p.pot, p.w, p.v, p.age, p.ct, p.form, p.fit, p.mor, p.inj, p.ban, p.y, p.lp].every(num);
  /** This season's youth day, or null when it has not come yet. */
  const day = () => { const y = G.W.youth; return y && typeof y === 'object' && y.s === G.W.season && y.c === G.W.me && Array.isArray(y.l) ? y : null; };
  /** The boys who still wait for an answer. */
  const boys = () => (day()?.l || []).filter(sound);
  /** The youth day has come (or is over, for a career that skipped it). */
  function call() {
    const W = G.W, s = W.cal[W.step];
    if (day() || !s || s.k === 'end') return;
    const l = Array.from({ length: BOYS }, (_, i) => S.academy(G.club(W.me), i ? null : 'GK', true)).sort((a, b) => b.pot - a.pot);
    // One boy stands out, the others are more ordinary: otherwise there would be nothing to choose.
    l.forEach((p, i) => { p.pot = Math.max(p.o + 2, p.pot - i * GAP); p.v = G.worth(p); });
    W.youth = { s: W.season, c: W.me, l };
    W.inbox = [{ k: 'youth', p: -1, t: 'Youth day' }, ...W.inbox];
  }
  /** @param p one of `boys()` */
  function sign(p) {
    const W = G.W, y = day();
    if (!boys().includes(p)) p = null;
    if (!p) return 'He has gone home already.';
    if (G.squad(W.me).length >= M.MAX_SQUAD) return `Your squad is full at ${M.MAX_SQUAD} players. Let somebody go first.`;
    W.youth = { ...y, l: y.l.filter(q => q !== p) };
    S.enrol(p, W.me); p.b = p.o; G.Ledger.moved('y', p, W.me);
    if (!boys().length) finish();
    M.news(`${p.n} (${p.age}, ${p.pos}) signs his first contract with you.`, 1);
    return `${p.n} is one of your players now.`;
  }
  /** The manager has seen everybody he wants to see. */
  function finish() { const W = G.W, y = day(); if (y) W.youth = { ...y, l: [], done: 1 }; W.inbox = W.inbox.filter(m => m.k !== 'youth'); }
  /** In summer: how many boys still step up by themselves. Boys nobody answered are not lost: the best of them come. */
  function summer(c) {
    const W = G.W, y = W.youth, mine = y && typeof y === 'object' && y.s === W.season - 1 && y.c === c.id && Array.isArray(y.l);
    W.youth = null;
    if (!mine) return Array.from({ length: STEP_UP }, () => S.academy(c));
    return y.done ? [] : y.l.filter(sound).slice(0, STEP_UP).map(p => S.enrol(p, c.id));
  }
  Object.assign(G, { Youth: { BOYS, boys, call, sign, finish, summer } });
}
