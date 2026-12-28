/** Views from the sister sites: filed under the right name, a number and nothing else, and never in KV. */
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import vm from 'node:vm';
import { flushAnalyticsBatch, onRequestPost, resetAnalyticsBatchForTest } from '../functions/api/analytics.ts';
import { onRequestGet } from '../functions/api/views.ts';
import { flushViews, resetViewsForTest } from '../src/lib/page-views.mjs';
import { COUNTED_HERE, siteForOrigin } from '../src/lib/studio.mjs';

/** Posts one event from an origin and gives back what was stored where. */
async function post(origin, body, headers = {}) {
  resetAnalyticsBatchForTest(); resetViewsForTest();
  const batches = []; const counted = [];
  const env = { PC_ANALYTICS_KV: { async put(_, v) { batches.push(...JSON.parse(v)); } }, AUTH_DB: { prepare: () => ({ bind: (rows) => ({ async run() { counted.push(...JSON.parse(rows)); } }) }) } };
  const res = await onRequestPost({ request: new Request('https://pointcast.xyz/api/analytics', { method: 'POST', headers: { 'Content-Type': 'text/plain', 'CF-Connecting-IP': '203.0.113.9', ...(origin ? { Origin: origin } : {}), ...headers }, body: JSON.stringify(body) }), env, waitUntil() {} });
  await flushAnalyticsBatch(); await flushViews();
  return { res, batches, counted: counted.map(([site, , path, n]) => `${site} ${path} ${n}`) };
}

test('a sister view is one number under its own site, and leaves no record of the visit', async () => {
  const { res, batches, counted } = await post('https://officenoun.xyz', { event: 'pageview', meta: { path: '/track/', email: 'a@b.c' }, site: 'pointcast.xyz' });
  assert.equal(res.status, 204); assert.equal(res.headers.get('access-control-allow-origin'), '*');
  assert.deepEqual(counted, ['officenoun.xyz /track 1']); assert.deepEqual(batches, []);
});

test('sister sites can send page views and nothing else, and a site that counts itself is not counted twice', async () => {
  for (const [origin, event] of [['https://officenoun.xyz', 'wallet_connect'], ['https://elsegundo.xyz', 'pageview']]) {
    const { res, batches, counted } = await post(origin, { event, meta: { path: '/' } });
    assert.equal(res.status, 403); assert.deepEqual([batches, counted], [[], []]);
  }
});

test('the PointCast scoreboard keeps a weighted path without an IP hint, query, or arbitrary metadata', async () => {
  for (const origin of [undefined, 'https://pointcast.xyz']) {
    const { batches, counted } = await post(origin, {
      event: 'pageview', meta: { path: '/drum/index.html?email=person#hello', name: 'someone' }, ts: '2001-01-01T00:00:00Z',
    });
    const { ts, ...kept } = batches[0];
    assert.ok(Number.isFinite(Date.parse(ts)) && !ts.startsWith('2001-'));
    assert.deepEqual(kept, { event: 'pageview', meta: { path: '/drum' }, sampled: 1 });
    assert.deepEqual(counted, ['pointcast.xyz /drum 1']);
  }
  const stranger = await post('https://officenoun.xyz.evil.example', { event: 'pageview', meta: { path: '/drum' } });
  assert.deepEqual([stranger.res.status, stranger.counted, stranger.batches], [403, [], []]);
});

test('opt-out headers and invalid paths leave both stores alone', async () => {
  for (const origin of ['https://pointcast.xyz', 'https://officenoun.xyz']) {
    const invalid = await post(origin, null);
    assert.deepEqual([invalid.res.status, invalid.counted, invalid.batches], [400, [], []]);
    for (const headers of [{ DNT: '1' }, { 'Sec-GPC': '1' }]) {
      const { res, counted, batches } = await post(origin, { event: 'page_view', meta: { path: '/loom' } }, headers);
      assert.deepEqual([res.status, counted, batches], [204, [], []]);
    }
    for (const path of ['/../private', 'https://other.example/page', '/a b', undefined]) {
      const { res, counted, batches } = await post(origin, { event: 'pageview', meta: { path } });
      assert.deepEqual([res.status, counted, batches], [400, [], []]);
    }
  }
});

