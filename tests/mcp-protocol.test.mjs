import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import http from 'node:http';
import test from 'node:test';
import { createServer } from 'vite';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js';

const vite = await createServer({
  configFile: false,
  appType: 'custom',
  logLevel: 'error',
  resolve: { preserveSymlinks: true },
  cacheDir: '.astro/api-test-cache',
});
test.after(() => vite.close());

const mcp = await vite.ssrLoadModule('/functions/api/mcp.ts');
const mcpV2 = await vite.ssrLoadModule('/functions/api/mcp-v2.ts');
const mcpDesk = await vite.ssrLoadModule('/functions/api/mcp-desk.ts');
const serverCard = await vite.ssrLoadModule('/functions/api/mcp/server-card.ts');
const aiCatalog = await vite.ssrLoadModule('/functions/.well-known/ai-catalog.json.ts');
const ardCatalog = await vite.ssrLoadModule('/functions/.well-known/ard.json.ts');
const apiCatalog = await vite.ssrLoadModule('/functions/.well-known/api-catalog.ts');

async function postJson(mod, url, body, headers = {}) {
  return mod.onRequestPost({
    env: {},
    request: new Request(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...headers },
      body: JSON.stringify(body),
    }),
  });
}

test('official MCP SDK connects cleanly with 202 notifications and 405 on GET SSE without looping', async () => {
  for (const [label, mod, path, minTools] of [
    ['/api/mcp', mcp, '/api/mcp', 50],
    ['/api/mcp-v2', mcpV2, '/api/mcp-v2', 50],
    ['/api/mcp-desk', mcpDesk, '/api/mcp-desk', 7],
  ]) {
    let gets = 0;
    let getStatus = null;
    let getBytes = 0;
    let notifStatus = null;

    const srv = http.createServer(async (req, res) => {
      const url = `http://127.0.0.1:${srv.address().port}${req.url}`;
      const chunks = [];
      for await (const chunk of req) chunks.push(chunk);
      const body = chunks.length ? Buffer.concat(chunks) : undefined;
      const webReq = new Request(url, { method: req.method, headers: req.headers, body });
      let webRes;
      if (req.method === 'GET') {
        gets += 1;
        webRes = await mod.onRequestGet({ request: webReq, env: {} });
        getStatus = webRes.status;
      } else if (req.method === 'OPTIONS') {
        webRes = await mod.onRequestOptions({ request: webReq, env: {} });
      } else {
        const parsed = body ? JSON.parse(body.toString('utf8')) : {};
        webRes = await mod.onRequestPost({ request: webReq, env: {} });
        if (parsed.id === undefined) notifStatus = webRes.status;
      }
      const buf = Buffer.from(await webRes.arrayBuffer());
      if (req.method === 'GET') getBytes += buf.length;
      res.writeHead(webRes.status, Object.fromEntries(webRes.headers.entries()));
      res.end(buf);
    });

    await new Promise((resolve) => srv.listen(0, '127.0.0.1', resolve));
    const client = new Client({ name: 'sdk-test', version: '1.0.0' });
    const errors = [];
    client.onerror = (err) => errors.push(String(err?.message || err));
    try {
      await client.connect(new StreamableHTTPClientTransport(new URL(`http://127.0.0.1:${srv.address().port}${path}`)));
      const listed = await client.listTools();
      assert.ok(listed.tools.length >= minTools, `${label}: expected >= ${minTools} tools, saw ${listed.tools.length}`);
      await new Promise((resolve) => setTimeout(resolve, 2500));
      assert.equal(notifStatus, 202, `${label}: notifications must answer 202`);
      assert.equal(gets, 1, `${label}: GET SSE should be attempted once and stop after 405`);
      assert.equal(getStatus, 405, `${label}: GET SSE must answer 405`);
      assert.equal(getBytes, 0, `${label}: 405 sends no HTML body`);
      assert.deepEqual(errors, [], `${label}: unexpected client errors`);
    } finally {
      await client.close();
      srv.closeAllConnections();
      srv.close();
    }
  }
});

