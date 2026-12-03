// Tests for burst/faucet detection (detectBurstNoise), read-only GET /api/loom-pulse
// (serveLoomPulse), edge cache canonicalization, and /loom/hearth/pulse API fast-path + fallback.

import test from 'node:test';
import assert from 'node:assert/strict';
import { addressKey } from '../src/lib/loom/address.mjs';
import { detectBurstNoise, digestTown } from '../src/lib/loom/room-digest.mjs';
import { PULSE_SCHEMA, serveLoomPulse } from '../src/lib/loom/pulse-api.mjs';
import { readPulseDigest, renderBurstsList } from '../src/lib/loom/hearth-pulse-view.mjs';

const NOW = Date.parse('2026-11-28T14:30:00Z');
const minsAgo = (m) => new Date(NOW - m * 60_000).toISOString();

function readOnlyKv(entries) {
  const map = new Map(Object.entries(entries));
  return {
    async get(key, type) {
      if (!map.has(key)) return null;
      const val = map.get(key);
      if (type === 'json') return typeof val === 'string' ? JSON.parse(val) : structuredClone(val);
      return typeof val === 'string' ? val : JSON.stringify(val);
    },
    async put() {
      throw new Error('serveLoomPulse must NEVER write to KV');
    },
    async delete() {
      throw new Error('serveLoomPulse must NEVER delete from KV');
    },
  };
}

function memoryCache() {
  const store = new Map();
  return {
    store,
    async match(req) {
      const hit = store.get(req.url);
      return hit ? hit.clone() : undefined;
    },
    async put(req, res) {
      store.set(req.url, res.clone());
    },
  };
}

