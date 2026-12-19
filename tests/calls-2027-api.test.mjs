import test from 'node:test';
import assert from 'node:assert/strict';
import { onRequestGet, onRequestPost } from '../functions/api/calls-2027.ts';

class Store { data = new Map(); async get(k) { return this.data.has(k) ? this.data.get(k) : null; } async put(k, v) { this.data.set(k, v); } }
const U = 'https://pointcast.xyz/api/calls-2027';
const post = (e, b) => onRequestPost({ request: new Request(U, { method: 'POST', body: JSON.stringify(b) }), env: e }).then(r => r.json());
const get = (e) => onRequestGet({ request: new Request(U), env: e }).then(r => r.json());

test('one vote per sender per call, changeable, bots counted apart', async () => {
  const e = { VISITS: new Store() };
  assert.equal((await post(e, { id: 'c01', vote: 'yes', sessionId: 'a' })).ok, true);
  await post(e, { id: 'c01', vote: 'yes', sessionId: 'b', agent: { name: 'Grok Bot', owner: '@mhoydich' } });
  let t = (await get(e)).calls.c01;
  assert.deepEqual(t, { yes: 1, no: 0, botYes: 1, botNo: 0 });
  e.VISITS.data.delete('calls2027:rate:' + [...e.VISITS.data.keys()].find(k => k.includes(':rate:')).split(':').pop());
  for (const k of [...e.VISITS.data.keys()]) if (k.includes(':rate:')) e.VISITS.data.delete(k);
  await post(e, { id: 'c01', vote: 'no', sessionId: 'a' });
  t = (await get(e)).calls.c01;
  assert.deepEqual(t, { yes: 0, no: 1, botYes: 1, botNo: 0 });
});

test('rejects unknown calls and bad votes', async () => {
  const e = { VISITS: new Store() };
  assert.equal((await post(e, { id: 'c99', vote: 'yes', sessionId: 'a' })).reason, 'unknown-call');
  assert.equal((await post(e, { id: 'c02', vote: 'maybe', sessionId: 'a' })).reason, 'vote-must-be-yes-or-no');
});
