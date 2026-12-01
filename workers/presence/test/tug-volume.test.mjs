import test from 'node:test';
import assert from 'node:assert/strict';
import { PresenceRoom } from '../src/index.ts';

function room() {
  let saved;
  const storage = {
    writes: 0,
    async get() { return structuredClone(saved); },
    async put(_key, value) { this.writes++; saved = structuredClone(value); },
  };
  const desk = new PresenceRoom({ storage });
  return { storage, desk };
}

function pull(desk, by, side = 'machine') {
  return desk.fetch(new Request('https://room/tug', {
    method: 'POST', body: JSON.stringify({ side, by }),
  }));
}

test('100 real requests share a write and each receives its ordered tally', async () => {
  const { storage, desk } = room();
  let broadcasts = 0;
  desk.connections.set('observer', {});
  desk.ensureFastMode = () => {};
  desk.broadcast = () => { broadcasts++; };
  const responses = await Promise.all(Array.from({ length: 100 }, (_, i) => pull(desk, 'bot-' + i)));
  const results = await Promise.all(responses.map(r => r.json()));
  assert.deepEqual(results.map(r => r.tug.machinePulls).sort((a,b) => a-b), Array.from({length:100}, (_,i) => i+1));
  assert.equal(storage.writes, 1);
  assert.equal(broadcasts, 1);
  const restarted = new PresenceRoom({ storage });
  assert.equal((await restarted.loadTug()).machinePulls, 100);
});

test('preserves individual cooldowns and human pulls within a batch', async () => {
  const { desk, storage } = room();
  const requests = Array.from({length: 7}, () => pull(desk, 'one'));
  requests.push(pull(desk, 'one', 'human'));
  const responses = await Promise.all(requests);
  assert.equal(responses.filter(r => r.status === 429).length, 1);
  assert.ok(Number(responses.find(r => r.status === 429).headers.get('Retry-After')) > 0);
  const state = await storage.get();
  assert.equal(state.machinePulls, 6);
  assert.equal(state.humanPulls, 1);
});

test('failed writes acknowledge no pulls and consume no allowance', async () => {
  const { desk, storage } = room();
  const put = storage.put;
  storage.put = async () => { throw Error('offline'); };
  const failures = await Promise.all(Array.from({ length: 6 }, () => pull(desk,'one')));
  assert.ok(failures.every(r => r.status === 503));
  assert.equal((await desk.loadTug()).machinePulls,0);
  storage.put = put;
  const retries = await Promise.all(Array.from({ length: 6 }, () => pull(desk,'one')));
  assert.ok(retries.every(r => r.ok));
  assert.equal((await storage.get()).machinePulls,6);
});

test('failed cold read cannot replace existing tallies', async () => {
  const { desk, storage } = room();
  const data = { humanPulls: 123, machinePulls: 45, knot: 0, updatedAt: Date.now() };
  storage.get = async () => { throw Error('offline'); };
  assert.equal((await pull(desk, 'one')).status, 503);
  assert.equal(storage.writes, 0);
  storage.get = async () => data;
  const resumed = await (await pull(desk, 'one')).json();
  assert.equal(resumed.tug.machinePulls, 46);
  assert.equal(resumed.tug.humanPulls, 123);
});

test('bounded work queue returns explicit backpressure and drains in order', async () => {
  const { desk, storage } = room();
  const jobs = Array.from({length: 2100}, (_,i) => desk.applyTugPull('machine', 'bot-' + i));
  const results = await Promise.all(jobs);
  assert.ok(results.slice(0,2048).every(r => r.ok));
  assert.ok(results.slice(2048).every(r => r.reason === 'rope-busy'));
  assert.equal(storage.writes, 16);
  assert.equal((await storage.get()).machinePulls,2048);
});
