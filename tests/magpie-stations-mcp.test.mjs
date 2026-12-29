import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { createServer } from 'vite';
import { appendShow, studioKey } from '../public/sparrow-stations/studio-core.js';
import { verifyStationPacket } from '../functions/_lib/station-protocol.mjs';
import { publishVerifiedStation } from '../functions/_lib/stations-store.mjs';
import { harbor } from '../src/lib/tower-data.mjs';
import { announcement, NEW } from '../public/towers/model.js';
import { feed as mhFeed } from '../src/lib/mh-edition.mjs';
import { createSqliteD1 } from './_helpers/sqlite-d1.mjs';

const verifier = await readFile('public/chain/yard/verifier/pointcast_chain.wasm');

async function loadConnector(t) {
  const server = await createServer({
    configFile: false,
    appType: 'custom',
    logLevel: 'error',
    optimizeDeps: { noDiscovery: true, include: [] },
    server: { middlewareMode: true, hmr: false, watch: null },
    cacheDir: '.astro/magpie-mcp-test',
  });
  t.after(() => server.close());
  return server.ssrLoadModule('/functions/api/mcp-v2.ts');
}

test('the artwork behind Keep Going FM and the contract registry have readable summaries with unchanged JSON', async t => {
  const mcp = await loadConnector(t);
  const work = JSON.parse(await readFile('src/content/blocks/0306.json','utf8'));
  const block = { id:work.id, title:work.title, dek:work.dek, timestamp:work.timestamp,
    channel:{code:work.channel,name:'Spinning'}, type:{code:work.type,label:'Link'} };
  const profile=harbor.connections.references.find(r=>r.key==='profile_objects');
  const contracts = {
    profileObjects:{address:profile.address,status:'live',paused:profile.paused,pauseObservation:profile.pauseObservation},
    postcards:{address:null,status:'pending-origination'},
  };
  t.mock.method(globalThis,'fetch',async (input,init) => {
    const req = new Request(input, init);
    assert.equal(req.method,'GET');
    assert.equal(req.headers.has('Authorization') || req.headers.has('Cookie'),false);
    if (req.url==='https://pointcast.xyz/b/0306.json') return Response.json(block);
    assert.equal(req.url,'https://pointcast.xyz/agents.json');
    return Response.json({contracts});
  });
  const invoke = async (name,args) => {
    const request = new Request('https://pointcast.xyz/api/mcp-v2', {
      method:'POST', headers:{'Content-Type':'application/json',Cookie:'pc_session=fixture'},
      body:JSON.stringify({jsonrpc:'2.0',id:1,method:'tools/call',params:{name,arguments:args}}),
    });
    const { result }=await (await mcp.onRequestPost({env:{},request})).json();
    assert.ok(!result.isError);
    return result.content.map(item=>item.text);
  };
  for (const format of ['nested','flat']) {
    if (format==='flat') { block.channel=work.channel;block.type=work.type; }
    const [summary, record]=await invoke('block_read',{id:'0306'});
    assert.ok(summary.includes('keep going (SPN/LINK)'),summary);
    assert.deepEqual(JSON.parse(record),block);
  }
  const [summary, record]=await invoke('contracts_status',{});
  assert.match(summary,/Tezos contract registry/);
  assert.match(summary,/profileObjects.*pause flag off at block 16454857/);
  assert.match(summary,/postcards.*pending-origination/);
  assert.doesNotMatch(summary,/postcards.*pause flag/);
  assert.deepEqual(JSON.parse(record),contracts);
});

test('stations_list and station_read MCP tools are read-only and return MH plus hosted stations', async (t) => {
  const mcp = await loadConnector(t);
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
        assert.equal(request.headers.has('Cookie'), false);
        assert.equal(request.headers.has('Authorization'), false);
        if (request.url === 'https://pointcast.xyz/towers.json') return Response.json(harbor);
        assert.equal(request.url, 'https://pointcast.xyz/mh/latest.json');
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

  const towerTool = tools.find(item => item.name === 'tower_visit');
  assert.equal(towerTool.annotations.readOnlyHint, true);
  assert.equal(towerTool.inputSchema.additionalProperties, false);
  const visit = async address => {
    const response=await rpc('tools/call', { name:'tower_visit', arguments: { address } });
    assert.ok(!response.result.isError, response.result.content[0].text);
    return JSON.parse(response.result.content[0].text);
  };
  assert.deepEqual(await visit('station/MH'), harbor.mh);
  assert.equal((await visit('station/KITCHEN')).source,'standard light');
  assert.equal((await visit('lot/4')).url,'https://officenoun.xyz/lot/#4');
  assert.match((await visit('lot/9999999')).record,/reference only/);
  assert.equal((await visit('dream-street/759768')).name,'Rhapsody Radio House');
  assert.deepEqual((await visit('turf/1782')).xy,[2,23]);
  const tower = await appendShow({
    code: 'KITCHEN', prior:built.packet, signer, verifierBytes: verifier,
    show: { ...announcement({ ...NEW, name:'Whistling kettle', link:'https://example.test/tea' }),
      created: Date.now()-2000, slot:null, reference:null },
  });
  await publishVerifiedStation(db,await verifyStationPacket(tower.text),{ip:'203.0.113.5'});
  const onAir=await visit('station/kitchen');
  assert.equal(onAir.source,'station bulletin');
  assert.equal(onAir.name,'Whistling kettle');
  assert.equal(onAir.link,'https://example.test/tea');
  assert.equal(onAir.tip_hash,tower.station.tip_hash);
  assert.deepEqual(onAir.street,['dream-street/759768','turf/1782']);

  // Reject bad arguments and unknown stations cleanly.
  for (const bad of [
    { name: 'tower_visit', arguments: { address:'station/MH', write:true } },
    { name: 'tower_visit', arguments: { address:'station/MH/../me' } },
    { name: 'tower_visit', arguments: { address:'https://example.test' } },
    { name: 'tower_visit', arguments: { address:'dream-street/756917' } },
    { name: 'tower_visit', arguments: { address:'station/NOPE404' } },
    { name: 'tower_visit', arguments: { address:'lot/04' } },
    { name: 'tower_visit', arguments: { address:'lot/4/../5' } },
    { name: 'tower_visit', arguments: { address:[] } },
    { name: 'stations_list', arguments: { limit: 99 } },
    { name: 'stations_list', arguments: { extra: true } },
    { name: 'station_read', arguments: {} },
    { name: 'station_read', arguments: { code: 'bad code!' } },
    { name: 'station_read', arguments: { code: 'NOPE404' } },
  ]) {
    assert.equal((await rpc('tools/call', bad)).result.isError, true, JSON.stringify(bad));
  }
});
