// Gaffer: drawing the live pitch on a canvas. Every player is his own cartoon head on a disc in the colours of his shirt.
{
  const G = Gaffer, U = G.UI, { last } = G.Tactics, DARK = 55; // a shirt darker than this gets a light ring
  const faces = new Map(), HEAD = 104; // heads are painted once into small pictures, which is far quicker than redrawing vectors
  /** The head as a picture for the canvas; a plain disc is used until it is ready. */
  function face(p, kit) {
    const key = p.i + kit;
    if (!faces.has(key)) {
      const img = new Image(), keep = { cv: null };
      img.onload = () => { const cv = document.createElement('canvas'); cv.width = HEAD; cv.height = Math.round(HEAD * 112 / 120); cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height); keep.cv = cv; };
      img.src = 'data:image/svg+xml,' + encodeURIComponent(G.UI.portrait(p, { c1: kit, c2: kit }, true).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="240" height="224" '));
      faces.set(key, keep);
    }
    return faces.get(key).cv;
  }
  const forget = () => faces.clear();

  let turf = null;
  /** The pitch itself never changes, so it is painted once per size. */
  function lawn(w, h, d, m) {
    if (turf?.w === w && turf.h === h && turf.d === d) return turf.cv;
    const cv = document.createElement('canvas'), c = cv.getContext('2d');
    cv.width = Math.round(w * d); cv.height = Math.round(h * d); c.setTransform(d, 0, 0, d, 0, 0);
    grass(c, w, h, m);
    turf = { w, h, d, cv };
    return cv;
  }
  function grass(c, w, h, m) {
    const W = w - m * 2, H = h - m * 2;
    for (let i = 0; i < 12; i++) { c.fillStyle = i % 2 ? '#2b7a3a' : '#2f8340'; c.fillRect(i * w / 12, 0, w / 12 + 1, h); }
    c.strokeStyle = '#ffffffa8'; c.lineWidth = Math.max(1.5, w / 420);
    c.strokeRect(m, m, W, H);
    c.beginPath(); c.moveTo(w / 2, m); c.lineTo(w / 2, h - m); c.moveTo(w / 2 + H * .14, h / 2); c.arc(w / 2, h / 2, H * .14, 0, 7); c.stroke();
    for (const s of [0, 1]) {
      const x = (v, l) => s ? w - m - W * (v + l) : m + W * v;
      c.strokeRect(x(0, .15), m + H * .2, W * .15, H * .6); c.strokeRect(x(0, .055), m + H * .36, W * .055, H * .28);
      c.fillStyle = '#ffffffc0'; c.beginPath(); c.arc(s ? w - m - W * .11 : m + W * .11, h / 2, 2.5, 0, 7); c.fill();
      c.fillStyle = '#ffffff59'; c.fillRect(s ? w - m : 0, m + H * .43, m, H * .14); c.strokeRect(s ? w - m : 1, m + H * .43, m - 1, H * .14);
    }
  }
  function tag(c, text, x, y, size, bg, ink, w) {
    c.font = `800 ${size}px Barlow,system-ui,sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle';
    const t = c.measureText(text).width + size * .9, X = Math.max(t / 2 + 3, Math.min(w - t / 2 - 3, x));
    c.fillStyle = bg; c.beginPath(); c.roundRect(X - t / 2, y - size * .72, t, size * 1.44, size * .5); c.fill();
    c.fillStyle = ink; c.fillText(text, X, y + .5);
  }
  /** What has just happened, in big words at the top: FREE KICK, OFFSIDE, HALF-TIME. */
  function banner(c, { text: says, sub: more, t }, w, h) {
    const text = Lang.t(says), sub = more && Lang.t(more);
    const big = Math.max(17, Math.round(w / 30)), small = Math.max(12.5, Math.round(w / 58)), pad = big * .8, y = h * .035;
    c.save(); c.globalAlpha = Math.min(1, t * 2.5); c.textAlign = 'center'; c.textBaseline = 'middle';
    const f1 = `700 ${big}px 'Barlow Condensed','Arial Narrow',sans-serif`, f2 = `700 ${small}px Barlow,system-ui,sans-serif`, wide = (f, s) => { c.font = f; return c.measureText(s).width; };
    const W = Math.min(w - 12, Math.max(wide(f1, text), sub ? wide(f2, sub) : 0) + pad * 2), H = big * 1.75 + (sub ? small * 1.6 : 0);
    c.fillStyle = '#11161df0'; c.beginPath(); c.roundRect((w - W) / 2, y, W, H, 12); c.fill();
    c.fillStyle = says === 'RED CARD' ? '#ff9d92' : '#ffc800'; c.font = f1; c.fillText(text, w / 2, y + big * .95, W - pad);
    if (sub) { c.fillStyle = '#fff'; c.font = f2; c.fillText(sub, w / 2, y + big * 1.65 + small * .55, W - pad); }
    c.restore();
  }
  /** The referee: a small man in black with a whistle, never to be taken for a player. */
  function referee(c, x, y, r, card) {
    const s = r * .72;
    c.fillStyle = '#0004'; c.beginPath(); c.ellipse(x, y + s, s * .8, s * .3, 0, 0, 7); c.fill();
    c.fillStyle = '#17171a'; c.strokeStyle = '#fff'; c.lineWidth = 1.5; c.beginPath(); c.roundRect(x - s * .62, y - s * .3, s * 1.24, s * 1.25, s * .4); c.fill(); c.stroke();
    c.fillStyle = '#e7b48c'; c.beginPath(); c.arc(x, y - s * .62, s * .5, 0, 7); c.fill(); c.stroke();
    c.fillStyle = '#ffc800'; c.fillRect(x - s * .5, y + s * .18, s, s * .2);
    if (card) { c.fillStyle = card === 'yellow' ? '#ffd23f' : '#e0352b'; c.strokeStyle = '#11161d'; c.beginPath(); c.roundRect(x + s * .45, y - s * 2.5, s * .95, s * 1.35, 2); c.fill(); c.stroke(); }
  }
  /** The line of the last defender, and the flag of the linesman. */
  function offline(c, { x, up }, X, m, w, h) {
    c.save(); c.strokeStyle = up ? '#ffc800' : '#ffc80066'; c.lineWidth = up ? 3 : 1.5; c.setLineDash([9, 7]); c.beginPath(); c.moveTo(X(x), m); c.lineTo(X(x), h - m); c.stroke(); c.restore();
    if (!up) return;
    const s = Math.max(9, w / 60), fx = X(x), fy = h - m * .4;
    c.strokeStyle = '#fff'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(fx, fy); c.lineTo(fx, fy - s * 2.6); c.stroke();
    c.fillStyle = '#ff7a1a'; c.fillRect(fx, fy - s * 2.6, s * 1.7, s * 1.1); c.fillStyle = '#ffc800'; c.fillRect(fx + s * .85, fy - s * 2.6, s * .85, s * .55); c.fillRect(fx, fy - s * 2.05, s * .85, s * .55);
  }
  /** A line in the corner of the picture. */
  function sign(cv, text) { const w = cv.clientWidth, c = cv.getContext('2d'), size = Math.max(13, Math.round(w / 44)); tag(c, Lang.t(text), size * 5, size * 1.5, size, '#c9302a', '#fff', w); }
  // A goalkeeper never wears a colour that looks like one of the two teams.
  const GLOVES = ['#ffd23f', '#ff8d3a', '#b7f04a', '#d08bff', '#ff8fc0'], rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const far = (a, b) => { const x = rgb(a), y = rgb(b); return Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]); };
  let gloves = { key: '', two: [] };
  function keepers(kits) {
    if (gloves.key !== kits.join()) { const free = GLOVES.filter(g => kits.every(k => far(g, k) > 110)), all = [...free, ...GLOVES]; gloves = { key: kits.join(), two: [all[0], all.find(g => g !== all[0])] }; }
    return gloves.two;
  }
  // The weather over the pitch: how the grass looks, and what falls: [tint, drops, long or round, how fast].
  const SKY = [null, ['#1b3a4a22', 26, 1, 1], ['#14283a4a', 70, 1, 1.5], null, ['#ffffff66', 60, 0, .18], ['#ffb02e1f', 0]], still = matchMedia('(prefers-reduced-motion: reduce)');
  function sky(c, kind, w, h, above) {
    const k = SKY[kind];
    if (!k) return;
    const [tint, n, long, speed] = k, t = still.matches ? 0 : performance.now() / 1000 * speed;
    if (!above) { c.fillStyle = tint; c.fillRect(0, 0, w, h); return; }
    c.save(); c.strokeStyle = '#dcebf566'; c.fillStyle = '#fffffff0'; c.lineWidth = 1; c.beginPath();
    for (let i = 0; i < n; i++) {
      const x = i * .7548777 % 1 * w, y = (i * .5698403 + t * (.8 + i * .618034 % 1 * .5)) % 1 * h;
      if (long) { c.moveTo(x, y); c.lineTo(x - 2, y + h * .035); } else { const s = x + Math.sin(t * 6 + i) * 5; c.moveTo(s + 1.6, y); c.arc(s, y, 1.6, 0, 7); }
    }
    if (long) c.stroke(); else c.fill();
    c.restore();
  }
  /** @param P the moving match  @param kits shirt colours [home, away]  @param mine side of the manager */
  function draw(cv, P, kits, mine) {
    const w = cv.clientWidth, h = cv.clientHeight, d = Math.min(2, devicePixelRatio || 1), c = cv.getContext('2d'), m = Math.max(11, w / 46);
    if (!w || !h) return;
    if (cv.width !== Math.round(w * d) || cv.height !== Math.round(h * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); }
    c.setTransform(d, 0, 0, d, 0, 0);
    c.drawImage(lawn(w, h, d, m), 0, 0, w, h); sky(c, P.sky, w, h);
    const X = v => m + v / 100 * (w - m * 2), Y = v => m + v / 100 * (h - m * 2), r = Math.max(9.5, w / 47), size = Math.max(12, Math.round(w / 56));
    // each goal wears the colour of the team that defends it, so everybody sees which way they play
    if (P.way) for (const i of [0, 1]) { c.globalAlpha = .85; c.fillStyle = kits[i]; c.fillRect(P.way(i) > 0 ? 0 : w - m, m + (h - m * 2) * .43, m, (h - m * 2) * .14); c.globalAlpha = 1; }
    if (P.flag) offline(c, P.flag, X, m, w, h);
    for (const a of P.gone || []) { const x = X(a.x), y = Y(a.y); c.globalAlpha = .7; c.fillStyle = kits[a.i]; c.strokeStyle = '#fff'; c.lineWidth = 2; c.beginPath(); c.arc(x, y, r * .9, 0, 7); c.fill(); c.stroke(); const f = face(a.p, kits[a.i]); if (f) { c.save(); c.clip(); const s = r * 2.1; c.drawImage(f, x - s / 2, y - r, s, s * 112 / 120); c.restore(); } c.globalAlpha = 1; }
    // the path of the ball
    if (P.trail.length > 1 && P.hold === null) for (let i = 1; i < P.trail.length; i++) { const [a, b] = [P.trail[i - 1], P.trail[i]]; c.strokeStyle = `rgba(255,255,255,${i / P.trail.length * .7})`; c.lineWidth = r * .32 * i / P.trail.length + 1; c.beginPath(); c.moveTo(X(a[0]), Y(a[1]) - a[2] * r * .4); c.lineTo(X(b[0]), Y(b[1]) - b[2] * r * .4); c.stroke(); }
    const main = P.hold ?? P.shooter, list = [...P.actors.values()].sort((a, b) => (a.id === main) - (b.id === main) || a.y - b.y);
    for (const a of list) {
      const x = X(a.x), y = Y(a.y), on = a.id === main, R = on ? r * 1.22 : r, kit = a.pos === 'GK' ? keepers(kits)[a.i] : kits[a.i], img = face(a.p, kit);
      c.fillStyle = '#0004'; c.beginPath(); c.ellipse(x, y + R * .95, R * .85, R * .3, 0, 0, 7); c.fill();
      if (on || a.id === P.next) { c.strokeStyle = '#ffc800'; c.lineWidth = on ? 3.5 : 2; c.beginPath(); c.arc(x, y, R + (on ? 4 : 3), 0, 7); c.stroke(); }
      c.fillStyle = kit; c.strokeStyle = a.i !== mine ? '#ffffff' : U.lum(kit) < DARK ? '#aab4bd' : '#11161d'; c.lineWidth = 2; c.beginPath(); c.arc(x, y, R, 0, 7); c.fill();
      if (img) { c.save(); c.beginPath(); c.arc(x, y, R - .5, 0, 7); c.clip(); c.translate(x, y); if (P.down === a.id) c.rotate(Math.PI / 2); const s = R * 2.35; c.drawImage(img, -s / 2, -R * 1.12, s, s * 112 / 120); c.restore(); }
      c.beginPath(); c.arc(x, y, R, 0, 7); c.stroke();
      if (P.card?.id === a.id) { c.fillStyle = P.card.t === 'yellow' ? '#ffd23f' : P.card.t === 'red' ? '#e0352b' : '#fff'; c.strokeStyle = '#11161d'; c.lineWidth = 1.5; c.save(); c.translate(x + R * 1.1, y - R * 1.4); c.rotate(.14); c.beginPath(); c.roundRect(-R * .4, -R * .55, R * .8, R * 1.1, 3); c.fill(); c.stroke(); if (P.card.t === 'injury') { c.fillStyle = '#e0352b'; c.fillRect(-R * .25, -R * .08, R * .5, R * .16); c.fillRect(-R * .08, -R * .25, R * .16, R * .5); } c.restore(); }
    }
    if (P.ref) referee(c, X(P.ref.x), Y(P.ref.y), r, P.card && P.card.t !== 'injury' ? P.card.t : null);
    // the ball, above everybody
    const b = P.ball, bx = X(b.x), by = Y(b.y), br = Math.max(4.2, w / 118) * (1 + b.z * .06);
    if (b.z > .1) { c.fillStyle = '#0004'; c.beginPath(); c.ellipse(bx, by + 2, br, br * .5, 0, 0, 7); c.fill(); }
    c.fillStyle = '#fff'; c.strokeStyle = '#111'; c.lineWidth = 1.8; c.beginPath(); c.arc(bx, by - b.z * r * .4, br, 0, 7); c.fill(); c.stroke();
    sky(c, P.sky, w, h, true);
    // names: who has it, and who it is meant for
    const label = (id, strong) => { const a = P.actors.get(id); if (!a) return; const up = Y(a.y) > h - r * 3.4; tag(c, last(a.p), X(a.x), Y(a.y) + (up ? -1 : 1) * r * (strong ? 2.25 : 2), strong ? size + 1 : size, strong ? '#11161d' : '#11161db0', strong ? '#ffc800' : '#fff', w); };
    if (P.next !== null && P.next !== main) label(P.next, false);
    if (P.card) label(P.card.id, true);
    if (main !== null) label(main, true);
    if (P.note && !(P.flash > 0)) banner(c, P.note, w, h);
    if (P.flash > 0) {
      const own = P.flashI === mine;
      c.globalAlpha = Math.min(1, P.flash * 1.5); c.fillStyle = own ? '#ffc800' : '#11161d'; c.fillRect(0, h * .4, w, h * .2);
      c.fillStyle = own ? '#11161d' : '#fff'; c.font = `700 ${Math.round(h * .11)}px 'Barlow Condensed','Arial Narrow',sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle';
      const who = P.actors.get(P.scorer);
      c.fillText(Lang.t('GOAL!'), w / 2, h * (who ? .47 : .5));
      if (who) { c.font = `700 ${Math.round(h * .042)}px Barlow,system-ui,sans-serif`; c.fillText(who.p.n, w / 2, h * .558); }
      c.globalAlpha = 1;
    }
  }
  /** The player under a finger or the mouse, if any. */
  function at(cv, P, x, y) {
    const w = cv.clientWidth, h = cv.clientHeight, m = Math.max(11, w / 46), near = [...P.actors.values()].map(a => [Math.hypot(m + a.x / 100 * (w - m * 2) - x, m + a.y / 100 * (h - m * 2) - y), a]).sort((a, b) => a[0] - b[0])[0];
    return near && near[0] < Math.max(24, w / 40) ? near[1] : null;
  }
  Object.assign(G, { Pitch: { at, draw, sign, face, forget } });
}
