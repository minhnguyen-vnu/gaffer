// Gaffer: the numbers behind the board. What a man is worth in every place, what the team gains when two change places, and where on the pitch he may stand.
{
  const G = Gaffer, { clamp } = G;
  const WIDE = [7, 93], DEEP = [13, 90];     // nobody stands closer to the lines than this
  const PULL = 2.5, LEVEL = 7;               // so near to a line of the shape he is put exactly on it; so near in height two men are a pair
  const APART = [20, 11.5];                  // two men closer than this, across and along, would cover each other
  const HOME = .955, ODD = .88;              // the share of his best that makes a place one of his own, or a wrong one
  /** The natural places for every position, the best first. */
  const SPOTS = { LB: [[14, 25], [10, 46]], RB: [[86, 25], [90, 46]], CB: [[50, 18], [37, 20], [63, 20], [26, 20], [74, 20]], DM: [[50, 38], [36, 40], [64, 40]], CM: [[50, 50], [32, 50], [68, 50]], AM: [[50, 64], [34, 65], [66, 65]], LW: [[17, 76], [14, 60]], RW: [[83, 76], [86, 60]], ST: [[50, 84], [37, 82], [63, 82]] };

  /** What he is worth there today, as the board writes it. `tired` is what a match has already cost him. */
  const worth = (p, ps, tired = 0) => Math.round(G.today(p, ps) - tired);

  // ---------- comparing ----------
  // `men` are the men on the pitch: [{ s, id, ps, x, y, tired }]. A man on the bench is not among them.
  /** One man before and after: `from` and `ps` are his places, null is the bench. */
  function line(id, old, ps) {
    const p = G.player(id);
    return { p, from: old?.ps ?? null, was: old ? worth(p, old.ps, old.tired) : null, ps, now: ps ? worth(p, ps, old?.tired) : null };
  }
  const total = list => list.reduce((t, l) => t + (l.now ?? 0) - (l.was ?? 0), 0);
  /** Two men change places, or one comes in for the other. */
  function trade(men, a, b) {
    const on = id => men.find(m => m.id === id), A = on(a), B = on(b), list = [line(a, A, B?.ps ?? null), line(b, B, A?.ps ?? null)];
    return { list, gain: total(list) };
  }
  /** One man goes to a free spot. */
  function shift(men, id, ps) {
    const list = [line(id, men.find(m => m.id === id), ps)];
    return { list, gain: total(list) };
  }

  // ---------- the pitch ----------
  let areas = null;
  /** The pitch cut into its positions: [{ ps, x0, x1, y0, y1 }], read off `G.detect`. */
  function zones() {
    if (areas) return areas;
    const rows = [], steps = Array.from({ length: 100 }, (_, i) => i), out = [];
    for (const y of steps) {
      const row = steps.map(x => G.detect(x + .5, y + .5)), last = rows[rows.length - 1];
      if (last && last.row.join() === row.join()) last.y1 = y + 1; else rows.push({ row, y0: y, y1: y + 1 });
    }
    for (const { row, y0, y1 } of rows) for (let x = 0, x0 = 0; x < 100; x++) if (row[x + 1] !== row[x]) { out.push({ ps: row[x], x0, x1: x + 1, y0, y1 }); x0 = x + 1; }
    return (areas = out);
  }
  /** How he feels there: 'good' in his own places, 'bad' where he is wrong, otherwise ''. */
  function ease(p, ps) {
    const share = G.rate(p, ps) / Math.max(...G.POS.map(q => G.rate(p, q)));
    return share >= HOME ? 'good' : share < ODD ? 'bad' : '';
  }

  /** How far two spots are apart: below 1 the two men would cover each other. */
  const gap = (x, y, o) => Math.hypot((x - o.x) / APART[0], (y - o.y) / APART[1]);
  /** Every whole spot where a man may stand. */
  const SPREAD = []; for (let x = WIDE[0]; x <= WIDE[1]; x++) for (let y = DEEP[0]; y <= DEEP[1]; y++) SPREAD.push([x, y]);
  /** Of these spots the one closest to `from` where he covers nobody. When it is too crowded for that: the one with the most room. */
  function freest(from, spots, others) {
    const start = from.map(Math.round), far = ([x, y]) => gap(x, y, { x: start[0], y: start[1] }), air = ([x, y]) => Math.min(1, ...others.map(o => gap(x, y, o)));
    if (air(start) >= 1) return start;
    let best = null, room = -1, way = Infinity;
    for (const q of spots) { const d = far(q); if (room === 1 && d >= way) continue; const a = air(q); if (a > room || (a === room && d < way)) { best = q; room = a; way = d; } }
    return best;
  }
  /** The nearest of these values, when one is close enough to pull. */
  const pull = (v, list) => list.filter(t => Math.abs(t - v) <= PULL).sort((a, b) => Math.abs(a - v) - Math.abs(b - v))[0];
  /**
   * Where a man stands who is let go at this spot. A finger is not exact: close to the middle, to the mirror of a team-mate or to the height
   * of one he stands exactly there, and never on top of another. `lines` are the ones he was put on, to show them.
   */
  function settle(x, y, others) {
    let a = clamp(x, ...WIDE), b = clamp(y, ...DEEP);
    const level = pull(b, others.map(o => o.y)), across = pull(a, [50, ...others.filter(o => Math.abs(o.y - b) <= LEVEL).map(o => 100 - o.x)]);
    if (level !== undefined) b = clamp(level, ...DEEP);
    if (across !== undefined) a = clamp(across, ...WIDE);
    [a, b] = freest([a, b], SPREAD, others);
    return { ps: G.detect(a, b), x: a, y: b, lines: { x: a === Math.round(across ?? NaN) ? a : null, y: b === Math.round(level ?? NaN) ? b : null } };
  }
  /** A place for this position where nobody stands: a natural one, or else the free spot closest to the first of them. */
  function room(ps, others) {
    return SPOTS[ps].find(([x, y]) => others.every(o => gap(x, y, o) >= 1)) || freest(SPOTS[ps][0], SPREAD.filter(([x, y]) => G.detect(x, y) === ps), others);
  }

  Object.assign(G, { Lineup: { worth, trade, shift, zones, ease, settle, room, gap } });
}
