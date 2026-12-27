// Gaffer: goals can be seen again. The last seconds of play are kept, and a goal turns them into a clip.
{
  const G = Gaffer, STEP = 1 / 30, BEFORE = 7, AFTER = 1.3, SLOW = .7, JUMP = 25;
  const $ = id => document.getElementById(id);

  /** Keep where everybody is. `dt` is played time, so a clip looks the same at every speed. */
  function note(L, dt) {
    const r = L.rec ||= { t: 0, last: -1, shots: [], goal: null }, P = L.P, b = P.ball, old = r.shots.at(-1);
    r.t += dt;
    if (r.t - r.last >= STEP) {
      r.last = r.t;
      if (old && Math.hypot(old.b[0] - b.x, old.b[1] - b.y) > JUMP) r.shots = []; // minutes were skipped
      r.shots.push({ t: r.t, b: [b.x, b.y, b.z], hold: P.hold, next: P.next, shooter: P.shooter, ref: { x: P.ref.x, y: P.ref.y }, way: [P.way(0), P.way(1)], a: [...P.actors.values()].map(a => [a, a.x, a.y]) });
      while (r.shots.length && r.shots[0].t < r.t - BEFORE - AFTER - 1) r.shots.shift();
    }
    if (r.goal && r.t >= r.goal.t + AFTER) cut(L);
  }
  function goal(L, e) { if (!L.rec || L.quiet) return; if (L.rec.goal) cut(L); L.rec.goal = { e, t: L.rec.t }; }
  function cut(L) {
    const { e, t } = L.rec.goal, shots = L.rec.shots.filter(s => s.t >= t - BEFORE);
    L.rec.goal = null;
    if (shots.length > 20) (L.clips ||= []).push({ e, shots });
  }

  /** Skipping ahead: a goal of this moment still becomes a clip. */
  const flush = L => { if (L.rec?.goal) cut(L); };

  function play(L, i) {
    const clip = L.clips?.[i];
    if (!clip) return false;
    L.film = { clip, t: clip.shots[0].t, run: L.film ? L.film.run : L.run };
    L.run = false;
    L.cv.scrollIntoView({ block: 'nearest' });
    return true;
  }
  function stop(L) { if (!L.film) return; if (!L.done && !L.half) L.run = L.film.run; L.film = null; }
  /** One frame of the clip, drawn by the same painter as the match. Returns false when it is over. */
  function frame(L, dt) {
    const f = L.film, s = f.clip.shots;
    f.t += dt * SLOW;
    const n = s.findIndex(q => q.t > f.t);
    if (n < 0) { stop(L); return false; }
    const a = s[Math.max(0, n - 1)], b = s[n], k = b.t > a.t ? (f.t - a.t) / (b.t - a.t) : 1, mix = (x, y) => x + (y - x) * k, was = new Map(a.a.map(q => [q[0].id, q]));
    const actors = new Map(b.a.map(([q, x, y]) => { const w = was.get(q.id); return [q.id, { ...q, x: w ? mix(w[1], x) : x, y: w ? mix(w[2], y) : y }]; }));
    G.Pitch.draw(L.cv, { actors, ball: { x: mix(a.b[0], b.b[0]), y: mix(a.b[1], b.b[1]), z: mix(a.b[2], b.b[2]) }, hold: a.hold, next: a.next, shooter: a.shooter, ref: b.ref, way: i => b.way[i], card: null, flash: 0, trail: s.slice(Math.max(0, n - 10), n).map(q => q.b) }, L.kits, L.mine);
    G.Pitch.sign(L.cv, `REPLAY, ${G.Referee.when(f.clip.e)}`);
    return true;
  }
  /** The goals that can be seen again after the match. */
  const list = L => L.clips?.length ? `<p style="margin:12px 0 6px"><b>See the goals again</b></p><div class="btns" style="margin-bottom:14px">${L.clips.map((c, i) => `<button class="btn" data-do="lvagain:${i}">${G.Referee.when(c.e)} ${G.UI.esc(G.Tactics.last(G.player(c.e.p)))}</button>`).join('')}</div>` : '';
  Object.assign(G, { Replay: { note, goal, flush, play, stop, frame, list } });
}