test('only sites counted here can be asked for', async () => {
  for (const site of ['evil.example', 'elsegundo.xyz']) assert.equal((await onRequestGet({ request: new Request(`https://pointcast.xyz/api/views?site=${site}`), env: {} })).status, 400);
});

test('the first-party counter honors privacy settings and uses the same path for the count and label', async () => {
  const src = await readFile(new URL('../public/js/pc-pageview.js', import.meta.url), 'utf8');
  const run = (nav = {}, framed = false) => {
    const sent = [];
    const slot = { hidden: true };
    const window = { fetch: true };
    window.self = window;
    window.top = framed ? {} : window;
    vm.runInNewContext(src, {
      window, navigator: { userAgent: 'Safari', ...nav },
      location: { hostname: 'pointcast.xyz', pathname: '/loom/index.html', search: '?private=1', hash: '#h' },
      document: { querySelectorAll: () => [slot] },
      fetch(url, options) { sent.push([url, options?.body]); return Promise.resolve(Response.json({ status: 'ok', views: 3 })); },
    });
    return { sent, slot };
  };
  const { sent, slot } = run();
  assert.deepEqual(sent, [
    ['/api/analytics', '{"event":"pageview","meta":{"path":"/loom"}}'],
    ['/api/views?path=%2Floom', undefined],
  ]);
  await new Promise((done) => setImmediate(done));
  assert.equal(slot.hidden, false);
  assert.match(slot.textContent, /3 views/);
  for (const nav of [{ doNotTrack: '1' }, { globalPrivacyControl: true }, { webdriver: true }, { userAgent: 'Googlebot' }]) {
    assert.deepEqual(run(nav).sent, []);
  }
  assert.deepEqual(run({}, true).sent, []);
});

test('visits.js knows the same sites, sends the path only, and respects no', async () => {
  const src = await readFile(new URL('../public/visits.js', import.meta.url), 'utf8');
  const run = (host, nav = {}, framed = false, pathname = '/a/') => { const sent = []; const w = {}; w.self = w; w.top = framed ? {} : w; vm.runInNewContext(src, { window: w, navigator: { userAgent: 'Safari', ...nav }, location: { hostname: host, pathname, search: '?email=x', hash: '#k' }, fetch: (u, o) => { sent.push([u, o]); return Promise.resolve(); } }); return sent; };
  for (const host of COUNTED_HERE.filter((h) => h !== 'pointcast.xyz')) { assert.equal(run(host).length, 1, host); assert.equal(siteForOrigin(`https://${host}`), host); }
  const [url, opts] = run('officenoun.xyz')[0];
  assert.equal(url, 'https://pointcast.xyz/api/analytics'); assert.equal(opts.credentials, 'omit'); assert.equal(opts.body, '{"event":"pageview","meta":{"path":"/a"}}');
  assert.equal(run('officenoun.xyz', {}, false, '/loom/index.html')[0][1].body, '{"event":"pageview","meta":{"path":"/loom"}}');
  assert.equal(run('officenoun.xyz', {}, false, '/index.html')[0][1].body, '{"event":"pageview","meta":{"path":"/"}}');
  assert.equal(run('evil.example').length, 0); assert.equal(run('elsegundo.xyz').length, 0); assert.equal(run('officenoun.xyz', { doNotTrack: '1' }).length, 0); assert.equal(run('officenoun.xyz', { globalPrivacyControl: true }).length, 0); assert.equal(run('officenoun.xyz', {}, true).length, 0);
  assert.doesNotMatch(src, /cookie\s*=|localStorage|sessionStorage/);
});
