import assert from 'node:assert/strict';
import test from 'node:test';
import { createServer } from 'vite';
import { buttonSvg, snippet, stop, visit, HOUSE, UNLIT } from '../public/towers/button.js';
import { LAMPS, standard } from '../public/towers/model.js';
import { ringNeighbor, SCHEMA } from '../functions/_lib/stations-store.mjs';
import { harbor } from '../src/lib/tower-data.mjs';
import { readFile } from 'node:fs/promises';
import { appendShow, studioKey } from '../public/sparrow-stations/studio-core.js';
import { verifyStationPacket } from '../functions/_lib/station-protocol.mjs';
import { publishVerifiedStation } from '../functions/_lib/stations-store.mjs';
import { announcement, NEW } from '../public/towers/model.js';
import { createSqliteD1 } from './_helpers/sqlite-d1.mjs';

async function load(t, path) {
  const server = await createServer({ configFile: false, appType: 'custom', logLevel: 'error',
    optimizeDeps: { noDiscovery: true, include: [] }, server: { middlewareMode: true, hmr: false, watch: null }, cacheDir: '.astro/ring-test' });
  t.after(() => server.close());
  return server.ssrLoadModule(path);
}

// Index rows are enough for ring order. Packets are only read when a button is drawn.
async function claimed(rows) {
  const db = createSqliteD1();
  for (const sql of SCHEMA) await db.prepare(sql).run();
  for (const [code, at] of rows) {
    await db.prepare(`INSERT INTO personal_stations (code, owner, pubkey, genesis, height, tip_hash, state_root, pinned_post,
      show_count, latest_title, latest_note, latest_at, packet, created_at, updated_at) VALUES (?, 'o', 'p', 'g', 1, 't', 's', 'p', 1, 'x', '', ?, '{}', ?, ?)`)
      .bind(code, at, at, at).run();
  }
  return db;
}
const assets = { fetch: async request => {
  assert.equal(request.headers.has('Cookie') || request.headers.has('Authorization'), false);
  assert.equal(request.url, 'https://pointcast.xyz/towers.json');
  return Response.json(harbor);
} };

