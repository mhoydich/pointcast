import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { createServer } from 'vite';
import { appendShow, studioKey } from '../public/sparrow-stations/studio-core.js';
import { verifyStationPacket } from '../functions/_lib/station-protocol.mjs';
import { publishVerifiedStation } from '../functions/_lib/stations-store.mjs';
import { feed as mhFeed } from '../src/lib/mh-edition.mjs';
import { createSqliteD1 } from './_helpers/sqlite-d1.mjs';

const verifier = await readFile('public/chain/yard/verifier/pointcast_chain.wasm');

test('stations_list and station_read MCP tools are read-only and return MH plus hosted stations', async (t) => {
  const server = await createServer({
    configFile: false,
    appType: 'custom',
    logLevel: 'error',
    optimizeDeps: { noDiscovery: true, include: [] },
    server: { middlewareMode: true, hmr: false, watch: null },
    cacheDir: '.astro/magpie-mcp-test',
  });
  t.after(() => server.close());
  const mcp = await server.ssrLoadModule('/functions/api/mcp-v2.ts');

  const db = createSqliteD1();
  const { signer } = await studioKey(null);
  const built = await appendShow({
    code: 'KITCHEN',
    show: { title: 'Kettle song', note: 'Morning water on the stove.', source: 'bulletin', created: Date.now() - 5000, slot: null, reference: null },
    signer,
    verifierBytes: verifier,
  });
  await publishVerifiedStation(db, await verifyStationPacket(built.text), { ip: '203.0.113.5' });

  const env = {
    AUTH_DB: db,
    ASSETS: {
      fetch: async (request) => {
        assert.equal(request.url, 'https://pointcast.xyz/mh/latest.json');
        assert.equal(request.headers.has('Cookie'), false);
        assert.equal(request.headers.has('Authorization'), false);
        return Response.json(mhFeed);
      },
    },
  };

  const rpc = async (method, params) => (await mcp.onRequestPost({
    env,
    request: new Request('https://pointcast.xyz/api/mcp-v2', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: 'pc_session=fixture' },
      body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }),
    }),
  })).json();

  const tools = (await rpc('tools/list', {})).result.tools;
  const listTool = tools.find((item) => item.name === 'stations_list');
  const readTool = tools.find((item) => item.name === 'station_read');
  assert.equal(listTool.annotations.readOnlyHint, true);
  assert.equal(listTool.inputSchema.additionalProperties, false);
  assert.equal(readTool.annotations.readOnlyHint, true);
  assert.equal(readTool.inputSchema.additionalProperties, false);

  // List stations includes MH and KITCHEN.
  const listRes = await rpc('tools/call', { name: 'stations_list', arguments: {} });
  assert.equal(Boolean(listRes.result.isError), false);
  const listed = JSON.parse(listRes.result.content[0].text);
  assert.equal(listed.total, 2);
  assert.deepEqual(listed.stations.map((s) => s.code), ['MH', 'KITCHEN']);

  // Read KITCHEN via station_read.
  const kitchenRes = await rpc('tools/call', { name: 'station_read', arguments: { code: 'kitchen' } });
  assert.equal(Boolean(kitchenRes.result.isError), false);
  const kitchen = JSON.parse(kitchenRes.result.content[0].text);
  assert.equal(kitchen.station.code, 'KITCHEN');
  assert.equal(kitchen.blocks[0].title, 'Kettle song');
  assert.equal(kitchen.signed_file, 'https://pointcast.xyz/s/KITCHEN/station.json');

  // Read MH via station_read.
  const mhRes = await rpc('tools/call', { name: 'station_read', arguments: { code: 'MH' } });
  assert.deepEqual(JSON.parse(mhRes.result.content[0].text), mhFeed);

  // Reject bad arguments and unknown stations cleanly.
  for (const bad of [
    { name: 'stations_list', arguments: { limit: 99 } },
    { name: 'stations_list', arguments: { extra: true } },
    { name: 'station_read', arguments: {} },
    { name: 'station_read', arguments: { code: 'bad code!' } },
    { name: 'station_read', arguments: { code: 'NOPE404' } },
  ]) {
    assert.equal((await rpc('tools/call', bad)).result.isError, true, JSON.stringify(bad));
  }
});
