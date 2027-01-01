import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { appendShow, signPublishProof, studioKey } from '../public/sparrow-stations/studio-core.js';
import { onRequest as stationsIndex } from '../functions/api/stations/index.ts';
import { onRequest as stationCodeApi } from '../functions/api/stations/[code].ts';
import { onRequest as hostedStationRoute } from '../functions/s/[[path]].ts';
import { onRequest as meStationsApi } from '../functions/api/me/stations.ts';
import { feed as mhFeed } from '../src/lib/mh-edition.mjs';
import { createSqliteD1, seedAuthUsers } from './_helpers/sqlite-d1.mjs';

const verifier = await readFile('public/chain/yard/verifier/pointcast_chain.wasm');
const origin = 'https://pointcast.xyz';

function makeEnv() {
  const db = createSqliteD1();
  seedAuthUsers(db, ['ann', 'lee']);
  const kvRecords = new Map();
  return {
    AUTH_DB: db,
    USERS: {
      get: async (k) => kvRecords.get(k) ?? null,
      put: async (k, v) => kvRecords.set(k, v),
      delete: async (k) => kvRecords.delete(k),
    },
    ASSETS: {
      fetch: async (req) => {
        if (new URL(req.url).pathname === '/mh/latest.json') return Response.json(mhFeed);
        return new Response('Not Found', { status: 404 });
      },
    },
  };
}