test('a button draws the flag in the lamp colour and escapes its label', () => {
  const svg = buttonSvg({ label: 'MH', lamp: 'Mint', flag: '8000000000000001' });
  assert.match(svg, /^<svg xmlns="http:\/\/www.w3.org\/2000\/svg" width="88" height="31"/);
  assert.equal(svg.match(/<rect x="\d+" y="\d+" width="3" height="3"\/>/g).length, 2);
  assert.ok(svg.includes('<rect x="5" y="4" width="3" height="3"/>') && svg.includes('<rect x="26" y="25" width="3" height="3"/>'));
  assert.ok(svg.includes(LAMPS[2][1]));
  const odd = buttonSvg({ label: '<script>&"\'', lamp: 'nope', flag: 'javascript:' });
  assert.doesNotMatch(odd, /<script|"'/);
  assert.equal(buttonSvg({ label: 'A'.repeat(40), lamp: 'Sky', flag: UNLIT.flag }).includes('A'.repeat(17)), false);
  assert.match(buttonSvg({ label: 'ABCDEFGHIJKLMNOP', lamp: 'Sky', flag: UNLIT.flag }), /textLength="52"/);
});

test('stops and snippets accept station codes and house streets only', () => {
  assert.equal(stop('mh'), 'MH');
  assert.equal(stop('Keep-Going'), 'keep-going');
  for (const bad of ['', 'a b', 'x'.repeat(17), 'ring-road', '../x', null, 'é']) assert.equal(stop(bad), null);
  assert.equal(visit('MH'), 'https://pointcast.xyz/towers/#station=MH');
  assert.equal(visit('night-shift'), 'https://pointcast.xyz/towers/#night-shift');
  const html = snippet('kitchen');
  assert.ok(html.includes('https://pointcast.xyz/api/ring/prev?from=KITCHEN') && html.includes('https://pointcast.xyz/api/ring/next?from=KITCHEN'));
  assert.ok(html.includes('src="https://pointcast.xyz/api/ring/button/KITCHEN"') && html.includes('referrerpolicy="no-referrer"'));
  assert.doesNotMatch(html, /<script|onerror|onclick/i);
  assert.ok(snippet('"><x').includes('/api/ring/random'));
  assert.ok(snippet('keep-going').includes('Keep Going FM on the PointCast Ring Road'));
});

test('the ring closes with nobody else here, and keeps claim order as stations arrive', async t => {
  const { ringStep, ringRandom } = await load(t, '/functions/_lib/ring.ts');
  const walk = async (env, forward) => {
    const seen = ['MH'];
    for (let i = 0; i < 12; i++) { const to = await ringStep(env, seen.at(-1), forward); if (to === 'MH') break; seen.push(to); }
    return seen;
  };
  for (const env of [{}, { AUTH_DB: await claimed([]) }, { AUTH_DB: { prepare() { throw Error('down'); } } }]) {
    assert.deepEqual(await walk(env, true), ['MH', 'keep-going', 'night-shift']);
    assert.deepEqual(await walk(env, false), ['MH', 'night-shift', 'keep-going']);
  }
  // Same claim time breaks ties by code. A later claim joins at the end.
  const db = await claimed([['ZED', 100], ['KITCHEN', 200], ['ALPHA', 200]]);
  const env = { AUTH_DB: db };
  const order = ['MH', 'ZED', 'ALPHA', 'KITCHEN', 'keep-going', 'night-shift'];
  assert.deepEqual(await walk(env, true), order);
  assert.deepEqual(await walk(env, false), [order[0], ...order.slice(1).reverse()]);
  assert.equal(await ringNeighbor(db, 'NOBODY', true), undefined);
  for (const from of [null, '', 'NOBODY', '<x>', 'ring-road']) assert.equal(await ringStep(env, from, true), 'MH');
  assert.equal(await ringStep(env, 'NOBODY', false), 'MH');
  const rolls = await Promise.all([0, 0.17, 0.34, 0.5, 0.67, 0.84, 0.9999].map(roll => ringRandom(env, null, roll)));
  assert.deepEqual(rolls, ['MH', 'keep-going', 'night-shift', 'ZED', 'ALPHA', 'KITCHEN', 'KITCHEN']);
  assert.equal(await ringRandom(env, 'MH', 0), 'ZED');
  assert.equal(await ringRandom({}, 'night-shift', 0.9), 'MH');
});

test('ring links redirect to towers, answer JSON on request and refuse writes', async t => {
  const { onRequest } = await load(t, '/functions/api/ring/[go].ts');
  const env = { AUTH_DB: await claimed([['KITCHEN', 5]]), ASSETS: assets };
  const call = (go, query = '', method = 'GET') => onRequest({ env, params: { go },
    request: new Request('https://pointcast.xyz/api/ring/' + go + query, { method, headers: { Cookie: 'pc_session=fixture' } }) });
  const next = await call('next', '?from=mh');
  assert.equal(next.status, 302);
  assert.equal(next.headers.get('Location'), 'https://pointcast.xyz/towers/#station=KITCHEN');
  assert.equal(next.headers.get('Cache-Control'), 'no-store');
  assert.equal(next.headers.has('Set-Cookie'), false);
  assert.equal((await call('prev', '?from=MH')).headers.get('Location'), 'https://pointcast.xyz/towers/#night-shift');
  assert.deepEqual(await (await call('next', '?from=KITCHEN&format=json')).json(), { ok: true, from: 'KITCHEN', to: 'keep-going',
    url: 'https://pointcast.xyz/towers/#keep-going', button: 'https://pointcast.xyz/api/ring/button/keep-going' });
  assert.match((await call('random')).headers.get('Location'), /^https:\/\/pointcast\.xyz\/towers\/#/);
  assert.equal((await call('next', '?from=MH', 'HEAD')).status, 302);
  assert.equal((await call('sideways')).status, 404);
  assert.equal((await call('next', '', 'POST')).status, 405);
});

test('button images come from the checked light, and a missing station still gets a picture', async t => {
  const { onRequest } = await load(t, '/functions/api/ring/button/[code].ts');
  const env = { AUTH_DB: await claimed([]), ASSETS: assets };
  const get = (code, method = 'GET') => onRequest({ env, params: { code }, request: new Request('https://pointcast.xyz/api/ring/button/' + code, { method }) });
  const mh = await get('mh');
  assert.equal(mh.status, 200);
  assert.equal(mh.headers.get('Content-Type'), 'image/svg+xml; charset=utf-8');
  assert.equal(mh.headers.get('Content-Security-Policy'), "default-src 'none'; style-src 'unsafe-inline'");
  assert.equal(await mh.text(), buttonSvg({ label: 'MH', lamp: harbor.mh.lamp, flag: harbor.mh.flag }));
  assert.equal(await (await get('keep-going')).text(), buttonSvg(HOUSE['keep-going']));
  assert.match(await (await get('ring-road')).text(), /RING ROAD/);
  const none = await get('NOBODY');
  assert.equal(none.status, 404);
  assert.equal(await none.text(), buttonSvg(UNLIT));
  assert.equal((await get('<svg onload=1>')).status, 404);
  assert.equal(await (await get('MH', 'HEAD')).text(), '');
  assert.equal((await get('MH', 'POST')).status, 405);
  assert.equal(harbor.mh.button, 'https://pointcast.xyz/api/ring/button/MH');
  assert.equal(standard('MH').flag.length, 16);
});

test('a claimed station gets its standard button, then the flag and lamp it signs', async t => {
  const { onRequest } = await load(t, '/functions/api/ring/button/[code].ts');
  const verifierBytes = await readFile('public/chain/yard/verifier/pointcast_chain.wasm');
  const db = createSqliteD1(), env = { AUTH_DB: db, ASSETS: assets };
  const { signer } = await studioKey(null);
  const get = async () => (await onRequest({ env, params: { code: 'kitchen' }, request: new Request('https://pointcast.xyz/api/ring/button/kitchen') })).text();
  const show = { source: 'bulletin', created: Date.now() - 9000, slot: null, reference: null };
  let built = await appendShow({ code: 'KITCHEN', show: { ...show, title: 'Kettle song', note: 'Morning water.' }, signer, verifierBytes });
  await publishVerifiedStation(db, await verifyStationPacket(built.text), { ip: '203.0.113.5' });
  const plain = standard('KITCHEN');
  assert.equal(await get(), buttonSvg({ label: 'KITCHEN', lamp: LAMPS[plain.lamp][0], flag: plain.flag }));
  const card = { ...NEW, name: 'Kitchen light', lamp: 5, flag: 'ff818181818181ff', plots: [...NEW.plots] };
  built = await appendShow({ code: 'KITCHEN', prior: built.packet, show: { ...show, ...announcement(card), created: Date.now() - 4000 }, signer, verifierBytes });
  await publishVerifiedStation(db, await verifyStationPacket(built.text), { ip: '203.0.113.5' });
  assert.equal(await get(), buttonSvg({ label: 'KITCHEN', lamp: 'Rose', flag: 'ff818181818181ff' }));
});
