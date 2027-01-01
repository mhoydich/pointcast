// Keeps this one page working with no signal. Nothing else on the site is touched.
// The page itself: newest first when there's a connection, the saved copy when there isn't.
const NAME = "everybody-plays-1";
const KEEP = [
  "./",
  "/in-or-out/fonts/caprasimo-latin-400-normal.woff2",
  "/in-or-out/fonts/figtree-latin-400-normal.woff2",
  "/in-or-out/fonts/figtree-latin-600-normal.woff2",
  "/one-point/vendor/office-traits.js",
  "/one-point/vendor/office-noun.js"
];
const kept = new Set(KEEP.map(path => new URL(path, self.location.href).pathname));

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(NAME);
    await Promise.all(KEEP.map(path => cache.add(new Request(path, { cache: "reload" })).catch(() => {})));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) if (key.startsWith("everybody-plays-") && key !== NAME) await caches.delete(key);
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const url = new URL(event.request.url);
  if (event.request.method !== "GET" || url.origin !== self.location.origin) return;
  const page = event.request.mode === "navigate";
  if (!page && !kept.has(url.pathname)) return;
  event.respondWith((async () => {
    const cache = await caches.open(NAME), key = page ? "./" : url.pathname;
    const saved = await cache.match(key);
    if (!page && saved) return saved;
    const fresh = fetch(event.request).then(response => { if (response.ok) cache.put(key, response.clone()); return response; });
    if (!saved) return fresh;
    // One bar of signal is the usual case at a court: give the network two and a half seconds, then use the saved page.
    return Promise.race([fresh.catch(() => saved), new Promise(done => setTimeout(done, 2500, saved))]);
  })());
});
