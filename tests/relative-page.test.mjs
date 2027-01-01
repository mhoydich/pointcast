import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { needsTrailingSlash } from '../src/lib/relative-page.mjs';

test('a page that names files beside it needs its slash', () => {
  for (const html of [
    '<link rel="stylesheet" href="eight.css">',
    "<link rel='stylesheet' href='./style.css'>",
    '<script type="module" src="js/main.js"></script>',
    '<img alt="" src="../film/one.jpg">',
    '<a class="next" href="collection/">next</a>',
    '<script>fetch("./data.json")</script>',
  ]) assert.equal(needsTrailingSlash(html), true, html);
});

test('a page with full addresses is left where it is', () => {
  for (const html of [
    '',
    '<link rel="stylesheet" href="/_astro/a.css"><script src="/js/a.js"></script>',
    '<a href="https://officenoun.xyz/">out</a><a href="#top">up</a><a href="?a=1">q</a>',
    '<a href="mailto:a@b.co">write</a><img src="data:image/gif;base64,R0">',
    '<script>const a = `<a href="${url}">`; fetch("/api/x")</script>',
    '<p>href="style.css" written in a sentence</p>',
    '<base href="/x/"><link rel="stylesheet" href="style.css">',
  ]) assert.equal(needsTrailingSlash(html), false, html);
});

test('the middleware asks before it serves a page without its slash', () => {
  const source = readFileSync(new URL('../functions/_middleware.ts', import.meta.url), 'utf8');
  const asked = source.indexOf('needsTrailingSlash(await');
  assert.ok(asked > 0);
  assert.ok(asked < source.indexOf('directoryAsset = upstream;'));
});

test('the real middleware redirects those pages, keeps the query, and serves the rest in place', async () => {
  const { createServer } = await import('vite');
  const server = await createServer({
    configFile: false, appType: 'custom', logLevel: 'error',
    optimizeDeps: { noDiscovery: true, entries: [], include: [] },
    server: { middlewareMode: true, hmr: false, ws: false },
  });
  const originalRewriter = globalThis.HTMLRewriter;
  globalThis.HTMLRewriter = class { on() { return this; } transform(response) { return response; } };
  try {
    const { onRequest } = await server.ssrLoadModule('/functions/_middleware.ts');
    const get = (url, body) => onRequest({
      request: new Request(url, { headers: { accept: 'text/html', 'user-agent': 'Mozilla/5.0 Chrome/130.0' } }),
      env: { ASSETS: { fetch: async () => new Response(body, { headers: { 'Content-Type': 'text/html; charset=utf-8' } }) } },
      next: async () => new Response(body, { headers: { 'Content-Type': 'text/html; charset=utf-8' } }),
      waitUntil() {},
    });
    const beside = '<!doctype html><html><head><link rel="stylesheet" href="style.css"></head><body>a room</body></html>';
    const moved = await get('https://pointcast.xyz/some-new-room?from=x', beside);
    assert.equal(moved.status, 301);
    assert.equal(moved.headers.get('location'), 'https://pointcast.xyz/some-new-room/?from=x');
    const arrived = await get('https://pointcast.xyz/some-new-room/?from=x', beside);
    assert.equal(arrived.status, 200);
    const full = await get('https://pointcast.xyz/another-page', beside.replace('style.css', '/style.css'));
    assert.equal(full.status, 200);
    assert.match(await full.text(), /a room/);
  } finally {
    if (originalRewriter === undefined) delete globalThis.HTMLRewriter;
    else globalThis.HTMLRewriter = originalRewriter;
    await server.close();
  }
});
