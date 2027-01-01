import assert from 'node:assert/strict';
import test from 'node:test';
import { createServer } from 'vite';
import { feed } from '../src/lib/mh-edition.mjs';

test('mh_station serves only the public reading copy and passes no listener headers', async t => {
  const server = await createServer({ configFile: false, appType: 'custom', logLevel: 'error',
    optimizeDeps: { noDiscovery: true, include: [] },
    server: { middlewareMode: true, hmr: false, watch: null }, cacheDir: '.astro/mh-api-test' });
  t.after(() => server.close());
  const mcp = await server.ssrLoadModule('/functions/api/mcp-v2.ts');
  let calls = 0;
  const env = { ASSETS: { fetch: async request => {
    assert.equal(request.url, 'https://pointcast.xyz/mh/latest.json');
    assert.equal(request.method, 'GET');
    assert.equal(request.headers.has('Cookie'), false);
    assert.equal(request.headers.has('Authorization'), false);
    calls++;
    return Response.json(feed);
  } } };
  const rpc = async (method, params) => (await mcp.onRequestPost({
    env, request: new Request('https://pointcast.xyz/api/mcp-v2', {
      method: 'POST', headers: { 'Content-Type': 'application/json', Cookie: 'pc_session=fixture' },
      body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }),
    }),
  })).json();
  const tool = (await rpc('tools/list', {})).result.tools.find(item => item.name === 'mh_station');
  assert.equal(tool.annotations.readOnlyHint, true);
  assert.equal(tool.inputSchema.additionalProperties, false);
  for (const args of [{ url: 'https://example.test/' }, { follow: true }, []]) {
    assert.equal((await rpc('tools/call', { name: tool.name, arguments: args })).result.isError, true);
  }
  assert.equal(calls, 0);
  const out = await rpc('tools/call', { name: tool.name, arguments: {} });
  assert.deepEqual(JSON.parse(out.result.content[0].text), feed);
  assert.equal(calls, 1);
  env.ASSETS.fetch = async () => new Response('<html>offline</html>');
  assert.equal((await rpc('tools/call', { name: tool.name })).result.isError, true);
});
