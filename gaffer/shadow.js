// Gaffer: one man follows the best man of the other team wherever he goes. It takes a star out of the match, and costs the attack the one who follows him.
{
  const G = Gaffer, { clamp } = G, T = G.Tactics, { ATT, DEF, last } = T;
  const BUSY = 6, LEAST = 2, MOST = 14;           // what following costs him going forward, in points; what it takes from the star
  const STARS = 4, LOOK = [28, 46, 60], HOT = 7.4; // so many to choose from; when the other manager looks for a man who hurts him; and from which mark on
  const other = (M, i) => (i ? M.h : M.a), side = (M, i) => (i ? M.a : M.h);
  const now = x => G.today(x.p, x.pos, x.p.fit) - x.tired;
  /** The men of the other team who are worth following, the most dangerous first. */
  const stars = (M, i) => other(M, i).on.filter(x => ATT[x.pos] > .3).sort((a, b) => ATT[b.pos] * now(b) - ATT[a.pos] * now(a)).slice(0, STARS);
  /** Who follows him: a good defender or midfielder who is near him anyway. The pitches of both teams face each other. */
  function follower(s, star) {
    const far = x => Math.hypot(100 - star.x - x.x, (100 - star.y - x.y) * .7);
    return s.on.filter(x => x.pos !== 'GK' && DEF[x.pos] > .3).sort((a, b) => b.p.a[4] - far(b) * .5 - b.tired * 2 - (a.p.a[4] - far(a) * .5 - a.tired * 2))[0];
  }
  /** Works out again what it does. Called whenever the men on the pitch or their legs have changed. Returns the name of a star who has gone, if any. */
  function apply(M, i) {
    const s = side(M, i), o = other(M, i);
    s.on.forEach(x => { delete x.busy; }); o.on.forEach(x => { delete x.held; });
    if (s.guard == null) return null;
    const star = o.on.find(x => x.p.i === s.guard), by = star && (s.on.find(x => x.p.i === s.guardBy && x.pos !== 'GK') || follower(s, star));
    if (!by) { const p = G.player(s.guard); s.guard = s.guardBy = null; return !star && p ? last(p) : null; }
    const rest = o.on.filter(x => x !== star && x.pos !== 'GK' && ATT[x.pos] > .2), usual = rest.length ? G.sum(rest, now) / rest.length : now(star);
    s.guardBy = by.p.i; by.busy = BUSY;
    star.held = clamp(4 + (now(star) - usual) * .8 + (by.p.a[4] - 72) * .12 - by.tired * .3, LEAST, MOST);
    return null;
  }
  /** Both sides from the beginning: nobody keeps a mark from before. Returns the names of the stars who have gone, one for each side. */
  function all(M) {
    [M.h, M.a].forEach(s => s.on.forEach(x => { delete x.busy; delete x.held; }));
    return [0, 1].map(i => side(M, i).guard == null ? null : apply(M, i));
  }
  /** Who follows whom before the first substitution of this minute. Taking one back leads there again, in whatever order. */
  function note(M) { if (M.follow?.n !== M.ticks) M.follow = { n: M.ticks, was: [M.h, M.a].map(s => [s.guard ?? null, s.guardBy ?? null]) }; }
  function restore(M) {
    if (M.follow?.n !== M.ticks) return;
    M.follow.was.forEach(([star, by], i) => {
      const s = side(M, i);
      if (star === null || !other(M, i).on.some(x => x.p.i === star)) return;
      s.guard ??= star;
      if (s.guard === star && s.on.some(x => x.p.i === by)) s.guardBy = by;
    });
  }
  /** Side `i` follows the man `id`, or nobody. Returns who does it. */
  function set(M, i, id) {
    const s = side(M, i);
    s.guard = other(M, i).on.some(x => x.p.i === id) ? id : null; s.guardBy = null;
    apply(M, i);
    if (M.follow?.n === M.ticks) M.follow.was[i] = [s.guard, s.guardBy]; // told anew: there is nothing older to go back to
    return s.on.find(x => x.p.i === s.guardBy) || null;
  }
  /** The other manager, side `i`, has seen enough of one of ours. Returns what he does in words, or null. */
  function answer(M, i) {
    const s = side(M, i);
    if (!LOOK.includes(M.min) || M.plus || s.guard != null) return null;
    const star = other(M, i).on.filter(x => ATT[x.pos] > .3 && (x.g || x.as) && x.r > HOT).sort((a, b) => b.r - a.r)[0];
    if (!star || Math.random() < .4) return null;
    const by = set(M, i, star.p.i);
    return by && `${last(by.p)} follows ${last(star.p)} wherever he goes now.`;
  }
  Object.assign(G, { Shadow: { stars, all, note, restore, set, answer } });
}
