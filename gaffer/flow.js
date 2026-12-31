// Gaffer: the course of a match as the bench sees it. How bold the other manager gets with the score and the clock, what a change of yours has done after ten minutes, and what is worth a word when nothing happens.
{
  const G = Gaffer, { clamp } = G, T = G.Tactics;
  const SPAN = 10, SHORT = 4, QUIET = 8, SURE = .12;        // minutes until a change is judged; changes closer together than this count as one; minutes between two remarks; expected goals that make a difference
  const LOOKS = [30, 46, 58, 64, 70, 76, 82, 87, 93, 100, 106, 112]; // when the other manager looks at the score
  const legs = s => { const l = s.on.filter(x => x.pos !== 'GK'); return l.reduce((t, x) => t + clamp(x.p.fit - x.tired * 4, 0, 100), 0) / Math.max(1, l.length); };
  const mine = M => M.h.c.id === G.W.me ? 0 : M.a.c.id === G.W.me ? 1 : -1, sides = M => [M.h, M.a];

  /** How bold a side run by the computer plays now: a number of T.MENTALITY. Two legs count as one match. */
  function nerve(M, i) {
    const s = sides(M)[i], o = sides(M)[1 - i], [xh, xa] = M.opts.agg || [0, 0], d = (M.h.goals + xh - M.a.goals - xa) * (i ? -1 : 1), gap = s.c.rep - o.c.rep, left = M.end - M.min, usual = s.usual ??= s.tac.m;
    if (d <= -3) return left < 30 ? 0 : usual;                        // it is lost: no more damage
    if (d < 0) return left < 9 ? 3 : left < 33 || (gap > 2 && left < 61) ? 2 : usual;
    if (d > 2) return 1;
    if (d > 0) return left < 8 && d === 1 ? (gap < 0 ? 4 : 0) : left < 21 ? 0 : usual === 2 && left < 45 ? 1 : usual;
    if (M.opts.knockout) return usual;
    return left < 17 ? (gap > 3 ? 2 : gap < -5 ? (left < 9 ? 4 : 0) : usual) : usual; // a point is a lot for the small one
  }
  const SAYS = ['They pull everyone back.', 'They go back to a normal game.', 'They throw men forward.', 'They risk everything now, and even the defenders go forward.', 'They defend with every man they have.'];
  /** The other manager looks at the score. Returns what he does in words, or null. */
  function answer(M, i) {
    if (!LOOKS.includes(M.min)) return null;
    const s = sides(M)[i], m = nerve(M, i);
    if (m === s.tac.m) return null;
    Object.assign(s.tac, { m, p: m === 3 ? 4 : m === 4 || (m === 0 && M.min > 65) ? 1 : 2 });
    return SAYS[m];
  }

  // ---------- what a change has done ----------
  const share = M => { const l = M.keep, v = l.length ? l.reduce((a, b) => a + b, 0) / l.length : .5; return mine(M) ? 1 - v : v; };
  const worth = M => { const i = mine(M); return M.lam[i] - M.lam[1 - i]; };
  /** The manager is about to change something. */
  function mark(M) {
    if (mine(M) < 0 || M.min < 1 || M.watch?.n === M.ticks) return;
    const [us, them] = mine(M) ? [M.a, M.h] : [M.h, M.a];
    if (M.watch && M.ticks - M.watch.n < SHORT) { M.watch.n = M.ticks; return; }
    if (M.watch) judge(M);
    M.watch = { n: M.ticks, min: M.min, share: share(M), worth: worth(M), lam: mine(M) ? [M.lam[1], M.lam[0]] : [...M.lam], us: us.shots, them: them.shots, tac: { ...us.tac }, made: 0, subs: us.subs, guard: us.guard ?? null, on: us.on.length, men: us.on.map(x => `${x.p.i}${x.pos}`).sort().join() };
  }
  const NAMES = [['m', m => T.MENTALITY[m]?.n], ...[['s', T.STYLES], ['l', T.LINES], ['w', T.FOCUS], ['k', T.TACKLE], ['p', T.TEMPO]].map(([k, l]) => [k, v => l.find(q => q[0] === v)?.[1]])];
  const WHAT = { s: 'Style of play', l: 'Defensive line', w: 'Attack', k: 'Tackling', p: 'Possession' };
  /** What has been changed since `w`, in few words: a list. */
  function what(us, w, them) {
    const l = NAMES.filter(([k]) => us.tac[k] !== w.tac[k]).map(([k, name]) => `${WHAT[k] ? `${WHAT[k]}: ` : ''}${name(us.tac[k])}`), n = w.made || 0; // only his own: a man who comes on for an injured one is no decision
    const men = s => s.on.map(x => `${x.p.i}${x.pos}`).sort().join(), moved = !n && us.subs === w.subs && us.on.length === w.on && men(us) !== w.men; // a man sent off is no change of ours
    return [...(us.tac.f !== w.tac.f ? [us.tac.f] : []), ...l, ...((us.guard ?? null) !== w.guard && us.guard != null ? [`${T.last(G.player(us.guard))} marked tightly`] : us.guard == null && w.guard != null && them.on.some(x => x.p.i === w.guard) ? ['Nobody marked tightly any more'] : []), ...(n > 0 ? [`${n} ${n > 1 ? 'substitutions' : 'substitution'}`] : moved ? ['Players in other places'] : [])];
  }
  /** Notes what the last change has done. Returns how much better it is now, in goals. */
  function judge(M) {
    const w = M.watch, [us, them] = mine(M) ? [M.a, M.h] : [M.h, M.a], d = worth(M) - w.worth, list = what(us, w, them);
    if (list.length) M.diary = [...(M.diary || []), { min: w.min, list, d: d > SURE ? 1 : d < -SURE ? -1 : 0, us: us.shots - w.us, them: them.shots - w.them }];
    M.watch = null;
    return d;
  }
  function verdict(M) {
    const w = M.watch, [us, them] = mine(M) ? [M.a, M.h] : [M.h, M.a];
    if (!w || M.ticks - w.n < SPAN) return null;
    const some = what(us, w, them).length, d = judge(M);
    if (!some) return null; // he has taken it back
    const now = Math.round(share(M) * 100), was = Math.round(w.share * 100);
    return `${d > SURE ? 'Your change is working.' : d < -SURE ? 'Your change is not helping.' : 'Your change has not made much difference.'} Since minute ${w.min}: ${now}% of the ball (before ${was}%), shots ${us.shots - w.us}-${them.shots - w.them}.`;
  }

  // ---------- a word when nothing happens ----------
  /** What can be seen from the bench: [name, when it is so, words]. Each is said once in a match. */
  const SEEN = [
    ['heavy', c => c.own < 62 && c.us.tac.s === 'press', () => 'Your press comes a step late. The legs are heavy.'],
    ['spent', c => c.own < 58 && c.us.subs > 0, () => 'Your players are tired. Fresh legs would help.'],
    ['they', c => c.other < 60 && c.own > c.other + 4, c => `${c.them.c.n} look tired. Now is the time to raise the pace.`],
    ['pinned', c => c.tide < -.3, () => 'You hardly get out of your own half.'],
    ['camp', c => c.tide > .3, c => `${c.them.c.n} hardly get out of their own half.`],
    ['wall', c => c.share > .55 && (c.them.tac.l === 0 || T.bold(c.them.tac.m) < 0), () => 'They stand deep with every man behind the ball. It needs patience or a cross.'],
    ['grass', c => c.us.tac.l === 2 && c.them.pow.fPace > c.us.pow.dPace + 6, () => 'There is a lot of grass behind your back line, and they are quick.'],
    ['open', c => T.bold(c.us.tac.m) > 0 && T.bold(c.them.tac.m) > 0, () => 'It goes up and down now. Both sides leave space.'],
    ['chase', c => c.us.tac.s === 'possession' && c.share > .56, () => 'You let the ball do the work, and they are running after it.'],
    ['stuck', c => c.idle > 14, () => 'Neither side finds a way through.'],
  ];
  function remark(M) {
    const i = mine(M), told = M.told ||= [], last = M.ev.at(-1);
    if (M.min < 12 || M.plus || M.ticks - Math.max(M.spoke ?? 0, last && last.t !== 'look' ? last.n ?? 0 : 0) < QUIET) return null;
    const us = sides(M)[i], them = sides(M)[1 - i], f = M.flow.slice(-12), shot = M.ev.findLast(e => ['goal', 'save', 'miss'].includes(e.t));
    const c = { us, them, own: legs(us), other: legs(them), share: share(M), tide: f.reduce((a, b) => a + b, 0) / f.length * (i ? -1 : 1), idle: M.ticks - (shot?.n ?? 0) };
    const hit = SEEN.find(([k, so]) => !told.includes(k) && so(c));
    if (!hit) return null;
    M.told = [...told, hit[0]]; M.spoke = M.ticks;
    return hit[2](c);
  }
  /** The match is over, or the assistant takes it to its end: what has not been judged yet is judged now. */
  const close = M => { if (M.watch && mine(M) >= 0) judge(M); };
  /** What the bench has to say this minute, or null. */
  const word = M => mine(M) < 0 ? null : verdict(M) || remark(M);
  Object.assign(G, { Flow: { nerve, answer, mark, close, word, legs } });
}
