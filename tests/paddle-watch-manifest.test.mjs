import assert from 'node:assert/strict';
import test from 'node:test';
import { createServer } from 'vite';

test('an agent can discover Watch from the register and preview the example advertised in its manifest', async (t) => {
  const server = await createServer({ configFile: false, appType: 'custom', logLevel: 'error' });
  t.after(() => server.close());
  const load = (path) => server.ssrLoadModule(path);
  const dataset = await load('/src/pages/paddles.json.ts');
  const register = await (await dataset.GET()).json();
  const watchPath = new URL(register.how.watch).pathname;
  const manifest = await load('/src/pages' + watchPath + '.ts');
  const response = manifest.GET();
  assert.equal(response.headers.get('access-control-allow-origin'), '*');
  const watch = await response.json();
  assert.equal(new Set(watch.models.map(model => model.id)).size, register.paddles.length);
  const request = new Request(watch.oracle.preview.url);
  const route = await load('/functions' + new URL(request.url).pathname + '.ts');
  const preview = await route.onRequestGet({ request, env: {} });
  assert.equal(preview.status, 200);
  const body = await preview.json();
  assert.equal(body.salesEnabled, false);
  const unsignedQuote = await route.onRequestPost({
    request: new Request(watch.oracle.answer.url, {
      method: watch.oracle.answer.method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(watch.oracle.answer.exampleBody),
    }),
    env: {},
  });
  assert.equal(unsignedQuote.status, 503);
  assert.equal((await unsignedQuote.json()).code, 'watch_sales_paused');
  const { watch: id, since } = watch.oracle.answer.exampleBody;
  const events = watch.events.filter(event => event.paddle === id && event.published > since);
  assert.equal(body.matched, events.length);
  assert.ok(events.length > 0);
  const correction = events.find(event => event.correction?.field === 'status.usap');
  assert.deepEqual([correction.correction.before, correction.correction.after], ['pending', 'yes']);
  assert.equal(new Set(correction.correction.variants.map(v => v.source)).size, 4);
  for (const variant of correction.correction.variants) {
    assert.ok(variant.listed < correction.published);
    assert.equal(variant.status, 'Pass');
  }
  assert.equal(new URL(watch.oracle.answer.url).pathname, new URL(request.url).pathname);
});
