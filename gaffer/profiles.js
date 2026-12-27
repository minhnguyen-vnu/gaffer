// Gaffer: squad profiles on the squad page, and the match plan that shows what the chosen tactics are worth against the next opponent.
{
  const G = Gaffer, U = G.UI, S = G.Season, Q = G.Squads, T = G.Tactics, { esc, actions, crest } = U, { last } = T;
  const me = () => G.club(G.W.me);
  const redraw = () => U.show(U.state.tab, true);

  // ---------- the plan against the next opponent ----------
  function preview() {
    const fx = S.nextFixture();
    if (!fx) return null;
    const c = me(), home = fx.h === c.id, o = G.club(home ? fx.a : fx.h), mine = G.Match.buildSide(c, c.tac, G.repairXI(c)), them = G.Match.aiSide(o, c);
    T.scout(them, mine);
    const lam = T.expected(home ? mine : them, home ? them : mine, fx.opts?.neutral), [us, op] = home ? lam : [lam[1], lam[0]];
    return { fx, o, mine, them, us, op, odds: T.odds(us, op), key: `${o.id}|${G.W.step}` };
  }
  /** What the assistant would do against the next opponent, or null when he agrees with you. */
  function advice(p = preview()) {
    if (!p) return null;
    const home = p.fx.h === me().id, { agg, knockout, neutral } = p.fx.opts || {}, ahead = agg ? (home ? 1 : -1) * (agg[0] - agg[1]) : 0;
    return T.advise(p.mine, p.them, tac => { const x = { ...p.mine, tac }, lam = T.expected(home ? x : p.them, home ? p.them : x, neutral), [us, op] = home ? lam : [lam[1], lam[0]], o = T.odds(us, op), t = knockout ? T.odds(us, op, ahead) : null; return [o, t ? t[0] * 2.5 + t[1] * 1.25 : o[0] * 3 + o[1]]; }); // in a knock-out only going through counts
  }
  const inWords = t => { const name = (list, v) => list.find(q => q[0] === v)[1].toLowerCase(); return `${T.MENTALITY[t.m].n}, ${name(T.STYLES, t.s)}, ${T.HIGH[t.l]}${t.w === 'mixed' ? '' : `, attacking ${name(T.FOCUS, t.w)}`}`; };
  function helper(p) {
    const a = advice(p);
    return a ? `<div class="legs" style="margin:12px 0 0"><p><b>Your assistant suggests:</b> ${inWords(a.pick)}. Win ${Math.round(a.odds[0] * 100)}%.</p><button class="btn alt" data-do="advice">Use his plan</button></div>` : '';
  }
  const reason = r => `<li class="${r.good ? 'good' : r.bad ? 'bad' : ''}">${esc(r.t)}</li>`;
  /** Chances of the three results as one bar with its numbers written out. */
  function oddsBar(o, was) {
    const [w, d, l] = o.map(v => Math.round(v * 100)), ch = was == null ? 0 : w - was;
    return `<div class="odds" role="img" aria-label="Win ${w}%, draw ${d}%, lose ${l}%"><i class="w" style="flex:${Math.max(w, 2)}"></i><i class="d" style="flex:${Math.max(d, 2)}"></i><i class="l" style="flex:${Math.max(l, 2)}"></i></div><p class="oddt"><span>Win <b>${w}%</b>${ch ? ` <em class="${ch > 0 ? 'up' : 'dn'}">${ch > 0 ? '+' : '−'}${Math.abs(ch)}</em>` : ''}</span><span>Draw <b>${d}%</b></span><span>Lose <b>${l}%</b></span></p>`;
  }
  /** What the scouts know about the other side. */
  function report({ them, mine }) {
    const [lane, v] = T.bestLane(mine.pow, them.pow), star = [...them.on].filter(x => x.pos !== 'GK').sort((a, b) => T.ATT[b.pos] * G.today(b.p, b.pos) - T.ATT[a.pos] * G.today(a.p, a.pos))[0], t = them.tac;
    return `They play ${G.shapeName(G.slotsOf(t))} with ${T.PLAN[t.s]} and ${T.HIGH[t.l]}${t.m === 2 ? ', and they attack' : t.m === 0 ? ', and they are careful' : ''}. Watch ${esc(last(star.p))}. ${v > 1.03 ? `Their weak side is ${lane === 'middle' ? 'the middle' : `your ${lane}`}.` : 'They have no weak side.'}`;
  }
  function plan() {
    const p = preview();
    if (!p) return '';
    const seen = U.state.seen, now = Math.round(p.odds[0] * 100), was = seen?.key === p.key ? seen.win : null;
    U.state.seen = { key: p.key, win: now };
    return `<div class="panel plan"><h3>${crest(p.o, 22)}Your plan against ${esc(p.o.n)}</h3>${oddsBar(p.odds, was)}<ul class="why">${T.reasons(p.mine, p.them).slice(0, 3).map(reason).join('') || '<li>No instruction stands out. Try a style, a line or a side to attack.</li>'}</ul>${helper(p)}<details><summary>What the scouts say</summary><p>${report(p)} Expected goals: ${p.us.toFixed(1)} for you, ${p.op.toFixed(1)} for them.</p></details></div>`;
  }

  // ---------- the profiles ----------
  const options = (cur, extra = []) => [...extra, ...G.W.plans.map(p => [p.id, p.n])].map(([v, t]) => `<option value="${v}" ${v === cur ? 'selected' : ''}>${esc(t)}</option>`).join('');
  /** Who plays instead of somebody, on the squad page. */
  function standIns() {
    const out = Q.lineup(Q.active()).why.map(w => `${esc(last(w.inn))} for ${esc(last(w.p))} (${w.p.inj ? 'injured' : w.p.ban ? 'banned' : 'tired'})`);
    return out.length ? `<p class="hintline"><b>Standing in for this match:</b> ${out.join(', ')}. The others come back by themselves.</p>` : '';
  }
  const pick = () => G.W.plans.length > 1 ? `<label for="gf-plan" class="pick"><span>Squad</span><select id="gf-plan" data-in="plan">${options(Q.active().id)}</select></label>` : '';
  function bar() {
    const a = Q.active(), W = G.W;
    return `<div class="plans" role="group" aria-label="Squads">${W.plans.map(p => `<button data-do="plan:${p.id}" aria-pressed="${p === a}">${esc(p.n)}</button>`).join('')}${W.plans.length < Q.MAX ? '<button class="new" data-do="newplan">New squad</button>' : ''}</div>`;
  }
  /** The men of this squad for one set piece, the most gifted first. `a` is the strength that matters. */
  function taker(k, title, a) {
    const plan = Q.active(), cur = plan.take?.[k] ?? -1, men = plan.xi.map(G.player).filter(p => p && p.pos !== 'GK').sort((x, y) => y.a[a] - x.a[a]);
    return `<label for="gf-take-${k}">${title}<select id="gf-take-${k}" data-in="take_${k}"><option value="-1">The best one</option>${men.map(p => `<option value="${p.i}" ${p.i === cur ? 'selected' : ''}>${esc(last(p))}, ${(G.ATTR?.[a] || 'Skill').toLowerCase()} ${Math.round(p.a[a])}</option>`).join('')}</select></label>`;
  }
  const take = k => v => { const p = Q.active(); p.take = { ...(p.take || { p: -1, c: -1, f: -1 }), [k]: +v }; G.soon(); };
  function settings() {
    const a = Q.active(), W = G.W;
    return `<div class="two"><div class="panel"><h3>${esc(a.n)}</h3><p>A squad remembers its players, shape and tactics. Pick another one above to change that one.</p>
      <label for="gf-rest">Rest tired players<select id="gf-rest" data-in="rest">${Q.REST.map(([v, t]) => `<option value="${v}" ${v === a.rest ? 'selected' : ''}>${t}</option>`).join('')}</select></label>
      <div class="opts" style="margin:12px 0 0">${taker('p', 'Penalties', 1)}${taker('c', 'Corners', 2)}${taker('f', 'Free kicks', 1)}</div>
      <div class="btns" style="margin-top:12px"><button class="btn alt" data-do="nameplan">Rename</button><button class="btn alt" data-do="addplan:copy" ${W.plans.length >= Q.MAX ? 'disabled' : ''}>Copy</button><button class="btn bad" data-do="dropplan" ${W.plans.length < 2 ? 'disabled' : ''}>Delete</button></div></div>
      <div class="panel"><h3>Which squad plays when</h3><p>Set this once and the right squad is ready before each match.</p><div class="opts" style="margin:0">${Q.USES.map(([k, t]) => `<label for="gf-use-${k}">${t}<select id="gf-use-${k}" data-in="use_${k}">${options(W.use[k], [[-1, k === 'B' ? 'No special squad' : 'Same as last time']])}</select></label>`).join('')}</div></div></div>`;
  }
  /** The small chooser on the home page. */
  const TIRED = 65, FRESH = 70;
  /** How many places would change if tired players of this squad were rested. */
  function swaps(a) {
    const rested = Q.lineup({ ...a, xi: [...a.xi], rest: FRESH }).xi, now = Q.lineup(a).xi;
    return rested.filter(id => !now.includes(id)).length;
  }
  /** How many of the eleven are tired, when resting them would change something. */
  function legs() {
    const a = Q.active(), men = Q.lineup(a).xi.map(G.player).filter(p => p && p.pos !== 'GK'), n = men.filter(p => G.fit(p) < TIRED).length;
    return n < 3 || Q.limit(a) >= FRESH || !swaps(a) ? 0 : n;
  }
  /** What stands between this team and its next match, and one button that settles it. */
  function chooser() {
    const plan = Q.active(), p = preview(), a = advice(p), tired = legs(), { why } = Q.lineup(plan), win = v => `${Math.round(v * 100)}%`;
    const todo = [tired && `${tired} of your players are tired, and tired legs lose matches.`, a && `Your assistant sees better tactics: ${win(a.odds[0])} to win instead of ${win(p.odds[0])}.`].filter(Boolean);
    const out = why.map(w => `${esc(last(w.inn))} plays for ${esc(last(w.p))} (${w.p.inj ? 'injured' : w.p.ban ? 'banned' : 'resting'}).`);
    return `<div class="ready">${p ? oddsBar(p.odds) : ''}<ul class="why">${todo.map(t => `<li class="warn">${t}</li>`).join('')}${out.map(t => `<li>${t}</li>`).join('')}${todo.length ? '' : '<li class="good">Your team is ready.</li>'}</ul><div class="btns">${todo.length ? '<button class="btn" data-do="ready">Get my team ready</button>' : ''}<button class="btn alt" data-do="aide">Ask my assistant</button></div>
      ${G.W.plans.length > 1 ? `<label for="gf-plan" class="pickplan">Squad for this match<select id="gf-plan" data-in="plan">${options(plan.id)}</select></label>` : ''}</div>`;
  }

  const done = text => { U.state.sel = null; U.closeSheet(); redraw(); G.save(); if (text) U.toast(text); };
  Object.assign(actions, {
    advice() { const a = advice(); if (!a) return U.toast('He would not change a thing.'); Object.assign(Q.active().tac, a.pick); U.show(U.state.tab, true); G.save(); U.toast(`${inWords(a.pick)}. Win ${Math.round(a.odds[0] * 100)}%.`); },
    /** Everything the assistant can do before a match: rest the tired, then the best tactics for the men who are left. */
    ready() {
      const n = legs() ? swaps(Q.active()) : 0;
      if (n) Q.restNow(FRESH);
      const a = advice();
      if (a) Object.assign(Q.active().tac, a.pick);
      G.Guide.seen('plan');
      U.show(U.state.tab, true); G.save();
      const p = preview(), did = [n && `${n} fresh ${n === 1 ? 'player comes' : 'players come'} in for this match`, a && inWords(a.pick)].filter(Boolean);
      U.toast(did.length ? `${did.join('. ')}.${p ? ` Win ${Math.round(p.odds[0] * 100)}%.` : ''}` : 'Your team is ready.');
    },
    plan(id) { Q.choose(+id); done(); },
    newplan() { U.sheet(`<h2 style="padding-inline-end:46px">New squad</h2><p>Start from one of these, then change anything.</p><div class="kinds">${Object.entries(Q.TEMPLATES).map(([k, [n, t]]) => `<button data-do="addplan:${k}"><b>${n}</b>${t}</button>`).join('')}</div>`, true); },
    addplan(k) { const p = Q.add(k); done(p ? `"${p.n}" is ready and in use.` : 'You have the most squads you can keep.'); },
    nameplan() { U.sheet(`<h2 style="padding-inline-end:46px">Name this squad</h2><label for="gf-name">Name<input type="text" id="gf-name" maxlength="24" value="${esc(Q.active().n)}"></label><p style="margin:14px 0 0"><button class="btn" data-do="setname">Save the name</button></p>`, true); const el = document.getElementById('gf-name'); el.focus(); el.select(); },
    setname() { if (Q.rename(document.getElementById('gf-name').value)) done(); else U.toast('Type a name first.'); },
    dropplan() { U.sheet(`<h2 style="padding-inline-end:46px">Delete "${esc(Q.active().n)}"?</h2><p>The players stay at your club. Only this line-up and its tactics go.</p><div class="btns"><button class="btn bad" data-do="reallydrop">Delete the squad</button><button class="btn alt" data-do="close">Keep it</button></div>`, true); },
    reallydrop() { const n = Q.active().n; done(Q.remove() ? `"${n}" is deleted.` : 'You need at least one squad.'); },
    rest(v) { Q.active().rest = +v; done(); }, take_p: take('p'), take_c: take('c'), take_f: take('f'),
  });
  for (const [k] of Q.USES) actions[`use_${k}`] = v => { G.W.use[k] = +v; Q.next(); done(); };
  Object.assign(U, { plan, reason, oddsBar, planBar: bar, planPick: pick, standIns, planSettings: settings, planChooser: chooser, preview, scoutWords: report, tacticWords: inWords, assistantPlan: () => { const a = advice(); return a && { words: inWords(a.pick), win: a.odds[0] }; } });
}
