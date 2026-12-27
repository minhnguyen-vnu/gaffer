// Gaffer: goals to aim for besides the table. Each is reached once in a career and pleases the board.
{
  const G = Gaffer, U = G.UI, { clamp } = G, STRONG = 84, LATE = 87, PLEASED = 2;
  /** `m` is the finished match seen from our side: { us, them, home, won, goals: [{ m, ours, p, s }] }. */
  const GOALS = [
    ['win', 'Win a match', m => m.won],
    ['away', 'Win away from home', m => m.won && !m.home],
    ['sheet', 'Win without conceding', m => m.won && !m.them.goals],
    ['four', 'Score four or more in a match', m => m.us.goals >= 4],
    ['late', 'Win with a goal after the 87th minute', m => { const g = m.goals.at(-1); return m.won && m.us.goals - m.them.goals === 1 && g?.ours && g.m > LATE; }],
    ['back', 'Win after being behind', m => m.won && m.goals.some(g => g.down)],
    ['kid', 'See a teenager score for you', m => m.goals.some(g => g.ours && G.player(g.p)?.age < 20)],
    ['hat', 'See one player score three in a match', m => m.goals.some(g => g.ours && m.goals.filter(q => q.ours && q.p === g.p).length >= 3)],
    ['big', `Beat a team rated ${STRONG} or more`, m => m.won && Math.round(m.them.c.rep) >= STRONG],
    ['run', 'Go five matches without defeat', m => { const f = m.us.c.form.slice(-5); return f.length === 5 && !f.includes('L'); }],
    ['ten', 'Win ten matches', () => G.W.career.w >= 10],
    ['fifty', 'Win fifty matches', () => G.W.career.w >= 50],
    ['cup', 'Win a trophy', () => G.W.trophies.length > 0],
  ];
  const kept = () => { const g = G.W.goals; return g && typeof g === 'object' && !Array.isArray(g) ? g : null; };
  /** What has been reached. A career from before these goals existed gets credit for what this season's results prove. */
  const have = () => kept() || (G.W.goals = earlier());
  function earlier() {
    const W = G.W, ours = G.Season.schedule().filter(m => m.s).map(m => {
      const home = m.h === W.me, i = home ? 0 : 1, l = W.log?.[m.step], ev = Array.isArray(l?.ev) ? l.ev.filter(e => Array.isArray(e) && e[1]) : [], run = [0, 0];
      const goals = ev.map(e => { run[e[2] ? 1 : 0]++; return { m: e[0], ours: e[2] === i, p: e[3], down: run[i] < run[1 - i] }; });
      return { us: { goals: m.s[i], c: G.club(W.me) }, them: { goals: m.s[1 - i], c: G.club(home ? m.a : m.h) }, home, won: m.s[i] > m.s[1 - i], goals };
    });
    return Object.fromEntries(GOALS.filter(([k, , test]) => k === 'win' ? W.career.w > 0 : ['ten', 'fifty', 'cup'].includes(k) ? test() : ours.some(test)).map(([k]) => [k, 1]));
  }

  /** Look at a finished match. Returns the titles of the goals reached in it. */
  function check(X) {
    const W = G.W, home = X.h.c.id === W.me, us = home ? X.h : X.a, them = home ? X.a : X.h, i = home ? 0 : 1;
    const won = us.goals > them.goals || !!X.pens && X.winner() === W.me;
    const goals = X.ev.filter(e => e.t === 'goal').map(e => ({ m: e.m, ours: e.i === i, p: e.p, down: e.score[i] < e.score[1 - i] }));
    const got = GOALS.filter(([k, , test]) => !have()[k] && test({ us, them, home, won, goals }));
    if (!got.length) return [];
    W.goals = { ...have(), ...Object.fromEntries(got.map(([k]) => [k, 1])) };
    W.conf = clamp(W.conf + PLEASED * got.length, 0, 100);
    return got.map(g => g[1]);
  }
  /** The next few for the home page. */
  function next() {
    const l = GOALS.filter(([k]) => !have()[k]).slice(0, 3);
    return l.length ? `<div class="panel"><h3>Goals to aim for</h3><ul class="aims">${l.map(g => `<li>${g[1]}</li>`).join('')}</ul><p style="margin:10px 0 0"><small>${GOALS.length - l.length ? `${GOALS.filter(([k]) => have()[k]).length} of ${GOALS.length} reached. ` : ''}Each one pleases the board.</small></p></div>` : '';
  }
  const all = () => `<div class="panel"><h3>Goals reached: ${GOALS.filter(([k]) => have()[k]).length} of ${GOALS.length}</h3><ul class="aims">${GOALS.map(([k, t]) => `<li class="${have()[k] ? 'ok' : ''}">${t}${have()[k] ? '<span class="sr">, reached</span>' : ''}</li>`).join('')}</ul></div>`;
  Object.assign(G, { Goals: { check } });
  Object.assign(U, { nextGoals: next, allGoals: all });
}
