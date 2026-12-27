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
async function post(origin, body) {
  resetAnalyticsBatchForTest(); resetViewsForTest();
  const batches = []; const counted = [];
  const env = { PC_ANALYTICS_KV: { async put(_, v) { batches.push(...JSON.parse(v)); } }, AUTH_DB: { prepare: () => ({ bind: (rows) => ({ async run() { counted.push(...JSON.parse(rows)); } }) }) } };
  const res = await onRequestPost({ request: new Request('https://pointcast.xyz/api/analytics', { method: 'POST', headers: { 'Content-Type': 'text/plain', 'CF-Connecting-IP': '203.0.113.9', ...(origin ? { Origin: origin } : {}) }, body: JSON.stringify(body) }), env, waitUntil() {} });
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

test('PointCast keeps the batches its scoreboard reads, exactly as they were', async () => {
  for (const origin of [undefined, 'https://pointcast.xyz']) {
    const { batches, counted } = await post(origin, { event: 'pageview', meta: { path: '/drum' } });
    const { ts, ...kept } = batches[0];
    assert.deepEqual(kept, { event: 'pageview', meta: { path: '/drum' }, ipHint: '203.x', sampled: 1 });
    assert.deepEqual(counted, ['pointcast.xyz /drum 1']);
  }
  assert.deepEqual((await post('https://officenoun.xyz.evil.example', { event: 'pageview', meta: { path: '/drum' } })).counted, [], 'a stranger is not counted as PointCast');
});

test('only sites counted here can be asked for', async () => {
  for (const site of ['evil.example', 'elsegundo.xyz']) assert.equal((await onRequestGet({ request: new Request(`https://pointcast.xyz/api/views?site=${site}`), env: {} })).status, 400);
});

test('visits.js knows the same sites, sends the path only, and respects no', async () => {
  const src = await readFile(new URL('../public/visits.js', import.meta.url), 'utf8');
  const run = (host, nav = {}, framed = false) => { const sent = []; const w = {}; w.self = w; w.top = framed ? {} : w; vm.runInNewContext(src, { window: w, navigator: { userAgent: 'Safari', ...nav }, location: { hostname: host, pathname: '/a/', search: '?email=x', hash: '#k' }, fetch: (u, o) => { sent.push([u, o]); return Promise.resolve(); } }); return sent; };
  for (const host of COUNTED_HERE.filter((h) => h !== 'pointcast.xyz')) { assert.equal(run(host).length, 1, host); assert.equal(siteForOrigin(`https://${host}`), host); }
  const [url, opts] = run('officenoun.xyz')[0];
  assert.equal(url, 'https://pointcast.xyz/api/analytics'); assert.equal(opts.credentials, 'omit'); assert.equal(opts.body, '{"event":"pageview","meta":{"path":"/a"}}');
  assert.equal(run('evil.example').length, 0); assert.equal(run('elsegundo.xyz').length, 0); assert.equal(run('officenoun.xyz', { doNotTrack: '1' }).length, 0); assert.equal(run('officenoun.xyz', { globalPrivacyControl: true }).length, 0); assert.equal(run('officenoun.xyz', {}, true).length, 0);
  assert.doesNotMatch(src, /cookie\s*=|localStorage|sessionStorage/);
});
