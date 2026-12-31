// Gaffer: the moving match. The engine decides what happens in a minute; this turns it into passes, runs, tackles and shots by the very players involved.
// Pitch coordinates: x 0..100 from the home goal to the away goal, y 0..100 from top to bottom. Times are seconds at normal speed.
{
  const G = Gaffer, { clamp, rnd, weighted } = G;
  const QUIET = 2.4, WALK = 9, STROLL = 8, RUN = 17, SPRINT = 25;
  const EDGE = { left: 12, middle: 50, right: 88 }, LANES = ['left', 'middle', 'right'];

  /** @param X a match from the engine  @param show called with each event at the moment it is seen */
  function create(X, show) {
    const actors = new Map(), sides = [X.h, X.a];
    const P = { actors, ball: { x: 50, y: 50, z: 0 }, hold: null, next: null, shooter: null, card: null, flash: 0, scorer: null, clock: 0, busy: false, text: '', trail: [], pens: null,
      stop: false, dead: null, loose: false, early: null, down: null, flag: null, note: null, spot: null, first: null, due: null, gone: [], ref: { x: 50, y: 32, vx: 0, vy: 0, to: null } };
    let flip = false;            // after half-time the teams play the other way
    let script = null, begun = 0, length = 1, time = 0, thought = 0;
    const recent = [];           // the last men on the ball, so that the play moves on instead of going round in circles

    // ---------- who is where ----------
    /** Does side i play from right to left? */
    const back = i => !!i !== flip;
    /** Own coordinates of a side (forward, across) to the shared pitch, and the other way round. */
    const put = (i, f, a) => back(i) ? [100 - f, 100 - a] : [f, a];
    const dir = i => back(i) ? -1 : 1, fwd = (i, x) => back(i) ? 100 - x : x, over = (i, y) => back(i) ? 100 - y : y;
    function sync(places = false) {
      const now = new Set();
      sides.forEach((s, i) => s.on.forEach(q => {
        now.add(q.p.i);
        const a = actors.get(q.p.i);
        if (a) { a.pos = q.pos; a.sx = q.x; a.sy = q.y; return; }
        if (places) return;
        const [x, y] = actors.size < 22 && !begun ? put(i, Math.min(46, q.y * .5 + 3), q.x) : [50 + dir(i) * -4, 101]; // substitutes come from the halfway line
        actors.set(q.p.i, { id: q.p.i, p: q.p, i, pos: q.pos, sx: q.x, sy: q.y, x, y, vx: 0, vy: 0, to: null, fast: 0, seed: q.p.i % 17, ox: 0, oy: 0, again: 0 });
      }));
      if (!places) for (const [id, a] of [...actors]) if (!now.has(id)) { P.gone.push(a); actors.delete(id); if (P.down === id) P.down = null; if (P.shooter === id) P.shooter = null; if (P.hold === id) P.hold = null; if (P.next === id) P.next = null; }
    }
    const act = id => actors.get(id), who = id => { if (id >= 0 && !actors.has(id)) sync(); return actors.get(id); }, team = (i, out = true) => [...actors.values()].filter(a => a.i === i && (!out || a.pos !== 'GK'));
    const keeper = i => team(i, false).find(a => a.pos === 'GK') || team(i)[0];
    const gap = (a, b) => Math.hypot(a.x - b.x, (a.y - b.y) * .68);
    const nearest = (list, b) => list.reduce((m, a) => !m || gap(a, b) < gap(m, b) ? a : m, null);
    const owner = () => act(P.hold)?.i ?? act(P.next)?.i ?? P.dead?.i ?? -1;
    /** The offside line for side i, in its own coordinates: the last defender but one, the ball, or the halfway line. */
    const line = i => Math.max(50, fwd(i, P.ball.x), team(1 - i, false).map(a => fwd(i, a.x)).sort((a, b) => b - a)[1] ?? 100);

    /** Where a player wants to be: his place in the shape, moved by the ball and by the instructions of his team. */
    function home(a) {
      const t = sides[a.i].tac, b = P.ball, f = fwd(a.i, b.x), across = over(a.i, b.y), mine = owner() === a.i;
      if (a.pos === 'GK') return put(a.i, clamp(3 + (f - 50) * .09, 2.5, 9), 50 + (across - 50) * .14);
      const brave = G.Tactics.bold(t.m), push = ((t.l ?? 1) - 1) * 8 + brave * 4 + (mine ? 0 : t.s === 'press' ? (/ST|W$|AM/.test(a.pos) ? 9 : 5) : t.s === 'counter' ? -5 : 0), wide = mine ? (t.s === 'possession' ? 1.12 : 1.04) : brave < 0 ? .7 : .8;
      let x = a.sy * .74 + 6 + (f - 50) * (mine ? .42 : .4) + push + (mine ? 5 : -3), y = 50 + (a.sx - 50) * wide + (across - 50) * (mine ? .1 : .3);
      // Full-backs join the attack on their side; the others look for space with short runs.
      if (mine && /^[LR]B$/.test(a.pos) && f > 48 && Math.abs(across - a.sx) < 45 && brave >= 0) x += brave > 0 ? 20 : 13;
      if (mine && brave === 2 && a.pos === 'CB' && f > 50) x += 9; // everybody goes forward
      x += a.ox; y += a.oy;
      if (mine && t.w !== 'mixed' && t.w) y += ((t.w === 'left' ? 24 : t.w === 'right' ? 76 : 50) - y) * (/[WM]$|ST/.test(a.pos) ? .22 : .06); // attacks lean to the chosen side
      x += Math.sin(time * .7 + a.seed) * 1.3; y += Math.cos(time * .6 + a.seed * 2) * 1.6;
      const star = sides[a.i].guard != null && sides[a.i].guardBy === a.id && act(sides[a.i].guard);
      if (star) { const w = mine ? .4 : .85; x += (fwd(a.i, star.x) - 3 - x) * w; y += (over(a.i, star.y) - y) * w; } // he follows one man and nobody else
      else if (!mine && a.mark) { const m = act(a.mark); if (m) { x += (fwd(a.i, m.x) - 3.5 - x) * .5; y += (over(a.i, m.y) - y) * .5; } }
      return put(a.i, clamp(x, 7, 96), clamp(y, 4, 96));
    }
    /** A few times a second the players look around: attackers choose a run, defenders choose a man. */
    function think() {
      const o = owner();
      for (const a of actors.values()) {
        if (a.pos === 'GK') continue;
        if (time > a.again) {
          const front = /ST|W$|AM/.test(a.pos), mid = /M$/.test(a.pos);
          a.again = time + rnd(1.4, 3.4);
          if (a.i !== o) { a.ox = 0; a.oy = 0; } else { a.ox = front ? rnd(-9, 11) : mid ? rnd(-7, 8) : rnd(-2, 4); a.oy = front ? rnd(-11, 11) : mid ? rnd(-9, 9) : rnd(-4, 4); }
        }
        a.mark = null;
      }
      if (o < 0) return;
      const taken = new Set();
      for (const d of team(1 - o).filter(a => /B$|DM|CM/.test(a.pos)).sort((a, b) => fwd(a.i, a.x) - fwd(b.i, b.x))) {
        const m = nearest(team(o).filter(a => !taken.has(a) && a.id !== P.hold && a.id !== P.early && fwd(o, a.x) > 45), d);
        if (m && gap(m, d) < 17) { d.mark = m.id; taken.add(m); }
      }
    }
    /** The nearest defenders go to the ball. When pressing, a second man closes in and a third covers behind. */
    function chasers() {
      const o = owner(), c = act(P.hold) || act(P.next);
      if (o < 0 || !c || P.calm || P.stop) return [];
      const t = sides[1 - o].tac, n = t.s === 'press' ? 3 : t.l === 0 && fwd(o, c.x) < 50 ? 0 : 1;
      return team(1 - o).filter(a => !a.to).sort((a, b) => gap(a, c) - gap(b, c)).slice(0, n);
    }
    function move(dt) {
      const hunt = chasers(), c = act(P.hold) || act(P.next);
      if (time > thought) { thought = time + .3; think(); }
      const o = P.stop || P.loose ? -1 : owner(), last = o < 0 ? 0 : line(o) - 1.5;
      for (const a of actors.values()) {
        let [x, y] = a.to || home(a);
        // Team-mates of the man on the ball wait behind the last defender. Only the man who gets the pass may run past him.
        if (a.i === o && a.id !== P.hold && a.id !== P.next && a.id !== P.early && fwd(o, x) > last) [x] = put(o, last, 0);
        if (P.dead && a.i !== P.dead.i && !a.to) { const g = gap({ x, y }, P.ball); if (g < 10) { x += (x - P.ball.x || -dir(P.dead.i)) / (g || 1) * (10 - g); y += (y - P.ball.y) / (g || 1) * (10 - g); } }
        const rank = hunt.indexOf(a), after = rank >= 0;
        if (rank === 0) { x = c.x + dir(c.i) * 5; y = c.y + (a.y > c.y ? 1.5 : -1.5); }
        else if (rank === 1) { x = c.x - dir(c.i) * 1; y = c.y + (a.y > c.y ? 8.5 : -8.5); }
        else if (rank === 2) { x = c.x + dir(c.i) * 13; y = c.y + (50 - c.y) * .3; }
        const dx = x - a.x, dy = y - a.y, d = Math.hypot(dx, dy) || 1, top = a.fast ? SPRINT : a.to || after ? RUN : P.stop ? STROLL : clamp(d * 1.5, 0, WALK + (d > 14 ? 6 : 0)), v = Math.min(top, d * 4.5), k = Math.min(1, dt * 7);
        a.vx += (dx / d * v - a.vx) * k; a.vy += (dy / d * v - a.vy) * k;
        a.x += a.vx * dt; a.y += a.vy * dt;
      }
      officials(dt);
      // Team-mates and opponents do not stand on one another.
      const all = [...actors.values()];
      for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) { const a = all[i], b = all[j], g = gap(a, b); if (g < 4.3 && g > .01) { const p = (4.3 - g) * .5 * Math.min(1, dt * 12), ux = (a.x - b.x) / g, uy = (a.y - b.y) / g, ka = P.hold === a.id ? .3 : 1, kb = P.hold === b.id ? .3 : 1; a.x += ux * p * ka; a.y += uy * p * ka; b.x -= ux * p * kb; b.y -= uy * p * kb; } }
      const h = act(P.hold);
      if (h) { const s = Math.hypot(h.vx, h.vy), q = Math.min(1, dt * 16), ox = s > 2 ? h.vx / s : dir(h.i), oy = s > 2 ? h.vy / s : 0; P.ball.x += (h.x + ox * 1.9 - P.ball.x) * q; P.ball.y += (h.y + oy * 2.6 + 1.6 - P.ball.y) * q; P.ball.z = 0; }
    }

    /** The referee follows the ball from the side; men who have been replaced or sent off walk to the bench. */
    function officials(dt) {
      const r = P.ref, b = P.ball, [x, y] = r.to || [b.x - 7, b.y + (b.y > 50 ? -15 : 15)], d = Math.hypot(x - r.x, y - r.y) || 1, v = Math.min(r.to ? 20 : 15, d * 2), k = Math.min(1, dt * 6);
      r.vx += ((x - r.x) / d * v - r.vx) * k; r.vy += ((y - r.y) / d * v - r.vy) * k; r.x += r.vx * dt; r.y += r.vy * dt;
      P.gone = P.gone.filter(a => { a.x += (50 - a.x) * dt * .25; a.y += 19 * dt; return a.y < 105; });
      if (P.note && (P.note.t -= dt) <= 0) P.note = null;
    }

    // ---------- the building blocks (each step is one frame; `yield` waits for the next one) ----------
    function* wait(t) { while (t > 0) t -= yield; }
    function* fly(x, y, t, high = 0, follow) {
      const b = P.ball, x0 = b.x, y0 = b.y; let k = 0;
      while (k < 1) { k = Math.min(1, k + (yield) / t); const e = 1 - (1 - k) ** 1.5, tx = follow ? follow.x : x, ty = follow ? follow.y : y; b.x = x0 + (tx - x0) * e; b.y = y0 + (ty - y0) * e; b.z = high * 4 * k * (1 - k); }
    }
    function* pass(to, text, high) {
      const from = act(P.hold);
      if (from && !P.stop && !P.loose && !P.calm && P.early !== to.id) for (let t = .8; t > 0 && fwd(to.i, to.x) > line(to.i) - .3; t -= yield); // wait until he is onside
      const d = gap(P.ball, to), long = high ?? (d > 34 ? 1 : 0);
      P.hold = null; P.next = to.id; P.from = from?.id ?? null;
      if (from) { recent.push(from.id); if (recent.length > 4) recent.shift(); }
      P.text = text ?? (d > 34 ? 'plays a long ball to' : 'passes to');
      yield* fly(0, 0, clamp(d / (long ? 42 : 40), .32, 1.2), long * Math.min(7, d / 8), to);
      P.hold = to.id; P.next = null; P.text = '';
    }
    function* carry(x, y, t, text) { const a = act(P.hold); if (!a) return; if (text) P.text = text; a.to = [clamp(x, 3, 97), clamp(y, 4, 96)]; while (t > 0 && Math.hypot(a.to[0] - a.x, a.to[1] - a.y) > 1.5) t -= yield; a.to = null; P.text = ''; }
    /** The other side gets the ball: a tackle by the nearest man, or a pass that is read. */
    function* win(i, a) {
      const h = act(P.hold);
      if (h?.i === i) return;
      if (!h) { const c = a || nearest(team(i), P.ball); c.to = [P.ball.x, P.ball.y]; for (let t = 1.6; t > 0 && gap(c, P.ball) > 2; t -= yield); c.to = null; P.hold = c.id; return; }
      const c = a || nearest(team(i), h);
      if (h.pos === 'GK' || gap(c, h) > 16 || Math.random() < .35) { const mate = pickMate(h, 50, true) || c, cut = a || nearest(team(i), { x: (h.x + mate.x) / 2, y: (h.y + mate.y) / 2 }); yield* pass(cut, 'loses it to'); P.text = 'reads the pass'; }
      else { c.to = [h.x, h.y]; c.fast = 1; for (let t = 1.1; t > 0 && gap(c, h) > 4.5; t -= yield) c.to = [h.x, h.y]; c.to = null; c.fast = 0; P.hold = c.id; P.text = 'wins the ball'; }
      yield* wait(.3);
      P.text = '';
    }
    /** A sensible team-mate for the man on the ball, given where the play should go and how the team likes to pass. */
    function pickMate(h, aim, safe) {
      const t = sides[h.i].tac, tempo = t.p ?? 2, ideal = clamp((t.s === 'direct' ? 24 : t.s === 'possession' ? 13 : 17) + (tempo - 2) * 2.5, 9, 30), foes = team(1 - h.i), lane = t.w && t.w !== 'mixed' ? EDGE[t.w] : null;
      const all = team(h.i, false).filter(a => a !== h), limit = P.loose ? 101 : line(h.i), on = all.filter(a => fwd(a.i, a.x) <= limit), list = on.length ? on : all;
      /** How many opponents stand in the way of a pass. */
      const blocked = a => foes.reduce((n, q) => { const vx = a.x - h.x, vy = (a.y - h.y) * .68, l = vx * vx + vy * vy || 1, u = clamp(((q.x - h.x) * vx + (q.y - h.y) * .68 * vy) / l, 0, 1); return n + (u > .15 && Math.hypot(h.x + vx * u - q.x, h.y * .68 + vy * u - q.y * .68) < 3 ? 1 : 0); }, 0);
      const score = a => {
        const d = gap(a, h), f = fwd(a.i, a.x), across = over(a.i, a.y), space = Math.min(9, gap(nearest(foes, a) || h, a));
        const old = recent.lastIndexOf(a.id);
        return 40 - Math.abs(f - aim) * .5 - Math.abs(d - ideal) * .7 + space * 1.5 - (d < 7 ? 14 : 0) - (d > 36 ? 9 : 0) - blocked(a) * 5 - (old < 0 ? 0 : [2, 5, 9, 16][old + 4 - recent.length] ?? 0) - (a.pos === 'GK' ? 22 : 0) - (lane === null ? 0 : Math.abs(across - lane) * .16) - (safe ? 0 : f < fwd(h.i, h.x) - 14 ? 8 : 0);
      };
      return weighted(list, a => Math.exp(score(a) / 4));
    }
    function* knock(aim, rest) { const h = act(P.hold); if (!h) return; const m = pickMate(h, aim); if (m) yield* pass(m); const n = act(P.hold), t = time; if (!n) return; const foe = nearest(team(1 - n.i), n), free = !foe || gap(foe, n) > 9; yield* carry(n.x + dir(n.i) * (free ? rnd(5, 13) : rnd(-3, 3)), n.y + (free ? rnd(-3, 3) : foe.y > n.y ? -rnd(3, 7) : rnd(3, 7)), rest); while (time - t < rest) yield; }

    /** A minute without a chance: the ball is kept, moved and sometimes lost. */
    function* quiet() {
      const i = P.first ?? X.on, goal = i ? 100 - X.ball : X.ball, tac = sides[i].tac, start = time, rest = (tac.s === 'direct' ? .9 : tac.s === 'possession' ? .5 : .65) * [.75, .85, 1, 1.05, 1.1][tac.p ?? 2];
      P.first = null; // after a restart the side that took it keeps the ball for a while
      if (act(P.hold)?.i !== i) { if (P.hold !== null && Math.random() < .16) yield* set.throwIn(i); else yield* win(i); }
      do { if (!act(P.hold)) { yield* wait(.1); yield* win(i); } const h = act(P.hold), f = h ? fwd(i, h.x) : 50; yield* knock(clamp(f + clamp(goal - f, -14, 15), 14, 78), rest * rnd(.7, 1.5)); } while (time - start < QUIET - .55);
    }

    // ---------- chances ----------
    const spot = (i, l, d = 0) => put(i, 88 - d, [30, 50, 70][l] + rnd(-5, 5));
    function* attack(e) {
      const i = e.i, s = sides[i], p = who(e.p) || team(i)[0], help = who(e.s), l = e.lane, wing = EDGE[LANES[l]];
      if (e.set === 'pen') return yield* set.penalty(e, p);
      if (e.set === 'free' && e.kind === 'long') return yield* set.direct(e, p);
      if (e.set && help) return yield* (e.set === 'corner' ? set.corner(e, p, help) : set.cross(e, p, help));
      if (e.how === 'press') {
        // They try to play out and are robbed near their own goal.
        const deep = weighted(team(1 - i), a => 101 - fwd(1 - i, a.x));
        if (act(P.hold)?.i !== 1 - i) yield* win(1 - i, deep); else if (act(P.hold) !== deep) yield* pass(deep);
        yield* wait(.25);
        const thief = help || nearest(team(i).filter(a => a !== p), deep) || p;
        yield* win(i, thief);
      } else {
        yield* win(i);
        const n = e.how === 'patient' ? 4 : e.how === 'break' || e.how === 'long' ? 0 : 1 + Math.floor(Math.random() * 2);
        for (let q = 0; q < n; q++) yield* knock(clamp(46 + q * 8, 20, 76), e.how === 'patient' ? .4 : .55);
        if (e.how === 'break') { const h = act(P.hold); if (h) { h.fast = 1; yield* carry(h.x + dir(i) * 16, h.y + (put(i, 0, wing)[1] - h.y) * .3, .8, 'breaks forward'); h.fast = 0; } }
      }
      // The passer takes up his place on the chosen side; the shooter times his run.
      const head = e.kind === 'head', far = e.kind === 'long', end = far ? put(i, 73, clamp(wing, 34, 66)) : head ? put(i, 92, 50 + rnd(-5, 5)) : spot(i, l);
      if (help) {
        const [hx, hy] = head ? put(i, 91, l === 1 ? (Math.random() < .5 ? 9 : 91) : wing) : e.how === 'long' ? [help.x, help.y] : put(i, far ? 80 : 74, clamp(wing + rnd(-6, 6), 10, 90));
        help.to = [hx, hy]; help.fast = 1; p.to = put(i, fwd(i, end[0]) - 9, over(i, end[1]));
        if (P.hold !== help.id) { yield* wait(.3); yield* pass(help); yield* wait(.35); }
        for (let t = 1.3; t > 0 && Math.hypot(help.x - hx, help.y - hy) > 3; t -= yield);
        const box = team(i).filter(a => a !== p && a !== help && /ST|W$|AM/.test(a.pos)).slice(0, 2);
        box.forEach((a, q) => { a.to = put(i, 89, q ? 62 : 38); });
        p.to = end; p.fast = 1; help.to = null; help.fast = 0;
        yield* wait(.18);
        yield* pass(p, head ? 'crosses for' : e.how === 'long' ? 'plays a long ball to' : 'finds', head || e.how === 'long' ? 1 : 0);
        if (!head) { for (let t = .7; t > 0 && Math.hypot(p.x - end[0], p.y - end[1]) > 3; t -= yield); yield* wait(.12); }
        box.forEach(a => { a.to = null; });
      } else {
        if (P.hold !== p.id) yield* pass(p);
        p.fast = 1; yield* carry(end[0], end[1], 1.7, 'takes them on'); 
      }
      p.to = null; p.fast = 0;
      yield* shot(e, p, head ? 'heads' : 'shoots');
    }
    function* shot(e, p, text) {
      const i = e.i, gk = act(e.k) || keeper(1 - i), side = Math.random() < .5 ? -1 : 1, line = v => put(i, v, 50)[0], placed = e.kind === 'long' && e.set;
      P.hold = null; P.next = null; P.shooter = p.id; P.text = text; P.stop = false; P.dead = null; P.calm = true;
      if (e.t === 'goal') {
        const y = 50 + side * rnd(2.5, 5.5);
        gk.to = [line(97.5), 50 + (y - 50) * .35 + side * -1.5];
        yield* fly(line(101.6), y, placed ? .55 : .36, placed ? 2.6 : e.kind === 'long' ? 1.6 : .5);
        yield* celebrate(e, p, gk, side);
        return;
      }
      const FIN = { hold: [96.6, rnd(1, 6), .5], corner: [97.5, rnd(4, 7), 1.2], post: [100, 7, .3], wide: [103, rnd(10, 17), .5], over: [103, rnd(1, 6), 3.4] }, [x, off, high] = FIN[e.fin] || FIN.wide, y = 50 + side * off;
      if (e.fin === 'block') {
        const d = nearest(team(1 - i), { x: p.x + dir(i) * 6, y: p.y }) || gk, bx = p.x + dir(i) * 5, by = p.y + (50 - p.y) * .2;
        d.to = [bx, by]; d.fast = 1;
        yield* fly(bx, by, .24);
        P.text = 'is blocked'; show(e);
        yield* fly(line(102.5), 50 + side * 18, .6, .8);
      } else {
        gk.to = [line(97), e.t === 'save' ? y : 50 + side * 4]; gk.fast = 1;
        yield* fly(line(x), y, placed ? .55 : .4, placed ? Math.max(2.4, high) : high);
        show(e); P.text = { hold: 'is denied!', corner: 'is denied!', post: 'hits the post!', over: 'shoots over' }[e.fin] || 'misses';
        if (e.fin === 'hold') { P.shooter = null; P.text = 'saves!'; P.hold = gk.id; yield* wait(1); }
        else if (e.fin === 'corner') yield* fly(line(102.5), 50 + side * 19, .35, .6);
        else if (e.fin === 'post') { yield* fly(line(90), 50 + side * 16, .4); yield* wait(.5); yield* fly(0, 0, .45, 0, gk); P.shooter = null; P.hold = gk.id; }
        else yield* wait(.8);
      }
      P.shooter = null; P.text = ''; P.calm = false;
      for (const a of actors.values()) { a.to = null; a.fast = 0; }
      P.first = 1 - i;
      if (e.fin === 'corner' || e.fin === 'block') yield* set.cleared(i, act(e.c)); else if (e.fin === 'wide' || e.fin === 'over') yield* set.goalkick(1 - i);
    }
    /** The scorer runs to the corner flag, then everybody walks back and the other side kicks off. */
    function* celebrate(e, p, gk, side) {
      const i = e.i;
      show(e); P.flash = 1; P.scorer = p.id; P.text = 'scores!'; P.flashI = i;
      for (const a of actors.values()) { a.to = null; a.fast = 0; }
      const corner = put(i, 94, side < 0 ? 7 : 93), mates = team(i).filter(a => a !== p).sort((a, b) => gap(a, p) - gap(b, p)).slice(0, 5);
      P.stop = true; p.to = corner; p.fast = 1;
      for (let t = 2.7; t > 0; t -= yield) { mates.forEach((a, q) => { a.to = [p.x - dir(i) * (3 + q % 2 * 3), p.y + (q - 2) * 3]; a.fast = 1; }); P.flash = Math.min(1, t / 1.2); }
      P.flash = 0; P.shooter = null; P.text = ''; P.scorer = null; P.calm = false;
      if (!X.done && !P.left?.some(q => set.BREAKS[q.t])) yield* set.kickoff({ i: 1 - i });
    }
    const BIG = ['goal', 'save', 'miss'], WITH = ['yellow', 'red', 'sub', 'tac'];
    /** One minute of the engine, event by event. Cards, injuries and changes belong to the stoppage they happen in. */
    function* minute(events) {
      if (P.due) { const d = P.due; P.due = null; yield* set.kickoff(d); }
      if (!events.some(e => BIG.includes(e.t) || ['foul', 'off', 'pens'].includes(e.t))) yield* quiet();
      for (let n = 0; n < events.length; n++) {
        const e = events[n], list = [], next = () => events[n + 1];
        if (['foul', 'injury', 'sub'].includes(e.t)) while (next() && (WITH.includes(next().t) || (next().t === 'injury' && next().p === e.v))) list.push(events[++n]);
        if (e.t === 'foul') yield* set.foul(e, list);
        else if (e.t === 'injury' || e.t === 'sub') yield* set.pause(e, list);
        else if (e.t === 'off') yield* set.offside(e);
        else if (e.t === 'pens') { yield* set.shootout(X.penLog); show(e); }
        else if (set.BREAKS[e.t]) yield* set.end(e);
        else if (BIG.includes(e.t)) yield* attack(e);
        else { show(e); if (e.t === 'add') set.note(`+${e.add}`, 'Added time', 3); else if (e.t === 'tac') set.note('NEW PLAN', sides[e.i].c.n); }
      }
    }
    const set = G.SetPieces.create({ P, X, show, actors, sides, act, who, team, keeper, gap, nearest, put, dir, fwd, over, line, wait, fly, pass, carry, win, pickMate, knock, shot, sync });

    // ---------- the outside ----------
    /** About how long a minute takes on the pitch, for the clock. */
    const LASTS = { goal: 13, save: 8, miss: 8, foul: 5, yellow: 1.7, red: 2.5, injury: 3, sub: 2.5, off: 6, pens: 40 };
    /** Play the next minute of the engine on the pitch. */
    P.begin = () => {
      sync();
      const events = X.step(), extra = G.sum(events, e => LASTS[e.t] || 0), open = !events.some(e => BIG.includes(e.t) || ['foul', 'off', 'pens'].includes(e.t));
      P.left = events; script = minute(events); script.next(); begun = time || .001; length = (open ? QUIET : 0) + extra; P.busy = true;
      return events;
    };
    /** Move everything on. Returns true while the minute is still being played. */
    P.tick = dt => {
      for (let left = dt; left > 1e-6; left -= 1 / 40) {
        const d = Math.min(left, 1 / 40);
        time += d; move(d);
        if (script && script.next(d).done) { script = null; P.busy = false; }
      }
      const b = P.ball; P.trail.push([b.x, b.y, b.z]); if (P.trail.length > 14) P.trail.shift();
      P.clock = P.busy ? Math.min(.98, (time - begun) / length) : 1;
      return P.busy;
    };
    /** Drop the running minute, for skipping ahead. The people stay where they are. */
    P.cut = () => {
      script = null;
      Object.assign(P, { busy: false, flash: 0, card: null, shooter: null, next: null, text: '', calm: false, stop: false, dead: null, loose: false, early: null, down: null, flag: null, note: null, first: null });
      P.ref.to = null; P.gone.length = 0;
      for (const a of actors.values()) { a.to = null; a.fast = 0; }
    };
    /** For changes from the bench: in the middle of a minute only the places change, the men themselves follow at its end. */
    P.sync = () => sync(P.busy);
    P.sides = sides;
    /** Which way side i attacks: 1 to the right, -1 to the left. */
    P.way = dir;
    P.line = line;
    /** A new half: everybody in his place, side i to kick off. `change` turns the teams round. */
    P.half = (i, change, title = '', sub = '') => { P.cut(); if (change) flip = !flip; sync(); set.place(i, true); P.hold = null; P.trail.length = 0; P.due = { i, jump: true, title, sub }; };
    sync();
    P.half(0, false);
    return P;
  }
  Object.assign(G, { Play: { create } });
}
