import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { createServer } from 'vite';

let server;
let onRequest;
before(async () => {
  server = await createServer({ configFile: false, appType: 'custom', logLevel: 'error' });
  ({ onRequest } = await server.ssrLoadModule('/functions/api/room.ts'));
});
after(async () => server?.close());

const carried = {
  'CF-Connecting-IP': '203.0.113.9',
  'CF-IPCountry': 'IE',
  Cookie: 'pc_session=someone',
  Referer: 'https://example.com/a-page',
  'User-Agent': 'Pray/1010 CFNetwork Darwin',
};

async function join(query, upgrade = 'websocket') {
  const headers = new Headers(carried);
  if (upgrade) headers.set('Upgrade', upgrade);
  // A plain object: Node's Request has no cf.
  const request = {
    url: `https://pointcast.xyz/api/room?${query}`,
    method: 'GET',
    headers,
    cf: { country: 'IE', city: 'Drogheda', asn: 64500 },
  };
  let room;
  let sent;
  const answer = {};
  const PRESENCE = {
    idFromName: (name) => (room = name),
    get: () => ({ fetch: async (...args) => ((sent = args), answer) }),
  };
  assert.equal(await onRequest({ request, env: { PRESENCE } }), answer);
  return { request, room, sent };
}

test('Silent Horizon passes on the room and the ID, and nothing else about a visitor', async () => {
  for (const address of ['/align/horizon', '/Align/Horizon/', 'https://pointcast.xyz/align/horizon?x=1#y']) {
    const { request, room, sent } = await join(`url=${encodeURIComponent(address)}&sid=0f9c2d1e-7a&relay=home&from=mail`);
    assert.equal(room, 'room:/align/horizon');
    const [url, init] = sent;
    assert.notEqual(url, request);
    assert.deepEqual([...new URL(url).searchParams], [['url', address], ['sid', '0f9c2d1e-7a']]);
    assert.equal(new URL(url).pathname, '/api/room');
    assert.deepEqual(init, { method: 'GET', headers: { Upgrade: 'websocket' } });
    for (const value of [...Object.values(carried), 'Drogheda', '64500']) assert.ok(!JSON.stringify(sent).includes(value));
  }
});

test('Silent Horizon still says how a visitor listens, and a plain request stays plain', async () => {
  const { sent } = await join('url=/align/horizon&sid=a&kind=agent&listen=counts', null);
  assert.deepEqual([...new URL(sent[0]).searchParams.keys()], ['url', 'sid', 'kind', 'listen']);
  assert.deepEqual(sent[1], { method: 'GET', headers: {} });
});

test('every other room gets the request as it came', async () => {
  for (const address of ['/', '/drum', '/align', '/align/horizon/deep', '/align/horizons']) {
    const { request, room, sent } = await join(`url=${encodeURIComponent(address)}&sid=b`);
    assert.equal(room, `room:${address}`);
    assert.equal(sent.length, 1);
    assert.equal(sent[0], request);
  }
});
