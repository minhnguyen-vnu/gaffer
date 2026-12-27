// Gaffer: the picture on the front page, a manager on the touchline. Drawn, not a photo.
{
  const TAU = Math.PI * 2, STILL = matchMedia('(prefers-reduced-motion:reduce)').matches, PAUSE = 30;
  let last = 0, drawn = null;
  /** Fills a canvas of w by h at the time t, in seconds. */
  function paint(c, w, h, t) {
    const u = Math.min(w, h * .8), g = h * .56;
    c.fillStyle = '#0f3aa8'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#1746d1'; c.fillRect(0, h * .12, w, h);
    // the stand
    const cols = ['#ffc93c', '#ffffff', '#ff5a4e', '#8fb0ff', '#ffc93c'], step = u / 15;
    for (let r = 0; r < 7; r++) for (let x = -1; x < w / step + 1; x++) {
      const k = (x * 7 + r * 13) % 11, jump = Math.max(0, Math.sin(t * 3 + x * .5 + r)) * step * .16;
      c.fillStyle = cols[(k + 11) % 5]; c.globalAlpha = .4 + r * .08;
      c.beginPath(); c.arc((x + (r % 2) / 2) * step, h * .16 + r * step * .92 - jump, step * .33, 0, TAU); c.fill();
    }
    c.globalAlpha = 1;
    for (const x of [.14, .86]) { c.fillStyle = '#0b2a7a'; c.fillRect(w * x - 3, 0, 6, g); c.fillStyle = '#fff8dc'; for (let i = 0; i < 6; i++) { c.beginPath(); c.arc(w * x + (i % 3 - 1) * u * .045, h * .05 + Math.floor(i / 3) * u * .045, u * .018, 0, TAU); c.fill(); } }
    c.fillStyle = '#14213d'; c.fillRect(0, g - u * .085, w, u * .085);
    c.fillStyle = '#ffc93c'; for (let i = 0; i < 5; i++) c.fillRect(((i * .27 + t * .02) % 1.35 - .2) * w, g - u * .06, w * .13, u * .035);
    for (let i = 0; i < 6; i++) { c.fillStyle = i % 2 ? '#2d9a52' : '#36ab60'; c.beginPath(); c.moveTo(w * (i / 6), g); c.lineTo(w * ((i + 1) / 6), g); c.lineTo(w * (.5 + (i - 2) * .36), h); c.lineTo(w * (.5 + (i - 3) * .36), h); c.fill(); }
    c.strokeStyle = '#ffffffcc'; c.lineWidth = u * .012; c.beginPath(); c.moveTo(0, h * .9); c.lineTo(w, h * .84); c.stroke();
    // tactics board
    c.save(); c.translate(w * .24, h * .6); c.rotate(-.07); const b = u * .36;
    c.fillStyle = '#0a2a1a55'; c.fillRect(-b / 2 + 7, -b * .62 + 9, b, b * 1.3);
    c.fillStyle = '#fff'; c.fillRect(-b / 2, -b * .65, b, b * 1.3); c.fillStyle = '#2d9a52'; c.fillRect(-b * .43, -b * .57, b * .86, b * 1.14);
    c.strokeStyle = '#ffffffb0'; c.lineWidth = 2; c.strokeRect(-b * .38, -b * .52, b * .76, b * 1.04); c.beginPath(); c.moveTo(-b * .38, 0); c.lineTo(b * .38, 0); c.arc(0, 0, b * .12, 0, TAU); c.stroke();
    [[0, .44], [-.27, .27], [-.09, .3], [.1, .3], [.28, .27], [0, .13], [-.17, 0], [.17, 0], [-.26, -.24], [.26, -.24], [0, -.32]].forEach(([x, y], i) => { const m = Math.sin(t * 1.2 + i) * b * .012; c.fillStyle = i ? '#ff5a4e' : '#ffc93c'; c.beginPath(); c.arc(x * b + m, y * b - m, b * .042, 0, TAU); c.fill(); });
    c.strokeStyle = '#ffc93c'; c.lineWidth = b * .025; c.lineCap = 'round'; c.beginPath(); c.moveTo(-b * .17, -b * .06); c.quadraticCurveTo(-b * .1, -b * .3, b * .04, -b * .42); c.stroke(); c.beginPath(); c.moveTo(-b * .04, -b * .4); c.lineTo(b * .04, -b * .42); c.lineTo(b * .04, -b * .33); c.stroke();
    c.restore();
    // the gaffer
    c.save(); c.translate(w * .66, h * .98); const k = u / 300; c.scale(k, k); const sway = Math.sin(t * 1.5) * 2;
    c.fillStyle = '#0a2a1a55'; c.beginPath(); c.ellipse(4, 2, 78, 13, 0, 0, TAU); c.fill();
    c.fillStyle = '#1b2440'; c.fillRect(-36, -92, 30, 88); c.fillRect(6, -92, 30, 88); c.fillStyle = '#111'; c.beginPath(); c.roundRect(-46, -14, 42, 15, 7); c.roundRect(4, -14, 42, 15, 7); c.fill();
    c.translate(sway, 0);
    c.fillStyle = '#26345c'; c.beginPath(); c.moveTo(-58, -206); c.quadraticCurveTo(0, -236, 58, -206); c.lineTo(54, -52); c.lineTo(-54, -52); c.fill();
    c.fillStyle = '#1b2747'; c.beginPath(); c.moveTo(10, -222); c.quadraticCurveTo(40, -218, 58, -206); c.lineTo(54, -52); c.lineTo(20, -52); c.fill();
    c.fillStyle = '#fff'; c.beginPath(); c.moveTo(-17, -222); c.lineTo(17, -222); c.lineTo(0, -160); c.fill(); c.fillStyle = '#ff5a4e'; c.beginPath(); c.moveTo(-5, -216); c.lineTo(5, -216); c.lineTo(8, -172); c.lineTo(0, -160); c.lineTo(-8, -172); c.fill();
    c.strokeStyle = '#26345c'; c.lineWidth = 27; c.lineCap = c.lineJoin = 'round';
    const p = Math.sin(t * 2.2) * 9; c.beginPath(); c.moveTo(-48, -190); c.lineTo(-84, -218 + p * .4); c.lineTo(-116, -262 + p); c.stroke();
    c.fillStyle = '#e2b08c'; c.beginPath(); c.arc(-121, -274 + p, 14, 0, TAU); c.fill(); c.strokeStyle = '#e2b08c'; c.lineWidth = 9; c.beginPath(); c.moveTo(-124, -280 + p); c.lineTo(-137, -302 + p); c.stroke();
    c.strokeStyle = '#1b2747'; c.lineWidth = 27; c.beginPath(); c.moveTo(48, -190); c.lineTo(66, -138); c.lineTo(26, -114); c.stroke(); c.fillStyle = '#e2b08c'; c.beginPath(); c.arc(17, -112, 13, 0, TAU); c.fill();
    c.fillStyle = '#ffc93c'; c.beginPath(); c.moveTo(-34, -226); c.quadraticCurveTo(0, -206, 34, -226); c.lineTo(32, -208); c.quadraticCurveTo(0, -190, -32, -208); c.fill(); c.fillRect(16, -212, 17, 52); c.fillStyle = '#ff5a4e'; for (let i = 0; i < 3; i++) c.fillRect(16, -204 + i * 17, 17, 7);
    c.fillStyle = '#e2b08c'; c.fillRect(-13, -240, 26, 24); c.beginPath(); c.ellipse(0, -266, 31, 36, 0, 0, TAU); c.fill();
    c.fillStyle = '#c9956f'; c.beginPath(); c.ellipse(31, -263, 7, 10, 0, 0, TAU); c.fill();
    c.fillStyle = '#cfd3dd'; c.beginPath(); c.moveTo(-32, -270); c.quadraticCurveTo(-38, -312, 4, -308); c.quadraticCurveTo(42, -306, 32, -264); c.quadraticCurveTo(26, -290, 4, -290); c.quadraticCurveTo(-20, -292, -32, -270); c.fill();
    c.fillStyle = '#14213d'; for (const x of [-18, 6]) { c.beginPath(); c.arc(x, -266, 3.8, 0, TAU); c.fill(); }
    c.strokeStyle = '#8b8f9b'; c.lineWidth = 5; c.beginPath(); c.moveTo(-27, -279); c.lineTo(-12, -275); c.moveTo(0, -275); c.lineTo(15, -279); c.stroke();
    c.fillStyle = '#7a2b22'; c.beginPath(); c.ellipse(-7, -244, 10, 6 + Math.abs(Math.sin(t * 6)) * 4, 0, 0, TAU); c.fill();
    c.restore();
    // the ball
    const bx = w * .4, by = h * .93 - Math.abs(Math.sin(t * 2.4)) * h * .05, r = u * .05;
    c.fillStyle = '#0a2a1a55'; c.beginPath(); c.ellipse(bx, h * .95, r, r * .3, 0, 0, TAU); c.fill(); c.fillStyle = '#fff'; c.strokeStyle = '#14213d'; c.lineWidth = 2.5; c.beginPath(); c.arc(bx, by, r, 0, TAU); c.fill(); c.stroke();
    c.fillStyle = '#14213d'; c.save(); c.translate(bx, by); c.rotate(t); c.beginPath(); for (let i = 0; i < 5; i++) c.lineTo(Math.cos(i / 5 * TAU) * r * .38, Math.sin(i / 5 * TAU) * r * .38); c.fill(); for (let i = 0; i < 5; i++) { c.beginPath(); c.arc(Math.cos(i / 5 * TAU + .63) * r * .82, Math.sin(i / 5 * TAU + .63) * r * .82, r * .17, 0, TAU); c.fill(); } c.restore();
  }

  /** Called for every frame of the page: moves the picture while one is on the page. */
  function frame(now) {
    const cv = document.getElementById('gf-art');
    if (!cv || !cv.clientWidth || (STILL && cv === drawn && cv.dataset.w === String(cv.clientWidth)) || now - last < PAUSE) return;
    last = now; drawn = cv;
    const w = cv.clientWidth, h = cv.clientHeight, dpr = Math.min(2, devicePixelRatio || 1);
    cv.dataset.w = w;
    if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
    const c = cv.getContext('2d');
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    paint(c, w, h, STILL ? 2 : now / 1000);
  }
  Object.assign(Gaffer, { Poster: { frame, canvas: '<canvas id="gf-art" class="art" aria-hidden="true"></canvas>' } });
}
