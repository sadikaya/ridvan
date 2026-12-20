/* Makes the games work without internet. Always asks the network first, so updates show up at once. */
const CACHE = 'ridvan-v3';
const FILES = ['/', '/css/style.css', '/favicon.svg', '/manifest.webmanifest', '/icons/icon-192.png', '/icons/icon-512.png', '/icons/apple-touch-icon.png',
  '/fonts/lilita-one-400.woff2', '/fonts/baloo-2-600.woff2', '/fonts/baloo-2-800.woff2',
  ...['i18n', 'guides', 'core', 'art', 'art2', 'problems', 'engine', 'main'].map(f => `/js/${f}.js`),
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
    const c = await caches.open(CACHE), key = e.request.mode === 'navigate' ? '/' : u.pathname;
    try {
      const r = await fetch(e.request);
      if (r.ok && FILES.includes(u.pathname)) await c.put(key, r.clone());
      return r;
    } catch (err) {
      /* The readable pages aren't saved: offline, go to the games instead */
      if (key === '/' && u.pathname !== '/') return Response.redirect('/');
      const hit = await c.match(key);
      if (hit) return hit;
      throw err;
    }
  })());
});
