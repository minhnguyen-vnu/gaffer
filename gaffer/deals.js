// Gaffer: negotiations. First the club (money, players in exchange), then the player (wage, years, role, signing fee).
{
  const G = Gaffer, { clamp, rnd, sum, money } = G, S = G.Season, M = G.Market;
  const ROLES = ['One for the future', 'Squad player', 'First team', 'Key player'];
  const round = v => { const u = v > 20000 ? 500 : v > 2000 ? 100 : 10; return Math.round(v / u) * u; };

  /** The state of the talks about a player. Kept in the save, so you can come back to them. */
  function open(p) {
    const W = G.W, key = p.c === W.me ? 'r' + p.i : p.i;
    if (W.talks[key]?.pat != null) return W.talks[key];
    const t = W.talks[key] = { pat: 4, stage: p.c === W.me || p.c < 0 ? 'player' : 'club', said: '' };
    if (t.stage === 'club') {
      const ask = M.price(p), rank = G.squad(p.c).filter(q => q.o > p.o).length;
      const k = G.Stance.of(p).level > 1 ? .97 : (rank < 3 ? .97 : rank < 8 ? .92 : .86) - (p.ct <= W.season + 1 ? .06 : 0) - (p.listed ? .08 : 0) + rnd(-.03, .03);
      Object.assign(t, { lv: G.Stance.of(p).level, ask, low: round(ask * clamp(k, .68, .99)), said: `${G.club(p.c).n} want ${money(ask)}.` });
    } else t.deal = { cash: 0, swap: [] };
    if (t.stage === 'player') wants(p, t);
    return t;
  }

  // ---------- your players in exchange ----------
  /** What the selling club thinks one of your players is worth to them. */
  function swapValue(q, seller) {
    const same = G.squad(seller.id).filter(x => x.pos === q.pos), best = Math.max(0, ...same.map(x => x.o));
    let k = q.o > best ? 1.08 : q.o >= seller.rep - 3 ? .97 : q.o >= seller.rep - 7 ? .8 : .55;
    if (q.age > 31) k *= .8;
    if (q.ct <= G.W.season) k *= .75;
    if (same.length > 4) k *= .85;
    return round((q.paid ? Math.min(q.v, Math.max(q.paid * 1.1, q.v * .2)) : q.v) * k); // as when he is sold: whoever has just come for little is not worth more to anybody
  }
  /** Why one of your players will not go there, or null when he will. */
  function refuses(q, seller) {
    if (q.lp >= 0) return 'is only on loan with you';
    if (!G.Club.spare(q)) return 'is your last goalkeeper';
    if (q.bye) return 'stops in the summer';
    if (q.inj > 8) return 'is badly injured';
    if (seller.rep < q.o - 9) return `will not step down to ${seller.n}`;
    return null;
  }
  const offerValue = (p, o) => o.cash + sum(o.swap, i => swapValue(G.player(i), G.club(p.c)));
  /** Up to three of your players the club would like, with the cash they would want on top. */
  function wishes(p) {
    const seller = G.club(p.c), t = open(p);
    return G.squad(G.W.me).filter(q => !refuses(q, seller)).map(q => ({ q, v: swapValue(q, seller) })).filter(x => x.v >= t.ask * .08 && x.v <= t.ask * 1.05 && x.q.o >= seller.rep - 8)
      .sort((a, b) => b.v / b.q.v * 40 + b.q.o - a.v / a.q.v * 40 - a.q.o).slice(0, 3).map(x => ({ i: x.q.i, cash: Math.max(0, round((t.ask + t.low) / 2 - x.v)) }));
  }

  /** Reasons a deal cannot happen right now, whatever the price. */
  function blocked(p, o) {
    const W = G.W, me = G.club(W.me), size = G.squad(W.me).length, n = o.swap.length;
    if (p.c >= 0 && !S.inWindow()) return 'The transfer window is closed.';
    if (o.cash > me.budget) return `That is more than your ${money(me.budget)} budget.`;
    if (!n && size >= M.MAX_SQUAD) return `Your squad is full: you have ${size} players and ${M.MAX_SQUAD} is the most you can have. ${p.c >= 0 && open(p).stage === 'club' ? 'Give a player in exchange, or sell' : 'Sell'}, loan out or release ${size - M.MAX_SQUAD + 1} first.`;
    if (size + 1 - n < M.MIN_SQUAD) return `You must keep at least ${M.MIN_SQUAD} players.`;
    if (p.pos !== 'GK' && o.swap.some(i => G.player(i)?.pos === 'GK') && !G.squad(W.me).some(q => q.pos === 'GK' && G.ready(q) && !o.swap.includes(q.i))) return 'That would leave you without a goalkeeper.';
    if (p.c >= 0 && G.squad(p.c).length - 1 + n < M.MIN_SQUAD) return `${G.club(p.c).n} are too short of players to sell. Offer someone in exchange.`;
    return null;
  }

  /** The talks as they stand today. When something outside the talks stopped them (a full squad, no wage room, no money), that is looked at again. */
  function current(p) {
    const W = G.W, was = W.talks[p.i], lv = p.c >= 0 && p.c !== W.me ? G.Stance.of(p).level : 0;
    if (was?.stage === 'club' && !was.shut && was.lv !== lv) delete W.talks[p.i]; // the club sees it differently now: a new price
    const t = open(p);
    if (!t.stuck && !/^Your squad is full/.test(t.said)) return t;
    const no = p.c === G.W.me ? null : blocked(p, t.stage === 'player' ? t.deal : { cash: 0, swap: [] }); // a new contract needs no window and no free place
    t.stuck = no ? 1 : 0;
    t.said = no || (t.stage === 'player' ? `${p.n} asks for ${money(t.wage)} a week.` : `${G.club(p.c).n} want ${money(t.ask)}.`);
    return t;
  }

  // ---------- talks with the club ----------
  function offer(p, o) {
    const t = open(p), c = G.club(p.c), no = blocked(p, o);
    if (t.shut) return say(t, `${c.n} have ended the talks. Try again in the next window.`);
    if (G.Stance.closed(p)) return say(t, `${c.n} will not sell him, whatever you pay.`);
    if (no) return stop(t, no);
    const total = offerValue(p, o), agree = () => { t.stage = 'player'; t.deal = { cash: o.cash, swap: [...o.swap] }; t.pat = 4; wants(p, t); return say(t, `${c.n} accept. Now agree terms with ${p.n}.`, true); };
    if (total >= t.ask) return agree();
    if (total >= t.low && Math.random() < .2 + .6 * (total - t.low) / Math.max(1, t.ask - t.low)) return agree();
    t.pat -= total < t.low * .72 ? 2 : 1;
    if (t.pat <= 0) { t.shut = 1; return say(t, `${c.n} have run out of patience and ended the talks.`); }
    if (total < t.low * .72) return say(t, `${c.n} feel insulted. They still want ${money(t.ask)}.`);
    t.ask = Math.max(t.low, round(t.ask - (t.ask - Math.min(total, t.ask)) * rnd(.3, .55)));
    return say(t, total >= t.low * .94 ? `Close. ${c.n} would take ${money(t.ask)}.` : `Not enough for ${c.n}. They would take ${money(t.ask)}.`);
  }
  /** Pays what stands in his contract. No club can say no to that, not even one that has ended the talks or would never sell. */
  function release(p) {
    const v = G.Clause.of(p), o = { cash: v, swap: [] }, t = open(p), no = v ? blocked(p, o) || G.Clause.loyal(p) : 'There is no release clause in his contract.';
    if (no) return stop(t, no);
    delete t.shut; t.stage = 'player'; t.deal = o; t.pat = 4; wants(p, t);
    return say(t, `You pay the release clause, and ${G.club(p.c).n} have to let him talk to you. ${p.n} asks for ${money(t.wage)} a week.`, true);
  }
  const say = (t, text, ok = false) => { t.said = text; t.stuck = 0; return { ok, text }; };
  const stop = (t, text) => { t.said = text; t.stuck = 1; return { ok: false, text }; };

  // ---------- talks with the player ----------
  /** The role he sees for himself in your squad. */
  function fit(p) {
    const better = G.squad(G.W.me).filter(q => q !== p && q.o > p.o).length;
    return p.age < 20 && better > 8 ? 0 : better < 4 ? 3 : better < 12 ? 2 : 1;
  }
  function first(p) {
    const own = p.c === G.W.me, base = own ? Math.max(G.wageFor(p, G.club(G.W.me)) * 1.06, p.w * 1.04) : M.terms(p).wage, wage = Math.max(1, Math.round(base * (own && p.mor < 45 ? 1.12 : 1)));
    return { role: fit(p), wage, years: Math.max(p.age > 34 ? 1 : p.age > 31 ? 2 : p.age > 28 ? 3 : 4, own ? Math.min(5, p.ct - G.W.season + 1) : 1), bonus: round(wage * (p.c < 0 ? 20 : 8)) };
  }
  /** What one of your men asks for now, whether you have talked to him or not. */
  const asks = p => { const t = G.W.talks['r' + p.i], { role, wage, years, bonus } = t?.wage ? t : first(p); return { role, wage, years, bonus }; };
  function wants(p, t) {
    const own = p.c === G.W.me, k = M.terms(p);
    Object.assign(t, first(p));
    const keen = own ? clamp(p.mor, 20, 95) : k.keen;
    t.need = clamp(.98 - (keen - 20) * .0018 + rnd(-.02, .02), .8, 1);
    if (!t.said) t.said = `${p.n} asks for ${money(t.wage)} a week.`;
  }
  /** How good a contract looks to him: 1 is exactly what he asked for. */
  function appeal(t, d) {
    const fee = clamp((d.bonus - t.bonus) / (t.wage * 52 * Math.max(1, d.years)) * .9, -.1, .14);
    return d.wage / t.wage + fee - Math.abs(d.years - t.years) * .025 + clamp((d.role - t.role) * .06, -.2, .08) + G.Clause.likes(d);
  }
  function contract(p, d) {
    const W = G.W, t = open(p), own = p.c === W.me, k = M.terms(p);
    if (t.shut) return say(t, `${p.n} does not want to talk any more for now.`);
    if (!own && k.no) return say(t, k.no);
    if (own && p.bye) return say(t, `${p.n} stops in the summer. He has made up his mind.`);
    if (own && p.age > 35 && p.ct > W.season) return say(t, 'He will decide next summer whether to play on.');
    if (own && p.mor < 30) return say(t, `${p.n} is too unhappy to talk about a new contract.`);
    const freed = own ? p.w : sum(t.deal.swap, i => G.player(i)?.w || 0);
    if (d.wage - freed > M.room()) return stop(t, `You only have ${money(Math.max(0, M.room() + freed))} a week of wage room for this.`);
    if (t.deal.cash + d.bonus > G.club(W.me).budget) return stop(t, 'Your budget does not cover the signing fee as well.');
    const a = appeal(t, d);
    if (a >= .995 || (a >= t.need && Math.random() < .25 + .65 * (a - t.need) / Math.max(.01, 1 - t.need))) return say(t, 'Agreed.', true);
    t.pat -= a < t.need - .22 ? 2 : 1;
    if (t.pat <= 0) { t.shut = 1; if (own) p.mor = clamp(p.mor - 8, 10, 100); return say(t, `${p.n} breaks off the talks.`); }
    if (a < t.need - .22) return say(t, `${p.n} thinks you are joking. He still wants ${money(t.wage)} a week.`);
    t.wage = Math.max(1, Math.round(t.wage * (1 - Math.max(0, 1 - Math.max(a, t.need)) * rnd(.3, .6))));
    const hint = d.role < t.role ? ` He sees himself as ${t.role === 3 ? 'a key player' : 'part of the first team'}.` : d.bonus < t.bonus * .6 ? ' A better signing fee would help.' : Math.abs(d.years - t.years) > 1 ? ` He would rather sign for ${t.years} ${t.years > 1 ? 'years' : 'year'}.` : '';
    return say(t, `Not yet. He would accept ${money(t.wage)} a week.${hint}`);
  }

  // ---------- signatures ----------
  function finish(p, d) {
    const W = G.W, me = G.club(W.me), t = open(p), own = p.c === W.me, from = p.c >= 0 && !own ? G.club(p.c) : null;
    if (!own) { const no = blocked(p, t.deal); if (no) return stop(t, no); }
    const going = own ? [] : t.deal.swap.map(G.player);
    if (going.some(q => !q || q.c !== W.me)) { t.stage = 'club'; return say(t, 'One of the players in the exchange has left. Make a new offer.'); }
    const cost = own ? 0 : offerValue(p, t.deal); // before anybody moves: cash and the players given
    if (!own && t.deal.cash) G.Ledger.pay('buy', -t.deal.cash);
    if (d.bonus) G.Ledger.pay('sign', -d.bonus);
    // a new contract with one of your own begins when the old one ends
    const until = p.ct;
    p.w = d.wage; p.ct = own ? Math.max(p.ct, W.season + d.years) : W.season + d.years - 1; p.role = d.role; p.listed = 0; p.free = 0;
    if (own) { if (p.ct > until) p.mor = clamp(p.mor + 10, 0, 100); }
    else {
      if (from) from.budget += Math.round(t.deal.cash * .8);
      p.mor = 80; p.paid = Math.max(1, Math.round(cost)); p.b = p.o; delete p.tr;
      G.Honours.bought(p, Math.round(cost));
      G.Ledger.moved(from ? 'i' : 's', p, from?.id, t.deal.cash);
      for (const q of going) { q.listed = 0; delete q.role; q.ct = W.season + 3; q.w = G.wageFor(q, from); q.mor = 70; q.paid = 1; G.Ledger.moved('x', q, from.id); G.Fans.sold(q, from); G.move(q, from.id); }
      G.Globe.deal(p, from, me, cost); G.move(p, me.id); G.Fans.bought(p);
      W.shortlist = W.shortlist.filter(i => i !== p.i);
      W.deals = (W.deals || 0) + 1;
      const what = [t.deal.cash ? money(t.deal.cash) : '', ...going.map(q => q.n)].filter(Boolean).join(' and ');
      M.news(`${me.n} sign ${p.n}${from ? ` from ${from.n} for ${what || 'nothing'}` : ' on a free transfer'}.`, 1);
    }
    G.Clause.sign(p, d);
    delete W.talks[p.i]; delete W.talks['r' + p.i];
    return { ok: true, text: own ? `${p.n} signs until June ${p.ct + 1}.` : `${p.n} is yours until June ${p.ct + 1}.` };
  }

  Object.assign(G, { Deals: { ROLES, asks, open, current, offer, release, contract, finish, wishes, swapValue, refuses, offerValue, appeal, blocked, fit, round } });
}
