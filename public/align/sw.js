// Keep the original Align shell small. Only visitors to Still Pond fetch its gallery.
const CACHE_NAME = 'align-shell-v3';
const POND_CACHE = 'align-pond-v1';
const POND = '/align/froggos/';
const ART = '/froggos/plop/froggos/';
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
const POND_FILES = [
  ...['','pond.css','pond.mjs','pond-sound.mjs','practice.mjs','art.mjs',
    'pond.webp','icon.svg','manifest.webmanifest'].map(name => POND + name),
  '/third-shot/fonts/caprasimo-latin-400-normal.woff2',
  '/third-shot/fonts/figtree-latin-400-normal.woff2',
  '/third-shot/fonts/figtree-latin-600-normal.woff2',
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (/^align-(shell|pond)-v\d+$/.test(key) && ![CACHE_NAME,POND_CACHE].includes(key)) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});

let filling;
async function preparePond() {
  const cache = await caches.open(POND_CACHE);
  const addMissing = async paths => {
    const urls = await Promise.all(paths.map(async path => (await cache.match(path)) ? null : path));
    const missing = urls.filter(Boolean);
    if (missing.length) await cache.addAll(missing);
  };
  await addMissing(POND_FILES);
  const manifest = ART + 'manifest.json';
  await addMissing([manifest]);
  const {ids} = await (await cache.match(manifest)).json();
  await addMissing(ids.filter(id => /^\d{1,4}$/.test(id)).slice(0,24).map(id => ART + id + '.png'));
}

self.addEventListener('message', event => {
  if (event.data !== 'prepare-pond' || !event.source?.url ||
      ![POND,POND.slice(0,-1)].includes(new URL(event.source.url).pathname)) return;
  filling ??= preparePond().finally(() => { filling = null; });
  event.waitUntil(filling.then(() => event.source.postMessage('pond-ready')).catch(() => {}));
});

self.addEventListener('fetch', event => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin || url.pathname.startsWith('/api/')) return;
  const path = req.mode === 'navigate' ? url.pathname.replace(/\/?$/, '/') : url.pathname;
  const pond = POND_FILES.includes(path) || /^\/froggos\/plop\/froggos\/\d{1,4}\.png$/.test(path);
  if (!pond && !PRECACHE.includes(path)) return;
  const cacheReady = caches.open(pond ? POND_CACHE : CACHE_NAME);
  const cached = cacheReady.then(cache => cache.match(path));
  const fresh = fetch(req);
  event.waitUntil(fresh.then(async res => {
    if (res.ok && !url.search) {
      const copy = res.clone();
      await (await cacheReady).put(path, copy);
    }
  }).catch(() => {}));
  event.respondWith(req.mode === 'navigate'
    ? fresh.catch(() => cached)
    : cached.then(hit => hit || fresh));
});
