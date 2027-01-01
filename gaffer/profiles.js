// Gaffer: squad profiles on the squad page, and the match plan that shows what the chosen tactics are worth against the next opponent.
{
  const G = Gaffer, U = G.UI, S = G.Season, Q = G.Squads, T = G.Tactics, { esc, actions, crest } = U, { last } = T;
  const me = () => G.club(G.W.me);
  const redraw = () => U.show(U.state.tab, true);

  // ---------- the plan against the next opponent ----------
  /** `free`: as if nobody followed a star. */
  function preview(free) {
    const fx = S.nextFixture();
    if (!fx) return null;
    const c = me(), home = fx.h === c.id, o = G.club(home ? fx.a : fx.h), mine = G.Match.buildSide(c, c.tac, G.repairXI(c)), them = G.Match.aiSide(o, c);
    T.scout(them, mine); G.Weather.forecast(home ? mine : them, home ? them : mine, fx); const by = free ? null : G.Shadow.brief({ h: home ? mine : them, a: home ? them : mine }, home ? 0 : 1, G.W.cal.indexOf(fx.step));
    const lam = T.expected(home ? mine : them, home ? them : mine, fx.opts?.neutral), [us, op] = home ? lam : [lam[1], lam[0]];
    return { fx, o, mine, them, by, us, op, odds: T.odds(us, op, 0, T.first(fx.opts, home)), key: `${o.id}|${G.W.step}` };
  }
  /** What the assistant would do against the next opponent, or null when he agrees with you. */
  function advice(p = preview()) {
    if (!p) return null;
    const home = p.fx.h === me().id, { knockout, neutral } = p.fx.opts || {}, ahead = T.first(p.fx.opts, home);
    return T.advise(p.mine, p.them, tac => { const x = { ...p.mine, tac }, lam = T.expected(home ? x : p.them, home ? p.them : x, neutral), [us, op] = home ? lam : [lam[1], lam[0]], o = T.odds(us, op, 0, ahead), t = knockout ? T.odds(us, op, ahead) : null; return [o, t ? t[0] * 2.5 + t[1] * 1.25 : o[0] * 3 + o[1]]; }); // in a knock-out only going through counts
  }
  const inWords = t => { const name = (list, v) => list.find(q => q[0] === v)[1].toLowerCase(); return `${T.MENTALITY[t.m].n}, ${name(T.STYLES, t.s)}, ${T.HIGH[t.l]}${t.w === 'mixed' ? '' : `, attacking ${name(T.FOCUS, t.w)}`}`; };
  /** One row: what he would change, and a button that does it. */
  function helper(p) {
    const a = advice(p);
    return a ? `<div class="row"><span>Win ${Math.round(a.odds[0] * 100)}% with the tactics of your assistant<small>${inWords(a.pick)}</small></span><button class="btn alt" data-do="advice">Use them</button></div>` : '';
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
    return `They play ${G.shapeName(G.slotsOf(t))} with ${T.PLAN[t.s]} and ${T.HIGH[t.l]}${T.bold(t.m) > 0 ? ', and they attack' : T.bold(t.m) < 0 ? ', and they are careful' : ''}. Watch ${esc(last(star.p))}. ${v > 1.03 ? `Their weak side is ${lane === 'middle' ? 'the middle' : `your ${lane}`}.` : 'They have no weak side.'}`;
  }
  /** The chances at the top of the squad page. */
  function chances() {
    const p = preview();
    if (!p) return '';
    const seen = U.state.seen, now = Math.round(p.odds[0] * 100), was = seen?.key === p.key ? seen.win : null;
    U.state.seen = { key: p.key, win: now };
    return `<h3>${crest(p.o, 22)}Against ${esc(p.o.n)}</h3>${oddsBar(p.odds, was)}${helper(p)}`;
  }
  /** Why the chances are what they are, below the tactics. */
  function reasons() {
    const p = preview();
    return p ? `<h3 class="sub">What it does against ${esc(U.shortName(p.o))}</h3><ul class="why">${T.reasons(p.mine, p.them).slice(0, 3).map(reason).join('') || '<li>No instruction stands out. Try a style, a line or a side to attack.</li>'}</ul><details><summary>What the scouts say</summary><p>${report(p)} Expected goals: ${p.us.toFixed(1)} for you, ${p.op.toFixed(1)} for them.</p></details>` : '';
  }

  // ---------- the profiles ----------
  const options = (cur, extra = []) => [...extra, ...G.W.plans.map(p => [p.id, p.n])].map(([v, t]) => `<option value="${v}" ${v === cur ? 'selected' : ''}>${esc(t)}</option>`).join('');
  /** Who plays instead of somebody, on the squad page. */
  function standIns() {
    const out = Q.lineup(Q.active()).why.map(w => `<span>${esc(last(w.inn))} plays for ${esc(last(w.p))} (${w.p.inj ? 'injured' : w.p.ban ? 'banned' : 'tired'})</span>`);
    const news = Q.waiting().map(p => [p, Q.fits(p)]).filter(x => x[1]).slice(0, 2);
    return `${out.length ? `<p class="hintline"><b>Standing in for this match:</b> ${out.join(', ')}. <span>The others come back by themselves.</span></p>` : ''}${news.map(([p, at]) => `<div class="row"><span>${esc(p.n)} is new and has not played yet<small>${G.POS_NAME[at.pos]}, ${G.Lineup.worth(p, at.pos)}. ${esc(last(at.out))} has ${G.Lineup.worth(at.out, at.pos)}.</small></span><button class="btn alt" data-do="putin:${p.i}">Put him in</button></div>`).join('')}`;
  }
  const pick = () => G.W.plans.length > 1 ? `<label for="gf-plan" class="pick"><span>Squad</span><select id="gf-plan" data-in="plan">${options(Q.active().id)}</select></label>` : '';
  function bar() {
    const a = Q.active(), W = G.W;
    return `<div class="seg slide" role="group" aria-label="Squads">${W.plans.map(p => `<button data-do="plan:${p.id}" aria-pressed="${p === a}">${esc(p.n)}</button>`).join('')}${W.plans.length < Q.MAX ? '<button data-do="newplan">+ New squad</button>' : ''}</div>`;
  }
  /** The men of this squad for one set piece, the most gifted first. `a` is the strength that matters. */
  function taker(k, title, a) {
    const plan = Q.active(), cur = plan.take?.[k] ?? -1, men = plan.xi.map(G.player).filter(p => p && p.pos !== 'GK').sort((x, y) => y.a[a] - x.a[a]);
    return `<label for="gf-take-${k}">${title}<select id="gf-take-${k}" data-in="take_${k}"><option value="-1">The best one</option>${men.map(p => `<option value="${p.i}" ${p.i === cur ? 'selected' : ''}>${esc(last(p))}, ${(G.ATTR?.[a] || 'Skill').toLowerCase()} ${Math.round(p.a[a])}</option>`).join('')}</select></label>`;
  }
  const take = k => v => { const p = Q.active(); p.take = { ...(p.take || { p: -1, c: -1, f: -1 }), [k]: +v }; G.soon(); };
  function settings() {
    const a = Q.active(), W = G.W;
    return `<div class="two even"><section class="panel">${bar()}<p>A squad remembers its players, shape and tactics.</p>
      <div class="opts"><label for="gf-rest">Rest tired players<select id="gf-rest" data-in="rest">${Q.REST.map(([v, t]) => `<option value="${v}" ${v === a.rest ? 'selected' : ''}>${t}</option>`).join('')}</select></label>${taker('p', 'Penalties', 1)}${taker('c', 'Corners', 2)}${taker('f', 'Free kicks', 1)}</div>
      <div class="btns"><button class="btn alt" data-do="nameplan">Rename</button><button class="btn alt" data-do="addplan:copy" ${W.plans.length >= Q.MAX ? 'disabled' : ''}>Copy</button><button class="btn bad" data-do="dropplan" ${W.plans.length < 2 ? 'disabled' : ''}>Delete</button></div></section>
      <section class="panel"><h3>Which squad plays when</h3><p>Set this once and the right squad is ready before each match.</p><div class="opts">${Q.USES.map(([k, t]) => `<label for="gf-use-${k}">${t}<select id="gf-use-${k}" data-in="use_${k}">${options(W.use[k], [[-1, k === 'B' ? 'No special squad' : 'Same as last time']])}</select></label>`).join('')}</div></section></div>`;
  }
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
  /** On the home page: the chances, and one row that says what stands between this team and its next match. */
  function before() {
    const p = preview(), a = p && advice(p), tired = legs(), win = v => `${Math.round(v * 100)}%`;
    if (!p) return '';
    const row = (t, more, act, word) => `<div class="row"><span>${t}${more ? `<small>${more}</small>` : ''}</span>${act ? `<button class="btn alt" data-do="${act}">${word}</button>` : ''}</div>`;
    const out = Q.lineup(Q.active()).why.map(w => `<span>${esc(last(w.inn))} plays for ${esc(last(w.p))} (${w.p.inj ? 'injured' : w.p.ban ? 'banned' : 'resting'})</span>`).slice(0, 2).join(', ');
    const todo = [tired && `${tired} of your players are tired`, a && `Win ${win(a.odds[0])} instead of ${win(p.odds[0])}`].filter(Boolean);
    const line = G.Guide.fresh() ? row('Your assistant has prepared the team', '', 'tab:squad', 'See it') : todo.length ? row(todo[0], todo[1] || (tired ? '' : 'Your assistant knows better tactics'), 'ready', 'Prepare my team') : row('Your team is ready', out);
    const sky = G.Weather.of(p.mine).say;
    return `${oddsBar(p.odds)}${sky ? `<p class="sky">${sky}</p>` : ''}${line}`;
  }
  /** Everything the assistant can do before a match: rest the tired, then the best tactics for the men who are left. Returns what he did, in words. */
  function prepare() {
    const n = legs() ? swaps(Q.active()) : 0;
    if (n) Q.restNow(FRESH);
    const a = advice();
    if (a) Object.assign(Q.active().tac, a.pick);
    return [n && `${n} fresh ${n === 1 ? 'player comes' : 'players come'} in for this match`, a && inWords(a.pick)].filter(Boolean);
  }

  const done = text => { U.state.sel = null; U.closeSheet(); redraw(); G.save(); if (text) U.toast(text); };
  Object.assign(actions, {
    advice() { const a = advice(); if (!a) return U.toast('He would not change a thing.'); Object.assign(Q.active().tac, a.pick); U.show(U.state.tab, true); G.save(); U.toast(`${inWords(a.pick)}. Win ${Math.round(a.odds[0] * 100)}%.`); },
    ready() {
      const did = prepare();
      U.show(U.state.tab, true); G.save();
      const p = preview();
      U.toast(did.length ? `${did.join('. ')}.${p ? ` Win ${Math.round(p.odds[0] * 100)}%.` : ''}` : 'Your team is ready.');
    },
    plan(id) { Q.choose(+id); done(); },
    newplan() { U.sheet(`<h2>New squad</h2><p>Start from one of these, then change anything.</p><div class="kinds">${Object.entries(Q.TEMPLATES).map(([k, [n, t]]) => `<button data-do="addplan:${k}"><b>${n}</b>${t}</button>`).join('')}</div>`, true); },
    addplan(k) { const p = Q.add(k); done(p ? `"${p.n}" is ready and in use.` : 'You have the most squads you can keep.'); },
    nameplan() { U.sheet(`<h2>Name this squad</h2><label for="gf-name">Name<input type="text" id="gf-name" maxlength="24" value="${esc(Q.active().n)}"></label><div class="foot"><button class="go" data-do="setname">Save the name</button></div>`, true); const el = document.getElementById('gf-name'); el.focus(); el.select(); },
    setname() { if (Q.rename(document.getElementById('gf-name').value)) done(); else U.toast('Type a name first.'); },
    dropplan() { U.sheet(`<h2>Delete "${esc(Q.active().n)}"?</h2><p>The players stay at your club. Only this line-up and its tactics go.</p><div class="btns"><button class="btn bad" data-do="reallydrop">Delete the squad</button><button class="btn alt" data-do="close">Keep it</button></div>`, true); },
    reallydrop() { const n = Q.active().n; done(Q.remove() ? `"${n}" is deleted.` : 'You need at least one squad.'); },
    rest(v) { Q.active().rest = +v; done(); }, take_p: take('p'), take_c: take('c'), take_f: take('f'),
  });
  for (const [k] of Q.USES) actions[`use_${k}`] = v => { G.W.use[k] = +v; Q.next(); done(); };
  Object.assign(U, { chances, reasons, reason, oddsBar, planPick: pick, standIns, planSettings: settings, ready: before, prepare, preview, scoutWords: report, tacticWords: inWords, assistantPlan: () => { const a = advice(); return a && { words: inWords(a.pick), win: a.odds[0] }; } });
}
