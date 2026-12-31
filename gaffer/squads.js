// Gaffer: squad profiles. A profile is an eleven plus its tactics. Injured, banned and tired players are covered for one match and come straight back afterwards.
{
  const G = Gaffer, MAX = 8, REST = [[0, 'Never'], [60, 'Below 60% fitness'], [70, 'Below 70% fitness'], [80, 'Below 80% fitness']];
  const USES = [['L', 'League'], ['E', 'Europe'], ['C', 'Domestic cup'], ['B', 'Against stronger teams']];
  const TEMPLATES = {
    copy: ['Copy of this one', 'Same players and tactics, ready to change.'],
    second: ['Rotation', 'The best eleven without your first team.'],
    attack: ['All-out attack', '4-3-3 with an AM, high press and a high line.'],
    lead: ['Protect a lead', '5-4-1, deep line, quick counter-attacks.'],
    young: ['Young side', 'Your best players aged 22 or younger.'],
  };
  const checked = new WeakSet(), me = () => G.club(G.W.me), tidy = s => String(s ?? '').replace(/[<>"]/g, '').trim().slice(0, 24);
  const nextId = () => Math.max(-1, ...G.W.plans.map(p => p.id)) + 1;

  /** Who takes penalties (p) and corners (c) and free kicks (f); -1 lets the best man on the pitch do it. */
  const takers = t => ({ p: Number.isInteger(t?.p) ? t.p : -1, c: Number.isInteger(t?.c) ? t.c : -1, f: Number.isInteger(t?.f) ? t.f : -1 });

  /** The manager's own shape, kept while he tries others. */
  const shapeOf = q => { const slots = q && G.Tactics.clean({ slots: q }).slots; return slots ? { shape: slots } : {}; };

  // ---------- making profiles ----------
  function draft(kind, from) {
    const c = me(), list = G.squad(c.id), base = from || { tac: c.tac, xi: c.xi || G.autoXI(list, c.tac) }, clean = G.Tactics.clean, tac = clean(structuredClone(base.tac));
    if (kind === 'copy') return { tac, xi: [...base.xi], take: takers(base.take) };
    if (kind === 'attack') { const t = clean({ f: '4-3-3 attack', m: 2, s: 'press', l: 2 }); return { tac: t, xi: G.autoXI(list, t) }; }
    if (kind === 'lead') { const t = clean({ f: '5-4-1', m: 0, s: 'counter', l: 0 }); return { tac: t, xi: G.autoXI(list, t) }; }
    const want = kind === 'young' ? p => p.age <= 22 : p => !base.xi.includes(p.i), pool = list.filter(want), rest = list.filter(p => !want(p)).sort((a, b) => a.o - b.o);
    if (!pool.some(p => p.pos === 'GK' && G.ready(p))) pool.push(...rest.filter(p => p.pos === 'GK').slice(0, 1));
    for (const p of rest) if (pool.filter(G.ready).length < 13 && !pool.includes(p)) pool.push(p);
    return { tac, xi: G.autoXI(pool, tac) };
  }
  function build() {
    const W = G.W, c = me(), main = { id: 0, n: 'Main team', rest: 0, take: takers(), ...draft('copy') };
    W.plans = [main]; W.plan = 0; W.planOf = W.me; W.use = { L: -1, E: -1, C: -1, B: -1 };
    W.plans.push({ id: 1, n: TEMPLATES.second[0], rest: 0, take: takers(), ...draft('second', main) }, { id: 2, n: TEMPLATES.lead[0], rest: 0, take: takers(), ...draft('lead', main) });
    c.tac = main.tac;
  }
  /** Profiles read from a save or a file are checked before use. */
  function check() {
    const W = G.W, ids = new Set();
    checked.add(W);
    if (!Array.isArray(W.plans) || !W.plans.length || W.planOf !== W.me) return build();
    W.plans = W.plans.filter(p => p && Number.isInteger(p.id) && !ids.has(p.id) && ids.add(p.id) && Array.isArray(p.xi) && p.xi.length === 11).slice(0, MAX).map(p => ({ id: p.id, n: tidy(p.n) || 'Squad', rest: REST.some(r => r[0] === p.rest) ? p.rest : 0, take: takers(p.take), ...shapeOf(p.shape), tac: G.Tactics.clean(p.tac), xi: p.xi.map(i => Number.isInteger(i) ? i : -1) }));
    if (!W.plans.length) return build();
    if (!W.plans.some(p => p.id === W.plan)) W.plan = W.plans[0].id;
    W.use = Object.fromEntries(USES.map(([k]) => [k, W.plans.some(p => p.id === W.use?.[k]) ? W.use[k] : -1]));
  }
  /** The profile in use. The club's tactics are always the ones of this profile. */
  function active() {
    const W = G.W;
    if (!checked.has(W)) check(); else if (W.planOf !== W.me) build();
    const p = W.plans.find(q => q.id === W.plan) || W.plans[0];
    me().tac = p.tac;
    return p;
  }

  // ---------- the eleven for the next match ----------
  const forced = p => G.W.force?.step === G.W.step && G.W.force.ids.includes(p.i);
  /** Who keeps this place for this match, whatever else changes: see `hold`. */
  const held = (plan, s) => G.W.force?.step === G.W.step ? G.W.force.at?.[`${plan.id}:${s}`] : undefined;
  /** The manager changes something himself: everybody he sees on the pitch keeps his place for this match, stand-ins and tired men too. Nobody else moves. */
  function hold(plan = active(), xi = lineup(plan).xi) {
    const W = G.W, f = W.force?.step === W.step ? W.force : { step: W.step, ids: [] }, at = { ...f.at }, sub = { ...f.sub };
    xi.forEach((id, s) => {
      const k = `${plan.id}:${s}`, own = plan.xi[s] === id;
      if (!own || tired(plan, G.player(id)) || sits(plan, s, id)) at[k] = id; else delete at[k];
      if (own) delete sub[k];
    });
    W.force = { ...f, at, sub };
  }
  /** Let somebody else start in this place for one match. The regular man keeps the place and comes back by himself. */
  function sit(s, id) {
    const plan = active(), k = `${plan.id}:${s}`;
    hold(plan);
    const f = G.W.force, { [k]: _, ...sub } = f.sub;
    G.W.force = { ...f, sub: plan.xi[s] === id ? sub : { ...sub, [k]: plan.xi[s] }, at: { ...f.at, [k]: id } };
  }
  const sits = (plan, s, id) => G.W.force?.step === G.W.step && G.W.force.sub?.[`${plan.id}:${s}`] === id;
  /** The limit below which this squad rests its players: its own setting, or a higher one asked for this match only. */
  const limit = plan => Math.max(plan.rest || 0, G.W.force?.step === G.W.step && G.W.force.rest?.[plan.id] || 0);
  function restNow(v) { const W = G.W, f = W.force?.step === W.step ? W.force : { step: W.step, ids: [] }; W.force = { ...f, rest: { ...f.rest, [active().id]: v } }; }
  const tired = (plan, p) => limit(plan) && G.fit(p) < limit(plan) && !forced(p);
  /** Who really plays: the chosen eleven, with stand-ins for those who cannot. Also says why. */
  function lineup(plan = active()) {
    const c = me(), list = G.squad(c.id), slots = G.slotsOf(plan.tac), why = [], xi = Array(11).fill(-1), gone = [];
    plan.xi.forEach((id, s) => {
      const p = id >= 0 && G.player(id);
      if (!p || p.c !== c.id || (p.pos === 'GK') !== (s === 0) || xi.includes(id)) gone.push(s);
      else if (G.ready(p) && !tired(plan, p) && !sits(plan, s, id)) xi[s] = id;
      else why.push({ s, p });
    });
    const free = (s, ok) => list.filter(p => ok(p) && !xi.includes(p.i) && (p.pos === 'GK') === (s === 0)).sort((a, b) => G.today(b, slots[s][0]) - G.today(a, slots[s][0]));
    for (const w of why) { // first those who keep their place, so that nobody else is given it or them
      const own = held(plan, w.s), mine = own !== undefined && free(w.s, p => p.i === own && G.ready(p))[0];
      if (mine) { xi[w.s] = own; w.own = true; if (mine === w.p) w.stay = true; else w.inn = mine; }
    }
    for (const w of why.filter(q => !q.own)) {
      const day = p => G.today(p, slots[w.s][0]), inn = free(w.s, p => G.ready(p) && !plan.xi.includes(p.i) && !tired(plan, p))[0];
      // A tired player still plays when nobody near his level is fresh.
      if (G.ready(w.p) && !xi.includes(w.p.i) && (!inn || day(inn) < day(w.p) - 9)) { xi[w.s] = w.p.i; w.stay = true; } else if (inn) { xi[w.s] = inn.i; w.inn = inn; }
    }
    for (let s = 0; s < 11; s++) if (xi[s] < 0) { const p = free(s, G.ready)[0] || list.find(q => !xi.includes(q.i) && G.ready(q)) || list.find(q => !xi.includes(q.i)); if (p) xi[s] = p.i; }
    // Better a tired good player than a fresh one far below him: stand-ins only, never a man the manager chose.
    for (const w of why) {
      const best = !w.stay && !w.own && xi[w.s] >= 0 && free(w.s, G.ready)[0], pos = slots[w.s][0];
      if (best && G.today(best, pos) > G.today(G.player(xi[w.s]), pos) + 9) { xi[w.s] = best.i; w.inn = best; w.stay = best === w.p; }
    }
    for (const s of gone) plan.xi[s] = xi[s]; // sold or left: the stand-in keeps the place
    c.xi = xi;
    return { xi, why: why.filter(w => !w.stay && w.inn) };
  }
  /** Returns the men who lost their place in the squad although they were not on the pitch.
   *  Take over a hand-made change: only the places that changed are written, so an injured player keeps his. */
  function edit(xi) {
    const W = G.W, plan = active(), before = [...plan.xi], old = lineup(plan).xi, moved = new Set(xi.map((id, s) => id !== old[s] ? s : -1).filter(s => s >= 0)), chosen = [...moved].map(s => xi[s]);
    plan.xi = plan.xi.map((id, s) => moved.has(s) ? xi[s] : id);
    // A man has one place in a squad. Whose own place was elsewhere leaves it to the one who stands there now, and that one may leave a place too.
    const twice = () => plan.xi.findIndex((id, s) => !moved.has(s) && [...moved].some(r => plan.xi[r] === id));
    for (let s = twice(); s >= 0; s = twice()) { plan.xi[s] = xi[s]; moved.add(s); }
    const f = W.force?.step === W.step ? W.force : { step: W.step, ids: [] };
    W.force = { ...f, ids: [...new Set([...f.ids, ...chosen])] };
    hold(plan, xi);
    lineup(plan);
    // Injured, banned or tired men who have lost their place for good.
    return before.filter(id => id >= 0 && !plan.xi.includes(id) && !xi.includes(id) && !old.includes(id)).map(G.player).filter(p => p && p.c === W.me);
  }
  /** After a change of shape, the same eleven take the places that suit them best. */
  function reshape() { const plan = active(); if (G.W.force?.at) G.W.force = { ...G.W.force, at: {}, sub: {} }; // the places have moved
    plan.xi = G.autoXI(plan.xi.map(G.player).filter(Boolean), plan.tac); lineup(plan); }

  // ---------- new men ----------
  /** Did he come this season? Whoever is bought, signed or borrowed is noted in the ledger. */
  const fresh = p => (G.W.moves || []).some(([s, way, id, , , , club]) => id === p.i && s === G.W.season && club === G.W.me && 'isb'.includes(way));
  /** New men who have no place in this squad and have not played yet: nobody else would remind the manager of them. */
  const waiting = (plan = active()) => { const now = lineup(plan).xi; return G.squad(G.W.me).filter(p => fresh(p) && !plan.xi.includes(p.i) && !now.includes(p.i) && !G.Annals.legs(p).some(l => l[0] === G.W.me)).sort((a, b) => b.o - a.o); };
  /** The place in this squad where he brings the most: { s, pos, out, gain }, `out` is the man who has it now. Null when he cannot play, or stands on the pitch already, for somebody who is injured or tired. */
  function fits(p, plan = active()) {
    if (!G.ready(p) || plan.xi.includes(p.i)) return null;
    const { xi } = lineup(plan);
    if (xi.includes(p.i)) return null;
    const all = G.slotsOf(plan.tac).map(([pos], s) => ({ s, pos, out: G.player(xi[s]) })).filter(q => q.out && q.out.i !== p.i && (p.pos === 'GK') === (q.s === 0));
    return all.map(q => ({ ...q, gain: Math.round(G.today(p, q.pos)) - Math.round(G.today(q.out, q.pos)) })).sort((a, b) => b.gain - a.gain || G.familiar(p.pos, b.pos) - G.familiar(p.pos, a.pos))[0] || null;
  }

  // ---------- choosing ----------
  function choose(id) { if (G.W.plans.some(p => p.id === id)) G.W.plan = id; return lineup(active()); }
  /** Before each match, bring out the profile the manager set for that kind of match. */
  function next() {
    const W = G.W; active();
    const fx = G.Season.nextFixture();
    if (!fx) return;
    const other = G.club(fx.h === W.me ? fx.a : fx.h), k = fx.step.k === 'K' ? 'E' : fx.step.k, id = W.use.B >= 0 && other.rep > me().rep + 1 ? W.use.B : W.use[k];
    if (id >= 0) choose(id);
  }
  function add(kind) {
    const W = G.W, from = active();
    if (W.plans.length >= MAX || !TEMPLATES[kind]) return null;
    const base = (kind === 'copy' ? from.n : TEMPLATES[kind][0]).slice(0, 21).trim(); // room for the number
    let n = kind === 'copy' ? `${base} 2` : base, i = kind === 'copy' ? 2 : 1;
    while (W.plans.some(p => p.n === n)) n = `${base} ${++i}`;
    const p = { id: nextId(), n: tidy(n), rest: from.rest, take: takers(), ...draft(kind, from) };
    W.plans.push(p);
    choose(p.id);
    return p;
  }
  function remove() {
    const W = G.W, p = active();
    if (W.plans.length < 2) return false;
    W.plans = W.plans.filter(q => q !== p);
    for (const k in W.use) if (W.use[k] === p.id) W.use[k] = -1;
    choose(W.plans[0].id);
    return true;
  }
  const rename = n => { const t = tidy(n); if (t) active().n = t; return !!t; };

  Object.assign(G, { Squads: { MAX, REST, USES, TEMPLATES, active, lineup, edit, hold, sit, limit, restNow, reshape, fresh, waiting, fits, choose, next, add, remove, rename } });
}
