// Third shot, for a court with no signal. The newest version first; the kept one if the network's slow or gone.
const CACHE = 'third-shot-v4';
const ASSETS = [
  './', './style.css', './game.js', './court.js', './flight.js', './sound.js',
  './vendor/office-noun.js', './vendor/office-traits.js', './vendor/three.module.min.js', './vendor/three.core.min.js',
  './2/', './2/two.css', './2/game.js', './2/point.js', './2/walk.js', './2/flight.js',
  './fonts/caprasimo-latin-400-normal.woff2', './fonts/figtree-latin-400-normal.woff2', './fonts/figtree-latin-600-normal.woff2',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith('third-shot-') && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin || !url.pathname.startsWith('/third-shot/')) return;
  // Letters and the 3D library don't change without a new name for the cache.
  const still = /\/(fonts|vendor)\//.test(url.pathname);
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const kept = await cache.match(e.request, { ignoreSearch: true });
    if (still && kept) return kept;
    const fresh = fetch(e.request).then((res) => {
      if (res.ok) cache.put(e.request.url.split('?')[0], res.clone());
      return res;
    });
    if (!kept) return fresh;
    const slow = new Promise((done) => { setTimeout(done, 2500, kept); });
    return Promise.race([fresh.catch(() => kept), slow]);
  })());
});