test('GET serves HTML to browsers and 405 to SSE clients; CORS exposes Mcp-Method and Mcp-Name', async () => {
  for (const [mod, url] of [
    [mcp, 'https://pointcast.xyz/api/mcp'],
    [mcpV2, 'https://pointcast.xyz/api/mcp-v2'],
    [mcpDesk, 'https://pointcast.xyz/api/mcp-desk'],
  ]) {
    const sse = await mod.onRequestGet({
      env: {},
      request: new Request(url, { headers: { Accept: 'text/event-stream' } }),
    });
    assert.equal(sse.status, 405, url);
    assert.equal(sse.headers.get('allow'), 'POST, OPTIONS', url);

    const browser = await mod.onRequestGet({
      env: {},
      request: new Request(url, { headers: { Accept: 'text/html,application/xhtml+xml,*/*;q=0.8' } }),
    });
    assert.equal(browser.status, 200, url);
    assert.match(browser.headers.get('content-type') || '', /text\/html/, url);

    const preflight = await mod.onRequestOptions({ env: {}, request: new Request(url, { method: 'OPTIONS' }) });
    assert.equal(preflight.status, 204, url);
    const allowed = preflight.headers.get('access-control-allow-headers') || '';
    assert.match(allowed, /\bMcp-Method\b/, url);
    assert.match(allowed, /\bMcp-Name\b/, url);
    assert.match(allowed, /\bMCP-Protocol-Version\b/, url);
  }
});