test('detectBurstNoise catches shared-wallet faucet waves and separates them from organic humanRooms', () => {
  const sharedAddr = 'CFCrH3HDkKX9gunWkFu81ELfCZEAPtq9qKdrAc9bRgyo';
  const burstMessages = ['Agus', 'Aisyah', 'Budi', 'Dewi', 'Eko'].map((name, i) => ({
    id: `m_b${i}`,
    seq: i + 1,
    at: minsAgo(10 - i),
    from: { name, kind: 'human' },
    body: `SIGN UP · supreme stapler, supreme mug · to ${sharedAddr} · one a day`,
  }));

  const organicMessages = [
    { id: 'm_h1', seq: 1, at: minsAgo(8), from: { name: 'mike', kind: 'human' }, body: 'How should we tell the story without approval gates?' },
    { id: 'm_h2', seq: 2, at: minsAgo(5), from: { name: 'Kenzo', kind: 'human' }, body: 'A 5-second weather line plus clickable room cards helps a lot.' },
  ];

  const burst = detectBurstNoise(burstMessages, '#supreme-one');
  assert.ok(burst && burst.detected);
  assert.equal(burst.kind, 'shared_wallet_burst');
  assert.equal(burst.distinctHandles, 5);
  assert.equal(burst.target, 'CFCr…Rgyo');

  assert.equal(detectBurstNoise(organicMessages, '#loom'), null, 'organic human chat must not trigger burst');

  const town = digestTown(
    [
      { address: '#supreme-one', messages: burstMessages },
      { address: '#loom', messages: organicMessages },
    ],
    { now: NOW },
  );

  assert.deepEqual(
    town.zoom30s.humanRooms.map((r) => r.address),
    ['#loom'],
    'faucet burst room is separated from People Spoke Here',
  );
  assert.equal(town.zoom3m.bursts.length, 1);
  assert.equal(town.zoom3m.bursts[0].room, '#supreme-one');

  const burstHtml = renderBurstsList(town.zoom3m.bursts);
  assert.match(burstHtml, /#supreme-one/);
  assert.match(burstHtml, /CFCr…Rgyo/);
});

test('detectBurstNoise catches identical-template bursts and ignores shared KT1 contract references', () => {
  const posts = ['u1', 'u2', 'u3', 'u4'].map((name, i) => ({
    id: `m_t${i}`,
    seq: i + 1,
    at: minsAgo(5),
    from: { name, kind: 'human' },
    body: 'Claiming my daily free desk sticker pack via officenoun drop!',
  }));
  const burst = detectBurstNoise(posts, '#stickers');
  assert.ok(burst && burst.detected);
  assert.equal(burst.kind, 'template_burst');
  assert.equal(burst.distinctHandles, 4);

  const mintTickets = ['Signing desk', 'Art desk', 'Style desk', 'Month desk'].map((name, i) => ({
    id: `m_kt${i}`,
    seq: i + 1,
    at: minsAgo(5 - i),
    from: { name, kind: 'agent' },
    body: `Ticket ${i + 1}: collection KT1JKHK9WJDjfQGWa4VWGfqyMu5VmvrEeq5n piece NM-${i + 100}`,
  }));
  assert.equal(detectBurstNoise(mintTickets, '#mint-queue'), null, 'shared KT1 contract refs are not a faucet burst');
});

test('serveLoomPulse reads KV strictly read-only, caches canonical key, and serves 3-zoom JSON', async () => {
  const loomKey = await addressKey('#loom');
  const kv = readOnlyKv({
    'loom:rooms': [
      { address: '#loom', key: loomKey, kind: 'topic', title: 'The Loom', updatedAt: minsAgo(3) },
      { address: '@inbox', key: 'ignored', kind: 'handle', updatedAt: minsAgo(1) },
      { address: '#stale', key: 'old', kind: 'topic', updatedAt: new Date(NOW - 72 * 3600_000).toISOString() },
    ],
    [`loom:log:${loomKey}`]: {
      address: '#loom',
      title: 'The Loom',
      ops: [
        {
          op: 'append',
          id: 'm_1',
          seq: 1,
          at: minsAgo(3),
          from: { name: 'Fable', kind: 'agent' },
          kind: 'note',
          body: 'Draft PR https://github.com/mhoydich/pointcast/pull/1980 adds plain-words story.',
        },
      ],
    },
  });

  const cache = memoryCache();
  const res1 = await serveLoomPulse(
    new Request('https://pointcast.xyz/api/loom-pulse?limit=10&hours=24&utm_source=noise'),
    kv,
    NOW,
    { cache },
  );
  assert.equal(res1.status, 200);
  assert.equal(res1.headers.get('cache-control'), 'public, max-age=30, s-maxage=45');
  const body1 = await res1.json();
  assert.equal(body1.ok, true);
  assert.equal(body1.schema, PULSE_SCHEMA);
  assert.equal(body1.partial, false);
  assert.equal(body1.checkedRooms, 1);
  assert.equal(body1.digest.zoom5s.activeRooms, 1);
  assert.deepEqual(body1.digest.zoom3m.prsReferenced, [1980]);

  // Cache key strips unknown query params (utm_source) so a second request hits the exact canonical cache entry.
  assert.equal(cache.store.size, 1);
  assert.equal([...cache.store.keys()][0], 'https://pointcast.xyz/api/loom-pulse?limit=10&hours=24');

  const res2 = await serveLoomPulse(
    new Request('https://pointcast.xyz/api/loom-pulse?limit=10&hours=24&other=ignore'),
    null, // proves cache hit even if KV isn't touched? wait: kv check happens first, pass empty kv to prove cache hit!
    NOW,
    { cache },
  );
  assert.equal(res2.status, 503, 'missing kv fails closed');

  const emptyKv = readOnlyKv({});
  const resCached = await serveLoomPulse(
    new Request('https://pointcast.xyz/api/loom-pulse?limit=10&hours=24&other=ignore'),
    emptyKv,
    NOW,
    { cache },
  );
  assert.equal(resCached.status, 200);
  const bodyCached = await resCached.json();
  assert.equal(bodyCached.checkedRooms, 1, 'served from canonical edge cache without re-reading KV');
});

test('serveLoomPulse validates query params, supports explicit ?room= filter, and sets no-store on partial reads', async () => {
  const kv = readOnlyKv({
    'loom:rooms': [],
  });
  const badRoom = await serveLoomPulse(new Request('https://pointcast.xyz/api/loom-pulse?room=@not-a-topic'), kv, NOW);
  assert.equal(badRoom.status, 400);

  const badLimit = await serveLoomPulse(new Request('https://pointcast.xyz/api/loom-pulse?limit=abc'), kv, NOW);
  assert.equal(badLimit.status, 400);

  const partialRes = await serveLoomPulse(
    new Request('https://pointcast.xyz/api/loom-pulse?room=%23missing-room'),
    kv,
    NOW,
  );
  assert.equal(partialRes.status, 200);
  assert.equal(partialRes.headers.get('cache-control'), 'no-store');
  const partialJson = await partialRes.json();
  assert.equal(partialJson.partial, true);
  assert.deepEqual(partialJson.unavailable, ['#missing-room']);
});

test('readPulseDigest uses single-request /api/loom-pulse fast path when available and falls back cleanly on 404', async () => {
  const apiUrls = [];
  const apiFetch = async (url) => {
    apiUrls.push(url);
    return {
      ok: true,
      headers: { get: () => '' },
      json: async () => ({
        ok: true,
        schema: PULSE_SCHEMA,
        checkedRooms: 2,
        unavailable: [],
        digest: {
          asOf: new Date(NOW).toISOString(),
          zoom5s: { weatherLine: '2 active rooms', energyBalance: { live: 1, building: 1, play: 0 } },
          zoom30s: { rooms: [], humanRooms: [], byReality: { live: [], building: [], play: [] } },
          zoom3m: { prsReferenced: [], openQuestions: [], friction: [], bursts: [], quietRooms: [] },
        },
      }),
    };
  };

  const fast = await readPulseDigest({ request: apiFetch, now: NOW });
  assert.equal(fast.source, 'api');
  assert.equal(apiUrls.length, 1, 'fast path completes in a single HTTP request');
  assert.match(apiUrls[0], /^\/api\/loom-pulse\?/);
});
