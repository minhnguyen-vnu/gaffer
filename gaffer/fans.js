// Gaffer: the supporters of the manager's club. What they think of him, how many come, and what that is worth: ticket money, a little help at home, and a word in the ear of the board.
{
  const G = Gaffer, M = G.Market, { clamp } = G, plain = v => !!v && typeof v === 'object' && !Array.isArray(v);
  const START = 55, BACK = .04, KEPT = 6;                   // where they begin; how fast they forget; how many reasons are remembered
  const HELP = .0011, MOST = .05;                           // how much more is scored at home for every point of mood, and at most. In real empty grounds the home advantage shrank by up to a half; here only the mood changes, so it is little
  const LOW = 30, ANGRY = 22, GLAD = 80;                    // when they want to talk; when the board hears them; when that is pleasant
  // How full the grounds are. The five big leagues: published figures for 2025/26. All others are estimates.
  const FULL = { ENG: .97, GER: .96, FRA: .87, ITA: .84, ESP: .81, NED: .88, VIE: .4 }, USUAL = .68, LOYAL = 70; // a big club keeps its crowd in the second division too: how big it has to be for that
  const LEVELS = [[20, 'The supporters want you gone'], [40, 'The supporters are grumbling'], [65, 'The supporters are behind the team'], [85, 'The supporters are in high spirits'], [Infinity, 'The supporters sing your name']];
  const word = v => LEVELS.find(([most]) => Math.round(v) < most)[1];

  /** { c: the club, v: mood from 0 to 100, why: [[change, reason]], vow: 1 while a win is promised to them }. Another club has other supporters. */
  const now = () => { const f = G.W.fans; return plain(f) && f.c === G.W.me ? f : { c: G.W.me, v: START, why: [] }; };
  const mood = () => now().v;
  /** Something has changed what they think. `why` is a sentence for the club page. */
  function move(d, why) {
    const f = now(), v = clamp(f.v + d, 0, 100), was = word(f.v), is = word(v);
    G.W.fans = { c: f.c, v: +v.toFixed(1), why: why ? [[+d.toFixed(1), why], ...f.why].slice(0, KEPT) : f.why, ...(f.vow ? { vow: 1 } : {}) };
    if (is !== was) M.news(`${is}.`, 1);
  }

  // ---------- how many come ----------
  const usual = c => FULL[c.lg] ?? USUAL, odds = p => Math.log(p / (1 - p)), share = x => 1 / (1 + Math.exp(-x));
  /** How many people see this match: the mood, the visitors, a derby and the competition count. The same match always has the same number. */
  function crowd(h, a, comp = 'L') {
    const chance = ((h.id * 31 + a.id * 17 + G.W.season * 7 + G.W.step * 13) % 100 - 50) / 160, feel = h.id === G.W.me ? (mood() - START) * .028 : 0;
    const x = odds(usual(h)) + feel + chance + clamp((G.Stature.pull(a) - G.Stature.pull(h)) * .035, h.tier > 1 ? 0 : -.5, .9) + (h.tier > 1 ? clamp((G.Stature.pull(h) - LOYAL) * .1, 0, 1.3) : 0) + (G.Stance.derby(h, a) ? .8 : 0) + ({ C: -.5, K: .5 }[comp] || 0);
    return Math.round(h.cap * clamp(share(x), .06, .996));
  }
  /** What the tickets of this match bring, beside a usual one. */
  const takings = (h, a, comp) => crowd(h, a, comp) / (h.cap * usual(h));
  /** What the crowd is worth at home: 1 is a usual one. */
  const push = c => c.id === G.W.me ? 1 + clamp((mood() - START) * HELP, -MOST, MOST) : 1;

  // ---------- what they think ----------
  const board = d => { G.W.conf = clamp(G.W.conf + d, 0, 100); };
  /** After a match of the manager's team. */
  function after(X, comp) {
    const home = X.h.c.id === G.W.me, us = home ? X.h : X.a, them = home ? X.a : X.h, d = us.goals - them.goals, gap = us.c.rep - them.c.rep + (home ? 1.5 : -1.5), derby = G.Stance.derby(us.c, them.c), o = them.c.n, score = `${us.goals}-${them.goals}`;
    let v = d > 0 ? Math.max(.6, 3 - gap * .15) : d < 0 ? -3.4 - gap * .22 : -.4 - gap * .2;
    if (Math.abs(d) > 2) v += Math.sign(d) * 1.5;
    if (derby && d) v = v * 1.6 + Math.sign(d) * 2;
    if (comp === 'K') v *= 1.3;
    const text = !d ? '' : derby ? (d > 0 ? `You won the derby against ${o}, ${score}.` : `You lost the derby against ${o}, ${score}.`) : d > 0 ? `You beat ${o} ${score}.` : `You lost ${score} against ${o}.`;
    move(v + (START - mood()) * BACK, Math.abs(v) >= 3 ? text : '');
    if (now().vow && d) { delete G.W.fans.vow; move(d > 0 ? 4 : -7, d > 0 ? 'You promised a win and kept your word.' : 'You promised a win and lost.'); }
    if (home) { if (mood() < ANGRY) board(-1); else if (mood() > GLAD) board(.4); }
  }
  const rank = p => G.squad(G.W.me).filter(q => q !== p && q.o > p.o).length;
  /** One of the men they love is sold, or let go for nothing. */
  function sold(p, to) { const r = rank(p), foe = !!to && G.Stance.derby(G.club(G.W.me), to), gone = to ? `You sold ${p.n}.` : `You let ${p.n} go.`; if (r < 3 || (foe && r < 11)) move(foe ? -14 : -8, foe ? `You sold ${p.n} to ${to.n}, of all clubs.` : gone); else if (r < 11) move(-2, gone); }
  /** Somebody new they can dream of. */
  function bought(p) { const r = rank(p); if (r < 5) move(r < 2 ? 6 : 3.5, `You signed ${p.n}.`); }
  /** The end of a season. */
  function season(rep) {
    if (rep.won.length) move(16, `You won the ${rep.won[0]}.`); else if (rep.promoted) move(16, 'You went up.'); else if (rep.relegated) move(-22, 'You went down.'); else move(rep.met ? 5 : -7, rep.met ? 'You did what was asked of you.' : 'You fell short of the target.');
  }
  /** What is heard in the ground late in a home match, or null. `score`: goals for and against as the manager knows them. */
  function cry(min, [us, them]) {
    if (min < 70) return null;
    const d = us - them, v = mood();
    if (d <= -2) return v < 45 ? 'The supporters whistle at their own team.' : v > 70 ? 'The supporters sing all the same.' : 'The first seats are empty already.';
    if (d >= 2) return v > 65 ? 'The whole ground sings your name.' : 'The supporters are on their feet.';
    return null;
  }

  // ---------- they want to talk ----------
  const men = d => G.squad(G.W.me).forEach(p => { p.mor = clamp(p.mor + d, 10, 100); });
  M.EVENTS.protest = { near: 1, gap: 14, so: () => mood() < LOW && G.W.step > 6, t: 'The supporters have had enough', b: () => 'Two hundred of them stand at the gate after training. They want to hear something from you.',
    o: [['Go out and listen', () => { move(9, 'You came out and listened to them.'); men(-1); return 'It is loud, then it gets quiet. One of them shakes your hand.'; }],
      ['Promise them the next match', () => { move(6, 'You promised them the next match.'); G.W.fans.vow = 1; return 'They will be there, and they will not forget it.'; }],
      ['Leave by the back door', () => { move(-4, 'You left by the back door.'); men(1); return 'Somebody has filmed it.'; }]] };
  M.EVENTS.bus = { near: 1, gap: 20, so: () => mood() > GLAD && G.W.step > 8, t: 'They want to come along', b: () => 'So many supporters want to travel to the next away match that the tickets are not enough. The players offer to pay for buses.',
    o: [['A great idea', () => { move(3, 'The players paid for the buses.'); men(4); return 'Twelve buses. The whole way there they sing.'; }], ['The players should rest', () => { men(-1); return 'They understand, more or less.'; }]] };

  /** What a file brings along. */
  function clean(w) {
    const f = w.fans, text = t => typeof t === 'string' && t.length < 160 && !/[<>]/.test(t);
    if (f === undefined) return;
    if (!plain(f) || !Number.isInteger(f.c) || !Number.isFinite(f.v)) { delete w.fans; return; }
    w.fans = { c: f.c, v: clamp(f.v, 0, 100), why: (Array.isArray(f.why) ? f.why : []).filter(q => Array.isArray(q) && Number.isFinite(q[0]) && text(q[1])).slice(0, KEPT).map(q => [q[0], q[1]]), ...(f.vow === 1 ? { vow: 1 } : {}) };
  }
  Object.assign(G, { Fans: { now, mood, word, move, crowd, takings, push, after, sold, bought, season, cry, clean, START } });
}