test('MCP 2026-07-28 works beside legacy 2025-06-18 with strict version, header and result rules', async () => {
  const url = 'https://pointcast.xyz/api/mcp';
  const v2026 = { _meta: { 'io.modelcontextprotocol/protocolVersion': '2026-07-28' } };

  // Legacy initialize always answers 2025-06-18 and matches the server card name + version.
  const initRes = await postJson(mcp, url, { jsonrpc: '2.0', id: 1, method: 'initialize', params: {} });
  assert.equal(initRes.status, 200);
  const init = (await initRes.json()).result;
  assert.equal(init.protocolVersion, '2025-06-18');
  assert.equal(init.serverInfo.name, serverCard.SERVER_CARD.name);
  assert.equal(init.serverInfo.version, serverCard.SERVER_CARD.version);
  assert.match(init.instructions.slice(0, 512), /town_map[\s\S]*blocks_search[\s\S]*ask your person/);

  // 2026-07-28 server/discover
  const discRes = await postJson(mcp, url, { jsonrpc: '2.0', id: 2, method: 'server/discover', params: v2026 }, {
    'MCP-Protocol-Version': '2026-07-28',
    'Mcp-Method': 'server/discover',
  });
  assert.equal(discRes.status, 200);
  assert.equal(discRes.headers.get('mcp-protocol-version'), '2026-07-28');
  const disc = (await discRes.json()).result;
  assert.equal(disc.resultType, 'complete');
  assert.deepEqual(disc.supportedVersions, ['2026-07-28']);
  assert.equal(disc._meta['io.modelcontextprotocol/serverInfo'].name, serverCard.SERVER_CARD.name);
  assert.equal(disc._meta['io.modelcontextprotocol/serverInfo'].version, serverCard.SERVER_CARD.version);
  assert.equal(typeof disc.ttlMs, 'number');
  assert.equal(disc.cacheScope, 'public');

  // 2026-07-28 tools/list, resources/list and resources/read include resultType, ttlMs and cacheScope.
  const listRes = await postJson(mcp, url, { jsonrpc: '2.0', id: 3, method: 'tools/list', params: v2026 }, {
    'MCP-Protocol-Version': '2026-07-28',
    'Mcp-Method': 'tools/list',
  });
  const list = (await listRes.json()).result;
  assert.equal(list.resultType, 'complete');
  assert.equal(typeof list.ttlMs, 'number');
  assert.equal(list.cacheScope, 'public');
  assert.ok(list.tools.length > 50);

  const readRes = await postJson(mcp, url, {
    jsonrpc: '2.0',
    id: 4,
    method: 'resources/read',
    params: { uri: 'drum://rooms', ...v2026 },
  }, {
    'MCP-Protocol-Version': '2026-07-28',
    'Mcp-Method': 'resources/read',
    'Mcp-Name': 'drum://rooms',
  });
  assert.equal(readRes.status, 200);
  const read = (await readRes.json()).result;
  assert.equal(read.resultType, 'complete');
  assert.equal(typeof read.ttlMs, 'number');
  assert.equal(read.cacheScope, 'public');

  // Header mismatch -> 400 with -32020
  const badMethodHeader = await postJson(mcp, url, { jsonrpc: '2.0', id: 5, method: 'tools/list', params: v2026 }, {
    'MCP-Protocol-Version': '2026-07-28',
    'Mcp-Method': 'ping',
  });
  assert.equal(badMethodHeader.status, 400);
  assert.equal((await badMethodHeader.json()).error.code, -32020);

  // Missing Mcp-Name on tools/call -> 400 with -32020
  const badNameHeader = await postJson(mcp, url, {
    jsonrpc: '2.0',
    id: 6,
    method: 'tools/call',
    params: { name: 'drum_list_rooms', arguments: {}, ...v2026 },
  }, {
    'MCP-Protocol-Version': '2026-07-28',
    'Mcp-Method': 'tools/call',
  });
  assert.equal(badNameHeader.status, 400);
  assert.equal((await badNameHeader.json()).error.code, -32020);

  // Unknown protocol version -> 400 with -32022 and data.supported / data.requested
  const badVer = await postJson(mcp, url, {
    jsonrpc: '2.0',
    id: 7,
    method: 'server/discover',
    params: { _meta: { 'io.modelcontextprotocol/protocolVersion': '2099-01-01' } },
  }, {
    'MCP-Protocol-Version': '2099-01-01',
    'Mcp-Method': 'server/discover',
  });
  assert.equal(badVer.status, 400);
  const badVerBody = await badVer.json();
  assert.equal(badVerBody.error.code, -32022);
  assert.deepEqual(badVerBody.error.data, { supported: ['2026-07-28'], requested: '2099-01-01' });

  // Unknown method under 2026-07-28 -> 404 with -32601
  const missingMethod = await postJson(mcp, url, { jsonrpc: '2.0', id: 8, method: 'no/such/method', params: v2026 }, {
    'MCP-Protocol-Version': '2026-07-28',
    'Mcp-Method': 'no/such/method',
  });
  assert.equal(missingMethod.status, 404);
  assert.equal((await missingMethod.json()).error.code, -32601);

  // Desk MCP also supports 2026-07-28 server/discover
  const deskDisc = await postJson(mcpDesk, 'https://pointcast.xyz/api/mcp-desk', {
    jsonrpc: '2.0',
    id: 9,
    method: 'server/discover',
    params: v2026,
  }, {
    'MCP-Protocol-Version': '2026-07-28',
    'Mcp-Method': 'server/discover',
  });
  assert.equal(deskDisc.status, 200);
  const deskBody = (await deskDisc.json()).result;
  assert.equal(deskBody.resultType, 'complete');
  assert.equal(deskBody._meta['io.modelcontextprotocol/serverInfo'].name, 'pointcast-desk');
});

