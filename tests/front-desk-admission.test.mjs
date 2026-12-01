import assert from 'node:assert/strict';
import test, { after, before } from 'node:test';
import { createDeskTestDb } from './support/front-desk-db.mjs';
import { createServer } from 'vite';

let server, onRequestGet, onRequestPost, readTwin, admitDesk;
before(async () => {
  server = await createServer({ configFile: false, appType: 'custom', logLevel: 'error',
    resolve: { preserveSymlinks: true }, cacheDir: '.astro/front-desk-admission-test-cache' });
  ({ onRequestGet, onRequestPost } = await server.ssrLoadModule('/functions/api/front-desk.ts'));
  ({ onRequestGet: readTwin } = await server.ssrLoadModule('/functions/front-desk/agents.json.ts'));
  ({ admitDesk } = await server.ssrLoadModule('/functions/_lib/front-desk-admission.mjs'));
});
after(() => server?.close());

const group = { operator: 'Town test', purpose: 'Exhibition', names: Array.from({ length: 100 }, (_, n) => 'Noun ' + n) };
const makeEnv = () => ({ AUTH_DB: createDeskTestDb(), FRONT_DESK_D1_FROM: '2026-01-01' });
function request(body) {
  return new Request('https://pointcast.xyz/api/front-desk', {
    method: 'POST', headers: { 'CF-Connecting-IP': '192.0.2.100' }, body: JSON.stringify(body),
  });
}

test('full cohorts replay stable receipts; overlapping REST arrivals remain distinct', async () => {
  const env = makeEnv();
  const concurrent = await Promise.all([group, { ...group, names: group.names.map((_, n) => 'Noun ' + (n + 50)) }]
    .map(body => onRequestPost({ env, request: request(body) })));
  const [a, b] = await Promise.all(concurrent.map(r => r.json()));
  assert.equal(a.visits.length, 100);
  assert.equal(b.visits.length, 100);
  assert.equal(a.visits[50].id, b.visits[0].id);
  const replay = await onRequestPost({ env, request: request(group) });
  assert.equal(replay.status, 200);
  assert.deepEqual((await replay.json()).visits.map(v => v.receiptId), a.visits.map(v => v.receiptId));
  for (const read of [onRequestGet, readTwin]) {
    const res = await read({ env, request: new Request('https://pointcast.xyz/api/front-desk') });
    assert.equal((await res.json()).counts.agent, 150);
  }
  env.AUTH_DB.sql.close();
});

test('mixed groups, too many names, duplicate names, oversized streams and invalid cursors', async () => {
  const env = makeEnv();
  for (const body of [
    { ...group, kind: 'human' }, { ...group, passport: {} }, { ...group, names: [...group.names, 'Extra'] },
    { ...group, names: ['One','one'] }, { ...group, names: ['Good',''] },
  ]) assert.equal((await onRequestPost({ env, request: request(body) })).status, 400);
  assert.equal((await onRequestPost({ env, request: request({ text: 'x'.repeat(80001) }) })).status, 413);
  assert.equal((await onRequestPost({ env: {}, request: request(group) })).status, 503);
  assert.equal((await onRequestGet({ env, request: new Request('https://test/?before=1.5') })).status, 400);
  assert.equal(env.AUTH_DB.sql.prepare('SELECT COUNT(*) AS n FROM front_desk_visits').get().n, 0);
  env.AUTH_DB.sql.close();
});

test('one NAT admits 100 singles; batch and passport allowances have separate balances', async () => {
  const env = makeEnv();
  const now = Date.parse('2026-12-01T20:00:15Z');
  const submit = body => admitDesk(request(body), env, body, { now, forceAgent: true });
  const single = { name: 'Single', operator: group.operator, purpose: group.purpose };
  const singles = await Promise.all(Array.from({ length: 120 }, (_, i) => submit({ ...single, name: 'Solo ' + i })));
  assert.ok(singles.every(r => r.status === 201));
  assert.equal((await submit(single)).status, 429);
  for (let i = 0; i < 12; i++) assert.ok((await submit({ ...group, names: ['Pair A','Pair B'] })).ok);
  const stopped = await submit(group);
  assert.equal(stopped.status, 429);
  assert.equal(stopped.rateLimit.retryAfterSec, 45);
  const passport = await submit({ passport: { ignored: 'invalid fixture' } });
  assert.equal(passport.status, 400);
  const later = await admitDesk(request(group), env, group, { now: now + 60000 });
  assert.equal(later.status, 201);
  env.AUTH_DB.sql.close();
});

test('MCP cohort and REST single share the same visit; single MCP always records an agent', async t => {
  const mcp = await server.ssrLoadModule('/functions/api/mcp.ts');
  const env = makeEnv();
  t.after(() => env.AUTH_DB.sql.close());
  const call = async (name, args) => {
    const res = await mcp.onRequestPost({ env, request: request({ jsonrpc: '2.0', id: 1,
      method: 'tools/call', params: { name, arguments: args } }) });
    assert.equal(res.status, 200);
    return (await res.json()).result;
  };
  const joined = await call('front_desk_checkin', group);
  assert.ok(!joined.isError);
  const roster = JSON.parse(joined.content[0].text).visits;
  assert.equal(roster.length, 100);
  const single = { name: group.names[0], operator: group.operator, purpose: group.purpose };
  const rest = await onRequestPost({ env, request: request(single) });
  assert.equal((await rest.json()).visit.id, roster[0].id);
  const spoof = await call('front_desk_checkin', { ...single, kind: 'human' });
  assert.ok(!spoof.isError);
  assert.equal(JSON.parse(spoof.content[1].text).visit.kind, 'agent');
  const board = await call('front_desk_today', {});
  assert.equal(JSON.parse(board.content[1].text).counts.agent, 100);
});
