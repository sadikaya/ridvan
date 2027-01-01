/* Makes the games work without internet. Asks the network first, so updates show up at once. */
const CACHE = 'ridvan-v6', SLOW = 4000;
const FILES = ['/', '/flags.js', '/css/style.css', '/favicon.svg', '/manifest.webmanifest', '/icons/icon-192.png', '/icons/icon-512.png', '/icons/apple-touch-icon.png',
  '/fonts/lilita-one-400.woff2', '/fonts/baloo-2-600.woff2', '/fonts/baloo-2-800.woff2',
  ...['i18n', 'core', 'art', 'art2', 'problems', 'engine', 'main', 'count'].map(f => `/js/${f}.js`),
  ...['monster', 'frog', 'pizza', 'meteor', 'clock', 'shop', 'garden', 'duel', 'boss'].map(f => `/js/games/${f}.js`)];

self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(CACHE);
  await c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })));
  await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE), saved = FILES.includes(u.pathname);
    const net = fetch(e.request).then(async r => {
      if (r.ok && saved) await c.put(u.pathname, r.clone());
      return r;
    });
    net.catch(() => {}); /* handled below, but it may fail before we get there */
    const hit = saved && await c.match(u.pathname);
    if (hit) {
      /* On a very slow connection, use the saved copy and let the download finish in the background */
      e.waitUntil(net.catch(() => {}));
      return Promise.race([net.catch(() => hit), new Promise(r => setTimeout(r, SLOW, hit))]);
    }
    try { return await net; } catch (err) {
      /* The readable pages aren't saved: offline, go to the games instead */
      if (e.request.mode === 'navigate' && u.pathname !== '/') return Response.redirect('/');
      throw err;
    }
  })());
});
