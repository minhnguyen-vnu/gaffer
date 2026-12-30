// Gaffer: the game as an app. On the home screen of a phone it opens without the bars of the browser, and it also works without a network.
{
  const G = Gaffer, U = G.UI, web = /^https?:$/.test(location.protocol) && window.top === window;
  let offer = null; // what Chrome hands over so that the game may ask
  const inside = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const apple = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  /** Can this browser put the game on the home screen, and is it not there yet? */
  const can = () => web && !inside() && (!!offer || apple());
  if (web) {
    const link = Object.assign(document.createElement('link'), { rel: 'manifest', href: 'manifest.webmanifest' }); // not for a file on the disk: the browser would only complain
    document.head.append(link);
    if (window.isSecureContext) navigator.serviceWorker?.register('sw.js').catch(() => { /* then the game needs the network, as before */ });
    addEventListener('beforeinstallprompt', e => { e.preventDefault(); offer = e; });
    addEventListener('appinstalled', () => { offer = null; });
  }
  Object.assign(U.actions, {
    async install() {
      if (offer) { const ask = offer; offer = null; ask.prompt(); return; }
      U.sheet(`<h2>Gaffer on your home screen</h2><p>It opens like an app: full screen, and also without a network.</p><ol class="steps3"><li>Tap the share button of Safari, a square with an arrow.</li><li>Choose "Add to Home Screen".</li><li>Tap "Add".</li></ol><p class="fine">Safari keeps the career of the app apart from the one in the browser. Sign in, or save your career to a file first, and open it there.</p>`, true);
    },
  });
  Object.assign(G, { Install: { can } });
}
