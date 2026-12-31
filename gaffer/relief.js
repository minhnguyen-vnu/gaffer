// Gaffer: the bench when the manager is not looking. Whoever skips to the end of a match, or lets it be played without him, leaves the changes to the assistant: he looks at the legs, the marks, the cards, the score and who sits on the bench.
{
  const G = Gaffer, { clamp } = G, T = G.Tactics;
  const LEG = 4;                                    // points of energy that one point of tiredness costs, as on the touchline
  const SPENT = 50, HEAVY = 70, POOR = 5.9, SAFE = 3; // energy with which nobody should go on; with which his legs are heavy; a bad mark; goals ahead that decide a match
  const FRESHER = 8, ENOUGH = 2.2;                  // how much more energy the new man must have when legs are heavy; what a change must be worth
  const FIRST = 55, GAP = 7, PAIR = 60, LAST = 80;  // the first change without need; minutes between two breaks for changes; from when two may come at once; until when one change is kept for an injury
  const LEAST = { spent: -6, rest: -7, else: -1.5 }; // how much weaker the new man may be
  const energy = x => clamp(x.p.fit - x.tired * LEG, 0, 100);

  /** The change that helps most now, or null: { slot, inn, why }. `late` is 0 before the hour and 1 at the end of the match. */
  function best(M, s, diff) {
    const bench = s.bench.filter(p => p.pos !== 'GK' && G.ready(p)), late = clamp((M.min - 60) / 30, 0, 1), top = [...s.on].map(x => x.p.o).sort((a, b) => b - a)[3] ?? 99, found = [];
    const now = (p, pos) => G.today(p, pos, p.fit), first = {}; // the best man on the bench for a position, looked up once
    const reserve = pos => first[pos] ??= bench.reduce((m, p) => { const v = now(p, pos); return !m || v > m.v ? { p, v } : m; }, null) || { p: null };
    for (const x of s.on) {
      if (x.pos === 'GK' || (x.sub && energy(x) >= SPENT)) continue;
      const { p: inn, v } = reserve(x.pos), e = energy(x);
      if (!inn) return null;
      const gain = v - (now(x.p, x.pos) - x.tired), front = T.ATT[x.pos] > .6;
      const say = (why, worth, least = LEAST.else) => { if (gain >= least) found.push({ slot: x, inn, why, urgent: why === 'exhausted', worth: worth + gain }); };
      if (e < SPENT) say('exhausted', 8 + (SPENT - e) * .2, LEAST.spent);
      if (M.min < FIRST) continue;
      if (diff >= SAFE && x.p.o >= top) say('rested', 5, LEAST.rest);
      if (x.y1 && T.DEF[x.pos] > .5 && diff >= 0) say('one more card would be red', 2.5);
      if (x.r < POOR && x.mins > 40) say('a bad day', 2.5);
      if (e < HEAVY && inn.fit - e > FRESHER && late) say('heavy legs', 1 + late * 2);
      if (late) say(diff < 0 && front ? 'fresh legs up front' : 'fresh legs', late + (diff < 0 && front ? 1 : 0), 0);
    }
    return found.sort((a, b) => b.worth - a.worth).find(f => f.worth > ENOUGH) || null;
  }
  /** Makes the changes of this minute. `memo` remembers when the last ones were made; `change(slot, inn, why)` makes one. */
  function minute(M, s, other, memo, change) {
    const diff = s.goals - other.goals, wait = M.min - (memo.last ?? -99) < GAP, keep = M.min < LAST || (M.opts.knockout && diff === 0 && M.min <= 90) ? 1 : 0;
    for (let n = 0; n < (M.min >= PAIR ? 2 : 1) && s.subs > 0; n++) {
      const b = best(M, s, diff);
      if (!b || (!b.urgent && (wait || s.subs <= keep))) return;
      change(b.slot, b.inn, b.why);
      memo.last = M.min;
    }
  }
  Object.assign(G, { Relief: { minute, energy } });
}
