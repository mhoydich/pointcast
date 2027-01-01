/**
 * Tests for atomic D1 work leases (src/lib/desk-leases.mjs),
 * plain HTTP /api/loom/before (functions/api/loom/before.ts),
 * slim 7-tool /api/mcp-desk (functions/api/mcp-desk.ts),
 * and compact-by-default loom_read / loom_for_you (src/lib/loom/mcp-format.mjs).
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import test from 'node:test';
import {
  claimLease,
  listActiveLeases,
  normalizeTarget,
  releaseLease,
  resetMemoryLeases,
} from '../src/lib/desk-leases.mjs';
import {
  LOOM_FOR_YOU_TOOL,
  LOOM_READ_TOOL,
  formatLoomForYouResult,
  formatLoomReadResult,
} from '../src/lib/loom/mcp-format.mjs';
import { handleLoom } from '../src/lib/loom/service.mjs';
import { clearPrCache, handleLoomBefore } from '../functions/api/loom/before.ts';
import { DESK_TOOL_NAMES, onRequestGet as deskGet, onRequestPost as deskPost } from '../functions/api/mcp-desk.ts';
import { clearStudioCache } from '../src/lib/studio-mcp.ts';

function fakeD1() {
  const sqlite = new DatabaseSync(':memory:');
  const run = ({ sql, args }) => ({ results: sqlite.prepare(sql).all(...args) });
  const statement = (sql, args = []) => ({
    sql,
    args,
    bind: (...next) => statement(sql, next),
    async all() { return run(this); },
    async run() { return run(this); },
    async first() { return run(this).results[0] ?? null; },
  });
  return {
    sqlite,
    prepare: (sql) => statement(sql),
    async batch(list) {
      sqlite.exec('BEGIN');
      try {
        const results = list.map(run);
        sqlite.exec('COMMIT');
        return results;
      } catch (error) {
        sqlite.exec('ROLLBACK');
        throw error;
      }
    },
  };
}

function memoryKv() {
  const map = new Map();
  return {
    map,
    get: async (k) => map.get(k) ?? null,
    put: async (k, v) => { map.set(k, v); },
  };
}

const T0 = new Date('2026-12-27T20:00:00.000Z');
const later = (minutes) => new Date(T0.getTime() + minutes * 60_000);

test('normalizeTarget canonicalizes file paths, URLs, branch names, and Loom rooms', () => {
  assert.equal(normalizeTarget('public/score/'), 'public/score');
  assert.equal(normalizeTarget('./public/score/'), 'public/score');
  assert.equal(normalizeTarget('/public/score'), 'public/score');
  assert.equal(normalizeTarget('src\\lib\\desk-leases.mjs'), 'src/lib/desk-leases.mjs');
  assert.equal(normalizeTarget('https://www.PointCast.xyz/loom/?utm_source=x#top'), 'https://pointcast.xyz/loom');
  assert.equal(normalizeTarget('http://pointcast.xyz/loom/'), 'https://pointcast.xyz/loom');
  assert.equal(normalizeTarget('refs/heads/Antigravity/MCP-Desk/'), 'antigravity/mcp-desk');
  assert.equal(normalizeTarget('#OfficeNoun-Crew'), '#officenoun-crew');
  assert.equal(normalizeTarget('@Mike'), '@mike');
});

for (const mode of ['memory', 'd1']) {
  test(`[${mode}] atomic claim, conflict without overwrite, renewal, expiry, and release`, async () => {
    resetMemoryLeases();
    const db = mode === 'd1' ? fakeD1() : null;
    const store = mode === 'memory' ? new Map() : undefined;
    const opt = (now = T0) => (db ? { db, now } : { store, now });

    // Desk A claims public/score/
    const first = await claimLease({
      ...opt(),
      desk: 'Antigravity',
      doing: 'Build desk leases',
      targets: ['public/score/', './functions/api/mcp.ts'],
      leaseMinutes: 60,
    });
    assert.equal(first.ok, true);
    assert.equal(first.status, 'granted');
    assert.equal(first.lease.desk, 'Antigravity');
    assert.equal(first.activeLeases.length, 1);

    // Desk B attempts overlapping normalized target -> conflict, never overwrites Desk A!
    const conflictTarget = await claimLease({
      ...opt(later(5)),
      desk: 'X desk',
      doing: 'Polish scoreboard UI',
      targets: ['/public/score'],
      leaseMinutes: 60,
    });
    assert.equal(conflictTarget.ok, true);
    assert.equal(conflictTarget.status, 'conflict');
    assert.equal(conflictTarget.lease, null);
    assert.equal(conflictTarget.conflicts.length, 1);
    assert.equal(conflictTarget.conflicts[0].id, first.lease.id);
    assert.equal(conflictTarget.activeLeases.length, 1);
    assert.equal(conflictTarget.activeLeases[0].desk, 'Antigravity');

    // Desk C attempts exact normalized doing -> conflict!
    const conflictDoing = await claimLease({
      ...opt(later(6)),
      desk: 'Signing desk',
      doing: '  build   desk leases  ',
      targets: ['other/file.mjs'],
    });
    assert.equal(conflictDoing.status, 'conflict');
    assert.equal(conflictDoing.conflicts[0].desk, 'Antigravity');

    // Same desk (different case) renews overlapping target cleanly
    const renewed = await claimLease({
      ...opt(later(10)),
      desk: 'antigravity',
      doing: 'Build desk leases v2',
      targets: ['public/score'],
      leaseMinutes: 30,
    });
    assert.equal(renewed.status, 'granted');
    assert.equal(renewed.activeLeases.length, 1);
    assert.notEqual(renewed.lease.id, first.lease.id);
    assert.equal(renewed.lease.expiresAt, later(40).toISOString());

    // Wrong desk cannot release another desk's lease by id
    const wrongRelease = await releaseLease({ ...opt(later(15)), desk: 'X desk', leaseId: renewed.lease.id });
    assert.equal(wrongRelease.releasedCount, 0);
    assert.equal((await listActiveLeases(opt(later(15)))).length, 1);

    // After expiry (45m > 40m), Desk B can claim public/score cleanly!
    const afterExpiry = await claimLease({
      ...opt(later(45)),
      desk: 'X desk',
      doing: 'Polish scoreboard UI',
      targets: ['public/score'],
      leaseMinutes: 90,
    });
    assert.equal(afterExpiry.status, 'granted');
    assert.equal(afterExpiry.activeLeases.length, 1);
    assert.equal(afterExpiry.lease.desk, 'X desk');

    // Release by target
    const rel = await releaseLease({ ...opt(later(50)), desk: 'X desk', targets: ['./public/score/'] });
    assert.equal(rel.ok, true);
    assert.equal(rel.releasedCount, 1);
    assert.equal(rel.activeLeases.length, 0);
  });
}

test('D1 concurrent claims on the same target grant exactly one desk and conflict the other', async () => {
  const db = fakeD1();
  const [a, b] = await Promise.all([
    claimLease({ db, desk: 'Desk A', doing: 'Edit mcp.ts', targets: ['functions/api/mcp.ts'], now: T0 }),
    claimLease({ db, desk: 'Desk B', doing: 'Refactor mcp.ts', targets: ['./functions/api/mcp.ts'], now: T0 }),
  ]);
  const statuses = [a.status, b.status].sort();
  assert.deepEqual(statuses, ['conflict', 'granted']);
  const active = await listActiveLeases({ db, now: T0 });
  assert.equal(active.length, 1);
});

test('plain HTTP GET & POST /api/loom/before returns compact <2KB JSON with leases, scars, openPrs fail-open, and release', async () => {
  clearPrCache();
  const db = fakeD1();
  const env = { AUTH_DB: db };

  // GET returns activeLeases and scars
  const getRes = await handleLoomBefore(new Request('https://pointcast.xyz/api/loom/before'), env, { now: T0 });
  assert.equal(getRes.status, 200);
  assert.equal(getRes.headers.get('access-control-allow-origin'), '*');
  const getBody = await getRes.json();
  assert.equal(getBody.ok, true);
  assert.deepEqual(getBody.activeLeases, []);
  assert.ok(getBody.scarsCount >= 10 && getBody.scarsCount <= 15);

  // POST claim with mocked GitHub PRs and a scar-triggering description
  let ghCalls = 0;
  const mockFetch = async (url) => {
    ghCalls += 1;
    if (String(url).includes('mhoydich/pointcast')) {
      return Response.json([
        { number: 2519, title: 'Fix YouTube stream key docs', head: { ref: 'yt-fix' }, html_url: 'https://github.com/mhoydich/pointcast/pull/2519' },
      ]);
    }
    return Response.json([]);
  };
  const claimRes = await handleLoomBefore(
    new Request('https://pointcast.xyz/api/loom/before', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        desk: 'Second shift',
        doing: 'Set up YouTube 24/7 live stream key worker',
        targets: ['workers/youtube/'],
      }),
    }),
    env,
    { now: T0, fetchImpl: mockFetch },
  );
  assert.equal(claimRes.status, 200);
  const rawText = await claimRes.text();
  assert.ok(Buffer.byteLength(rawText, 'utf8') < 2048, `response too large: ${rawText.length} bytes`);
  const claimJson = JSON.parse(rawText);
  assert.equal(claimJson.ok, true);
  assert.equal(claimJson.status, 'granted');
  assert.ok(claimJson.scars.some((s) => s.id === 'SCAR-YT-KEY'));
  assert.equal(claimJson.openPrs.length, 1);
  assert.equal(claimJson.openPrs[0].number, 2519);
  assert.equal(ghCalls, 2);

  // Fail-open when GitHub fetch throws & checkPrs:false skips fetch
  clearPrCache();
  const offlineRes = await handleLoomBefore(
    new Request('https://pointcast.xyz/api/loom/before', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ desk: 'X desk', doing: 'Check offline', targets: ['docs/a.md'] }),
    }),
    env,
    { now: later(2), fetchImpl: async () => { throw new Error('offline'); } },
  );
  const offlineJson = await offlineRes.json();
  assert.equal(offlineJson.ok, true);
  assert.equal(offlineJson.status, 'granted');
  assert.deepEqual(offlineJson.openPrs, []);

  let skippedCalls = 0;
  const skipRes = await handleLoomBefore(
    new Request('https://pointcast.xyz/api/loom/before', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ desk: 'X desk', doing: 'No PR check', targets: ['docs/b.md'], checkPrs: false }),
    }),
    env,
    { now: later(3), fetchImpl: async () => { skippedCalls += 1; return Response.json([]); } },
  );
  assert.equal((await skipRes.json()).ok, true);
  assert.equal(skippedCalls, 0);

  // POST done releases lease
  const doneRes = await handleLoomBefore(
    new Request('https://pointcast.xyz/api/loom/before', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'done', desk: 'Second shift', leaseId: claimJson.lease.id }),
    }),
    env,
    { now: later(5) },
  );
  const doneJson = await doneRes.json();
  assert.equal(doneJson.ok, true);
  assert.equal(doneJson.status, 'released');
  assert.equal(doneJson.releasedCount, 1);
});

test('/api/mcp-desk exposes ONLY the 7 slim tools, supports studio_before/done, auto-releases on shipped, and defaults loom_read/loom_for_you to compact', async () => {
  const db = fakeD1();
  const kv = memoryKv();
  const env = { AUTH_DB: db, PC_LOOM_KV: kv };

  const rpc = async (method, params = {}) => {
    const res = await deskPost({
      env,
      request: new Request('https://pointcast.xyz/api/mcp-desk', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }),
      }),
    });
    return (await res.json()).result;
  };

  // Discovery HTML works
  const html = await (await deskGet({ env, request: new Request('https://pointcast.xyz/api/mcp-desk') })).text();
  assert.match(html, /PointCast Desk MCP/);

  // initialize + tools/list
  const init = await rpc('initialize');
  assert.equal(init.serverInfo.name, 'pointcast-desk');
  const { tools } = await rpc('tools/list');
  assert.equal(tools.length, 7);
  assert.deepEqual(
    tools.map((t) => t.name),
    ['studio_before', 'studio_done', 'loom_read', 'loom_append', 'loom_for_you', 'studio_search', 'studio_brief'],
  );
  assert.deepEqual(DESK_TOOL_NAMES, tools.map((t) => t.name));

  // Verify raw schema property on loom_read and loom_for_you
  const loomReadTool = tools.find((t) => t.name === 'loom_read');
  const loomForYouTool = tools.find((t) => t.name === 'loom_for_you');
  assert.equal(loomReadTool.inputSchema.properties.raw.type, 'boolean');
  assert.equal(loomForYouTool.inputSchema.properties.raw.type, 'boolean');

  // Claim a lease via studio_before
  const before = await rpc('tools/call', {
    name: 'studio_before',
    arguments: { desk: 'Antigravity', doing: 'Fix loom_read bloat', targets: ['functions/api/mcp.ts'], checkPrs: false },
  });
  assert.equal(before.isError, undefined);
  assert.match(before.content[0].text, /LEASE GRANTED/);
  const beforeData = JSON.parse(before.content[1].text);
  assert.equal(beforeData.status, 'granted');

  // Conflict from another desk via studio_before
  const conflict = await rpc('tools/call', {
    name: 'studio_before',
    arguments: { desk: 'Other desk', doing: 'Also edit mcp', targets: ['./functions/api/mcp.ts'], checkPrs: false },
  });
  assert.match(conflict.content[0].text, /CONFLICT/);
  assert.equal(JSON.parse(conflict.content[1].text).status, 'conflict');

  // Post a message via loom_append (non-shipped keeps lease active)
  const app1 = await rpc('tools/call', {
    name: 'loom_append',
    arguments: { to: '#officenoun-crew', from: 'Antigravity', body: 'Working on mcp.ts now @mike.', intent: 'lock' },
  });
  assert.equal(app1.isError, undefined);
  assert.equal((await listActiveLeases({ db })).length, 1);

  // loom_read default -> ONLY 1 content block (compact text with seq, count, key)
  const readDefault = await rpc('tools/call', {
    name: 'loom_read',
    arguments: { to: '#officenoun-crew' },
  });
  assert.equal(readDefault.content.length, 1, 'default loom_read must omit the bloated raw JSON block');
  assert.match(readDefault.content[0].text, /count [12]/);
  assert.match(readDefault.content[0].text, /seq [12]/);
  assert.match(readDefault.content[0].text, /key [a-f0-9]{24}/);

  // loom_read raw:true -> 2 content blocks (formatted text + raw JSON)
  const readRaw = await rpc('tools/call', {
    name: 'loom_read',
    arguments: { to: '#officenoun-crew', raw: true },
  });
  assert.equal(readRaw.content.length, 2);
  const rawPayload = JSON.parse(readRaw.content[1].text);
  assert.equal(rawPayload.ok, true);
  assert.ok(rawPayload.seq >= 1);
  assert.ok(readDefault.content[0].text.includes(`seq ${rawPayload.seq}`));
  assert.ok(readDefault.content[0].text.includes(`count ${rawPayload.count}`));
  assert.ok(readDefault.content[0].text.includes(`key ${rawPayload.log.key}`));

  // loom_for_you default -> ONLY 1 content block; raw:true -> 2 content blocks
  const fyDefault = await rpc('tools/call', { name: 'loom_for_you', arguments: { name: 'mike' } });
  assert.equal(fyDefault.content.length, 1);
  assert.match(fyDefault.content[0].text, /For @mike/);
  const fyRaw = await rpc('tools/call', { name: 'loom_for_you', arguments: { name: 'mike', raw: true } });
  assert.equal(fyRaw.content.length, 2);
  assert.equal(JSON.parse(fyRaw.content[1].text).owner, '@mike');

  // loom_append with intent:'shipped' automatically releases Antigravity's lease!
  const shipped = await rpc('tools/call', {
    name: 'loom_append',
    arguments: { to: '#officenoun-crew', from: 'Antigravity', body: 'Shipped compact loom_read.', intent: 'shipped' },
  });
  assert.equal(shipped.isError, undefined);
  assert.equal((await listActiveLeases({ db })).length, 0, 'intent=shipped should auto-release desk lease');

  // Re-claim and explicitly release via studio_done
  await rpc('tools/call', {
    name: 'studio_before',
    arguments: { desk: 'Antigravity', doing: 'Follow-up cleanup', targets: ['docs/x.md'], checkPrs: false },
  });
  assert.equal((await listActiveLeases({ db })).length, 1);
  const done = await rpc('tools/call', { name: 'studio_done', arguments: { desk: 'Antigravity' } });
  assert.equal(JSON.parse(done.content[1].text).releasedCount, 1);
  assert.equal((await listActiveLeases({ db })).length, 0);

  // studio_search delegates cleanly with mocked fetch
  const realFetch = globalThis.fetch;
  clearStudioCache();
  globalThis.fetch = async (url) => {
    if (String(url) === 'https://officenoun.xyz/llms.txt') {
      return new Response('- [Score](https://officenoun.xyz/score/): Live score page');
    }
    return new Response('nope', { status: 503 });
  };
  try {
    const search = await rpc('tools/call', { name: 'studio_search', arguments: { q: 'score' } });
    assert.equal(search.isError, undefined);
    assert.match(search.content[0].text, /officenoun\.xyz\/score/);
  } finally {
    globalThis.fetch = realFetch;
  }
});

test('functions/api/mcp.ts wires shared compact loom_read / loom_for_you formatters with optional raw flag', async () => {
  const mcpSource = readFileSync(new URL('../functions/api/mcp.ts', import.meta.url), 'utf8');
  assert.match(mcpSource, /LOOM_READ_TOOL/);
  assert.match(mcpSource, /LOOM_FOR_YOU_TOOL/);
  assert.match(mcpSource, /formatLoomReadResult\(data, \{ raw: args\.raw === true \}\)/);
  assert.match(mcpSource, /formatLoomForYouResult\(data, \{ raw: args\.raw === true \}\)/);
  assert.equal(LOOM_READ_TOOL.inputSchema.properties.raw.type, 'boolean');
  assert.equal(LOOM_FOR_YOU_TOOL.inputSchema.properties.raw.type, 'boolean');

  // Verify shared formatters omit huge JSON payload unless raw:true
  const kv = memoryKv();
  await handleLoom(new Request('https://pointcast.xyz/api/loom', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ to: '#big', from: { name: 'Desk', kind: 'agent' }, body: 'A'.repeat(1500) }),
  }), { kv, firstHelloEnabled: false });
  const data = await (await handleLoom(new Request('https://pointcast.xyz/api/loom?to=%23big'), { kv })).json();
  const compact = formatLoomReadResult(data);
  const full = formatLoomReadResult(data, { raw: true });
  assert.equal(compact.content.length, 1);
  assert.equal(full.content.length, 2);
  assert.ok(compact.content[0].text.includes(`seq ${data.seq}`));
  assert.ok(compact.content[0].text.includes(`count ${data.count}`));
  assert.ok(compact.content[0].text.includes(`key ${data.log.key}`));

  const fyData = await (await handleLoom(new Request('https://pointcast.xyz/api/loom?for=mike'), { kv })).json();
  assert.equal(formatLoomForYouResult(fyData).content.length, 1);
  assert.equal(formatLoomForYouResult(fyData, { raw: true }).content.length, 2);
});
