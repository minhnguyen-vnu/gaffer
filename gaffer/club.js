// Gaffer: the club behind the team. Facilities to build, players on loan, and goalkeepers when none is left.
{
  const G = Gaffer, { clamp, money, rnd } = G, S = G.Season, M = G.Market, TOP = 5, WEEKS = 8;
  const COST = [6000, 12000, 24000, 42000, 65000];
  const FACILITIES = {
    t: ['Training ground', 'Your players improve faster.', l => `+${l * 10}% growth`],
    m: ['Medical centre', 'Shorter injuries and fresher legs.', l => `${l * 10}% shorter injuries`],
    a: ['Academy', 'Better boys at the youth day in March.', l => `+${(l * 1.2).toFixed(1)} rating for new talents`],
    s: ['Stadium', 'More money from every home match.', l => `+${l * 15}% ticket money`],
  };
  const me = () => G.club(G.W.me);
  /** Levels 0 to 5. Big clubs start with good ones. */
  function levels(c = me()) {
    const ok = c.fac && ['t', 'm', 'a', 's'].every(k => Number.isInteger(c.fac[k]) && c.fac[k] >= 0 && c.fac[k] <= TOP);
    if (!ok) { const l = c.rep > 83 ? 3 : c.rep > 79 ? 2 : c.rep > 75 ? 1 : 0; c.fac = { t: l, m: l, a: l, s: l }; }
    return c.fac;
  }
  const cost = (k, c = me()) => { const l = levels(c)[k]; return l >= TOP ? 0 : Math.round(COST[l] * clamp((c.rep - 62) / 22, .2, 1.15) * G.coin(c) / 50) * 50; };
  function build(k) {
    const W = G.W, c = me(), price = cost(k);
    if (!FACILITIES[k] || levels()[k] >= TOP) return 'There is nothing left to improve there.';
    if (W.build) return `The builders are still busy with the ${FACILITIES[W.build.k][0].toLowerCase()}.`;
    if (price > c.budget) return `That costs ${money(price)}. You have ${money(c.budget)}.`;
    G.Ledger.pay('build', -price);
    W.build = { k, c: c.id, left: WEEKS };
    return `Work on the ${FACILITIES[k][0].toLowerCase()} has started. It takes ${WEEKS} rounds.`;
  }
  /** Called once per round. */
  function works() {
    const b = G.W.build;
    if (!b || b.c !== G.W.me || !Object.hasOwn(FACILITIES, b.k) || !Number.isFinite(b.left)) { G.W.build = null; return; }
    if (--b.left > 0) return;
    levels()[b.k]++;
    G.W.build = null;
    M.news(`The new ${FACILITIES[b.k][0].toLowerCase()} is open: ${FACILITIES[b.k][2](levels()[b.k])}.`, 1);
  }

  // ---------- goalkeepers ----------
  /** A club with nobody fit for goal calls up a boy from the academy. */
  function keepers() {
    for (const c of G.W.clubs) {
      const list = G.squad(c.id);
      if (!list.length || list.some(p => p.pos === 'GK' && G.ready(p))) continue;
      const p = S.academy(c, 'GK');
      if (c.id === G.W.me) G.Ledger.moved('y', p, c.id);
      if (c.id === G.W.me) M.news(`Your goalkeepers are all missing. ${p.n} (17) comes up from the academy.`, 1);
    }
  }
  /** Can this player leave without emptying the goal? Only keepers who can play count. */
  const spare = p => p.pos !== 'GK' || G.squad(p.c).some(q => q !== p && q.pos === 'GK' && G.ready(q));

  // ---------- loans out ----------
  const canLoan = p => p.c === G.W.me && p.lp < 0 && p.age <= 23 && S.inWindow() && p.ct > G.W.season;
  function loanOut(p) {
    const W = G.W, c = me();
    if (!canLoan(p)) return { text: S.inWindow() ? 'Only players up to 23 with a longer contract go on loan.' : 'Loans are possible when the window is open.' };
    if (G.squad(c.id).length <= M.MIN_SQUAD) return { text: `You need at least ${M.MIN_SQUAD} players.` };
    if (!spare(p)) return { text: 'He is your only other goalkeeper.' };
    const fits = W.clubs.filter(q => q.id !== c.id && q.rep < c.rep && q.rep > p.o - 5 && q.rep < p.o + 5 && G.squad(q.id).length < 30).sort((a, b) => Math.abs(a.rep - p.o + 1) - Math.abs(b.rep - p.o + 1));
    const to = G.pick(fits.slice(0, 6));
    if (!to) return { text: 'No club has a place for him right now.' };
    p.listed = 0; p.mor = Math.min(100, p.mor + 6); G.Ledger.moved('l', p, to.id);
    G.move(p, to.id); p.lp = c.id;
    M.news(`${p.n} goes to ${to.n} on loan until the summer.`, 1);
    return { ok: true, text: `${p.n} will play at ${to.n} until the summer. You keep an eye on him under Club.` };
  }
  // ---------- asking the board ----------
  const WAIT = 10, TROUBLE = 45, ASKS = { money: 'More money for transfers', wages: 'More room for wages', time: 'More time' };
  const now = () => G.W.season * 100 + G.W.step, waits = () => Number.isFinite(G.W.ask) ? Math.max(0, G.W.ask + WAIT - now()) : 0;
  /** What the board has granted this season; each wish is granted once. */
  const granted = () => { const a = G.W.asked; return a && typeof a === 'object' && a.s === G.W.season ? a : { s: G.W.season }; };
  /** The wishes that can still be put forward. More time is only a question when the manager is in trouble. */
  const wishes = () => Object.keys(ASKS).filter(k => !granted()[k] && (k !== 'time' || G.W.conf < TROUBLE));
  function ask(k) {
    const W = G.W, c = me(), trust = d => { W.conf = clamp(W.conf + d, 0, 100); };
    if (!Object.hasOwn(ASKS, k)) return '';
    if (waits()) return 'They have only just listened to you.';
    if (granted()[k]) return 'They have given you that already this season.';
    if (!wishes().includes(k)) return 'They are happy with you. You do not need more time.';
    W.ask = now();
    const yes = () => { W.asked = { ...granted(), [k]: 1 }; };
    if (k === 'time') { yes(); trust(10); G.Ultimatum.wait(); return 'They agree to wait a little longer. Now win some matches.'; }
    if (Math.random() > clamp(W.conf / 110, .05, .85)) { trust(-3); return 'They say no, and they did not like the question.'; }
    yes(); trust(-4);
    if (k === 'wages') { c.wageCap = Math.round(c.wageCap * 1.05); return `They agree: you can pay ${money(c.wageCap)} a week in wages now.`; }
    const base = Math.max(0, c.rep - 66), sum = Math.max(1000, Math.round((base * base * .42 + 4) * .15 * (c.lg ? G.LEAGUES[c.lg].rich : 1) * 2) * 500);
    G.Ledger.pay('deal', sum);
    return `They agree: ${money(sum)} more for transfers.`;
  }
  const away = () => G.W.players.filter(p => p.lp === G.W.me && p.c !== G.W.me);

  /** What the tickets of a usual home match of the manager's club `c` bring. */
  const tickets = c => Math.round(c.cap * .012 * (1 + .15 * levels().s) * G.coin(c));
  Object.assign(G, { Club: { tickets, FACILITIES, TOP, levels, cost, build, works, keepers, spare, canLoan, loanOut, away, ASKS, ask, waits, wishes } });
}
