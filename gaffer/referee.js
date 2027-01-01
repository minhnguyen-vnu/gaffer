// Gaffer: the laws of the game. Fouls and what follows from them, offside, injuries, set-piece takers and the time added on.
{
  const G = Gaffer, { clamp, weighted, pick, gauss, rnd } = G, { ATT, DEF, last } = G.Tactics;
  const CLOCK = 96;                                    // minutes of an average match with the time added on: all rates are per match
  const RATE = { foul: 7.5 / CLOCK, card: .0168, straight: .0004, hurt: .0028, off: 1.9 / CLOCK };
  const FOULING = [.7, 1, 1.35], CARDS = [.4, 1, 2];   // by how hard a team tackles
  const TRAP = [.55, 1, 1.7];                          // offsides caught by a deep, a normal and a high line
  const FLAGGED_GOAL = .06;                            // offsides with the ball already in the net

  // What he did, and the same thing as the reason for a card.
  const FOUL = [['{p} catches {v} late', 'a late tackle'], ['{p} trips {v}', 'a trip'], ['{p} pulls {v} back', 'holding'], ['{p} bundles {v} over', 'a push'], ['{p} goes through the back of {v}', 'a tackle from behind']];
  const WILD = [['{p} goes in with both feet on {v}', 'a dangerous tackle'], ['{p} brings down {v}, who was through on goal', 'stopping a clear chance']];
  const BOX = [['{p} brings {v} down in the box', 'the foul in the box'], ['{p} trips {v} in the box', 'the foul in the box'], ['{p} pulls {v} back in the box', 'holding in the box']];
  const fill = (t, p, v) => t.replace('{p}', last(p)).replace('{v}', last(v));
  /** How well a man shoots from the spot. A goalkeeper has no shooting among his strengths. */
  const spotKick = x => x.p.pos === 'GK' ? 45 : x.p.a[1];
  /** The minute of an event as it is said on television: 45+2. */
  const when = e => e.x ? `${e.m}+${e.x}'` : `${e.m}'`;

  /** @param M a match  @param on what the engine lends: sides, human, add, rethink, takeOff, guard, boost, feeder */
  function create(M, { sides, human, add, rethink, takeOff, guard, boost, feeder }) {
    const watched = human >= 0;                        // nobody reads about small fouls in other matches

    /** A foul by side i. Every card belongs to one, and the other side always gets the ball. */
    function foul(i, set = 'free', card = null, onto = null) {
      const s = sides[i], o = sides[1 - i], club = o.c.n;
      const x = weighted(s.on, q => (q.pos === 'GK' ? (set === 'pen' ? .3 : .001) : DEF[q.pos] + .15) * (q.busy ? 1.7 : 1) * (q.y1 ? (card ? .3 : .6) : 1));
      const v = onto || weighted(o.on, q => q.pos === 'GK' ? .001 : ATT[q.pos] + .25);
      const act = pick(set === 'pen' ? BOX : card === 'red' ? WILD : FOUL), [what, why] = act, second = card === 'yellow' && x.y1;
      s.fouls++;
      add('foul', i, `${fill(what, x.p, v.p)}. ${set === 'pen' ? `Penalty to ${club}!` : `Free kick to ${club}.`}`, { p: x.p.i, v: v.p.i, set, card, through: act === WILD[1] });
      if (!card) return;
      x.r -= card === 'red' ? 1.6 : .3;
      if (card === 'yellow') s.yel++;
      const off = card === 'red' || second;
      add(off ? 'red' : 'yellow', i, second ? `Second yellow for ${last(x.p)}, for ${why}. He is off!` : card === 'red' ? `Straight red card for ${last(x.p)}, for ${why}!` : `${last(x.p)} is booked for ${why}.`, { p: x.p.i });
      if (card === 'yellow') x.y1 = 1; else x.straight = 1;
      if (!off) return;
      if (second) x.r -= 1.2;
      x.red = 1; s.red++;
      s.on = s.on.filter(q => q !== x); s.off.push(x);
      guard(i); rethink();
    }

    /** Most injuries are small, a few cost half a season. */
    function weeks() { const r = Math.random(); return Math.round(r < .5 ? rnd(1, 2.4) : r < .82 ? rnd(2.6, 4.4) : r < .96 ? rnd(5, 9) : rnd(12, 28)); }
    /** Tired legs break more easily: 1 for a team with four fifths of its energy, up to twice as often for a worn-out one. */
    const worn = s => clamp(1 + (80 - s.on.reduce((t, x) => t + x.p.fit - x.tired * 4, 0) / Math.max(1, s.on.length)) / 40, .7, 2);
    function injury(i) {
      const s = sides[i], x = weighted(s.on, q => 1.2 - q.p.fit / 140 + q.tired * .1);
      if (x.pos !== 'GK' && Math.random() < .45) foul(1 - i, 'free', null, x);
      x.hurt = weeks();
      add('injury', i, `${last(x.p)} is down and cannot continue.`, { p: x.p.i });
      const inn = s.bench.filter(p => (p.pos === 'GK') === (x.pos === 'GK')).sort((p, q) => G.today(q, x.pos) - G.today(p, x.pos))[0];
      if (inn && s.subs) takeOff(s, x, inn, i, 'injury');
      else { s.on = s.on.filter(q => q !== x); s.off.push(x); guard(i); rethink(); }
    }

    /** What the referee sees of side i in this minute. */
    function minute(i) {
      const s = sides[i], k = s.tac.k ?? 1, shout = boost(i)?.cards ?? 1, hurt = RATE.hurt * worn(s), r = Math.random();
      const card = RATE.card * CARDS[k] * shout, all = Math.max(card, RATE.foul * FOULING[k] * clamp(shout, .6, 1.3));
      if (r < card) foul(i, 'free', 'yellow');
      else if (r < card + RATE.straight) foul(i, 'free', 'red');
      else if (r < card + RATE.straight + hurt) injury(i);
      else if (r < all + RATE.straight + hurt && watched) foul(i);
    }

    /** A forward goes too early. A high line catches more of them. */
    function offside(i) {
      const s = sides[i], t = s.tac.s;
      if (!watched || Math.random() > RATE.off * TRAP[sides[1 - i].tac.l ?? 1] * (t === 'counter' || t === 'direct' ? 1.3 : 1)) return;
      const x = weighted(s.on, q => q.pos === 'GK' ? .001 : ATT[q.pos] ** 2 + .01), by = feeder(s, x, 1), goal = Math.random() < FLAGGED_GOAL;
      s.offs++;
      add('off', i, goal ? `${last(x.p)} puts the ball in the net, but the flag is up. Offside, no goal!` : `${last(x.p)} is offside. Free kick to ${sides[1 - i].c.n}.`, { p: x.p.i, s: by?.p.i ?? -1, goal });
    }

    const SKILL = { p: spotKick, c: x => x.p.a[2], f: x => x.p.a[1] + x.p.a[2] };
    /** The man for penalties (p), corners (c) or free kicks (f): the manager's choice when he is on, otherwise the best. */
    function taker(i, k, not = null) {
      const s = sides[i], field = s.on.filter(x => x !== not && x.pos !== 'GK'), own = s.take?.[k] >= 0 && field.find(x => x.p.i === s.take[k]);
      return own || [...field].sort((a, b) => SKILL[k](b) - SKILL[k](a))[0] || s.on[0];
    }

    let from = M.ev.findLastIndex(e => e.t === 'add') + 1;                                      // the first event of the running half
    /** How long the referee lets them play on. Goals, changes, injuries and cards cost time. */
    function added() {
      const half = M.ev.slice(from), n = t => half.filter(e => t.includes(e.t)).length, late = M.min >= 90;
      const slow = M.slow ? 1 : 0;
      from = M.ev.length; M.slow = false;
      return clamp(Math.round((late ? 1.8 : .7) + n(['goal']) * .5 + n(['sub']) * .3 + n(['injury']) + n(['yellow', 'red']) * .35 + slow), 1, late ? 8 : 5);
    }
    return { foul, minute, offside, taker, added };
  }
  Object.assign(G, { Referee: { create, when, spotKick, CLOCK } });
}
