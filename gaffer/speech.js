// Gaffer: what the manager tells his team, before a match, in its breaks and after it, and how every single man takes it. And the promises he has to keep.
{
  const G = Gaffer, { clamp, gauss } = G;
  const FELT = .25, WORTH = .1, KEPT = 4, WORN = .22; // from when on somebody shows it; what a perfect speech is worth; how many speeches are remembered; how much the same words lose each time
  const FULL = 85; // no speech lifts anybody above this
  const VOW = 3, JOY = 8, ANGER = 24;                  // matches in which a promised start has to come; what a kept and what a broken promise does to his mood
  /**
   * What can be said: [words, tone, how it lands with a team that should win, that is about as good, that nobody expects anything of].
   * Tones: calm, fire, free (no pressure), praise, trust, angry, demand.
   */
  const SAY = {
    before: [['Respect them. Full concentration.', 'calm', [.5, .2, 0]], ['Go out and win this', 'fire', [.05, .5, .1]], ['You have nothing to lose', 'free', [-.5, 0, .55]]],
    up: [['Keep doing this', 'praise', [.1, .35, .5]], ['Go and kill the game', 'fire', [.45, .3, -.1]], ['Stay calm, stay solid', 'calm', [.15, .25, .4]]],
    down: [['I believe in you', 'trust', [.05, .35, .55]], ['That was not good enough', 'angry', [.5, .05, -.45]], ['Stick to the plan', 'calm', [.1, .2, .2]]],
    level: [['One goal wins this', 'fire', [.3, .4, .15]], ['Be patient', 'calm', [.25, .2, .4]], ['I expect more', 'demand', [.45, .05, -.4]]],
    extra: [['You have more left than they do', 'fire', [.25, .4, .35]], ['Stay calm, no mistakes', 'calm', [.3, .2, .2]], ['Win it before penalties', 'demand', [.4, .1, -.2]]],
    won: [['Well played, all of you', 'praise', [.2, .4, .6]], ['We can do better than that', 'demand', [.3, -.1, -.4]]],
    drawn: [['A point is a point', 'trust', [-.15, .25, .5]], ['We can do better than that', 'demand', [.4, .05, -.35]]],
    lost: [['Heads up. We go again.', 'trust', [.05, .35, .5]], ['That was not good enough', 'angry', [.4, 0, -.5]]],
  };
  const side = M => M.h.c.id === G.W.me ? 0 : 1, both = M => side(M) ? [M.a, M.h] : [M.h, M.a];
  /** 0 when everybody expects us to win, 1 for an even match, 2 when nobody does. */
  function role(M) { const [us, them] = both(M), d = us.c.rep - them.c.rep + (M.opts.neutral ? 0 : side(M) ? -1.5 : 1.5); return d > 3 ? 0 : d < -3 ? 2 : 1; }
  /** The moment the team is in: a key of SAY. `seen`: the score as the manager knows it. */
  function moment(M, seen = [M.h.goals, M.a.goals]) {
    const d = (seen[0] - seen[1]) * (side(M) ? -1 : 1);
    return M.done ? (d > 0 ? 'won' : d < 0 ? 'lost' : 'drawn') : !M.min || M.min < 10 ? 'before' : M.min >= 90 ? 'extra' : d > 0 ? 'up' : d < 0 ? 'down' : 'level';
  }
  const heard = () => (Array.isArray(G.W.spoke) ? G.W.spoke : []);
  /** How one man takes it: above 0 it lifts him. */
  function takes(x, tone, base) {
    const p = x.p, hard = tone === 'angry' || tone === 'demand', soft = tone === 'trust' || tone === 'praise', low = p.mor < 45;
    return base + (hard ? (p.age < 22 ? -.25 : p.age > 29 ? .12 : 0) + (low ? -.3 : 0) + (x.mins > 20 && x.r < 6 ? .15 : 0) : 0) + (soft ? (p.age < 22 ? .15 : 0) + (low ? .2 : 0) : 0) + gauss() * .28;
  }
  /**
   * The manager says line `n` of this moment. Before and during a match it changes how they play until the next talk; afterwards only their mood.
   * Returns { good, bad, text }: who it lifted, who took it badly, and that in words.
   */
  function say(M, n, seen) {
    const when = moment(M, seen), line = SAY[when][n], [us] = both(M);
    if (!line || M.heard === when) return null; // once is enough
    M.heard = when;
    const [, tone, fits] = line, tired = heard().filter(t => t === tone).length * WORN, men = [...us.on, ...(M.done ? us.off : [])], c = G.Captain.wearer(men.map(x => x.p.i)), help = c ? G.Captain.voice(c) / 100 * .12 : 0;
    const felt = men.map(x => ({ x, v: clamp(takes(x, tone, fits[role(M)]) - tired + help, -1, 1) })), good = felt.filter(q => q.v > FELT).map(q => q.x.p), bad = felt.filter(q => q.v < -FELT).map(q => q.x.p);
    G.W.spoke = [tone, ...heard()].slice(0, KEPT);
    felt.forEach(({ x, v }) => { x.p.mor = clamp(x.p.mor + v * (M.done ? 4 : 2.5) * (v > 0 ? clamp((FULL - x.p.mor) / 30, 0, 1) : 1), 10, 100); }); // whoever is happy already does not get happier by words
    if (!M.done) M.talk(1 + clamp(G.sum(felt, q => q.v) / Math.max(1, felt.length), -.8, 1) * WORTH);
    return { good, bad, text: words(good, bad, tired > WORN * 1.5) };
  }
  const names = l => { const n = l.slice(0, 2).map(p => G.Tactics.last(p)); return n.join(' and '); };
  function words(good, bad, worn) {
    const up = good.length > 6 ? 'You can see it in their eyes: they believe you.' : good.length > 3 ? `${good.length} players lift their heads.` : good.length ? 'Only a few of them really listen.' : 'Nobody shows any reaction.';
    return `${up}${bad.length ? ` ${bad.length > 3 ? `${bad.length} players look at the floor.` : `${names(bad)} ${bad.length > 1 ? 'take' : 'takes'} it badly.`}` : ''}${worn ? ' They have heard these words too often.' : ''}`;
  }

  // ---------- promises ----------
  /** He will start in one of the next matches. */
  const promise = p => { p.vow = VOW; };
  /** The men who wait for a start that was promised to them. */
  const waiting = () => G.squad(G.W.me).filter(p => p.vow > 0).sort((a, b) => a.vow - b.vow);
  /** After a match of the manager's team: who started, and who still waits? */
  function keep(M) {
    const [us] = both(M), began = new Set([...us.on, ...us.off].filter(x => !x.sub).map(x => x.p));
    for (const p of waiting()) {
      if (began.has(p)) { delete p.vow; p.mor = clamp(p.mor + JOY, 10, 100); G.Market.news(`You kept your promise: ${p.n} was in the team.`, 1); continue; }
      if (p.inj || p.ban) continue; // that is nobody's fault
      if (--p.vow > 0) continue;
      delete p.vow; p.mor = clamp(p.mor - ANGER, 10, 100);
      for (const q of G.squad(G.W.me)) if (q !== p) q.mor = clamp(q.mor - 1.5, 10, 100);
      G.Market.news(`You promised ${p.n} a start and did not keep your word. The dressing room has noticed.`, 1);
    }
  }
  /** What a file brings along. */
  function clean(w) {
    if (w.spoke !== undefined) { if (Array.isArray(w.spoke)) w.spoke = w.spoke.filter(t => typeof t === 'string' && t.length < 9).slice(0, KEPT); else delete w.spoke; }
    for (const p of w.players) if (p.vow !== undefined && !(Number.isInteger(p.vow) && p.vow > 0 && p.vow <= VOW)) delete p.vow;
  }
  Object.assign(G, { Speech: { SAY, moment, role, say, promise, waiting, keep, clean } });
}
