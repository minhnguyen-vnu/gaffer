// Gaffer: what tactics do. Every instruction is weighed against the two elevens on the pitch, so the same plan can win one match and lose the next.
{
  const G = Gaffer, { clamp } = G;
  const ATT = { ST: 1, LW: .85, RW: .85, AM: .8, CM: .4, DM: .15, LB: .25, RB: .25, CB: .05, GK: 0 };
  const DEF = { GK: 1.1, CB: 1, LB: .75, RB: .75, DM: .75, CM: .4, AM: .12, LW: .15, RW: .15, ST: .05 };
  const MID = { CM: 1, DM: .9, AM: .8, LW: .35, RW: .35, LB: .3, RB: .3, ST: .1, CB: .15, GK: 0 };
  const MENTALITY = [{ n: 'Defensive', a: .77, d: .8 }, { n: 'Balanced', a: 1, d: 1 }, { n: 'Attacking', a: 1.22, d: 1.18 }, { n: 'All-out attack', a: 1.42, d: 1.52 }, { n: 'Everyone back', a: .52, d: .68 }]; // the last two came later: careers know them by their number
  const MOODS = [4, 0, 1, 2, 3], bold = m => [-1, 0, 1, 2, -2][m] ?? 0; // from the most careful to the boldest
  const STYLES = [['balanced', 'Balanced'], ['possession', 'Possession'], ['press', 'High press'], ['counter', 'Counter-attack'], ['direct', 'Direct']];
  const LINES = [[0, 'Deep'], [1, 'Normal'], [2, 'High']];
  const FOCUS = [['mixed', 'Everywhere'], ['left', 'Down the left'], ['middle', 'Through the middle'], ['right', 'Down the right']];
  const TACKLE = [[0, 'Stay on your feet'], [1, 'Normal'], [2, 'Get stuck in']];
  const TEMPO = [[0, 'Keep it at all costs'], [1, 'Patient'], [2, 'Normal'], [3, 'Quick'], [4, 'Straight at them']];
  const HOLD = [.14, .07, 0, -.05, -.1]; // share of the ball gained by each tempo
  const PREP = .3; // what one day of practice for this opponent is worth to every player
  const LANE = { left: 0, middle: 1, right: 2 }, SIDES = ['left', 'middle', 'right'];
  const BASE = [.3, .4, .3];

  /** How much a spot belongs to the left, the middle and the right of its own team. */
  const lanes = x => { const l = clamp((42 - x) / 30, 0, 1), r = clamp((x - 58) / 30, 0, 1); return [l, 1 - l - r, r]; };
  const last = p => { const w = p.n.split(' '); return w.length > 1 ? w.slice(1).join(' ') : p.n; };

  /** Reduce the players on the pitch to the numbers the simulation needs. */
  function power(side) {
    const n = { att: 0, def: 0, mid: 0, as: 0, ds: 0, ms: 0, pas: 0, sta: 0, legs: 0, tire: 0, fp: 0, fw: 0, dp: 0, dw: 0, fa: 0, da: 0 }, la = [0, 0, 0], las = [0, 0, 0], ld = [0, 0, 0], lds = [0, 0, 0];
    for (const s of side.on) {
      const e = (side.live ? G.today(s.p, s.pos, s.p.fit) : G.today(s.p, s.pos)) - (s.tired || 0) + (side.prep || 0) * PREP - (s.held || 0), go = e - (s.busy || 0), a = ATT[s.pos], d = DEF[s.pos], m = MID[s.pos], q = s.p.a;
      n.att += go * a; n.as += a; n.def += e * d; n.ds += d; n.mid += go * m; n.ms += m;
      if (s.pos === 'GK') continue;
      n.pas += q[2] * m; n.sta += q[7] * m; n.legs += s.p.fit - (s.tired || 0) * 4; n.tire += s.tired || 0;
      n.fp += q[0] * a; n.fa += (q[5] + q[6]) / 2 * a; n.fw += a;
      n.dp += q[0] * d; n.da += (q[5] + q[6]) / 2 * d; n.dw += d;
      lanes(s.x).forEach((w, l) => { la[l] += go * a * w; las[l] += a * w; ld[l] += e * d * w; lds[l] += d * w; });
    }
    const ms = n.ms || 1, men = Math.max(1, side.on.length - 1);
    return { att: n.att / (n.as || 1), def: n.def / (n.ds || 1), mid: n.mid / ms, as: n.as, ds: n.ds, ms, pas: n.pas / ms, sta: n.sta / ms, legs: n.legs / men, tire: n.tire / men, fPace: n.fp / (n.fw || 1), fAir: n.fa / (n.fw || 1), dPace: n.dp / (n.dw || 1), dAir: n.da / (n.dw || 1), la: la.map((v, l) => v / (las[l] || 1)), las, ld: ld.map((v, l) => v / (lds[l] || 1)), lds };
  }
  /** How dangerous an attack down each side is: our people there against theirs. Our left meets their right. */
  const threat = (A, B) => SIDES.map((_, l) => (A.las[l] < .05 ? .4 : Math.exp(clamp(.085 * (A.la[l] - (B.lds[2 - l] < .05 ? 45 : B.ld[2 - l])), -1, 1.2))) * ((A.las[l] + .3) / (B.lds[2 - l] + .3)) ** .3);
  /** Where the attacks go, as three shares. */
  function mix(A, B, focus) {
    const T = threat(A, B), k = LANE[focus], w = BASE.map((b, l) => b * T[l] ** .5 * (k === undefined ? 1 : k === l ? 4.5 : .55)), t = w[0] + w[1] + w[2];
    return w.map(v => v / t);
  }
  function aimed(A, B, focus) {
    if (LANE[focus] === undefined) return 1;
    const T = threat(A, B), f = m => m[0] * T[0] + m[1] * T[1] + m[2] * T[2];
    return clamp(f(mix(A, B, focus)) / f(mix(A, B, 'mixed')) * .98, .75, 1.35); // a one-sided attack is easier to read
  }
  const bestLane = (A, B) => SIDES.map(s => [s, aimed(A, B, s)]).sort((a, b) => b[1] - a[1])[0];

  // ---------- the effect of every instruction ----------
  const k = (v, c = .02) => Math.exp(clamp(v, -14, 14) * c);
  const QUICK = 6.5, TALL = 6; // forwards are on average this much quicker, and this much weaker in the air, than the defenders they meet
  const man = (side, l, W, best) => side.on.filter(s => s.pos !== 'GK' && lanes(s.x)[l] * W[s.pos] > .2).sort((a, b) => (G.today(b.p, b.pos) - G.today(a.p, a.pos)) * (best ? 1 : -1))[0];
  /**
   * What the plan of `x` does against `y`: a list of [our chances, their chances, words].
   * The words are only made when someone asks for them.
   */
  function effects(x, y) {
    const A = x.pow, B = y.pow, t = x.tac, o = y.tac, out = [], add = (own, opp, say) => out.push([own, opp, say]);
    if (t.s === 'possession') {
      add(k(A.pas - B.sta + 1), .94 * k(B.mid - A.mid), up => up ? 'Your midfield passes too well for them to win the ball.' : 'Their midfield runs down your passing. Keeping the ball is hard.');
      if (o.s === 'press') add(A.pas > B.sta + 1 ? 1.1 : .86, A.pas > B.sta + 1 ? 1 : 1.1, up => up ? 'Good passers play through their high press.' : 'Their high press will catch you on the ball.');
      if (o.l === 0) add(.92, 1, () => 'They sit deep, so patient passing finds little space.');
    } else if (t.s === 'press') {
      add(1.08 * k((A.sta - B.pas) * .8), 1.04, up => up ? 'Your legs beat their passing: you win the ball high up.' : 'They pass well enough to escape your press.');
      if (A.legs < 66) { const e = Math.min(30, 66 - A.legs); add(1 - e * .006, 1 + e * .009, () => 'Your legs are too heavy for a high press.'); }
      if (o.s === 'direct') add(.92, 1.08, () => 'Their long balls simply go over your press.');
      if (o.s === 'possession') add(1.06, 1, () => 'They build from the back, which feeds your press.');
    } else if (t.s === 'counter') {
      add(k(A.fPace - B.dPace - QUICK), .94, up => up ? 'Your forwards are quicker than their defence. Breaks will hurt them.' : 'Your forwards are too slow to outrun their defence.');
      const open = bold(o.m) > 0 || o.l === 2, shut = o.l === 0 || bold(o.m) < 0;
      add(open ? 1.16 : shut ? .84 : o.s === 'possession' ? 1.06 : .95, 1, up => up ? 'They leave space behind them for your breaks.' : 'They stay back, so there is little to counter into.');
    } else if (t.s === 'direct') {
      add(k(A.fAir - B.dAir + TALL), 1, up => up ? 'Your forwards win the high balls.' : 'Their defenders win every high ball.');
      if (o.s === 'press') add(1.1, .96, () => 'Long balls skip their high press.');
      if (o.l === 0) add(.93, 1, () => 'They are deep with many heads in the box.');
    } else add(1.02, .99, null);
    if (t.l === 2) add(1.1, 1.03 * k(B.fPace - A.dPace - QUICK, .026) * (o.s === 'counter' ? 1.1 : 1), up => B.fPace > A.dPace + QUICK + 1 ? 'A high line, but their forwards are quicker than your defenders.' : up ? 'Your high line squeezes them, and your defenders can keep up.' : 'A high line leaves space behind you.');
    if (t.l === 0) add(.86, .85 * (o.s === 'direct' ? 1.1 : 1), () => o.s === 'direct' ? 'A deep line keeps you safe from runs, but invites their high balls.' : 'A deep line is hard to break down, but you attack from far away.');
    if (LANE[t.w] !== undefined) {
      const v = aimed(A, B, t.w), l = LANE[t.w];
      add(v, 1, up => { const a = man(x, l, ATT, true), d = man(y, 2 - l, DEF, false); if (!a) return `You have nobody to attack ${t.w === 'middle' ? 'through the middle' : `down the ${t.w}`}.`; return up ? d ? `${last(a.p)} against ${last(d.p)}: that side is worth attacking.` : `${last(a.p)} has nobody against him: that side is worth attacking.` : `${d ? last(d.p) : 'Their cover'} guards that side well. Another side would hurt them more.`; });
    }
    const tempo = t.p ?? 2;
    if (tempo < 2) { const q = k(A.pas - B.sta + 1, .012 * (2 - tempo)); add([.79, .92][tempo] * q, [.84, .9][tempo] / q ** .5, up => up ? 'Keeping the ball works: they are running after it.' : 'You keep the ball, but it leads to few chances.'); }
    if (tempo > 2) { const q = k(A.fPace - B.dPace - QUICK, .01 * (tempo - 2)); add([1.09, 1.18][tempo - 3] * q, [1.05, 1.13][tempo - 3], up => up ? 'Quick, forward passes catch them before they are ready.' : 'Playing this fast gives the ball away.'); }
    const sky = G.Weather.effect(x);
    if (sky) out.push([sky[0], 1, sky[1] === 1 ? null : () => sky[2], sky[1]]); // what it takes from both teams is no fault of this plan
    if (t.k === 2) add(1, .92, () => 'Hard tackling stops attacks, but brings twice the cards.');
    if (t.k === 0) add(1, 1.06, () => 'Careful tackling: hardly any cards, but they get more time.');
    return out;
  }
  const total = list => list.reduce((t, e) => [t[0] * e[0], t[1] * e[1]], [1, 1]);
  /** The plan in words for the manager, strongest effect first. */
  const reasons = (x, y) => effects(x, y).filter(e => e[2]).map(([all, opp, say, mine]) => { const own = mine ?? all, g = own / opp; return { good: g > 1.015, bad: g < .985, size: Math.max(Math.abs(Math.log(own)), Math.abs(Math.log(opp))), t: say(g >= 1) }; }).sort((a, b) => b.size - a.size);

  // A shape can be stretched, but not for free: too few defenders or an empty midfield is punished, and a sixth forward adds nothing.
  const thin = Y => (5.3 / Math.min(5.3, Math.max(1.5, Y.ds))) ** 1.25, engine = X => (Math.min(3, Math.max(.5, X.ms)) / 3) ** .5;
  const HOLES = .035; // tired defenders leave space: so much more goes in for every point of tiredness
  /** Expected goals per 90 minutes for both sides. */
  function expected(h, a, neutral) {
    const A = h.pow, B = a.pow, eh = total(effects(h, a)), ea = total(effects(a, h));
    const one = (X, Y, x, y, ex, ey, home) => 1.1 * (1 + HOLES * Y.tire) * Math.exp(.036 * (X.att - Y.def) + .013 * (X.mid - Y.mid)) * (Math.min(5.4, X.as) / 4.2) ** .45 * thin(Y) * engine(X) / engine(Y) ** .6 * (6.4 / Math.max(3, Y.ds)) ** .45
      * MENTALITY[x.tac.m].a * MENTALITY[y.tac.m].d * ex[0] * ey[1] * home * (x.talk || 1);
    return [clamp(one(A, B, h, a, eh, ea, neutral ? 1 : 1.12 * (h.crowd || 1)), .12, 5.5), clamp(one(B, A, a, h, ea, eh, neutral ? 1 : .9), .12, 5.5)];
  }
  const KEEP = { balanced: 0, possession: .08, press: .03, counter: -.07, direct: -.05 };
  /** Share of the ball for the home side. */
  const share = (h, a) => clamp(.5 + (h.pow.mid - a.pow.mid) * .018 + KEEP[h.tac.s] - KEEP[a.tac.s] + ((h.tac.l ?? 1) - (a.tac.l ?? 1)) * .025 + HOLD[h.tac.p ?? 2] - HOLD[a.tac.p ?? 2], .15, .85);
  /** Tiredness per minute. The last half hour costs more than the first. */
  const effort = (t, min = 45) => (.075 + (t.s === 'press' ? .034 : t.s === 'possession' ? -.006 : 0) + (t.l === 2 ? .006 : 0) + (t.k === 2 ? .005 : 0) + bold(t.m) * .004 + [-.012, -.006, 0, .008, .016][t.p ?? 2]) * (.7 + min / 150);
  /** How far up the pitch the match is played because of the two plans: above 0 in the half of `a`. */
  const ground = (h, a) => { const up = t => ((t.l ?? 1) - 1) * 4 + bold(t.m) * 3 + (t.s === 'press' ? 3 : t.s === 'counter' ? -3 : 0); return up(h.tac) - up(a.tac); };
  // The score changes both sides: whoever is behind comes forward, whoever is ahead sits back. In real football the side that scores first wins 69 matches in a hundred, not more.
  const EASE = { far: .76, ahead: .9, behind: 1.12 }, STEPS = 40, FAR = 7;
  /** Goals ahead from the first leg. */
  const first = (opts, home) => opts?.agg ? (home ? 1 : -1) * (opts.agg[0] - opts.agg[1]) : 0;
  /** How much of its usual danger a side has that leads by `d` goals. */
  const ease = d => d > 1 ? EASE.far : d === 1 ? EASE.ahead : d < 0 ? EASE.behind : 1;
  // The other bench does not sleep: it brings fresh men and looks for the weak spot. 13,000 matches, with a manager who follows every hint of his assistant: so much less and more than expected comes of it.
  const REACT = [.92, 1.1];
  /** Chances of the manager's team of winning, drawing and losing when `d` goals ahead with these goals still to be expected. `before`: goals ahead from a first leg. They count for how both sides play, not for the result of this match. */
  function odds(us, them, d = 0, before = 0) {
    let p = Array(FAR * 2 + 1).fill(0); p[clamp(d, -FAR, FAR) + FAR] = 1;
    for (let k = 0; k < STEPS; k++) {
      const next = Array(p.length).fill(0);
      p.forEach((v, i) => {
        if (!v) return;
        const lead = i - FAR, a = us * REACT[0] / STEPS * ease(lead + before), b = them * REACT[1] / STEPS * ease(-lead - before), up = a * (1 - b), down = b * (1 - a);
        next[Math.min(i + 1, FAR * 2)] += v * up; next[Math.max(i - 1, 0)] += v * down; next[i] += v * (1 - up - down);
      });
      p = next;
    }
    const part = (from, to) => p.slice(from, to).reduce((t, v) => t + v, 0);
    return [part(FAR + 1), p[FAR], part(0, FAR)];
  }

  // ---------- the other manager ----------
  /** A plan for a club run by the computer: its own style, bolder or more careful with the opponent. */
  function aiTac(c, other) {
    const gap = c.rep - other.rep, s = c.tac.s;
    return { ...c.tac, m: gap > 5 ? 2 : gap < -10 ? 4 : gap < -5 ? 0 : 1, l: gap < -6 || (s === 'counter' && gap < 2) ? 0 : (s === 'press' || s === 'possession') && gap > -3 ? 2 : 1, w: 'mixed', k: gap < -6 ? 2 : 1 };
  }
  /** Good sides look for the weak spot. */
  const scout = (x, y) => { if (x.c.rep > 77) { const [w, v] = bestLane(x.pow, y.pow); if (v > 1.05) x.tac.w = w; } };
  /** A change of plan during the match. Returns the new instructions, or null to carry on. */
  function rethink(x, y, d) {
    const now = total(effects(x, y)), again = total(effects(y, x)), worth = (own, opp) => d < 0 ? own * 1.6 - opp : d > 0 ? own - opp * 1.6 : own - opp;
    const base = worth(now[0] * again[1], now[1] * again[0]), list = [];
    for (const [s] of STYLES) for (const l of [0, 1, 2]) {
      if (Math.random() < .5) continue; // no manager sees everything
      const t = { ...x, tac: { ...x.tac, s, l } }, e = total(effects(t, y)), r = total(effects(y, t));
      list.push([worth(e[0] * r[1], e[1] * r[0]), s, l]);
    }
    const best = list.sort((a, b) => b[0] - a[0])[0];
    return best && best[0] > base + .12 && (best[1] !== x.tac.s || best[2] !== x.tac.l) ? { s: best[1], l: best[2] } : null;
  }
  /**
   * The assistant's plan: mentality, style, line and side of attack against this opponent. Tackling and possession are left to the manager.
   * `chances(tac)` returns [[win, draw, lose], what that is worth] for a set of instructions. Returns null when the present plan is about as good.
   */
  function advise(mine, them, chances) {
    const now = chances(mine.tac)[1], side = bestLane(mine.pow, them.pow)[0];
    let best = null;
    for (const m of [0, 1, 2]) for (const [s] of STYLES) for (const l of [0, 1, 2]) for (const w of new Set(['mixed', side])) {
      const pick = { m, s, l, w }, [o, v] = chances({ ...mine.tac, ...pick });
      if (!best || v > best.v) best = { v, pick, odds: o };
    }
    return best.v > now + .06 ? best : null;
  }
  const PLAN = { balanced: 'a balanced game', possession: 'a passing game', press: 'a high press', counter: 'counter-attacks', direct: 'long balls' };
  const HIGH = ['a deep line', 'a normal line', 'a high line'];

  /** Instructions from a save or an import, with anything unknown put back to normal. */
  function clean(t) {
    const one = (list, v, d) => list.some(q => q[0] === v) ? v : d, ok = Array.isArray(t?.slots) && t.slots.length === 11 && t.slots.every((q, i) => Array.isArray(q) && G.POS.includes(q[0]) && (q[0] === 'GK') === (i === 0) && Number.isFinite(q[1]) && Number.isFinite(q[2]));
    return { f: Object.hasOwn(G.FORMATIONS, t?.f) ? t.f : '4-3-3', m: MOODS.includes(t?.m) ? t.m : 1, s: one(STYLES, t?.s, 'balanced'), l: one(LINES, t?.l, 1), w: one(FOCUS, t?.w, 'mixed'), k: one(TACKLE, t?.k, 1), p: one(TEMPO, t?.p, 2), ...(ok ? { slots: t.slots.map(q => [q[0], clamp(q[1], 0, 100), clamp(q[2], 0, 100)]) } : {}) };
  }

  Object.assign(G, { Tactics: { ATT, DEF, MID, MENTALITY, MOODS, bold, ground, STYLES, LINES, FOCUS, TACKLE, TEMPO, SIDES, LANE, PLAN, HIGH, lanes, last, power, threat, mix, bestLane, effects, reasons, expected, share, effort, ease, first, odds, aiTac, scout, rethink, advise, clean } });
}
