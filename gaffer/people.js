// Gaffer: working with players. Personal training, a word in private, how much each one has grown, and borrowing players from other clubs.
{
  const G = Gaffer, { clamp, money } = G, S = G.Season, M = G.Market;
  const QUIET = 5, LOANS = 4, FEE = .1, SPARE_RANK = 13, OWNER_LEFT = 18, LEVEL = 1;
  const own = p => p.c === G.W.me;

  // ---------- training and growth ----------
  /** What a player trains by himself: the number of one strength, or null when he trains with the team. */
  const focus = p => Number.isInteger(p.tr) && p.tr >= 0 && p.tr < 8 ? p.tr : null;
  function train(p, k) { if (Number.isInteger(k) && k >= 0 && k < 8) p.tr = k; else delete p.tr; }
  /** Points won or lost since the season began or he joined; 0 while that is not known. */
  const grown = p => Number.isFinite(p.b) ? p.o - p.b : 0;
  /** Remember how good everybody is, so that growth can be shown. `again` starts a new season. */
  function mark(again) { for (const p of G.squad(G.W.me)) if (again || !Number.isFinite(p.b)) p.b = p.o; }

  // ---------- a word in private ----------
  const now = () => G.W.season * 100 + G.W.step;
  const waits = p => Number.isFinite(p.tk) ? Math.max(0, p.tk + QUIET - now()) : 0;
  function word(p, kind) {
    if (!own(p)) return 'He does not play for you.';
    if (waits(p)) return `You spoke to him not long ago. Give him ${waits(p)} more ${waits(p) === 1 ? 'round' : 'rounds'}.`;
    p.tk = now();
    const mood = d => { p.mor = clamp(p.mor + d, 10, 100); }, lift = d => { p.form = clamp(p.form + d, 4.5, 9.5); };
    if (kind === 'praise') {
      if (p.form >= 7) { mood(9); return 'He has played well, and he knows you saw it. He leaves with a smile.'; }
      if (p.form >= 6.3) { mood(4); return 'He is glad to hear it.'; }
      mood(-4); return 'He knows he has not played well. He does not believe you.';
    }
    if (p.form >= 7) { mood(-10); return 'He has been one of your best lately. He feels that is unfair.'; }
    if (Math.random() < (p.form < 6.3 ? .7 : .45)) { lift(.35); return 'He takes it to heart and trains harder than anyone.'; }
    mood(-7); return 'He listens in silence. He did not like that.';
  }

  // ---------- borrowing players ----------
  /** Those the manager has borrowed himself this season; loans from before his time do not count against the limit. */
  const borrowed = () => G.squad(G.W.me).filter(p => p.lp >= 0 && p.bor === G.W.season);
  const fee = p => Math.max(50, Math.round(p.v * FEE / 50) * 50);
  /** Why a player cannot be borrowed, or null when his club would let him go. */
  function refuses(p) {
    const W = G.W, me = G.club(W.me), from = p.c >= 0 ? G.club(p.c) : null, t = M.terms(p);
    if (!from || own(p) || p.lp >= 0) return 'He cannot be borrowed.';
    if (!S.inWindow()) return 'Loans are possible when the window is open.';
    if (p.ct <= W.season) return 'His contract ends in June. You could only buy him.';
    if (borrowed().length >= LOANS) return `You can borrow ${LOANS} players at most.`;
    if (G.squad(me.id).length >= M.MAX_SQUAD) return `Your squad is full at ${M.MAX_SQUAD} players.`;
    if (G.squad(from.id).length <= OWNER_LEFT) return `${from.n} are short of players themselves.`;
    if (p.o > me.rep + LEVEL) return `${from.n} want him to play for a stronger team.`;
    if (G.Stance.rivals(from, me)) return `${from.n} do not lend players to a rival.`;
    if (G.squad(from.id).filter(q => q.o > p.o).length < SPARE_RANK) return `${from.n} need him themselves.`;
    if (t.no) return t.no;
    if (p.w > M.room()) return `You have no room for his wage of ${money(p.w)} a week.`;
    if (fee(p) > me.budget) return `The loan costs ${money(fee(p))}.`;
    return null;
  }
  // The right to buy: the price is fixed on the day he comes, and it holds until he goes back in summer. Such a loan costs more.
  const RIGHT = 1.08, DEARER = 1.6, YEARS = 3, HAPPY = 35;
  const dearer = p => Math.round(fee(p) * DEARER / 50) * 50, fixed = p => G.Deals.round(M.price(p) * RIGHT);
  /** Is he here on loan, and can he be bought for a price that was agreed? */
  const optional = p => p.c === G.W.me && p.lp >= 0 && Number.isFinite(p.opt) && p.opt > 0;
  const options = () => G.squad(G.W.me).filter(optional).sort((a, b) => b.o - a.o);
  const keepWage = p => Math.max(p.w, G.wageFor(p, G.club(G.W.me)));
  /** Why he cannot be bought now, or null. */
  function hinders(p) {
    const me = G.club(G.W.me);
    if (!optional(p)) return 'There is no such agreement.';
    if (p.mor < HAPPY) return `${p.n} is not happy here and does not want to stay.`;
    if (p.opt > me.budget) return `He costs ${money(p.opt)}, and you have ${money(me.budget)}.`;
    if (keepWage(p) - p.w > M.room()) return `You have no room for his wage of ${money(keepWage(p))} a week.`;
    return null;
  }
  function keep(p) {
    const no = hinders(p), W = G.W, me = G.club(W.me), from = G.club(p.lp), sum = p.opt;
    if (no) return { text: no };
    G.Globe.deal(p, from, me, sum);
    G.Ledger.pay('buy', -sum); G.Ledger.moved('i', p, p.lp, sum); if (from) from.budget += Math.round(sum * .8);
    p.w = keepWage(p); p.lp = -1; p.ct = W.season + YEARS; p.paid = sum; p.mor = clamp(p.mor + 8, 10, 100); p.listed = 0; delete p.opt; G.Clause.sign(p, {});
    G.Honours.bought(p, sum); G.Fans.bought(p); W.deals = (W.deals || 0) + 1;
    M.news(`${me.n} keep ${p.n} for ${money(sum)}.`, 1);
    return { ok: true, text: `${p.n} is yours until June ${p.ct + 1}.` };
  }
  /** Borrows him until the summer. `right`: with the right to buy him. */
  function borrow(p, right) {
    const no = refuses(p), me = G.club(G.W.me), from = G.club(p.c);
    if (no) return { text: no };
    const cost = right ? dearer(p) : fee(p), sum = fixed(p);
    if (cost > me.budget) return { text: `The loan costs ${money(cost)}.` };
    G.Ledger.pay('loan', -cost); G.Ledger.moved('b', p, from.id, cost); from.budget += cost;
    delete G.W.talks[p.i]; p.listed = 0; delete p.role; delete p.tr; p.mor = 74; p.b = p.o;
    G.move(p, me.id); p.lp = from.id; p.bor = G.W.season; if (right) p.opt = sum; else delete p.opt;
    G.W.shortlist = G.W.shortlist.filter(i => i !== p.i);
    M.news(`${me.n} borrow ${p.n} from ${from.n} until the summer.`, 1);
    return { ok: true, text: right ? `${p.n} plays for you until the summer. Until then you can buy him for ${money(sum)}.` : `${p.n} plays for you until the summer. Then he goes back to ${from.n}.` };
  }
  Object.assign(G, { People: { LOANS, focus, train, grown, mark, word, waits, borrow, borrowed, refuses, fee, dearer, fixed, optional, options, hinders, keep } });
}
