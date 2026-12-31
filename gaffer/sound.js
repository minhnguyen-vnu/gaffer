// Gaffer: sound. Whistles, the crowd and small signals, all made in the browser. No sound files.
{
  const G = Gaffer, KEY = 'arcade.sound', VOLUME = .5, QUIET = .0001;
  let ac = null, master = null, echo = null, noise = null;
  let on = true;
  try { on = localStorage.getItem(KEY) !== 'false'; } catch { /* no storage: sound is on */ }

  /** Browsers allow sound only after a tap or a key, so everything is built then. */
  function open() {
    if (ac) { if (ac.state === 'suspended') ac.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ac = new AC();
    master = ac.createGain();
    master.gain.value = on ? VOLUME : 0;
    master.connect(ac.createDynamicsCompressor()).connect(ac.destination);
    echo = ac.createDelay(1);
    echo.delayTime.value = .33;
    const back = ac.createGain(), wet = ac.createGain();
    back.gain.value = .38; wet.gain.value = .35;
    echo.connect(back).connect(echo);
    echo.connect(wet).connect(master);
    noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
    const d = noise.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  function tone({ f = 440, to = f, t = .15, type = 'sine', v = .2, at = 0, attack = .005, wet = false }) {
    if (!ac || !on) return;
    const s = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f, s);
    if (to !== f) o.frequency.exponentialRampToValueAtTime(Math.max(20, to), s + t);
    g.gain.setValueAtTime(QUIET, s);
    g.gain.exponentialRampToValueAtTime(v, s + attack);
    g.gain.exponentialRampToValueAtTime(QUIET, s + t);
    o.connect(g).connect(master);
    if (wet) g.connect(echo);
    o.start(s); o.stop(s + t + .02);
  }
  /** The crowd: filtered noise that rises or falls. */
  function crowd({ t = .2, v = .2, f = 1200, to = f, q = .8, at = 0 }) {
    if (!ac || !on) return;
    const s = ac.currentTime + at, n = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain();
    n.buffer = noise; n.loop = true;
    b.type = 'bandpass'; b.Q.value = q;
    b.frequency.setValueAtTime(f, s);
    b.frequency.exponentialRampToValueAtTime(Math.max(30, to), s + t);
    g.gain.setValueAtTime(v, s);
    g.gain.exponentialRampToValueAtTime(QUIET, s + t);
    n.connect(b).connect(g).connect(master);
    n.start(s, Math.random()); n.stop(s + t + .02);
  }
  /** A note of the piano, by its number: 60 is the middle C. */
  const note = (n, o = {}) => tone({ f: 440 * 2 ** ((n - 69) / 12), ...o });
  function set(v) {
    on = v;
    try { localStorage.setItem(KEY, String(v)); } catch { /* the choice lasts until the page closes */ }
    if (master) master.gain.value = on ? VOLUME : 0;
    G.Prefs?.chosen('sound', v);
  }
  for (const e of ['pointerdown', 'keydown']) addEventListener(e, open, true);
  Object.assign(G, { Sound: { tone, crowd, note, set, get on() { return on; } } });
}
