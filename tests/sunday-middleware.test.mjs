import test from 'node:test';
import assert from 'node:assert/strict';
import { build } from 'esbuild';

// Exercise the production middleware, not a copy of the route decision.
const bundle = await build({
  entryPoints: [new URL('../functions/_middleware.ts', import.meta.url).pathname],
  bundle: true, platform: 'browser', format: 'esm', write: false, logLevel: 'silent',
});
const { onRequest } = await import('data:text/javascript;base64,' + Buffer.from(bundle.outputFiles[0].text).toString('base64'));

test('Sunday GET and HEAD canonicalize known directories before inspecting services', async () => {
  for (const method of ['GET', 'HEAD']) {
    for (const path of ['/sunday', '/sunday/window', '/sunday/seam', '/sunday/cup', '/sunday/clock', '/sunday/catalog', '/sunday/research', '/sunday/studies']) {
      const response = await onRequest({
        request: new Request('https://pointcast.xyz' + path + '?edition=1', { method }),
        env: new Proxy({}, { get() { assert.fail('Sunday must not inspect account or paid-service bindings'); } }),
        next: async () => { assert.fail('redirect should not fetch assets'); },
        waitUntil: () => { assert.fail('Sunday must not schedule visit recording'); },
      });
      assert.equal(response.status, 308, method + ' ' + path);
      assert.equal(response.headers.get('location'), 'https://pointcast.xyz' + path + '/?edition=1');
      assert.equal(response.headers.get('set-cookie'), null);
    }
  }
});

test('Sunday HTML and machine files pass through once without global injections or writes', async () => {
  for (const method of ['GET', 'HEAD']) {
    for (const path of ['/sunday/', '/sunday/window/', '/sunday/cup/index.html', '/sunday/app.mjs', '/sunday/sw.js', '/sunday.json']) {
      let nextCalls = 0;
      const source = new Response('<html><body>Quiet room</body></html>', { headers: { 'content-type': 'text/html' } });
      const response = await onRequest({
        request: new Request('https://pointcast.xyz' + path, { method }),
        env: new Proxy({}, { get() { assert.fail('Sunday must not inspect account or paid-service bindings'); } }),
        next: async () => { nextCalls++; return source; },
        waitUntil: () => { assert.fail('Sunday must not schedule visit recording'); },
      });
      assert.equal(response, source, 'authored response remains untouched');
      assert.equal(nextCalls, 1);
      assert.equal(response.headers.get('set-cookie'), null);
      assert.equal(response.headers.get('x-robots-tag'), null, 'exhibition stays crawlable');
      assert.equal(await response.text(), '<html><body>Quiet room</body></html>');
    }
  }
});
