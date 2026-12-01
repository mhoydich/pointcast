import assert from 'node:assert/strict';
import test from 'node:test';
import { createDeskTestDb } from './support/front-desk-db.mjs';
import { onRequestGet, onRequestPost } from '../functions/api/front-desk.ts';
import { onRequestGet as readTwin } from '../functions/front-desk/agents.json.ts';
import { admitDesk } from '../functions/_lib/front-desk-admission.mjs';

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
