// Gaffer, part 2: the match engine. One minute at a time, used both live and for every other game in Europe.
{
  const G = Gaffer, { clamp, sum, weighted, pick, gauss } = G;
  const { CLOCK, spotKick } = G.Referee, PENS = .115;      // the share of big attacks that end in a penalty
  const SCORE = { ST: .9, LW: .68, RW: .68, AM: .56, CM: .3, DM: .14, LB: .08, RB: .08, CB: .08, GK: 0 };
  const HELP = { ST: .5, LW: 1, RW: 1, AM: 1, CM: .62, DM: .36, LB: .62, RB: .62, CB: .1, GK: 0 }; // who plays the last pass
  const LEG = 4, HELD = .6, T = G.Tactics, { ATT, DEF, MID, lanes, last, power, expected } = T;
  const BENCH = [46, 56, 63, 70, 77, 83, 91, 98, 106, 113]; // when a bench run by the computer thinks about a change

  const LINES = {
    goal: ['{p} finishes it off!', '{p} buries it in the corner!', '{p} smashes it home!', 'Cool as you like from {p}!', '{p} slots it under the keeper!', '{p} arrives at the far post and taps in!'],
    head: ['{p} rises highest and heads it in!', 'A towering header from {p}!', '{p} powers a header home!'],
    long: ['{p} from distance... what a strike!', '{p} bends one in from 25 yards!'],
    pen: ['Penalty! {p} sends the keeper the wrong way.', '{p} makes no mistake from the spot.'],
    free: ['{p} curls the free kick over the wall and in!', '{p} drills the free kick into the corner!'],
    save: ['{k} is down quickly to hold the shot from {p}.', 'Big save by {k} from {p}!', '{p} is through... {k} stands tall and holds it.'],
    corner: ['{p} shoots, and {k} tips it over. Corner.', '{k} turns the shot from {p} behind. Corner.'],
    block: ['{p} shoots, a defender throws himself in the way. Corner.', 'The shot from {p} is blocked and goes behind. Corner.'],
    wide: ['{p} drags it wide.', '{p} shoots just past the post.'], over: ['{p} blazes over the bar.', '{p} shoots over.'],
    post: ['Off the woodwork! {p} so close.', '{p} hits the post!'],
    headwide: ['{p} heads it just past the post.', '{p} heads over the bar.'],
    pensave: ['{k} saves the penalty from {p}!', '{k} goes the right way and keeps out the penalty from {p}!'], penmiss: ['{p} puts the penalty wide!', '{p} sends the penalty over the bar!'],
  };
  const say = (k, d) => pick(LINES[k]).replace('{p}', d.p).replace('{k}', d.k || '');
  /** How an attack came about, in words. These follow from the tactics. */
  const HOW = {
    press: ['Won high up the pitch! ', 'The press pays off. ', 'They lose it at the back. '],
    break: ['Lightning break! ', 'On the counter. ', 'Three passes and they are through. '],
    long: ['Long ball over the top. ', 'Straight up to the forwards. '],
    patient: ['A long spell of passing opens them up. ', 'Patient, patient, and there is the gap. '],
    left: ['Down the left. ', 'Space on the left. '], right: ['Down the right. ', 'Space on the right. '], middle: ['Straight through the middle. ', ''],
  };
  const FROM = { possession: 'patient', press: 'press', counter: 'break', direct: 'long' };

  function buildSide(c, tac, xi) {
    const slots = G.slotsOf(tac);
    const side = { c, tac: { ...tac }, on: xi.map((id, s) => ({ p: G.player(id), pos: slots[s][0], x: slots[s][1], y: slots[s][2], tired: 0, mins: 0, r: 6.4 + gauss() * .35, g: 0, as: 0 })).filter(s => s.p), off: [], bench: G.bench(c, xi).map(G.player), subs: 5, goals: 0, shots: 0, ot: 0, yel: 0, red: 0, fouls: 0, offs: 0, cor: 0, xg: 0, prep: c.id === G.W.me ? G.Days.prepThen() : 0 };
    side.pow = power(side); side.crowd = G.Fans.push(c);
    side.take = c.id === G.W.me ? G.Squads.active().take : null;
    return side;
  }
  function aiSide(c, other) {
    return buildSide(c, T.aiTac(c, other), G.autoXI(G.squad(c.id), c.tac));
  }

  /** A side as plain data, with numbers instead of the club and its players, and back again. */
  const freeze = s => { const men = l => l.map(x => ({ ...x, p: x.p.i })); return { ...s, c: s.c.id, on: men(s.on), off: men(s.off), bench: s.bench.map(p => p.i) }; };
  function thaw(s, c) { const men = l => l.map(x => ({ ...x, p: G.player(x.p) })), side = { ...s, c, on: men(s.on), off: men(s.off), bench: s.bench.map(G.player) }; side.pow = { ...power(side), ...s.pow }; return side; } // the strength of then, not of the tired legs of now: it is worked out every five minutes
  /** opts: { neutral, knockout, agg: [homeAgg, awayAgg], own }. `own`: both clubs play with their own eleven and instructions, as two managers have left them (server/duel.js). `led`: the side whose instructions nobody changes but its manager (selector.js). `kept`: a match that was cut short, as `freeze` gave it. */
  function create(home, away, opts = {}, kept = null) {
    const me = G.W.me, side = (c, o) => c.id === me ? buildSide(c, c.tac, G.repairXI(c)) : opts.own ? buildSide(c, c.tac, c.xi) : aiSide(c, o);
    const M = kept ? { ...kept, h: thaw(kept.h, home), a: thaw(kept.a, away), opts } : { h: side(home, away), a: side(away, home), min: 0, ev: [], opts, done: false, plus: 0, add: 0, breaks: [], poss: 0, ticks: 0, end: 90, pens: null, ball: 50, on: 0, via: [[0, 0, 0], [0, 0, 0]], keep: [], flow: [], boost: null, shouted: -99, said: {} };
    let assist = !!opts.auto;    // the assistant makes the changes when nobody is watching
    const reliefs = M.reliefs ||= [{}, {}]; // when each bench made its last change
    M.assist = () => { G.Flow.close(M); assist = true; };
    const sides = [M.h, M.a]; if (!kept && !opts.own) G.Weather.on(M.h, M.a, opts.sky); sides.forEach(s => { s.live = 1; }); // the match is today: nobody recovers any more
    const human = home.id === me ? 0 : away.id === me ? 1 : -1;
    if (!kept && !opts.own) sides.forEach((s, i) => { if (i !== human) T.scout(s, sides[1 - i]); });
    const told = !kept && !opts.own && human >= 0 ? G.Shadow.brief(M, human) : null; // whom the manager wants followed from the first minute
    M.freeze = () => ({ ...M, h: freeze(M.h), a: freeze(M.a) }); // for JSON: what the match can do is left out there
    M.lam = kept?.lam || expected(M.h, M.a, opts.neutral);
    const add = (t, i, text, extra = {}) => { const e = { m: M.min, x: M.plus, n: M.ticks, t, i, text, ...extra }; M.ev.push(e); return e; };
    if (told) add('look', human, `${last(told.p)} follows ${last(G.player(sides[human].guard))} wherever he goes now.`);
    const rethink = () => { G.Shadow.all(M).forEach((gone, i) => { if (gone && i === human) add('look', i, `${gone} is off. Nobody has to follow him any more.`); }); sides.forEach(s => { s.pow = power(s); }); M.lam = expected(M.h, M.a, opts.neutral); };

    /** Which side of the pitch the attack uses, and how it came about. */
    function route(i) {
      const s = sides[i], m = T.mix(s.pow, sides[1 - i].pow, s.tac.w), l = weighted([0, 1, 2], q => m[q]), side = T.SIDES[l];
      M.via[i][l]++;
      return { lane: l, how: FROM[s.tac.s] && Math.random() < .55 ? FROM[s.tac.s] : side };
    }
    const fresh = x => (1.18 - Math.min(9, x.tired) * .06) * (x.held ? HELD : 1); // a fresh forward gets to the ball first
    const near = (x, l) => .45 + lanes(x.x)[l], by = (x, l) => .8 + .5 * lanes(x.x)[l]; // the pass comes from that side; the finish can come from anywhere
    const feeder = (s, who, l) => weighted(s.on.filter(x => x !== who && x.pos !== 'GK'), x => HELP[x.pos] * (x.held ? HELD : 1) * near(x, l) ** 1.5 * (x.p.a[2] / 80) ** 3 * (x.p.a[3] / 80) ** 1.5);
    const keeper = i => { const s = sides[i]; return s.on.find(x => x.pos === 'GK') || s.on[0]; };
    /** How the attack ends: the kind of finish, and the set piece it comes from, if any. */
    function finish(r, pen) {
      const kind = r < pen ? 'pen' : r < pen + .18 ? 'head' : r < pen + .28 ? 'long' : 'goal', q = Math.random();
      return { kind, set: kind === 'pen' ? 'pen' : kind === 'head' ? (q < .5 ? 'corner' : q < .66 ? 'free' : null) : kind === 'long' && q < .3 ? 'free' : null };
    }
    /** A free kick or a penalty needs a foul first; a corner is counted. */
    function earn(i, { kind, set }) {
      if (set === 'corner') sides[i].cor++;
      if (set === 'free') law.foul(1 - i, kind === 'head' ? 'cross' : 'shot', Math.random() < .12 ? 'yellow' : null);
      if (set === 'pen') { const r = Math.random(); law.foul(1 - i, 'pen', r < .25 ? 'yellow' : r < .265 ? 'red' : null); }
    }
    function goal(i) {
      const s = sides[i], o = sides[1 - i], way = route(i), l = way.lane, end = finish(Math.random(), PENS), { kind, set } = end, at = { pen: 1, head: 5, long: 1, goal: 1 }[kind];
      earn(i, end);
      const who = set === 'pen' ? law.taker(i, 'p') : kind === 'long' && set ? law.taker(i, 'f')
        : weighted(s.on, x => (kind === 'head' ? SCORE[x.pos] + (x.pos === 'CB' ? .3 : 0) : kind === 'long' ? Math.sqrt(SCORE[x.pos]) * .4 : SCORE[x.pos]) * by(x, l) * fresh(x) * (x.p.a[at] / 80) ** 2.8);
      if (set === 'pen') { const k = keeper(1 - i); if (Math.random() > clamp(.79 + (spotKick(who) - 80) * .004 - ((k.pos === 'GK' ? k.p.a[0] : 50) - 80) * .002, .6, .92)) return missed(i, who, k); }
      let helper = null;
      if (kind === 'head' && set) helper = law.taker(i, 'c', who); else if (!set && Math.random() < .73) helper = feeder(s, who, l);
      s.goals++; s.shots++; s.ot++; who.g++; who.r += 1.05;
      if (helper) { helper.as++; helper.r += .65; }
      o.on.forEach(x => { if (DEF[x.pos] > .7) x.r -= .22; });
      M.ball = i ? 4 : 96;
      return add('goal', i, (set || kind === 'head' ? '' : pick(HOW[way.how])) + say(kind === 'long' && set ? 'free' : kind, { p: last(who.p) }), { p: who.p.i, s: helper?.p.i ?? -1, k: keeper(1 - i).p.i, kind, set, ...way, score: [M.h.goals, M.a.goals] });
    }
    /** A penalty that does not go in. */
    function missed(i, who, k) {
      const s = sides[i], saved = Math.random() < .7, info = { p: who.p.i, s: -1, k: k.p.i, kind: 'pen', set: 'pen', lane: 1, how: 'middle', fin: saved ? 'hold' : Math.random() < .5 ? 'wide' : 'over' };
      s.shots++; who.r -= .5;
      if (saved) { s.ot++; k.r += .6; }
      return add(saved ? 'save' : 'miss', i, say(saved ? 'pensave' : 'penmiss', { p: last(who.p), k: last(k.p) }), info);
    }
    function chance(i) {
      const s = sides[i], way = route(i), l = way.lane, end = finish(Math.random(), 0), { kind, set } = end;
      earn(i, end);
      const k = keeper(1 - i), who = kind === 'long' && set ? law.taker(i, 'f') : weighted(s.on, x => x.pos === 'GK' ? .001 : (SCORE[x.pos] + .02) * by(x, l) * fresh(x));
      const helper = kind === 'head' && set ? law.taker(i, 'c', who) : !set && Math.random() < .8 ? feeder(s, who, l) : null, lead = !set && Math.random() < .5 ? pick(HOW[way.how]) : '', ot = Math.random() < .29, r = Math.random();
      const fin = ot ? (r < .5 ? 'corner' : 'hold') : r < .06 ? 'post' : r < .34 && kind !== 'head' ? 'block' : r < .66 ? 'wide' : 'over';
      const info = { p: who.p.i, s: helper?.p.i ?? -1, k: k.p.i, kind, set, ...way, fin, c: law.taker(i, 'c').p.i }, text = q => lead + say(q, { p: last(who.p), k: last(k.p) });
      s.shots++;
      if (fin === 'corner' || fin === 'block') s.cor++;
      M.ball = i ? 9 : 91;
      if (ot) { s.ot++; k.r += .13; return add('save', i, text(fin === 'hold' ? 'save' : 'corner'), info); }
      who.r -= .04;
      return add('miss', i, text(kind === 'head' && fin !== 'post' ? 'headwide' : fin), info);
    }
    const start = new Map(); // the mark a man begins with: the same when he is taken back and brought on again
    /** `from` and `since`: for whom he came and when, so that it can be taken back until the match goes on. */
    function takeOff(s, slot, inn, i, why) {
      const at = s.on.indexOf(slot);
      G.Shadow.note(M);
      if (!start.has(inn.i)) start.set(inn.i, 6.4 + gauss() * .25);
      s.off.push(slot);
      s.on[at] = { p: inn, pos: slot.pos, x: slot.x, y: slot.y, tired: 0, mins: 0, r: start.get(inn.i), g: 0, as: 0, sub: 1, from: slot.p.i, since: M.ticks };
      s.bench = s.bench.filter(p => p !== inn);
      s.subs--;
      add('sub', i, `${last(inn)} on for ${last(slot.p)}${why ? ` (${why})` : ''}.`, { p: inn.i });
      rethink();
    }
    /** A shout from the touchline works for ten minutes. */
    const boost = i => i === human && M.boost && M.min <= M.boost.until ? M.boost : null;
    /** Somebody has to stand in goal: the reserve keeper comes on for a forward, or a man from the field puts on the gloves. */
    function guard(i) {
      const s = sides[i];
      if (!s.on.length || s.on.some(x => x.pos === 'GK')) return;
      const [pos, x, y] = G.slotsOf(s.tac)[0], front = s.on.reduce((a, b) => b.y > a.y ? b : a), inn = s.subs > 0 && s.bench.find(p => p.pos === 'GK');
      Object.assign(front, { pos, x, y });
      if (inn) { takeOff(s, front, inn, i); s.on.find(x => x.p === inn).must = 1; } else add('tac', i, `${last(front.p)} puts on the gloves and goes in goal.`, { p: front.p.i });
    }
    const law = G.Referee.create(M, { sides, human, add, rethink, takeOff, guard, boost, feeder });
    function aiBench(i) {
      const s = sides[i], diff = s.goals - sides[1 - i].goals;
      if (s.c.id === me) { const plan = G.Foresight.minute(M, i); if (plan) { rethink(); add('tac', i, plan); } if (assist && M.min >= 46) G.Relief.minute(M, s, sides[1 - i], reliefs[i], (slot, inn, why) => takeOff(s, slot, inn, i, why)); return; }
      if (BENCH.includes(M.min)) G.Relief.minute(M, s, sides[1 - i], reliefs[i], (slot, inn, why) => takeOff(s, slot, inn, i, why));
      const after = human === 1 - i && G.Shadow.answer(M, i);
      if (after) { rethink(); add('tac', i, after); }
      const say = opts.led === i ? null : G.Flow.answer(M, i);
      if (say) { rethink(); if (human >= 0) add('tac', i, say); }
      // Against the manager, the other bench reads the game and answers.
      if (human === 1 - i && [46, 58, 68].includes(M.min) && !(diff > 0 && M.min < 60)) {
        const t = T.rethink(s, sides[human], diff);
        if (t) { const line = t.l !== s.tac.l; Object.assign(s.tac, t); rethink(); add('tac', i, `They change their plan: ${T.PLAN[t.s]}${line ? `, with ${T.HIGH[t.l]}` : ''}.`); }
      }
    }

    function shootout() {
      const sc = [0, 0], log = [], turn = (s, x) => { const at = (s.order || []).indexOf(x.p.i); return at < 0 ? 99 : at; }, kick = i => { const s = sides[i], k = sides[1 - i].on.find(x => x.pos === 'GK'), t = [...s.on].sort((x, y) => turn(s, x) - turn(s, y) || (y.p.i === s.take?.p) - (x.p.i === s.take?.p) || spotKick(y) - spotKick(x))[log.filter(l => l[0] === i).length % Math.max(1, s.on.length)]; const ok = Math.random() < clamp(.74 + (spotKick(t) - (k ? k.p.a[0] : 60)) * .004, .55, .9); if (ok) sc[i]++; log.push([i, ok, t.p.i, k ? k.p.i : -1]); };
      for (let r = 0; r < 5; r++) for (const i of [0, 1]) { const left = [5 - r - i, 5 - r]; if (sc[0] > sc[1] + left[1] || sc[1] > sc[0] + left[0]) break; kick(i); }
      while (sc[0] === sc[1]) { kick(0); kick(1); }
      M.pens = sc; M.penLog = log;
      add('pens', sc[0] > sc[1] ? 0 : 1, `${sides[sc[0] > sc[1] ? 0 : 1].c.n} win ${Math.max(...sc)}-${Math.min(...sc)} on penalties.`);
    }

    const level = () => { const [xh, xa] = opts.agg || [0, 0]; return M.h.goals + xh === M.a.goals + xa; };
    const over = () => { G.Flow.close(M); M.done = true; add('ft', -1, `Full-time: ${M.h.c.n} ${M.h.goals}-${M.a.goals} ${M.a.c.n}.`); };
    const pause = (t, text) => { M.breaks.push(M.ticks); add(t, -1, text); };
    /** Time added on, half-time, extra time in two halves, and penalties. */
    function periods() {
      const m = M.min, late = m === 90 && M.end === 90;
      if ((m === 45 || late) && !M.add) { M.add = law.added(); add('add', -1, `${M.add} ${M.add > 1 ? 'minutes' : 'minute'} of added time.`, { add: M.add }); return; }
      if (M.plus < M.add) return;
      if (m === 45) return pause('ht', `Half-time: ${M.h.goals}-${M.a.goals}.`);
      if (m === 105) return pause('eh', 'Half-time in extra time. The teams change ends.');
      if (m < M.end) return;
      if (!opts.knockout || !level()) return over();
      if (late) { M.end = 120; sides.forEach(s => { s.subs++; }); return pause('et', 'All level after 90 minutes. Extra time: two halves of 15 minutes, and one more substitution for each team.'); }
      M.spot = true; sides.forEach(s => { s.subs = 0; }); // nobody may come on for the penalties
      pause('pk', 'Still level after extra time. Penalties decide it.');
    }

    /** Advance one minute; returns the events of that minute. */
    M.step = () => {
      if (M.done) return [];
      const from = M.ev.length;
      if (M.spot) { shootout(); over(); return M.ev.slice(from); }
      if (M.plus < M.add) M.plus++; else { M.min++; M.plus = M.add = 0; }
      for (const s of sides) for (const x of M.plus ? [] : s.on) { x.mins++; x.tired += T.effort(s.tac, M.min) * G.Weather.tiring(s) * (1.6 - x.p.a[7] / 110) * (x.busy ? 1.2 : 1) * (x.pos === 'GK' ? .3 : 1); }
      if (M.min % 5 === 0 && !M.plus) rethink();
      // Teams ease off when comfortable, and settle for a point late in a level game.
      const [xh, xa] = opts.agg || [0, 0], gd = M.h.goals + xh - M.a.goals - xa, ease = d => d === 0 && M.min > 80 && !opts.knockout ? .93 : T.ease(d), hour = M.min <= 15 ? .84 : M.min <= 30 ? .94 : M.min > 78 && M.min <= 90 ? 1.12 : 1; // both sides feel their way first, and at the end it opens up
      const push = [0, 1].map(i => (boost(i)?.own ?? 1) * (boost(1 - i)?.opp ?? 1)), lh = M.lam[0] * ease(gd) * push[0] * hour, la = M.lam[1] * ease(-gd) * push[1] * hour, share = T.share(M.h, M.a);
      M.poss += share; M.ticks++; M.keep.push(share); if (M.keep.length > 10) M.keep.shift(); M.flow.push(share * 2 - 1);
      M.on = Math.random() < share ? 0 : 1;
      M.ball = clamp(M.ball + (M.on ? -1 : 1) * G.rnd(4, 22) + (50 + T.ground(M.h, M.a) - M.ball) * .22, 6, 94);
      [lh, la].forEach((l, i) => {
        sides[i].xg += l / CLOCK;
        if (Math.random() < l / CLOCK * (1 + PENS * .22)) goal(i);
        else if (Math.random() < (l * 4.3 + 4.6) / CLOCK) chance(i);
        else law.offside(i);
        law.minute(i); aiBench(i);
      });
      const word = human >= 0 && !assist && G.Flow.word(M);
      if (word) add('look', human, word);
      periods();
      // Shots weigh more than passes in the story of the match.
      for (const e of M.ev.slice(from)) if (['goal', 'save', 'miss'].includes(e.t)) M.flow[M.flow.length - 1] += (e.i ? -1 : 1) * (e.t === 'goal' ? 1.2 : .7);
      return M.ev.slice(from);
    };
    M.sub = (outId, inId) => {
      const i = M.h.c.id === me ? 0 : 1, s = sides[i], slot = s.on.find(x => x.p.i === outId), inn = s.bench.find(p => p.i === inId), open = slot && M.open().find(q => q.inn === slot.p);
      if (!slot || !inn || (s.subs < 1 && !open)) return false;
      G.Flow.mark(M); if (!open && M.watch) M.watch.made++;
      if (open) undo(i, slot); // he has not played yet: somebody else comes on instead of him, and that costs nothing
      takeOff(s, open ? s.on.find(x => x.p === open.out) : slot, inn, i, open?.hurt ? 'injury' : undefined);
      if (open?.must) s.on.find(x => x.p === inn).must = 1;
      return true;
    };
    /** The manager's changes that are not final yet, because the match has not gone on since: [{ inn, out, hurt, must }]. `must`: he came on because nobody stood in goal */
    M.open = () => human < 0 || M.done ? [] : sides[human].on.filter(x => x.sub && x.since === M.ticks).map(x => [x, sides[human].off.find(q => q.p.i === x.from)]).filter(([x, o]) => o && !o.red && (o.pos === 'GK') === (x.pos === 'GK')).map(([x, o]) => ({ inn: x.p, out: o.p, hurt: !!o.hurt, must: !!x.must }));
    function undo(i, x) {
      const s = sides[i], out = s.off.find(q => q.p.i === x.from), at = M.ev.findLastIndex(e => e.t === 'sub' && e.i === i && e.p === x.p.i);
      s.on[s.on.indexOf(x)] = Object.assign(out, { pos: x.pos, x: x.x, y: x.y });
      s.off = s.off.filter(q => q !== out);
      G.Shadow.restore(M);
      s.bench = [...s.bench, x.p];
      s.subs++;
      if (at >= 0) M.ev.splice(at, 1);
    }
    /** Takes a change back. Whoever is injured cannot come back on, and somebody has to stand in goal. */
    M.back = id => {
      const q = M.open().find(o => o.inn.i === id);
      if (!q || q.hurt || q.must) return false;
      undo(human, sides[human].on.find(x => x.p.i === id));
      if (M.watch?.made) M.watch.made--;
      rethink();
      return true;
    };
    /** Who takes the penalties of the shoot-out, first to last. */
    M.order = ids => { sides[human].order = [...ids]; };
    M.retune = tac => { const s = M.h.c.id === me || opts.led === 0 ? M.h : M.a; G.Flow.mark(M); if (tac.m !== undefined) G.Foresight.hand(M, sides.indexOf(s)); Object.assign(s.tac, tac); rethink(); };
    /** Another shape for the players who are on, each in the place that suits him best. */
    M.reshape = tac => {
      const s = M.h.c.id === me ? M.h : M.a, on = [...s.on], keep = on.some(x => x.pos === 'GK');
      G.Flow.mark(M);
      let slots = G.slotsOf(tac).map(q => [...q]);
      if (!keep) slots.shift();
      while (slots.length > on.length) slots.splice(slots.reduce((b, q, n) => q[2] > slots[b][2] ? n : b, 0), 1); // a man short: one forward fewer
      const pairs = [], used = new Set(), done = new Set();
      on.forEach((x, a) => slots.forEach((q, b) => { if ((x.pos === 'GK') === (q[0] === 'GK')) pairs.push([G.today(x.p, q[0]), a, b]); }));
      for (const [, a, b] of pairs.sort((p, q) => q[0] - p[0])) if (!used.has(a) && !done.has(b)) { used.add(a); done.add(b); [on[a].pos, on[a].x, on[a].y] = slots[b]; }
      if (tac.m !== s.tac.m) G.Foresight.hand(M, sides.indexOf(s));
      s.tac = { ...tac };
      rethink();
    };
    /** The men on the pitch are now the shape: goalkeeper first, places of men sent off at the end. */
    function reshaped(s) {
      const on = [...s.on].sort((a, b) => (b.pos === 'GK') - (a.pos === 'GK')).map(x => [x.pos, x.x, x.y]);
      s.tac.slots = [...on, ...G.slotsOf(s.tac).slice(on.length)].map(q => [...q]);
      rethink();
    }
    /** Put one man somewhere else on the pitch. */
    M.move = (id, pos, x, y) => { const s = sides[human], q = s.on.find(o => o.p.i === id); if (!q || q.pos === 'GK' || pos === 'GK') return false; G.Flow.mark(M); Object.assign(q, { pos, x, y }); reshaped(s); return true; };
    /** Two men on the pitch change places. */
    M.trade = (a, b) => { const s = sides[human], [p, q] = [a, b].map(id => s.on.find(o => o.p.i === id)); if (!p || !q) return false; G.Flow.mark(M); const at = { pos: p.pos, x: p.x, y: p.y }; Object.assign(p, { pos: q.pos, x: q.x, y: q.y }); Object.assign(q, at); reshaped(s); return true; };
    /** Minutes still to be played, with the time that will probably be added. */
    const remaining = () => { const m = M.min, extra = M.add - M.plus; return M.done || M.spot ? 0 : M.end > 90 ? M.end - m : m < 45 ? 96 - m : m === 45 && M.add ? 49 + extra : m < 90 ? 94 - m : extra; };
    /** `tie`: the score that was `seen` has the first leg in it. Goals still to be expected for the manager and against, and the chances of the three results. */
    M.outlook = (seen = [M.h.goals, M.a.goals], tie = false) => { const left = remaining() / CLOCK, i = Math.max(0, human), us = M.lam[i] * left, them = M.lam[1 - i] * left; return { us: M.lam[i], them: M.lam[1 - i], odds: T.odds(us, them, seen[i] - seen[1 - i], tie ? 0 : T.first(opts, !i)) }; };
    /** The same if the manager gave these instructions now. Nothing is changed. */
    M.suppose = (tac, seen, tie) => { const s = sides[human], was = s.tac, lam = M.lam, pow = sides.map(x => x.pow); G.Shadow.all(M); sides.forEach(x => { x.pow = power(x); }); s.tac = { ...was, ...tac }; M.lam = expected(M.h, M.a, opts.neutral); const o = M.outlook(seen, tie); s.tac = was; M.lam = lam; sides.forEach((x, i) => { x.pow = pow[i]; }); return o; };
    /** One of ours follows the man `id` of the other team, null for nobody. Returns what happens, in words. */
    M.shadow = id => { G.Flow.mark(M); const by = G.Shadow.set(M, human, id), star = by && G.player(id); rethink(); return by ? `${last(by.p)} follows ${last(star)} wherever he goes now, and stays away from your attacks.` : 'Everybody plays his own game again.'; };
    /** Something to shout, once every ten minutes. Returns what happens, in words. */
    M.shout = kind => {
      const s = sides[human], d = s.goals - sides[1 - human].goals;
      if (M.min - M.shouted < 10) return 'They heard you. Give it ten minutes.';
      M.shouted = M.min;
      // The same words wear out: every repeat works half as well.
      const worn = .5 ** (M.said[kind] || 0), k = v => 1 + (v - 1) * worn, again = worn < 1 ? ' They have heard it before, so it does less.' : '';
      M.said[kind] = (M.said[kind] || 0) + 1;
      if (kind === 'on') { const ok = Math.random() < (d < 0 ? .8 : .65); M.boost = { until: M.min + 10, own: k(ok ? 1.18 : .97), opp: k(ok ? 1.05 : 1.08) }; return (ok ? 'They lift their heads and push on, and leave a little more space.' : 'They try too hard, and it gets hectic.') + again; }
      if (kind === 'calm') { M.boost = { until: M.min + 10, own: k(.9), opp: k(.86), cards: .35 }; return 'Things settle down. Fewer mistakes, fewer fouls, fewer attacks.' + again; }
      M.boost = { until: M.min + 10, own: .6, opp: .66, cards: 1.5 };
      M.slow = true;
      return 'Slow throw-ins, long goal kicks. The clock is running.';
    };
    M.talk = k => { const s = M.h.c.id === me ? M.h : M.a; s.talk = k; rethink(); };
    M.winner = () => { const [xh, xa] = opts.agg || [0, 0], d = M.h.goals + xh - M.a.goals - xa; return d > 0 ? M.h.c.id : d < 0 ? M.a.c.id : M.pens ? (M.pens[0] > M.pens[1] ? M.h.c.id : M.a.c.id) : -1; };
    M.run = () => { while (!M.done) M.step(); return M; };
    return M;
  }

  /** Write a finished match into the players: appearances, goals, form, fitness, injuries, bans. */
  function settle(M, competition) {
    const gd = M.h.goals - M.a.goals;
    [M.h, M.a].forEach((s, i) => {
      const against = i ? M.h.goals : M.a.goals, res = Math.sign(i ? -gd : gd), blow = res < 0 ? G.Captain.weight(s) : 1;
      for (const x of [...s.on, ...s.off]) {
        const p = x.p;
        x.r = clamp(x.r + res * .28 + (against === 0 && DEF[x.pos] > .7 && x.mins > 60 ? .6 : 0) + (G.rate(p, x.pos) - 75) * .012, 4, 10);
        p.st[0]++; p.st[1] += x.g; p.st[2] += x.as; p.st[3] += x.r;
        if (x.g || x.as) { const k = competition === 'K' ? 'E' : competition, t = (p.by ||= {})[k] ||= [0, 0]; t[0] += x.g; t[1] += x.as; }
        p.form = clamp(p.form * .72 + x.r * .28, 4.5, 9.5);
        p.mor = clamp(p.mor + (res * 2.2 + .3) * blow * (x.mins > 60 ? 1 : .5) - (x.sub && p.role > 1 && x.mins < 30 ? .5 : 0), 10, 100); // whoever only comes on for a while has less of it
        p.fit = clamp(p.fit - x.tired * LEG, 25, 100); // the legs he had at the end are the ones he wakes up with
        if (x.hurt) G.Days.hurt(p, p.c === G.W.me ? Math.max(1, Math.round(x.hurt * (1 - .1 * G.Club.levels().m) * G.Staff.healing())) : x.hurt);
        if (x.hurt && p.c === G.W.me) G.Market.news(`${p.n} has ${G.Ailing.name(p)}. Out for ${p.inj} ${p.inj > 1 ? 'weeks' : 'week'}.`, 1);
        if (p.set) G.Settle.match(p);
        if (x.red) p.ban = x.straight ? 3 : 1;
        else if (x.y1 && competition === 'L' && ++p.y % 5 === 0) p.ban = 1;
      }
      const played = new Set([...s.on, ...s.off].map(x => x.p));
      for (const p of G.squad(s.c.id)) if (!played.has(p)) { if (p.ban) p.ban--; if (!p.inj) p.mor = clamp(p.mor - (p.role == null ? (p.o > s.c.rep - 2 ? 1.1 : 0) : [0, .4, 1.3, 2.2][p.role]), 10, 100); p.form += (6.6 - p.form) * .06; }
    });
  }
  const best = M => [...M.h.on, ...M.h.off, ...M.a.on, ...M.a.off].sort((x, y) => y.r - x.r)[0];

  Object.assign(G, { Match: { create, settle, best, power, expected, buildSide, aiSide, last } });
}
