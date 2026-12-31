// Gaffer without a network: every file comes from the server as before, and a copy is kept for when there is none.
// The network always comes first, so nobody plays an old version while there is a new one. Accounts (/api) never pass through here.
const UNNAMED = ['/manifest.webmanifest', '/icons/icon-192.png']; // files of the game that index.html does not name
const KEPT = 'gaffer-files', GAME = /^\/(index\.html|manifest\.webmanifest|(gaffer|js|icons)\/[a-z0-9-]+\.(js|css|png))?$/;

/** Everything the page names, so that the game works without a network from the first visit on. All of it or nothing, and the page last: it must never name a file that is not here. What does not arrive now comes with the next visit. */
async function gather() {
  const kept = await caches.open(KEPT), page = await fetch('/', { cache: 'no-cache' });
  if (!page.ok) return;
  const names = [...(await page.clone().text()).matchAll(/(?:src|href)="((?:gaffer|js|icons)\/[a-z0-9-]+\.(?:js|css|png)(?:\?v=[\w-]+)?)"/g)].map(m => `/${m[1]}`);
  const files = await Promise.all([...new Set([...names, ...UNNAMED])].map(async name => {
    const versioned = name.includes('?'), answer = await fetch(name, versioned ? {} : { cache: 'no-cache' }); // with a version the browser has just loaded it, and that copy is right
    if (!answer.ok) throw new Error(name);
    return [name.split('?')[0], new Response(await answer.blob(), { headers: { 'Content-Type': answer.headers.get('Content-Type') || '' } })]; // read to its end
  }));
  for (const [name, file] of files) await kept.put(name, file);
  await kept.put('/', page);
}
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(gather().catch(() => { /* no network now: the files are kept as they are used */ })); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const { request } = e, url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== location.origin || !GAME.test(url.pathname)) return;
  const name = url.pathname === '/index.html' ? '/' : url.pathname; // what stands behind a question mark does not change the file
  e.respondWith((async () => {
    try {
      const answer = await fetch(request);
      if (answer.ok && answer.type === 'basic') { const copy = answer.clone(); e.waitUntil(caches.open(KEPT).then(c => c.put(name, copy)).catch(() => {})); }
      else if (answer.status >= 500) return (await caches.match(name)) || answer; // the server is being updated
      return answer;
    } catch (wrong) {
      const copy = await caches.match(name);
      if (copy) return copy;
      throw wrong;
    }
  })());
});
