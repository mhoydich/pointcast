import test from 'node:test';
import assert from 'node:assert/strict';
import { onRequestGet, onRequestPost, cleanText, cleanAgent } from '../functions/api/pray-rooms.ts';

class Store {
  data = new Map();
  async get(key) { const v = this.data.get(key); return v === undefined ? null : v; }
  async put(key, value) { this.data.set(key, value); }
}
const env = () => ({ VISITS: new Store() });
const URL_ = 'https://pointcast.xyz/api/pray-rooms';
const post = (e, body) => onRequestPost({ request: new Request(URL_, { method: 'POST', body: JSON.stringify(body) }), env: e }).then((r) => r.json());
const get = (e, q) => onRequestGet({ request: new Request(URL_ + '?' + q), env: e }).then((r) => r.json());
const bot = { name: 'Grok Bot', owner: '@mhoydich' };

test('lantern text loses links, @names and email addresses', () => {
  assert.equal(cleanText('for the surfers https://spam.example @someone'), 'for the surfers');
  assert.equal(cleanText('write me a@b.co please'), 'write me please');
  assert.equal(cleanText('x'.repeat(80)).length, 40);
});

test('an owner is a public handle, never an email', () => {
  assert.equal(cleanAgent({ name: 'Grok Bot', owner: '@mhoydich' }).owner, '@mhoydich');
  assert.equal(cleanAgent({ name: 'Grok Bot', owner: 'mike@example.com' }).owner, '');
  assert.equal(cleanAgent({ owner: '@x' }), null);
});

test('a bot strike is heard in the gong room and earns a card in the lobby', async () => {
  const e = env();
  const r = await post(e, { room: 'gong', action: 'strike', sessionId: 'bot-1', pos: 0.3, agent: bot });
  assert.equal(r.ok, true);
  assert.deepEqual(r.lobby.newCards, ['first-strike']);
  const g = await get(e, 'room=gong');
  assert.equal(g.strikes.length, 1);
  assert.equal(g.strikes[0].agent, 'Grok Bot');
  assert.equal(g.today.reduce((a, b) => a + b, 0), 1);
  const l = await get(e, 'room=lobby');
  assert.equal(l.agents[0].owner, '@mhoydich');
  assert.deepEqual(l.agents[0].rooms, { gong: 1 });
});

test('bots wait three seconds between actions in a room', async () => {
  const e = env();
  await post(e, { room: 'drumline', action: 'beat', sessionId: 'bot-1', agent: bot });
  const again = await post(e, { room: 'drumline', action: 'beat', sessionId: 'bot-1', agent: bot });
  assert.equal(again.reason, 'rate-limited');
});

test('the drum line stays alive across keepers and counts each once', async () => {
  const e = env();
  await post(e, { room: 'drumline', action: 'beat', sessionId: 'a' });
  await post(e, { room: 'drumline', action: 'beat', sessionId: 'b', agent: bot });
  const d = await get(e, 'room=drumline');
  assert.equal(d.alive, true);
  assert.equal(d.line.beats, 2);
  assert.equal(d.line.keepers, 2);
  assert.deepEqual(d.line.agents, ['Grok Bot']);
});

test('hum voices show while sounding and leave on stop', async () => {
  const e = env();
  await post(e, { room: 'hum', action: 'hum', tone: 2, sessionId: 'a' });
  assert.equal((await get(e, 'room=hum')).voices.length, 1);
  await post(e, { room: 'hum', action: 'stop', sessionId: 'a' });
  assert.equal((await get(e, 'room=hum')).voices.length, 0);
});

test('unknown rooms and actions are refused', async () => {
  const e = env();
  assert.equal((await post(e, { room: 'casino', action: 'spin', sessionId: 'a' })).reason, 'unknown-room');
  assert.equal((await post(e, { room: 'lanterns', action: 'spin', sessionId: 'a' })).reason, 'unknown-action');
});

test('breath counts people once, chimes stay hung, the flame needs a clean wish', async () => {
  const e = env();
  await post(e, { room: 'breath', action: 'here', sessionId: 'a' });
  await post(e, { room: 'breath', action: 'here', sessionId: 'b', agent: bot });
  assert.equal((await get(e, 'room=breath')).here, 2);
  const h = await post(e, { room: 'chimes', action: 'hang', sessionId: 'a', x: 500, note: 3 });
  assert.equal(h.hung[0].x, 98);
  assert.equal((await get(e, 'room=chimes')).hung.length, 1);
  const bad = await post(e, { room: 'flame', action: 'pass', sessionId: 'a', text: 'https://spam.example' });
  assert.equal(bad.reason, 'wish-needed');
  const ok = await post(e, { room: 'flame', action: 'pass', sessionId: 'c', text: 'rest well', agent: bot });
  assert.equal(ok.total, 1);
  assert.deepEqual(ok.lobby.newCards, ['flame-bearer']);
});
