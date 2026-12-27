// Third shot — cache court, characters, audio, and fonts for instant repeat play.
const CACHE = 'third-shot-v2';
const ASSETS = [
  './',
  './index.html',
  './style.css',
  './game.js',
  './court.js',
  './flight.js',
  './sound.js',
  './vendor/office-noun.js',
  './vendor/office-traits.js',
  './vendor/three.module.min.js',
  './vendor/three.core.min.js',
  './fonts/caprasimo-latin-400-normal.woff2',
  './fonts/figtree-latin-400-normal.woff2',
  './fonts/figtree-latin-600-normal.woff2',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;
  e.respondWith(
    caches.match(e.request).then((hit) => hit || fetch(e.request).then((res) => {
      if (res.ok) {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy));
      }
      return res;
    }))
  );
});
