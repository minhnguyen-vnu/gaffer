// Gaffer: what the manager has settled before the match. "If we are behind after an hour, attack": the bench does it at that minute, also when nobody is watching.
{
  const G = Gaffer, T = G.Tactics;
  /** The three states of a match: [key, the minute from which the plan counts, the question]. */
  const STATES = [['lose', 60, 'Behind after 60 minutes'], ['draw', 75, 'Level after 75 minutes'], ['win', 75, 'Ahead after 75 minutes']];
  const own = () => { const q = G.W?.script; return q && typeof q === 'object' && !Array.isArray(q) ? q : {}; };
  /** The courage chosen for this state, a number of T.MENTALITY, or null for "as before". */
  const of = k => T.MOODS.includes(own()[k]) ? own()[k] : null;
  function set(k, m) {
    if (!STATES.some(q => q[0] === k)) return;
    const next = { ...own() };
    if (T.MOODS.includes(m)) next[k] = m; else delete next[k];
    G.W.script = next;
  }
  /** Goals ahead for side `i`; two legs count as one match. */
  function ahead(M, i) { const [h, a] = M.opts.agg || [0, 0]; return (M.h.goals + h - M.a.goals - a) * (i ? -1 : 1); }
  const state = d => STATES[d < 0 ? 0 : d > 0 ? 2 : 1];
  /** The manager has chosen the courage himself. When the plan already counts it keeps quiet until the score changes; before that minute he only chose how to begin. */
  function hand(M, i) { const d = ahead(M, i); M.hand = M.min >= state(d)[1] ? d : null; M.planned = null; }
  /** Looks at the score and the clock. Returns what the bench does in words, or null. `M.planned` is the courage from before the plan. */
  function minute(M, i) {
    const s = i ? M.a : M.h, d = ahead(M, i), [k, from] = state(d), m = M.min >= from ? of(k) : null;
    if (M.done || M.hand === d) return null;
    M.hand = null; // another score: from now on the plan counts again
    const back = m === null, to = back ? M.planned ?? null : m;
    if (to === null) return null;
    if (back) M.planned = null; else M.planned ??= s.tac.m;
    if (to === s.tac.m) return null;
    G.Flow.mark(M);
    s.tac.m = to;
    return back ? `${T.MENTALITY[to].n} again. The plan for that score is over.` : `${T.MENTALITY[to].n} now, as you planned.`;
  }
  /** What a file brings along. */
  function clean(w) {
    const q = w.script;
    if (q === undefined) return;
    const good = q && typeof q === 'object' && !Array.isArray(q) ? STATES.map(([k]) => [k, q[k]]).filter(([, m]) => T.MOODS.includes(m)) : [];
    if (good.length) w.script = Object.fromEntries(good); else delete w.script;
  }
  Object.assign(G, { Foresight: { STATES, of, set, hand, minute, clean } });
}
