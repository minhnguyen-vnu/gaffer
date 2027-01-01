// Gaffer: the assistant manager. He looks at shape, players, form and stamina for the next match and says what he would change, and what it is worth.
{
  const G = Gaffer, S = G.Season, Q = G.Squads, T = G.Tactics, { clamp } = G;
  const WORTH = 1.5, TIRED = 70, COLD = 6.25, HOT = 7.2, SHAPES = 3, FULL = 90, SHAPE_GAIN = .03;
  const me = () => G.club(G.W.me), score = o => o[0] * 3 + o[1];

  /** The next match with their side, or null. */
  function match() {
    const fx = S.nextFixture();
    if (!fx) return null;
    const c = me(), home = fx.h === c.id, o = G.club(home ? fx.a : fx.h);
    return { fx, o, c, home, them: G.Match.aiSide(o, c) };
  }
  /** Somebody follows a star, if the manager has said so. */
  const told = (m, mine, them) => G.Shadow.brief({ h: m.home ? mine : them, a: m.home ? them : mine }, m.home ? 0 : 1, G.W.cal.indexOf(m.fx.step));
  /** Win, draw and defeat for an eleven with these tactics. `mend` changes the players on paper first, for "what if everybody were fresh?". */
  function odds(m, xi, tac, mend) {
    let mine = G.Match.buildSide(m.c, tac, xi);
    if (mend) { mine = { ...mine, on: mine.on.map(x => ({ ...x, p: { ...x.p, ...mend(x.p) } })) }; mine.pow = T.power(mine); }
    const them = { ...m.them, tac: { ...m.them.tac } };
    T.scout(them, mine); G.Weather.forecast(m.home ? mine : them, m.home ? them : mine, m.fx); told(m, mine, them);
    const lam = T.expected(m.home ? mine : them, m.home ? them : mine, m.fx.opts?.neutral);
    return T.odds(...(m.home ? lam : [lam[1], lam[0]]), 0, T.first(m.fx.opts, m.home));
  }
  /** What a man is worth in a place today. Tired legs fade during a match, so they count a little more than on the first whistle. */
  const value = (p, pos) => G.today(p, pos) - (G.fit(p) < 62 ? 6 : G.fit(p) < TIRED ? 2 : 0);

  // ---------- players ----------
  const why = (p, out) => out ? G.fit(p) < TIRED ? `is tired (${Math.floor(G.fit(p))}%)` : p.form < COLD ? `is out of form (${p.form.toFixed(1)})` : p.mor < 45 ? 'is unhappy' : 'is a little weaker there today'
    : [G.fit(p) >= 85 && 'fresh', p.form >= HOT && `in form (${p.form.toFixed(1)})`].filter(Boolean).join(' and ');
  /** Who should come in for whom, the biggest gain first: [{ s, pos, out, inn, gain, bad, good }] */
  function changes(xi = Q.lineup().xi, tac = Q.active().tac) {
    const regular = Q.active().xi, slots = G.slotsOf(tac), list = G.squad(G.W.me).filter(p => G.ready(p) && !xi.includes(p.i) && !regular.includes(p.i)), pairs = [], used = new Set(), out = [];
    xi.forEach((id, s) => { const p = G.player(id), pos = slots[s][0]; if (p) for (const q of list) if ((q.pos === 'GK') === (s === 0)) pairs.push({ s, pos, out: p, inn: q, gain: value(q, pos) - value(p, pos) }); });
    for (const x of pairs.sort((a, b) => b.gain - a.gain)) {
      if (x.gain < WORTH) break;
      if (used.has(x.s) || used.has(`p${x.inn.i}`)) continue;
      used.add(x.s).add(`p${x.inn.i}`);
      out.push({ ...x, bad: why(x.out, true), good: why(x.inn, false) });
    }
    return out;
  }
  const after = (xi, list) => xi.map((id, s) => list.find(x => x.s === s)?.inn.i ?? id);

  // ---------- shapes ----------
  /** An eleven for a shape in two layers: `base` keeps a place for good men who are only tired or hurt, `xi` is who starts today, `at` says who stands in where. */
  function arrange(tac, list, plan) {
    const today = G.autoXI(list, tac), out = plan.xi.map(G.player).filter(p => p && p.c === G.W.me && !today.includes(p.i) && (G.fit(p) < TIRED || !G.ready(p)));
    if (!out.length) return { base: today, xi: today, at: {} };
    const slots = G.slotsOf(tac), base = G.autoXI([...today.map(G.player), ...out].filter(Boolean).map(p => ({ ...p, fit: 100, inj: 0, ban: 0 })), tac), free = today.filter(i => !base.includes(i)).map(G.player), xi = [...base], at = {};
    base.forEach((id, s) => {
      if (today.includes(id)) return;
      const inn = free.filter(p => (p.pos === 'GK') === (s === 0)).sort((a, b) => value(b, slots[s][0]) - value(a, slots[s][0]))[0];
      if (inn) { free.splice(free.indexOf(inn), 1); xi[s] = inn.i; at[s] = inn.i; }
    });
    return { base, xi, at };
  }
  /** The shapes that suit the men who can play today, best first: [{ f, xi, odds, fresh: men who would come in }] */
  function shapes(m = match()) {
    if (!m) return [];
    const plan = Q.active(), now = Q.lineup(plan).xi, list = G.squad(G.W.me);
    return Object.keys(G.FORMATIONS).map(f => { const { slots, ...rest } = plan.tac, tac = { ...rest, f }, { base, xi, at } = arrange(tac, list, plan); return { f, base, xi, at, tac, odds: odds(m, xi, tac), fresh: xi.filter(i => !now.includes(i)).map(G.player).filter(Boolean) }; })
      .sort((a, b) => score(b.odds) - score(a.odds));
  }

  // ---------- form and stamina ----------
  /** Every man of the eleven: his rating, what it is today, his form, and his strength now and at the final whistle. */
  function condition(xi = Q.lineup().xi, tac = Q.active().tac) {
    const slots = G.slotsOf(tac);
    return xi.map((id, s) => { const p = G.player(id), pos = slots[s][0]; return p && { p, pos, base: Math.round(G.rate(p, pos)), today: Math.round(G.today(p, pos)), form: p.form, fit: Math.round(G.fit(p)), end: Math.round(clamp(G.fit(p) - FULL * T.effort(tac) * (1.6 - p.a[7] / 110) * (pos === 'GK' ? .3 : 1) * 4, 5, 100)) }; }).filter(Boolean);
  }

  /** Better instructions for this eleven, or null when he would leave them. In a knock-out only going through counts. */
  function orders(m, xi, tac) {
    const mine = G.Match.buildSide(m.c, tac, xi), them = { ...m.them, tac: { ...m.them.tac } }, { knockout, neutral } = m.fx.opts || {}, ahead = T.first(m.fx.opts, m.home);
    T.scout(them, mine); G.Weather.forecast(m.home ? mine : them, m.home ? them : mine, m.fx); told(m, mine, them);
    return T.advise(mine, them, t => { const x = { ...mine, tac: t }, lam = T.expected(m.home ? x : them, m.home ? them : x, neutral), [us, op] = m.home ? lam : [lam[1], lam[0]], o = T.odds(us, op, 0, ahead), q = knockout ? T.odds(us, op, ahead) : null; return [o, q ? q[0] * 2.5 + q[1] * 1.25 : score(o)]; });
  }

  /** The whole report. `best` is everything he would do at once. */
  function report() {
    const m = match();
    if (!m) return null;
    const plan = Q.active(), xi = Q.lineup(plan).xi, tac = plan.tac, now = odds(m, xi, tac), swaps = changes(xi, tac), all = shapes(m), better = after(xi, swaps), then = odds(m, better, tac);
    const fresh = odds(m, xi, tac, () => ({ fit: 100 })), usual = odds(m, xi, tac, () => ({ form: 6.7 }));
    const top = all[0]; // a new shape has to be worth the change
    let move = top && !(top.f === tac.f && !tac.slots) && score(top.odds) > score(then) + SHAPE_GAIN * 3 ? top : null;
    const base = move ? { xi: move.xi, tac: move.tac } : { xi: better, tac }, plus = orders(m, base.xi, base.tac);
    if (plus) base.tac = { ...base.tac, ...plus.pick };
    let best = { ...base, plus: plus?.pick || null, odds: odds(m, base.xi, base.tac) };
    if (score(best.odds) < score(now)) { best = { xi, tac, plus: null, odds: now }; move = null; }
    return { m, xi, now, swaps, then, shapes: all.slice(0, SHAPES), move, men: condition(xi, tac), legs: fresh[0] - now[0], form: now[0] - usual[0], best, next: following(m) };
  }
  /** The match after the next one, when it comes soon: a reason to save legs. */
  function following(m) {
    const f = S.schedule().find(x => x.step > G.W.cal.indexOf(m.fx.step) && !x.s);
    if (!f) return null;
    const o = G.club(f.h === G.W.me ? f.a : f.h), days = Math.round((f.date - m.fx.date) / 864e5);
    return days > 0 && days <= 5 ? { o, days, harder: o.rep > m.o.rep + 3 } : null;
  }

  // ---------- doing it ----------
  /** The team as it is, to be able to go back. */
  const keep = () => { const { tac, xi, shape } = Q.active(); return structuredClone({ id: Q.active().id, step: G.W.step, tac, xi, shape: shape ?? null, force: G.W.force ?? null }); };
  function back(k) {
    const p = Q.active();
    if (!k || k.id !== p.id || k.step !== G.W.step) return false;
    p.tac = structuredClone(k.tac); p.xi = [...k.xi]; if (k.shape) p.shape = k.shape; else delete p.shape;
    G.W.force = structuredClone(k.force);
    Q.lineup(Q.active());
    return true;
  }
  /** Tired men rest for this match only and keep their place; the others are replaced for good. */
  function swap(list) {
    const plan = Q.active(), once = x => G.fit(x.out) < TIRED || plan.xi[x.s] !== x.out.i, good = list.filter(x => !once(x));
    if (good.length) Q.edit(after(Q.lineup().xi, good));
    list.filter(once).forEach(x => Q.sit(x.s, x.inn.i));
    Q.lineup(Q.active());
  }
  /** Everything he would do, in one go. */
  function all(r) { if (r.move) use(r.move.f); else if (r.swaps.length) swap(r.swaps); if (r.best.plus) Object.assign(Q.active().tac, r.best.plus); }
  function use(f) {
    const p = Q.active(), x = shapes().find(q => q.f === f);
    if (!x) return false;
    if (p.tac.slots) p.shape = p.tac.slots.map(q => [...q]); // the manager's own shape stays in the list
    p.tac = T.clean(x.tac); p.xi = [...x.base];
    const key = s => `${p.id}:${s}`, places = Object.keys(x.at);
    G.W.force = { step: G.W.step, ids: [...new Set([...x.base, ...x.xi])], at: Object.fromEntries(places.map(s => [key(s), x.at[s]])), sub: Object.fromEntries(places.map(s => [key(s), x.base[s]])) };
    Q.lineup(Q.active());
    return true;
  }

  // ---------- during the match ----------
  /** Who should come off now: tired legs or a bad day, with a better man on the bench. */
  function onPitch(side, max = 2) {
    const left = [...side.bench], out = [];
    if (!side.subs) return out;
    const men = side.on.filter(x => x.pos !== 'GK').map(x => ({ x, energy: Math.round(clamp(x.p.fit - x.tired * 4, 5, 100)), now: G.today(x.p, x.pos) - x.tired })).filter(q => q.energy < 50 || (q.x.r < 5.9 && q.x.mins > 40)).sort((a, b) => a.energy - b.energy);
    for (const q of men) {
      if (out.length >= Math.min(max, side.subs)) break;
      const inn = left.filter(p => p.pos !== 'GK' && G.ready(p)).sort((a, b) => G.today(b, q.x.pos) - G.today(a, q.x.pos))[0];
      if (!inn || G.today(inn, q.x.pos) < q.now - 2) continue; // a tired good man is still better than a weak fresh one
      left.splice(left.indexOf(inn), 1);
      out.push({ out: q.x.p, inn, why: q.energy < 50 ? `has only ${q.energy}% left` : `is having a bad day (${q.x.r.toFixed(1)})` });
    }
    return out;
  }
  const PLAIN = .035, LITTLE = .01, EARLY = 20;     // what an instruction must be worth, as a part of a win, before he speaks up; less will do when it is a quarter more than there is to hope for now; the first minute in which he speaks
  /**
   * The one instruction that would help most with this score and this clock: { k, v, need } or null. `need`: we have to score, hold on, or want more.
   * He is silent until the last change has been judged. `seen`: the score as the manager knows it.
   */
  function plan(X, i, seen) {
    if (X.min < EARLY || X.watch) return null;
    const [xh, xa] = X.opts.agg || [0, 0], two = (xh - xa) * (i ? -1 : 1), d = seen[0] - seen[1] + two, tac = (i ? X.a : X.h).tac;
    const score = i ? [seen[1], seen[0] + two] : [seen[0] + two, seen[1]], worth = t => { const o = X.suppose(t, score, true).odds; return X.opts.knockout ? o[0] + o[1] / 2 : o[0] + o[1] / 3; };
    const now = worth({}), list = [...T.MOODS.map(v => ['m', v]), ...T.STYLES.map(([v]) => ['s', v]), ...T.LINES.map(([v]) => ['l', +v])].filter(([k, v]) => tac[k] !== v).map(([k, v]) => ({ k, v, gain: worth({ [k]: v }) - now }));
    const best = list.sort((a, b) => b.gain - a.gain)[0];
    return best.gain < PLAIN && (best.gain < LITTLE || best.gain < now / 4) ? null : { ...best, need: d < 0 ? 'goal' : d > 0 ? 'hold' : 'more' };
  }
  Object.assign(G, { Assistant: { plan, report, changes, shapes, condition, swap, all, use, keep, back, onPitch, odds, match, HOT, COLD, TIRED } });
}
