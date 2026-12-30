// Offline-first PWA Service Worker for Align (/align/).
// Caches only Align's own static assets + shared world geometry & font.
// Never caches /api/ calls or WebSocket connections.

const CACHE_NAME = 'align-shell-v2';
const PRECACHE = [
  '/align/',
  '/align/align.css',
  '/align/align.mjs',
  '/align/astro.mjs',
  '/align/dial.mjs',
  '/align/globe.mjs',
  '/align/ecology.mjs',
  '/align/sound.mjs',
  '/align/icon.svg',
  '/align/manifest.webmanifest',
  '/shared/world-land.mjs',
  '/pray/seven/media/ysabeau.woff2',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/api/')) return;

  if (req.mode === 'navigate' && url.pathname.startsWith('/align')) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put('/align/', copy));
          }
          return res;
        })
        .catch(() => caches.match('/align/')),
    );
    return;
  }

  if (PRECACHE.includes(url.pathname)) {
    event.respondWith(
      caches.match(req).then((cached) => {
        const fetched = fetch(req).then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, copy));
          }
          return res;
        }).catch(() => cached);
        return cached || fetched;
      }),
    );
  }
});
