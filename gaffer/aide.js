// Gaffer: the sheet of the assistant manager, and his tips while a match is running.
{
  const G = Gaffer, U = G.UI, A = G.Assistant, { esc, actions, pos, meter, rt } = U, { last } = G.Tactics, S = G.Season;
  const pc = v => `${Math.round(v * 100)}%`, diff = (a, b) => { const d = Math.round(a * 100) - Math.round(b * 100); return d ? ` <em class="${d > 0 ? 'up' : 'dn'}">${d > 0 ? '+' : '−'}${Math.abs(d)}</em>` : ''; };
  const bar = v => meter(v, v < 50 ? 'lo' : v < A.TIRED ? 'md' : '');
  const mood = f => f >= A.HOT ? ['up', 'good'] : f < A.COLD ? ['dn', 'poor'] : ['', 'normal'];
  let undo = null; // the team before the assistant changed it: { w, was, now }
  /** The team of this moment as text. When it is no longer what the assistant left behind, the manager has moved on and there is nothing to undo. */
  const state = () => { const p = G.Squads.active(); return JSON.stringify([p.id, G.W.step, p.tac, p.xi, G.W.force]); };
  const undoable = () => !!undo && undo.w === G.W && undo.now === state();

  const gain = x => { const a = Math.round(G.today(x.inn, x.pos)), b = Math.round(G.today(x.out, x.pos)); return a > b ? `Today ${a} instead of ${b}.` : 'He lasts the whole match.'; };
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  function players(r) {
    if (!r.swaps.length) return '<p>He would play the same eleven as you.</p>';
    return `<ul class="tipsl">${r.swaps.map((x, i) => `<li><div><b>${esc(last(x.inn))}</b> for ${esc(last(x.out))}<small>${esc(last(x.out))} ${x.bad}. ${x.good ? `${esc(last(x.inn))} is ${x.good}. ` : ''}${gain(x)}</small></div><button class="btn alt" data-do="aideswap:${i}" aria-label="Play ${esc(x.inn.n)} for ${esc(x.out.n)}">Change</button></li>`).join('')}</ul>${r.swaps.length > 1 ? `<p><button class="btn alt" data-do="aideswap:all">Make all ${r.swaps.length} changes</button></p>` : ''}`;
  }
  function shapes(r) {
    const cur = G.Squads.active().tac, name = f => `${f.split(' ')[0]}${G.FORMATION_NOTE[f] ? `, ${G.FORMATION_NOTE[f]}` : ''}`;
    return `<ul class="tipsl">${r.shapes.map(x => { const used = x.f === cur.f && !cur.slots; return `<li><div><b>${name(x.f)}</b> Win ${pc(x.odds[0])}${diff(x.odds[0], r.now[0])}<small>${x.fresh.length ? `Brings in ${x.fresh.slice(0, 3).map(p => esc(last(p))).join(', ')}${x.fresh.length > 3 ? ` and ${x.fresh.length - 3} more` : ''}.` : 'With the men who play now.'}</small></div>${used && !x.fresh.length ? '<b class="signed">In use</b>' : `<button class="btn alt" data-do="aideshape:${x.f}" aria-label="Play ${name(x.f)}">Use</button>`}</li>`; }).join('')}</ul>`;
  }
  /** What tired legs and form are worth today, in one sentence each. */
  function effect(r) {
    const l = Math.round(r.legs * 100), f = Math.round(r.form * 100), n = r.men.filter(x => x.fit < A.TIRED).length, below = `${U.many(n, 'player')} of your team ${n === 1 ? 'is' : 'are'} below ${A.TIRED}%.`;
    return `${l > 1 ? `<li class="bad"><b>Tired legs cost you ${l}%.</b> ${n ? below : 'Nobody is very tired, but nobody is quite fresh.'}</li>` : n ? `<li><b>Tired legs hardly matter today.</b> ${below}</li>` : '<li class="good"><b>Your team is fresh.</b></li>'}${f ? `<li class="${f > 0 ? 'good' : 'bad'}"><b>${f > 0 ? `Good form brings you ${f}%.` : `Poor form costs you ${-f}%.`}</b> Goals, wins and good marks lift it.</li>` : '<li>Form makes no difference today.</li>'}`;
  }
  const table = r => `<div class="scroll"><table class="cond"><tr><th></th><th>Player</th><th>Form</th><th>Stamina</th><th class="n">Rating</th></tr>${r.men.map(x => { const [c, w] = mood(x.form); return `<tr data-do="player:${x.p.i}" tabindex="0"><td>${pos(x.pos)}</td><td>${esc(last(x.p))}</td><td><em class="${c}">${x.form.toFixed(1)}</em><span class="sr"> ${w}</span></td><td class="stam">${bar(x.fit)}<small aria-label="${x.fit}% now, ${x.end}% at the end">${x.fit}% → ${x.end}%</small></td><td class="n">${rt(x.today)}${x.today !== x.base ? `<small class="grow ${x.today < x.base ? 'dn' : ''}">${x.today > x.base ? '+' : '−'}${Math.abs(x.today - x.base)}</small>` : ''}</td></tr>`; }).join('')}</table></div><p class="fine">Form is his average mark lately, up to 10. Stamina is shown now and at the final whistle. The rating is the one of today, with the difference to his usual one.</p>`;

  function sheet(note = '', y = 0) {
    const r = A.report();
    if (!r) return U.toast('There is no match to prepare.');
    const better = Math.round(r.best.odds[0] * 100) - Math.round(r.now[0] * 100), tact = U.assistantPlan(), swaps = r.swaps.length;
    const doit = [r.move ? `play ${r.move.f.split(' ')[0]}${r.move.fresh.length ? ` with ${U.many(r.move.fresh.length, 'new player')}` : ''}` : swaps ? `bring in ${U.many(swaps, 'fresh or better player')}` : '', r.best.plus ? 'change the tactics' : ''].filter(Boolean).join(' and ');
    U.sheet(`<div class="aide"><h2>Your assistant</h2><p>Against ${esc(r.m.o.n)}, ${S.when(r.m.fx.date, { weekday: 'long', day: 'numeric', month: 'long' })}.</p>${U.oddsBar(r.now)}
      ${note ? `<p class="answer" role="status">${esc(note)}</p>` : ''}
      ${better > 0 && doit ? `<p class="cmp"><b>His advice:</b> ${cap(doit)}. Win ${pc(r.best.odds[0])} instead of ${pc(r.now[0])}.</p>` : `<p class="cmp"><b>${swaps ? 'Your team is as good as he can make it.' : 'He agrees with your team.'}</b>${swaps ? ' The changes below make little difference today.' : ''}</p>`}
      ${undoable() ? '<p><button class="btn alt" data-do="aideback">Undo his changes</button></p>' : ''}
      ${r.next ? `<p class="cmp">${r.next.harder ? `<b>Think ahead:</b> in ${U.many(r.next.days, 'day')} you meet ${esc(r.next.o.n)}, a harder match. Rest your best men today if you can.` : `Your next match after this is in ${U.many(r.next.days, 'day')}, against ${esc(r.next.o.n)}. Whoever plays today will be tired then.`}</p>` : ''}
      <div class="two even"><div><h3>Players</h3>${players(r)}<h3>Formation</h3>${shapes(r)}${tact ? `<h3>Tactics</h3><p>${cap(tact.words)}. Win ${pc(tact.win)}.</p><button class="btn alt" data-do="aidetact">Use his tactics</button>` : ''}</div>
      <div><h3>Form and stamina</h3><ul class="why">${effect(r)}</ul>${table(r)}</div></div>${better > 0 && doit ? '<div class="foot"><button class="go" data-do="aideall">Do what he says</button></div>' : ''}</div>`);
    if (y) U.root.querySelector('.sheet').scrollTop = y;
  }
  /** Change something, remember how it was, and show the new report. */
  function act(work, text) {
    const y = at(), was = undoable() ? undo.was : A.keep();
    if (work() === false) return;
    undo = { w: G.W, was, now: state() }; U.state.sel = null; U.show(U.state.tab, true); G.save(); sheet(text, y);
  }
  const at = () => U.root.querySelector('.sheet .aide')?.closest('.sheet').scrollTop || 0;
  Object.assign(actions, {
    aide: () => sheet(),
    aideswap(k) { const l = A.changes(), x = k === 'all' ? l : l.slice(+k, +k + 1); if (x.length) act(() => A.swap(x), x.length === 1 ? `${last(x[0].inn)} plays instead of ${last(x[0].out)}.` : `${x.length} players have been changed.`); },
    aideshape(f) { act(() => A.use(f), `Your team plays ${f.split(' ')[0]} now.`); },
    aideall() { const r = A.report(); if (r) act(() => A.all(r), 'Done. This is your team for the match. Tired men who sit out come back by themselves.'); },
    aidetact() { act(() => { actions.advice(); }, 'Your tactics are set.'); },
    aideback() { const y = at(), ok = undoable() && A.back(undo.was); undo = null; U.state.sel = null; U.show(U.state.tab, true); G.save(); sheet(ok ? 'Your own team is back.' : 'That is no longer possible.', y); },
  });

  // ---------- during a match ----------
  const live = () => G.Live.L;
  /** One line under the controls: who should come off now, with one tap. It only changes when the advice changes. */
  const NEED = { goal: 'We need a goal.', hold: 'We have something to protect.', more: 'There is more in this match for us.' };
  const DO = { m: G.Tactics.MENTALITY.map(q => q.n), s: { balanced: 'Play a balanced game', possession: 'Pass and keep the ball', press: 'Press them high', counter: 'Hit them on the break', direct: 'Play it long' }, l: ['Drop deeper', 'A normal line', 'Push the line up'] };
  /** An instruction he would give now, with one tap. */
  function advice(L) {
    const [h, a] = L.score, p = A.plan(L.X, L.mine, L.mine ? [a, h] : [h, a]);
    return p ? `<div class="ltip"><span><b>Your assistant:</b> ${NEED[p.need]} <span>${G.Guide.hint(p.k, p.v)}</span></span><button class="btn" data-do="lvdo:${p.k}:${p.v}">${DO[p.k][p.v]}</button></div>` : '';
  }
  function tips(max = 1) {
    const L = live(), side = L && (L.mine ? L.X.a : L.X.h);
    if (!L || L.done || L.X.done || L.score[0] + L.score[1] !== L.X.h.goals + L.X.a.goals) return ''; // nothing that gives a goal away before it is seen
    return (max === 1 && L.X.min < 50 ? [] : A.onPitch(side, max)).map(t => `<div class="ltip"><span><b>Your assistant:</b> ${esc(last(t.out))} ${t.why}.</span><button class="btn" data-do="lvtip:${t.out.i}:${t.inn.i}">Bring on ${esc(last(t.inn))}</button></div>`).join('') || advice(L);
  }
  Object.assign(U, { liveTips: tips });
}