test('server card, ai-catalog/ard and api-catalog match specs and ai-plugin.json is retired', async () => {
  const cardRes = await serverCard.onRequestGet({ request: new Request('https://pointcast.xyz/api/mcp/server-card') });
  assert.equal(cardRes.status, 200);
  assert.equal(cardRes.headers.get('content-type'), 'application/mcp-server-card+json');
  assert.equal(cardRes.headers.get('access-control-allow-origin'), '*');
  assert.equal(cardRes.headers.get('cache-control'), 'public, max-age=3600');
  const etag = cardRes.headers.get('etag');
  assert.ok(etag);
  const card = await cardRes.json();
  assert.equal(card.$schema, 'https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json');
  assert.match(card.name, /^[a-z0-9.-]+\/[a-z0-9._-]+$/);
  assert.ok(card.description.length >= 1 && card.description.length <= 100);
  assert.equal(card.tools, undefined, 'server card should not list tools');
  assert.deepEqual(card.remotes[0].supportedProtocolVersions, ['2026-07-28', '2025-06-18']);

  const notMod = await serverCard.onRequestGet({
    request: new Request('https://pointcast.xyz/api/mcp/server-card', { headers: { 'If-None-Match': etag } }),
  });
  assert.equal(notMod.status, 304);
  const weakNotMod = await serverCard.onRequestGet({
    request: new Request('https://pointcast.xyz/api/mcp/server-card', { headers: { 'If-None-Match': `W/${etag}` } }),
  });
  assert.equal(weakNotMod.status, 304);
  const cardHead = await serverCard.onRequestHead({ request: new Request('https://pointcast.xyz/api/mcp/server-card', { method: 'HEAD' }) });
  assert.equal(cardHead.status, 200);
  assert.equal(await cardHead.text(), '');

  const aiRes = await aiCatalog.onRequestGet({ request: new Request('https://pointcast.xyz/.well-known/ai-catalog.json') });
  const ardRes = await ardCatalog.onRequestGet({ request: new Request('https://pointcast.xyz/.well-known/ard.json') });
  const aiText = await aiRes.text();
  const ardText = await ardRes.text();
  assert.equal(aiText, ardText, 'ai-catalog.json and ard.json must serve identical JSON');
  assert.equal(aiRes.headers.get('content-type'), 'application/ai-catalog+json');
  assert.equal(ardRes.headers.get('content-type'), 'application/ai-catalog+json');
  const catalog = JSON.parse(aiText);
  assert.equal(catalog.specVersion, '0.9');
  assert.equal(catalog.host.displayName, 'PointCast');
  assert.equal(catalog.entries.length, 1);
  assert.equal(catalog.entries[0].type, 'application/mcp-server-card+json');
  assert.equal(catalog.entries[0].url, 'https://pointcast.xyz/api/mcp/server-card');
  assert.ok(catalog.entries[0].representativeQueries.length >= 2 && catalog.entries[0].representativeQueries.length <= 5);

  const apiGet = await apiCatalog.onRequestGet({ request: new Request('https://pointcast.xyz/.well-known/api-catalog') });
  const apiHead = await apiCatalog.onRequestHead({ request: new Request('https://pointcast.xyz/.well-known/api-catalog', { method: 'HEAD' }) });
  assert.equal(apiGet.headers.get('content-type'), 'application/linkset+json; profile="https://www.rfc-editor.org/info/rfc9727"');
  assert.equal(apiHead.headers.get('content-type'), 'application/linkset+json; profile="https://www.rfc-editor.org/info/rfc9727"');
  assert.equal(apiHead.headers.get('link'), '<https://pointcast.xyz/.well-known/api-catalog>; rel="api-catalog"');
  assert.equal(await apiHead.text(), '');
  const linkset = await apiGet.json();
  assert.ok(Array.isArray(linkset.linkset) && linkset.linkset.length >= 2);
  assert.equal(linkset.linkset[0].anchor, 'https://pointcast.xyz/.well-known/api-catalog');

  assert.equal(existsSync(new URL('../public/.well-known/ai-plugin.json', import.meta.url)), false);
});

test('malformed JSON and non-2.0 JSON-RPC return clean JSON-RPC errors without crashing', async () => {
  for (const [mod, url] of [
    [mcp, 'https://pointcast.xyz/api/mcp'],
    [mcpV2, 'https://pointcast.xyz/api/mcp-v2'],
    [mcpDesk, 'https://pointcast.xyz/api/mcp-desk'],
  ]) {
    const parseErr = await mod.onRequestPost({
      env: {},
      request: new Request(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{not json' }),
    });
    assert.equal(parseErr.status, 200, url);
    assert.equal((await parseErr.json()).error.code, -32700, url);

    const invalidReq = await postJson(mod, url, { jsonrpc: '1.0', id: 1, method: 'ping' });
    assert.equal(invalidReq.status, 200, url);
    assert.equal((await invalidReq.json()).error.code, -32600, url);
  }
});
