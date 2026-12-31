// Gaffer: the start. Fetches the players, opens the front page and keeps the pictures moving.
{
  const G = Gaffer, box = document.getElementById('app'), LONGEST = .05; // seconds a single frame may cover
  function load() {
    if (window.GafferData) return Promise.resolve();
    return new Promise((ok, fail) => {
      const s = document.createElement('script');
      s.src = document.querySelector('link[href^="gaffer/data.js"]')?.getAttribute('href') || 'gaffer/data.js'; // our server adds the version there
      s.onload = ok;
      s.onerror = () => { s.remove(); fail(new Error('gaffer/data.js did not load')); };
      document.head.append(s);
    });
  }
  function failed(title, text, again) {
    box.innerHTML = `<div class="wait"><h1>${title}</h1><p>${text}</p>${again ? '<button type="button">Try again</button>' : ''}</div>`;
    box.querySelector('button')?.addEventListener('click', again);
  }
  async function start() {
    box.innerHTML = '<div class="wait"><p>Opening the dressing room</p></div>';
    try { await load(); } catch (e) { console.error(e); return failed('That did not load', 'Gaffer could not fetch one of its files.', start); }
    box.innerHTML = '';
    try { G.UI.mount(box); } catch (e) { console.error('Could not start', e); return failed('That did not start', 'Gaffer could not start in this browser.'); }
    G.Prefs.start();
    G.Account.start();
    let last = performance.now();
    const frame = now => {
      requestAnimationFrame(frame);
      const dt = Math.min(LONGEST, (now - last) / 1000);
      last = now;
      if (dt > 0) G.Live.frame(dt);
    };
    requestAnimationFrame(frame);
  }
  start();
}
