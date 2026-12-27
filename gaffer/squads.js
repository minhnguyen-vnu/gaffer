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
  /** The stand-in the manager has moved himself: he keeps that place for this match. */
  const held = (plan, s) => G.W.force?.step === G.W.step ? G.W.force.at?.[`${plan.id}:${s}`] : undefined;
  function hold(s, id) {
    const W = G.W, plan = active(), f = W.force?.step === W.step ? W.force : { step: W.step, ids: [] };
    if (plan.xi[s] !== id) W.force = { ...f, at: { ...f.at, [`${plan.id}:${s}`]: id } };
  }
  /** Let somebody else start in this place for one match. The regular man keeps the place and comes back by himself. */
  function sit(s, id) {
    const W = G.W, plan = active(), f = W.force?.step === W.step ? W.force : { step: W.step, ids: [] }, k = `${plan.id}:${s}`;
    if (plan.xi[s] !== id) W.force = { ...f, sub: { ...f.sub, [k]: plan.xi[s] }, at: { ...f.at, [k]: id } };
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
    for (const w of why) {
      const own = held(plan, w.s), day = p => G.today(p, slots[w.s][0]), men = free(w.s, p => G.ready(p) && !plan.xi.includes(p.i)), mine = men.find(p => p.i === own), inn = mine || men.filter(p => !tired(plan, p))[0];
      if (mine) { xi[w.s] = mine.i; w.inn = mine; w.own = true; continue; }
      // A tired player still plays when nobody near his level is fresh.
      if (G.ready(w.p) && (!inn || day(inn) < day(w.p) - 9)) { xi[w.s] = w.p.i; w.stay = true; } else if (inn) { xi[w.s] = inn.i; w.inn = inn; }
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
    const plan = active(), before = [...plan.xi], old = lineup(plan).xi, ids = new Set();
    plan.xi = plan.xi.map((id, s) => xi[s] !== old[s] ? xi[s] : id);
    xi.forEach((id, s) => { if (id !== old[s]) ids.add(s); });
    plan.xi = plan.xi.map((id, s) => !ids.has(s) && plan.xi.some((q, r) => q === id && r !== s && ids.has(r)) ? xi[s] : id);
    const W = G.W, now = xi.filter((id, s) => id !== old[s]);
    W.force = { ...(W.force?.step === W.step ? { at: W.force.at, rest: W.force.rest, sub: Object.fromEntries(Object.entries(W.force.sub || {}).filter(([k]) => ![...ids].some(s => k === `${plan.id}:${s}`))) } : {}), step: W.step, ids: [...new Set([...(W.force?.step === W.step ? W.force.ids : []), ...now])] };
    lineup(plan);
    // Injured, banned or tired men who have lost their place for good.
    return before.filter(id => id >= 0 && !plan.xi.includes(id) && !xi.includes(id) && !old.includes(id)).map(G.player).filter(p => p && p.c === W.me);
  }
  /** After a change of shape, the same eleven take the places that suit them best. */
  function reshape() { const plan = active(); if (G.W.force?.at) G.W.force = { ...G.W.force, at: {}, sub: {} }; // the places have moved
    plan.xi = G.autoXI(plan.xi.map(G.player).filter(Boolean), plan.tac); lineup(plan); }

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

  Object.assign(G, { Squads: { MAX, REST, USES, TEMPLATES, active, lineup, edit, hold, sit, limit, restNow, reshape, choose, next, add, remove, rename } });
}
