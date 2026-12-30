// Gaffer without a network: every file comes from the server as before, and a copy is kept for when there is none.
// The network always comes first, so nobody plays an old version while there is a new one. Accounts (/api) never pass through here.
const KEPT = 'gaffer-files', GAME = /^\/(index\.html|manifest\.webmanifest|(gaffer|js|icons)\/[a-z0-9-]+\.(js|css|png))?$/;

self.addEventListener('install', () => self.skipWaiting());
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
