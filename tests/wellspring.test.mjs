import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';

import { handleWellspringRequest } from '../functions/api/wellspring.ts';
import { handleWellspringLiveRequest } from '../functions/api/wellspring-live.ts';
import { canonicalAgentRoom } from '../src/lib/agent-play-rooms.mjs';

class FakeKV {
  store = new Map();
  async get(key, type) {
    const val = this.store.get(key);
    if (val === undefined) return null;
    return type === 'json' ? JSON.parse(val) : val;
  }
  async put(key, val) {
    this.store.set(key, String(val));
  }
}

test('wellspring API serves default state and persists sparks, strokes, blooms, votes, cheers, and vibe', async () => {
  const env = { VISITS: new FakeKV() };

  const getRes = await handleWellspringRequest(new Request('https://pointcast.xyz/api/wellspring'), env);
  assert.equal(getRes.status, 200);
  const initial = await getRes.json();
  assert.equal(initial.ok, true);
  assert.equal(initial.state.vibe, 'sunlit');
  assert.ok(initial.state.muralStrokes.length >= 3);

  // Spark
  const sparkRes = await handleWellspringRequest(new Request('https://pointcast.xyz/api/wellspring', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      action: 'spark',
      artwork: {
        id: 'spark-test-1',
        style: 'coastal-waves',
        seed: 12345,
        title: 'Solar Surfboards',
        caption: 'Glowing boards in El Segundo',
        colors: ['#0E9AA7', '#F4B942', '#F25C3B'],
        creatorHandle: 'Test × @SunnyPainter',
        creatorNounId: 291,
      },
      message: { text: 'Dropped a test spark!', fromHandle: 'Tester' },
    }),
  }), env);
  assert.equal(sparkRes.status, 200);
  const sparkData = await sparkRes.json();
  assert.equal(sparkData.ok, true);
  assert.equal(sparkData.totals.sparks, 1);

  // Mural stroke
  const strokeRes = await handleWellspringRequest(new Request('https://pointcast.xyz/api/wellspring', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      action: 'mural_stroke',
      strokes: [
        { id: 'ms-1', author: 'You', kind: 'human', tool: 'sun', x: 0.4, y: 0.4, r: 0.08, color: '#F25C3B' },
        { id: 'ms-2', author: '@SunnyPainter', kind: 'agent', tool: 'bloom', x: 0.5, y: 0.5, r: 0.06, color: '#0E9AA7' },
      ],
    }),
  }), env);
  assert.equal(strokeRes.status, 200);
  const strokeData = await strokeRes.json();
  assert.equal(strokeData.addedCount, 2);

  // Bloom, Vote, Cheer, Vibe
  const bloomRes = await handleWellspringRequest(new Request('https://pointcast.xyz/api/wellspring', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ action: 'bloom', artworkId: 'spark-test-1' }),
  }), env);
  assert.equal((await bloomRes.json()).deltaBlooms, 1);

  const voteRes = await handleWellspringRequest(new Request('https://pointcast.xyz/api/wellspring', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ action: 'vote', pollId: 'poll-1', optionIndex: 0 }),
  }), env);
  assert.equal((await voteRes.json()).pollVotes['poll-1'][0], 69);

  const cheerRes = await handleWellspringRequest(new Request('https://pointcast.xyz/api/wellspring', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ action: 'cheer', stableId: 'sd-1' }),
  }), env);
  assert.equal((await cheerRes.json()).paddockCheers['sd-1'], 45);

  const vibeRes = await handleWellspringRequest(new Request('https://pointcast.xyz/api/wellspring', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ action: 'vibe', vibe: 'jazz' }),
  }), env);
  assert.equal((await vibeRes.json()).vibe, 'jazz');

  // Invalid action rejected
  const badRes = await handleWellspringRequest(new Request('https://pointcast.xyz/api/wellspring', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ action: 'invalid' }),
  }), env);
  assert.equal(badRes.status, 400);
});

test('/wellspring is allowlisted as an agent play room and publishes valid JSON manifests', () => {
  assert.equal(canonicalAgentRoom('/wellspring'), '/wellspring');
  assert.equal(canonicalAgentRoom('/wellspring/'), '/wellspring');

  const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
  const wsManifest = JSON.parse(fs.readFileSync(path.join(root, 'public/wellspring/index.json'), 'utf8'));
  assert.equal(wsManifest.schema, 'pointcast.wellspring/v1');
  assert.equal(wsManifest.presenceRoom, '/wellspring');

  const sdManifest = JSON.parse(fs.readFileSync(path.join(root, 'public/sunset-downs/agents/index.json'), 'utf8'));
  assert.equal(sdManifest.schema, 'pointcast.sunset-downs-agents/v1');
  assert.equal(sdManifest.api.publicCard, 'https://pointcast.xyz/api/sunset-downs');
});

test('wellspring-live endpoint reports Gemini 3.8 Live metadata and handles missing server key gracefully', async () => {
  const getRes = await handleWellspringLiveRequest(new Request('https://pointcast.xyz/api/wellspring-live'), {});
  assert.equal(getRes.status, 200);
  const meta = await getRes.json();
  assert.equal(meta.ok, true);
  assert.equal(meta.liveModel, 'gemini-3.8-live');
  assert.equal(meta.textModel, 'gemini-3.8-flash');
  assert.equal(meta.serverKeyConfigured, false);

  const postNoKey = await handleWellspringLiveRequest(new Request('https://pointcast.xyz/api/wellspring-live', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ action: 'token' }),
  }), {});
  assert.equal(postNoKey.status, 503);
  assert.equal((await postNoKey.json()).error, 'server_key_not_configured');
});