async function publishReq(env, code, built, signer, extraHeaders = {}, overrideOrigin = origin) {
  const proof = await signPublishProof(signer, {
    origin: overrideOrigin,
    code: built.station.code,
    tip_hash: built.station.tip_hash,
    height: built.station.height,
    timestamp: Date.now(),
  });
  const req = new Request(`${origin}/api/stations/${code}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'CF-Connecting-IP': '198.51.100.42',
      Origin: origin,
      'Sec-Fetch-Site': 'same-origin',
      ...extraHeaders,
    },
    body: JSON.stringify({ packet: built.text, proof }),
  });
  return stationCodeApi({ request: req, env, params: { code } });
}

test('anyone can claim, publish, extend, and serve a verified personal broadcast station on PointCast', async () => {
  const env = makeEnv();
  const { signer } = await studioKey(null);
  const { signer: stranger } = await studioKey(null);

  // Availability check before claim.
  const preCheck = await stationCodeApi({
    request: new Request(`${origin}/api/stations/DESK8`),
    env,
    params: { code: 'DESK8' },
  });
  assert.equal(preCheck.status, 200);
  assert.equal((await preCheck.json()).available, true);

  // MH is reserved and points to /mh/.
  const mhCheck = await stationCodeApi({
    request: new Request(`${origin}/api/stations/MH`),
    env,
    params: { code: 'MH' },
  });
  const mhJson = await mhCheck.json();
  assert.equal(mhJson.reserved, true);
  assert.equal(mhJson.canonical, '/mh/');

  // Create Show 1.
  const t1 = Date.now() - 10_000;
  const s1 = await appendShow({
    code: 'DESK8',
    show: { title: 'Hello <script>alert(1)</script>', note: 'First broadcast on PointCast.', source: 'bulletin', created: t1, slot: null, reference: null },
    signer,
    verifierBytes: verifier,
  });
  const r1 = await publishReq(env, 'DESK8', s1, signer);
  assert.equal(r1.status, 201);
  const j1 = await r1.json();
  assert.equal(j1.ok, true);
  assert.equal(j1.change, 'created');
  assert.equal(j1.url, `${origin}/s/DESK8/`);

  // Idempotent retry returns 200 change="same".
  const retry = await publishReq(env, 'DESK8', s1, signer);
  assert.equal(retry.status, 200);
  assert.equal((await retry.json()).change, 'same');

  // Stranger trying to hijack DESK8 fails 409.
  const hijack = await appendShow({
    code: 'DESK8',
    show: { title: 'Impostor', note: 'Mine now', source: 'bulletin', created: t1 + 5_000, slot: null, reference: null },
    signer: stranger,
    verifierBytes: verifier,
  });
  const hijackRes = await publishReq(env, 'DESK8', hijack, stranger);
  assert.equal(hijackRes.status, 409);
  assert.equal((await hijackRes.json()).error, 'code-taken');

  // Extend to Show 2 with the same owner key.
  const s2 = await appendShow({
    prior: s1.packet,
    code: 'DESK8',
    show: { title: 'Second transmission', note: 'Checking Office Noun.', source: 'office', created: t1 + 5_000, slot: null, reference: null },
    signer,
    verifierBytes: verifier,
  });
  const r2 = await publishReq(env, 'DESK8', s2, signer);
  assert.equal(r2.status, 200);
  assert.equal((await r2.json()).change, 'extended');

  // Rollback to Show 1 fails 409.
  const rollbackRes = await publishReq(env, 'DESK8', s1, signer);
  assert.equal(rollbackRes.status, 409);
  assert.equal((await rollbackRes.json()).error, 'rollback');

  // Fork from Show 1 to a different Show 2 fails 409.
  const fork2 = await appendShow({
    prior: s1.packet,
    code: 'DESK8',
    show: { title: 'Conflicting branch', note: 'Forked history', source: 'town', created: t1 + 6_000, slot: null, reference: null },
    signer,
    verifierBytes: verifier,
  });
  const forkRes = await publishReq(env, 'DESK8', fork2, signer);
  assert.equal(forkRes.status, 409);
  assert.equal((await forkRes.json()).error, 'fork');

  // Cross-origin browser PUT rejected 403.
  const crossRes = await publishReq(env, 'DESK8', s2, signer, { Origin: 'https://evil.example' });
  assert.equal(crossRes.status, 403);

  // Reserved code PUT rejected 409.
  const mhBuilt = await appendShow({
    code: 'MH',
    show: { title: 'Fake MH', note: 'Nope', source: 'bulletin', created: t1, slot: null, reference: null },
    signer: stranger,
    verifierBytes: verifier,
  });
  const mhPut = await publishReq(env, 'MH', mhBuilt, stranger);
  assert.equal(mhPut.status, 409);
  assert.equal((await mhPut.json()).error, 'reserved-code');

  // Directory lists MH + DESK8 with no private user_id leakage.
  const dirRes = await stationsIndex({ request: new Request(`${origin}/api/stations`), env });
  const dir = await dirRes.json();
  assert.equal(dir.ok, true);
  assert.deepEqual(dir.stations.map((s) => s.code), ['MH', 'DESK8']);
  assert.equal('user_id' in dir.stations[1], false);

  // Hosted /s/ routes: canonical redirects, HTML escaping, exact station.json, Sparrow latest.json, Atom feed.xml.
  const redirLower = await hostedStationRoute({ request: new Request(`${origin}/s/desk8`), env, params: { path: ['desk8'] } });
  assert.equal(redirLower.status, 301);
  assert.equal(redirLower.headers.get('Location'), `${origin}/s/DESK8/`);

  const redirMh = await hostedStationRoute({ request: new Request(`${origin}/s/mh/`), env, params: { path: ['mh'] } });
  assert.equal(redirMh.status, 301);
  assert.equal(redirMh.headers.get('Location'), `${origin}/mh/`);

  const badMhSub = await hostedStationRoute({ request: new Request(`${origin}/s/MH/other`), env, params: { path: ['MH', 'other'] } });
  assert.equal(badMhSub.status, 404);

  const pageRes = await hostedStationRoute({ request: new Request(`${origin}/s/DESK8/`), env, params: { path: ['DESK8'] } });
  assert.equal(pageRes.status, 200);
  assert.match(pageRes.headers.get('Content-Security-Policy') || '', /script-src 'self' 'wasm-unsafe-eval'/);
  const html = await pageRes.text();
  assert.ok(html.includes('&lt;script&gt;alert(1)&lt;/script&gt;'));
  assert.ok(!html.includes('<script>alert(1)</script>'));
  assert.ok(html.includes('Second transmission'));

  const rawRes = await hostedStationRoute({ request: new Request(`${origin}/s/DESK8/station.json`), env, params: { path: ['DESK8', 'station.json'] } });
  assert.equal(rawRes.status, 200);
  assert.equal((await rawRes.text()).trim(), s2.text);

  const feedRes = await hostedStationRoute({ request: new Request(`${origin}/s/DESK8/latest.json`), env, params: { path: ['DESK8', 'latest.json'] } });
  const feed = await feedRes.json();
  assert.equal(feed.total, 2);
  assert.equal(feed.blocks[0].id, s2.station.posts[1]);
  assert.equal(feed.blocks[0].url, '/s/DESK8/#post-' + s2.station.posts[1]);
  assert.equal(feed.signed_file, `${origin}/s/DESK8/station.json`);

  const atomRes = await hostedStationRoute({ request: new Request(`${origin}/s/DESK8/feed.xml`), env, params: { path: ['DESK8', 'feed.xml'] } });
  const atom = await atomRes.text();
  assert.equal(atomRes.status, 200);
  assert.ok(atom.includes('<title>PointCast · DESK8</title>'));
  assert.equal((atom.match(/<entry>/g) ?? []).length, 2);

  // Unclaimed station returns 404 with Magpie claim CTA.
  const openRes = await hostedStationRoute({ request: new Request(`${origin}/s/OPEN99/`), env, params: { path: ['OPEN99'] } });
  assert.equal(openRes.status, 404);
  assert.ok((await openRes.text()).includes('/magpie/station/#claim=OPEN99'));
});

test('account station bookmarks isolate users, enforce CSRF + scope, and reject unknown stations', async () => {
  const env = makeEnv();
  const { signer } = await studioKey(null);
  const s1 = await appendShow({
    code: 'RADIO7',
    show: { title: 'Test', note: 'On air', source: 'bulletin', created: Date.now() - 1000, slot: null, reference: null },
    signer,
    verifierBytes: verifier,
  });
  assert.equal((await publishReq(env, 'RADIO7', s1, signer)).status, 201);

  const callMe = async (who, method = 'GET', scope = '', body = null, extra = {}) => {
    const headers = {
      Origin: origin,
      'Sec-Fetch-Site': 'same-origin',
      ...(who ? { Cookie: 'pc_session=' + who } : {}),
      ...(scope ? { 'X-PointCast-Account': scope } : {}),
      ...(body ? { 'Content-Type': 'application/json' } : {}),
      ...extra,
    };
    const res = await meStationsApi({
      request: new Request(`${origin}/api/me/stations`, { method, headers, body: body ? JSON.stringify(body) : undefined }),
      env,
    });
    assert.equal(res.headers.get('cache-control'), 'private, no-store');
    return { status: res.status, ...(await res.json()) };
  };

  assert.equal((await callMe('')).signedIn, false);
  const annInit = await callMe('ann');
  assert.equal(annInit.signedIn, true);
  assert.deepEqual(annInit.stations, []);

  assert.equal((await callMe('ann', 'PUT', annInit.scope, { code: 'RADIO7' })).following, true);
  assert.equal((await callMe('ann', 'PUT', annInit.scope, { code: 'MH' })).following, true);
  assert.equal((await callMe('ann', 'PUT', annInit.scope, { code: 'MISSING9' })).status, 404);

  const annAfter = await callMe('ann');
  assert.deepEqual(annAfter.stations.map((s) => s.code).sort(), ['MH', 'RADIO7']);
  assert.deepEqual((await callMe('lee')).stations, []);

  // Wrong account scope / cross-origin / signed-out rejected.
  assert.equal((await callMe('lee', 'DELETE', annInit.scope, { code: 'RADIO7' })).status, 409);
  assert.equal((await callMe('ann', 'DELETE', annInit.scope, { code: 'RADIO7' }, { Origin: 'https://other.example' })).status, 403);
  assert.equal((await callMe('', 'PUT', annInit.scope, { code: 'RADIO7' })).status, 401);

  assert.equal((await callMe('ann', 'DELETE', annInit.scope, { code: 'RADIO7' })).following, false);
  assert.deepEqual((await callMe('ann')).stations.map((s) => s.code), ['MH']);
});

test('daily per-IP claim rate limit caps spam without storing raw IPs', async () => {
  const env = makeEnv();
  const { signer } = await studioKey(null);
  const now = Date.now() - 10_000;
  for (let i = 1; i <= 6; i++) {
    const code = 'CAP' + i;
    const built = await appendShow({
      code,
      show: { title: 'Show ' + i, note: 'Test', source: 'bulletin', created: now + i * 10, slot: null, reference: null },
      signer,
      verifierBytes: verifier,
    });
    const res = await publishReq(env, code, built, signer);
    assert.equal(res.status, 201, `expected claim ${i} to succeed`);
  }
  const seventh = await appendShow({
    code: 'CAP7',
    show: { title: 'Too many', note: 'Blocked', source: 'bulletin', created: now + 100, slot: null, reference: null },
    signer,
    verifierBytes: verifier,
  });
  const res7 = await publishReq(env, 'CAP7', seventh, signer);
  assert.equal(res7.status, 429);
  assert.equal((await res7.json()).error, 'rate-limited');

  // Verify raw IP never appears in D1 tables.
  const rows = env.AUTH_DB.sqlite.prepare('SELECT who FROM personal_station_limits').all();
  for (const row of rows) {
    assert.ok(!row.who.includes('198.51.100.42'));
  }
});
