// Gaffer: everything that starts with the ball standing still. Kick-off, fouls and cards, free kicks, offside, corners, goal kicks, throw-ins, penalties.
// Like play.js these are generators: one step is one frame, and `yield` waits for the next one.
{
  const G = Gaffer, { clamp, rnd } = G, { last } = G.Tactics;
  const APART = 10;            // how far the other side stays from a free kick

  /** @param K what the moving match lends: the picture P, the players and the building blocks */
  function create(K) {
    const { P, X, show, actors, sides, act, who, team, keeper, gap, nearest, put, dir, fwd, over, line, wait, fly, pass, carry, win, pickMate, knock, shot, sync } = K;
    const men = () => [...actors.values()], there = (a, d = 2) => !a.to || Math.hypot(a.to[0] - a.x, a.to[1] - a.y) < d;
    function* until(ok, max) { for (let t = max; t > 0 && !ok(); t -= yield); }
    const note = (text, sub = '', t = 2.4) => { P.note = { text, sub, t }; };
    const whistle = n => P.onWhistle?.(n);
    const club = i => sides[i].c.n;

    /** The ball is dead and belongs to side i. */
    function halt(i, blow = 1) { P.stop = true; P.dead = { i }; P.hold = P.next = P.shooter = null; P.from = null; P.text = ''; if (blow) whistle(blow); }
    /** The ball is in play again. */
    function go() { P.stop = P.calm = P.loose = false; P.dead = P.down = P.card = P.flag = P.early = null; P.ref.to = null; for (const a of men()) { a.to = null; a.fast = 0; } }

    // ---------- kick-off ----------
    /** Where a player stands when side i kicks off: everybody in his own half, the others outside the circle. */
    function stand(a, i, k, m) {
      if (a === k) return put(i, 48.8, 50);
      if (a === m) return put(i, 45, 59);
      if (a.pos === 'GK') return put(a.i, 4, 50);
      const f = Math.min(46, a.sy * .5 + 3);
      return put(a.i, Math.abs(a.sx - 50) < 18 ? Math.min(f, a.i === i ? 42 : 38) : f, a.sx);
    }
    /** Send everybody to his place, or put him there at once. Returns the two men at the ball. */
    function place(i, jump) {
      const [k, m] = [...team(i)].sort((a, b) => b.sy - a.sy);
      for (const a of men()) { a.to = stand(a, i, k, m); a.fast = 1; if (jump) { [a.x, a.y] = a.to; a.vx = a.vy = 0; } }
      if (jump) { P.gone.length = 0; Object.assign(P.ball, { x: 50, y: 50, z: 0 }); Object.assign(P.ref, { x: 50, y: 32, to: null }); }
      return [k, m];
    }
    function* kickoff({ i, jump, title, sub }) {
      halt(i, 0);
      const [k, m] = place(i, jump);
      P.ref.to = [50, 32];
      if (title) note(title, sub, 3);
      if (jump) yield* wait(title ? 1.5 : .8); else { yield* fly(50, 50, 1); yield* until(() => men().every(a => there(a, 3)), 4.5); yield* wait(.3); }
      whistle(1);
      go();
      if (k) { P.hold = k.id; yield* wait(.2); if (m) yield* pass(m, 'kicks off to'); }
      P.first = i;
    }

    // ---------- fouls ----------
    /** The nearest man takes a free kick quickly. */
    function* restart(i, [x, y], word = 'takes the free kick to') {
      const c = nearest(team(i).filter(a => a.id !== P.down), { x, y }) || team(i)[0];
      c.to = [x - dir(i) * 2, y]; c.fast = 1; P.down = null;
      // the others keep their distance, on their own side of the ball where they can
      const foes = team(1 - i, false), far = a => gap(a, { x, y });
      for (const a of foes) {
        const d = far(a); a.to = null;
        if (d < APART + 1) { const ux = d > .5 ? (a.x - x) / d : dir(i), uy = d > .5 ? (a.y - y) / d : 0, k = APART + 2; a.to = [clamp(x + ux * k, 3, 97), clamp(y + uy * k, 3, 97)]; if (far({ x: a.to[0], y: a.to[1] }) < APART - 1) a.to = [clamp(x + dir(i) * k, 3, 97), a.y]; }
      }
      if (gap(P.ball, { x, y }) > 1.5) yield* fly(x, y, .5);
      yield* until(() => there(c) && foes.every(a => far(a) > APART - 1.5), 3.2);
      yield* wait(.2);
      go();
      P.hold = c.id;
      const mate = pickMate(c, clamp(fwd(i, x) + 8, 20, 74));
      if (mate) yield* pass(mate, word);
      P.first = i;
    }
    /** What belongs to a stoppage: cards, a man who cannot go on, and who comes on for him. */
    function* aftermath(list) {
      for (const e of list) {
        const a = act(e.p);
        if (e.t === 'yellow' || e.t === 'red') {
          if (a) { P.ref.to = [a.x - 4, a.y - 5]; yield* until(() => Math.hypot(P.ref.x - a.x, P.ref.y - a.y) < 10, 1.2); P.card = { id: a.id, t: e.t }; }
          show(e); note(e.t === 'red' ? 'RED CARD' : 'YELLOW CARD', a ? last(a.p) : '');
          yield* wait(1.6);
          P.card = null;
          if (e.t === 'red') { sync(); yield* wait(.8); } // he walks off before play goes on
        } else if (e.t === 'injury') {
          if (a) { P.down = a.id; P.card = { id: a.id, t: 'injury' }; }
          show(e); note('INJURY', a ? last(a.p) : '');
          yield* wait(1.7);
          P.card = P.down = null; sync();
        } else { show(e); sync(); if (e.t === 'sub') { note('SUBSTITUTION', e.text); yield* wait(1); } }
      }
    }
    /** Somebody is brought down. The game stops, and the other side gets the ball where it happened. */
    function* foul(e, list) {
      const i = e.i, o = 1 - i, v = who(e.v) || team(o)[0];
      yield* win(o);
      const p = act(e.p) || nearest(team(i), v), wide = Math.random() < .5;
      const end = e.set === 'pen' ? put(o, 88, 50 + rnd(-13, 13)) : e.set === 'shot' ? put(o, rnd(71, 77), rnd(34, 66)) : e.through ? put(o, rnd(70, 77), rnd(32, 68)) : e.set === 'cross' ? put(o, rnd(72, 82), wide ? rnd(8, 15) : rnd(85, 92)) : null;
      if (end) v.to = put(o, fwd(o, end[0]) - 12, over(o, end[1]));
      if (P.hold !== v.id) yield* pass(v);
      const f = fwd(o, v.x), boxed = f > 80 && Math.abs(v.y - 50) < 34;
      const apart = gap(p, v), meet = apart > 12 && !boxed ? [clamp(v.x + (p.x - v.x) * .45, 8, 92), clamp(v.y + (p.y - v.y) * .45, 7, 93)] : null; // two men far apart run at each other
      v.to = end || meet || (boxed ? put(o, 76, over(o, v.y)) : [clamp(v.x + dir(o) * rnd(3, 9), 8, 92), clamp(v.y + rnd(-4, 4), 7, 93)]);
      v.fast = end ? 1 : 0; p.fast = 1;
      yield* until(() => { p.to = [v.x, v.y]; return gap(p, v) < 5 && (!end || there(v, 2.5)); }, 2.8);
      v.to = [v.x, v.y]; v.fast = 0;
      yield* until(() => { p.to = [v.x, v.y]; return gap(p, v) < 5; }, 1.2);
      // contact
      const spot = e.set === 'pen' ? put(o, 89, 50) : [v.x + dir(o) * 2, v.y + 1];
      P.spot = spot;
      halt(o);
      Object.assign(P.ball, { x: v.x + dir(o) * 2, y: v.y + 1, z: 0 });
      P.down = v.id; v.to = [v.x, v.y]; p.fast = 0; p.to = [p.x - dir(o) * 2, p.y + (p.y > 50 ? -3 : 3)]; P.ref.to = [v.x - 6, v.y - 7];
      show(e); note(e.set === 'pen' ? 'PENALTY' : 'FREE KICK', `${last(p.p)} fouls ${last(v.p)}`);
      yield* wait(e.set === 'free' && !list.length ? .7 : 1);
      yield* aftermath(list);
      if (e.set === 'free') yield* restart(o, spot); // otherwise a shot, a cross or a penalty follows
    }
    /** A stoppage without a foul: an injury, or a change of players. */
    function* pause(e, list) {
      const i = act(P.hold)?.i ?? (e.i >= 0 ? e.i : 0), h = act(P.hold), at = h ? [h.x, h.y] : [clamp(P.ball.x, 6, 94), clamp(P.ball.y, 5, 95)];
      halt(i);
      yield* aftermath([e, ...list]);
      yield* restart(i, at, 'plays on to');
    }

    /** The wall, the run-up, the shot. */
    function* direct(e, p) {
      const i = e.i, [sx, sy] = P.spot, f = fwd(i, sx), y = over(i, sy), dx = 100 - f, dy = 50 - y, n = Math.hypot(dx, dy * .68) || 1, foes = team(1 - i), side = y > 50 ? 1 : -1;
      const wall = [...foes].sort((a, b) => gap(a, { x: sx, y: sy }) - gap(b, { x: sx, y: sy })).slice(0, 4), gk = keeper(1 - i);
      note('FREE KICK', `${last(p.p)} will shoot`); P.down = null; P.shooter = p.id;
      wall.forEach((a, q) => { const w = (q - 1.5) * 4.3; a.to = put(i, f + dx * (APART + 1) / n - dy * .68 * w / n, y + dy * (APART + 1) / n + dx * w / n / .68); a.fast = 1; });
      // four more mark in the box, the others wait upfield for a counter-attack
      foes.filter(a => !wall.includes(a)).sort((a, b) => fwd(i, b.x) - fwd(i, a.x)).forEach((a, q) => { a.to = q < 4 ? put(i, 88 - q % 2 * 2, 30 + q * 13) : put(i, 54, 30 + (q - 4) * 40); });
      team(i).filter(a => a !== p && !/B$|DM/.test(a.pos)).slice(0, 4).forEach((a, q) => { a.to = put(i, 85, 30 + q * 13); });
      gk.to = put(i, 98, 50 - side * 2.5);
      p.to = put(i, f - 7, y - side * 3); p.fast = 1;
      yield* fly(sx, sy, .4);
      yield* until(() => there(p) && wall.every(a => there(a, 2.5)) && foes.every(a => there(a, 6) && gap(a, { x: sx, y: sy }) > APART - 1.5), 5);
      yield* wait(.6);
      whistle(1);
      p.to = put(i, f - 1, y); yield* until(() => there(p, 1.6), .7);
      yield* shot(e, p, 'shoots over the wall');
    }
    /** Everybody in the box, and the ball from the side: a corner or a wide free kick. */
    function* box(i, help, [x, y], p) {
      const foes = team(1 - i), corner = P.loose, up = team(i).filter(a => a !== p && a !== help && !/^[LR]B$|DM/.test(a.pos)).slice(0, 4), deep = corner ? 87 : 83;
      help.to = [x, y]; help.fast = 1; P.next = help.id; P.from = null;
      if (p) { p.to = put(i, deep - 3, 50 + rnd(-8, 8)); p.fast = 1; }
      up.forEach((a, n) => { a.to = put(i, deep + (corner ? n % 2 * 5 : 0), 32 + n * 11); a.fast = 1; });
      [...foes].sort((a, b) => fwd(1 - i, a.x) - fwd(1 - i, b.x)).slice(0, 7).forEach((a, n) => { a.to = put(i, corner ? 93 - n % 3 * 3.5 : 86.5, 27 + n * 7.5); a.fast = 1; });
      keeper(1 - i).to = put(i, 98, 50);
      yield* fly(x, y, .5);
      yield* until(() => there(help) && men().every(a => there(a, 7)), 2.6);
      yield* wait(.3);
      P.next = null; P.hold = help.id; help.fast = 0;
      yield* wait(.3);
    }
    /** A wide free kick is crossed for the man the engine chose. */
    function* cross(e, p, help) {
      P.text = 'takes the free kick'; P.down = null; note('FREE KICK', `${last(help.p)} will cross it`);
      yield* box(e.i, help, P.spot, p);
      yield* header(e, p, help);
    }
    function* header(e, p) {
      P.stop = false; P.dead = null; P.calm = true;
      p.to = put(e.i, 92, 50 + rnd(-5, 5)); p.fast = 1;
      yield* pass(p, 'crosses for', 1);
      for (const a of men()) if (a !== p) { a.to = null; a.fast = 0; }
      p.to = null; p.fast = 0; P.calm = P.loose = false;
      yield* shot(e, p, 'heads');
    }
    const flag = i => put(i, 99.2, Math.random() < .5 ? 1 : 99);
    /** A corner the engine scores from, or nearly. The cross that goes behind comes first. */
    function* corner(e, p, help) {
      const i = e.i;
      yield* win(i);
      if (fwd(i, act(P.hold)?.x ?? 50) < 66) yield* knock(76, .5);
      const h = act(P.hold), at = flag(i);
      if (h) { P.hold = null; P.shooter = h.id; P.text = 'wins a corner'; }
      yield* fly(put(i, 102, 0)[0], at[1] > 50 ? 80 : 20, .55);
      halt(i, 0); P.loose = true; note('CORNER', club(i)); P.text = 'takes the corner';
      yield* box(i, help, at, p);
      yield* header(e, p);
    }
    /** A corner that comes to nothing: a defender heads it away. */
    function* cleared(i, c) {
      halt(i, 0); P.loose = true; note('CORNER', club(i));
      const help = c || team(i)[0], at = flag(i);
      P.text = 'takes the corner';
      yield* box(i, help, at, null);
      const d = nearest(team(1 - i), { x: put(i, 91, 50)[0], y: 50 });
      P.stop = false; P.dead = null; P.calm = true;
      if (d) { d.to = put(i, 91, 50); yield* pass(d, 'crosses, but it is cleared by', 1); }
      go();
      const mate = d && nearest(team(1 - i).filter(a => a !== d && fwd(1 - i, a.x) > 20), d);
      if (mate) yield* pass(mate, 'heads it to');
      P.first = 1 - i;
    }
    /** The ball went over the goal line, last touched by the attack. */
    function* goalkick(i) {
      const g = keeper(i), at = put(i, 5.5, 50 + rnd(-7, 7));
      halt(i, 0);
      g.to = [at[0] - dir(i) * 2, at[1]]; g.fast = 1;
      yield* fly(at[0], at[1], .7);
      yield* until(() => there(g), 1.6);
      yield* wait(.45);
      go(); P.hold = g.id; P.loose = true;
      const mate = pickMate(g, sides[i].tac.s === 'direct' ? 55 : 26);
      if (mate) yield* pass(mate, 'takes the goal kick to');
      P.loose = false; P.first = i;
    }
    /** The ball goes over the side line and the other side throws it in. */
    function* throwIn(i) {
      const h = act(P.hold);
      if (!h) return;
      const top = h.y < 50, x = clamp(h.x + dir(h.i) * rnd(2, 9), 6, 94);
      P.hold = null; P.text = '';
      yield* fly(x, top ? -1.5 : 101.5, .45);
      const c = nearest(team(i).filter(a => /B$|W$|M$/.test(a.pos)), { x, y: top ? 0 : 100 }) || nearest(team(i), { x, y: 50 });
      halt(i, 0); P.next = c.id; c.to = [x, top ? .5 : 99.5]; c.fast = 1;
      yield* until(() => there(c, 1.6), 2);
      go(); c.to = [x, top ? .5 : 99.5]; P.hold = c.id; P.loose = true; P.text = 'takes the throw-in';
      yield* wait(.45);
      const m = nearest(team(i).filter(a => a !== c), c);
      c.to = null;
      if (m) yield* pass(m, 'throws it to');
      P.loose = false;
    }

    // ---------- offside ----------
    /** The defenders step up together and leave him behind them. */
    function* trap(i, p) {
      p.to = [p.x, p.y];
      yield* until(() => {
        for (const a of team(1 - i)) if (fwd(i, a.x) > fwd(i, p.x) - 4) { a.to = put(i, fwd(i, p.x) - 5, over(i, a.y)); a.fast = 1; }
        return fwd(i, p.x) > line(i) + 2.5;
      }, 2.5);
    }
    /** The runner is behind the last defender when the ball is played. The flag goes up, and a line shows where he should have been. */
    function* offside(e) {
      const i = e.i, p = who(e.p) || team(i)[0];
      yield* win(i);
      if (fwd(i, act(P.hold)?.x ?? 50) < 44) yield* knock(58, .4);
      const s = act(e.s) && act(e.s) !== p ? act(e.s) : nearest(team(i).filter(a => a !== p), P.ball);
      if (!s) return;
      if (P.hold !== s.id) yield* pass(s);
      if (fwd(i, s.x) > 78) yield* carry(...put(i, 70, over(i, s.y)), 1.4, 'turns back'); // too close to the goal line for anybody to be past him
      P.early = p.id; p.fast = 1; s.to = [s.x, s.y];
      yield* until(() => { const l = line(i); p.to = put(i, Math.min(97, l + 7), clamp(over(i, p.y), 30, 70)); return fwd(i, p.x) > l + 2.5; }, 3);
      if (fwd(i, p.x) < line(i) + 2.5) yield* trap(i, p);
      const at = [p.x, p.y], x = put(i, line(i), 0)[0];
      P.flag = { x, up: false };
      for (const a of team(1 - i)) a.to = [a.x, a.y]; // the defenders stop and appeal
      p.to = [p.x + dir(i) * 1.5, p.y];
      s.to = null;
      yield* pass(p, 'finds');
      if (e.goal) {
        const y = 50 + (Math.random() < .5 ? -4 : 4);
        p.to = put(i, 90, over(i, 46)); yield* wait(.5);
        P.hold = null; P.shooter = p.id; P.text = 'shoots';
        yield* fly(put(i, 101.6, 0)[0], y, .36, .5);
        yield* wait(.25);
      }
      halt(1 - i); P.shooter = p.id; P.flag = { x, up: true }; p.to = [p.x, p.y]; P.text = 'is offside';
      show(e); note(e.goal ? 'NO GOAL: OFFSIDE' : 'OFFSIDE', `${last(p.p)} was past the last defender`, e.goal ? 3.2 : 2.6);
      yield* wait(e.goal ? 2.8 : 1.9);
      P.shooter = null; P.text = ''; p.to = null; p.fast = 0;
      yield* restart(1 - i, at);
    }

    // ---------- penalties ----------
    function* penalty(e, p) {
      const i = e.i, gk = act(e.k) || keeper(1 - i), [sx, sy] = put(i, 89, 50);
      P.down = null; P.shooter = p.id; P.text = 'takes the penalty';
      for (const a of men()) if (a !== p && a !== gk) { a.to = a.pos === 'GK' ? null : put(i, 74 - a.seed % 4 * 2.5, clamp(over(i, a.y), 14, 86)); a.fast = 1; }
      gk.to = put(i, 99, 50); gk.fast = 1; p.to = put(i, 80, 46); p.fast = 1; P.ref.to = put(i, 84, 24);
      yield* fly(sx, sy, .5);
      yield* until(() => there(gk) && there(p) && men().every(a => a === p || a === gk || a.pos === 'GK' || fwd(i, a.x) < 84), 3.6);
      yield* wait(.8);
      whistle(1);
      p.to = put(i, 87.6, 49.5); yield* until(() => there(p, 1.4), .8);
      yield* shot(e, p, 'shoots');
    }
    /** The penalty shoot-out, kick by kick, as the engine decided it. All kicks go to the same goal. */
    function* shootout(log) {
      P.pens = [[], []]; halt(0, 0); P.dead = null; note('PENALTIES', 'Five each, then sudden death', 3);
      for (const [i, ok, taker, gkId] of log) {
        const p = act(taker) || team(i)[0], gk = act(gkId) || keeper(1 - i);
        men().filter(a => a !== p && a !== gk).forEach((a, n) => { a.to = a.pos === 'GK' ? [96, 24] : [52 + n % 5 * 2.6, (a.i ? 58 : 30) + Math.floor(n / 5) * 5]; });
        gk.to = [98, 50]; gk.fast = 1; p.to = [81, 47]; p.fast = 1; P.shooter = p.id; P.text = 'steps up'; P.ref.to = [84, 26];
        yield* fly(89, 50, .5);
        yield* until(() => there(p) && there(gk), 2.4);
        yield* wait(.55);
        p.to = [88, 50]; yield* wait(.4);
        const s = Math.random() < .5 ? -1 : 1, y = 50 + s * (ok ? rnd(3, 5.5) : Math.random() < .5 ? 3 : 9), hit = !ok && Math.abs(y - 50) < 6;
        gk.to = [97.5, hit ? y : 50 - s * 4]; P.text = 'shoots';
        yield* fly(hit ? 97 : 101.8, y, .34, .4);
        P.pens[i].push(ok); P.text = ok ? 'scores' : hit ? 'is denied!' : 'misses!';
        P.onKick?.(i, ok);
        yield* wait(.9);
        gk.fast = 0; p.fast = 0;
      }
      P.shooter = null; P.text = '';
      yield* wait(.4);
    }

    const BREAKS = { ht: ['HALF-TIME', 2], et: ['EXTRA TIME', 2], eh: ['CHANGE OF ENDS', 1], pk: ['PENALTIES', 2], ft: ['FULL-TIME', 0] };
    /** The whistle that ends a half. */
    function* end(e) {
      const [text, n] = BREAKS[e.t];
      halt(0, n); P.dead = null; note(text);
      show(e);
      yield* wait(e.t === 'ft' ? .9 : 1.3);
    }
    return { kickoff, place, foul, pause, direct, cross, corner, cleared, goalkick, throwIn, offside, penalty, shootout, end, note, BREAKS };
  }
  Object.assign(G, { SetPieces: { create } });
}
