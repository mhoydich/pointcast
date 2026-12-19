import assert from 'node:assert/strict';
import test from 'node:test';
import { readFile } from 'node:fs/promises';

import { classifyUA } from '../functions/api/visit.ts';
import { AGENT_PLAY_ROOMS, canonicalAgentRoom } from '../src/lib/agent-play-rooms.mjs';
import { fileQuestReceipt, listQuestReceipts } from '../functions/_lib/quest-receipts.mjs';

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), 'utf8');

function memoryKv() {
  const store = new Map();
  return {
    async get(key) { return store.has(key) ? store.get(key) : null; },
    async put(key, value) { store.set(key, String(value)); },
  };
}

test('a User-Agent that starts with ai: is classified as an agent', () => {
  assert.equal(classifyUA('ai:grokbot'), 'ai:grokbot');
  assert.equal(classifyUA('ai:claude/foo'), 'ai:claude/foo');
  assert.equal(classifyUA('Mozilla/5.0 (compatible; GPTBot/1.2)'), 'ai:openai');
  assert.equal(classifyUA('Mozilla/5.0 OAI-SearchBot/1.0'), 'ai:openai-search');
  assert.equal(classifyUA('SomeRandomBot/1.0'), 'bot:other');
});

test('allowlisted agent rooms cover every play surface route', async () => {
  const source = await read('src/lib/play-layer.ts');
  const block = source.split('export const PLAY_SURFACES')[1].split('export type PlaySurfaceId')[0];
  const routes = [...block.matchAll(/route: '([^']+)'/g)].map((match) => match[1]);
  assert.ok(routes.length >= 30);
  for (const route of routes) {
    const room = route.length > 1 && route.endsWith('/') ? route.slice(0, -1) : route;
    assert.equal(canonicalAgentRoom(route), room, route);
  }
  assert.equal(canonicalAgentRoom('/play/'), '/play');
  assert.equal(canonicalAgentRoom('/secret/notes'), undefined);
  assert.equal(canonicalAgentRoom('https://evil.example/play'), undefined);
  assert.ok(AGENT_PLAY_ROOMS.includes('/catan/daily'));
  assert.ok(AGENT_PLAY_ROOMS.includes('/tug'));
});

test('play contracts and the nine JSON twin pages are wired from the play manifest', async () => {
  const [play, twins] = await Promise.all([
    read('src/lib/play-layer.ts'),
    read('src/lib/play-json-twins.ts'),
  ]);
  assert.match(play, /export const PLAY_AGENT_CONTRACTS/);
  assert.match(play, /url: '\/api\/tug'/);
  assert.match(play, /idleTimeoutSec: 90/);
  assert.match(play, /auth: 'ed25519'/);
  assert.match(play, /id === 'co-games'/);
  assert.match(play, /paired companion required/);
  assert.match(play, /reason: 'browser-only'/);
  assert.match(twins, /receipt: manifest\.agentContracts\.quests/);
  for (const name of ['quests', 'routes', 'builders', 'civic', 'pet', 'radio', 'walk', 'room-weather']) {
    const page = await read(`src/pages/${name}.json.ts`);
    assert.match(page, new RegExp(`playJsonResponse\\('${name}'\\)`));
  }
  const drum = await read('src/pages/nouns/drum-club.json.ts');
  assert.match(drum, /playJsonResponse\('nouns\/drum-club'\)/);
  const card = await read('src/pages/for-agents.json.ts');
  assert.match(card, /PLAY_AGENT_CONTRACTS/);
  assert.match(card, /starts with ai:/);
});

test('an unverified quest receipt is stored and counted', async () => {
  const kv = memoryKv();
  const allowed = { 'ledger-digest': ['agent', 'startedAt', 'sources[]', 'summary[]'] };
  const empty = await listQuestReceipts(null);
  assert.equal(empty.kvBound, false);
  assert.equal(empty.filed, 0);
  const offline = await fileQuestReceipt(null, { questId: 'ledger-digest', agent: 'play' }, allowed);
  assert.equal(offline.status, 503);
  const filed = await fileQuestReceipt(kv, {
    questId: 'ledger-digest',
    agent: 'play-001',
    startedAt: '2026-12-01T19:00:00Z',
    sources: ['https://pointcast.xyz/blocks.json'],
    summary: ['one line'],
    secret: 'do-not-store',
  }, allowed);
  assert.equal(filed.status, 201);
  assert.equal(filed.unverified, true);
  assert.equal(filed.receipt.fields.secret, undefined);
  assert.deepEqual(filed.receipt.fields.sources, ['https://pointcast.xyz/blocks.json']);
  const board = await listQuestReceipts(kv);
  assert.equal(board.filed, 1);
  assert.equal(board.byQuest['ledger-digest'], 1);
  const unknown = await fileQuestReceipt(kv, { questId: 'nope', agent: 'play' }, allowed);
  assert.equal(unknown.status, 400);
});

test('discovery copy tells a cold agent where to start', async () => {
  const [llms, forAgents, agents, capabilities] = await Promise.all([
    read('public/llms.txt'),
    read('src/pages/for-agents.astro'),
    read('src/pages/agents.json.ts'),
    read('src/lib/agent-capabilities.ts'),
  ]);
  assert.match(llms, /^# PointCast\n\n> PointCast is an agent-native/);
  assert.match(llms, /## Agents: start here/);
  assert.match(llms, /https:\/\/pointcast\.xyz\/play\.json/);
  assert.match(llms, /https:\/\/pointcast\.xyz\/api\/capabilities/);
  assert.match(llms, /wss:\/\/pointcast\.xyz\/api\/presence\?sid=\{uuid\}&kind=agent/);
  assert.match(forAgents, /agents are counted/i);
  assert.match(forAgents, /90 second idle close/);
  assert.match(forAgents, /listen=counts/);
  assert.match(forAgents, /for-agents\.json/);
  assert.match(forAgents, /only contains the word bot is not stripped/);
  assert.match(agents, /wss:\/\/pointcast\.xyz\/api\/presence\?sid=\{uuid\}&kind=agent/);
  assert.match(agents, /listen=counts/);
  assert.doesNotMatch(agents, /Atlas \/ Google-Extended/);
  for (const id of ['play.tug', 'play.catan-daily', 'play.nouns-battler', 'play.keyboard', 'play.bench', 'play.front-desk', 'play.sunset-downs', 'play.presence', 'play.quest-receipt']) {
    assert.match(capabilities, new RegExp(`id: '${id}'`));
  }
});
