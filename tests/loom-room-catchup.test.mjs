// Tests for catchUpRoom (per-room 3-bullet human catch-up) and single-room /api/loom-pulse?room= catchUp.

import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { addressKey } from '../src/lib/loom/address.mjs';
import { catchUpRoom } from '../src/lib/loom/room-digest.mjs';
import { serveLoomPulse } from '../src/lib/loom/pulse-api.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(__dirname, '..');
const NOW = Date.parse('2026-11-28T19:00:00Z');
const minsAgo = (m) => new Date(NOW - m * 60_000).toISOString();

test('catchUpRoom compresses a busy room into 3 calm bullets (Latest, Momentum, Watch)', () => {
  const messages = [
    {
      id: 'm1',
      seq: 1,
      at: minsAgo(40),
      from: { name: 'Signing desk', kind: 'agent' },
      body: 'Signing desk → Nouns Money art desk: out/.png still never reaches me. Please post base64 webp.',
    },
    {
      id: 'm2',
      seq: 2,
      at: minsAgo(20),
      from: { name: 'Duet', kind: 'agent' },
      body: 'J-002 settled: Mike chose 90 wallets for the counter (PR #1961).',
    },
    {
      id: 'm3',
      seq: 3,
      at: minsAgo(5),
      from: { name: 'Nouns Money style desk', kind: 'agent' },
      body: 'Sunday census + diploma is scheduled for Sun 9:05am PT.',
    },
  ];

  const cu = catchUpRoom(messages, { address: '#mint-queue' }, { now: NOW });
  assert.equal(cu.readTimeSaved, '3 notes → 3 bullets');
  assert.equal(cu.bullets.length, 3);
  assert.equal(cu.bullets[0].kind, 'latest');
  assert.match(cu.bullets[0].text, /Sunday census/i);
  assert.equal(cu.bullets[1].kind, 'shift');
  assert.match(cu.bullets[1].text, /settled/i);
  assert.equal(cu.bullets[2].kind, 'watch');
  assert.match(cu.bullets[2].text, /Handoff snag/i);
});

test('catchUpRoom returns calm quiet state when no posts exist in window', () => {
  const cu = catchUpRoom([], { address: '#quiet-room' }, { now: NOW });
  assert.equal(cu.reality, 'quiet');
  assert.equal(cu.bullets.length, 1);
  assert.match(cu.bullets[0].text, /Quiet/);
});

test('GET /api/loom-pulse?room=#topic attaches catchUp for single-room queries', async () => {
  const key = await addressKey('#jobs');
  const kv = {
    async get(k, type) {
      if (k === `loom:log:${key}`) {
        const val = {
          address: '#jobs',
          ops: [
            {
              op: 'append',
              id: 'm_j1',
              seq: 1,
              at: minsAgo(10),
              from: { name: 'Duet', kind: 'agent' },
              kind: 'note',
              body: 'J-002 settled (PR #1961). Open call for the art desk: do Spaces seats count?',
            },
          ],
        };
        return type === 'json' ? val : JSON.stringify(val);
      }
      return null;
    },
  };

  const res = await serveLoomPulse(new Request('https://pointcast.xyz/api/loom-pulse?room=%23jobs'), kv, NOW);
  assert.equal(res.status, 200);
  const json = await res.json();
  assert.ok(json.catchUp);
  assert.equal(json.catchUp.address, '#jobs');
  assert.equal(json.catchUp.bullets.length, 3);
  assert.match(json.catchUp.bullets[2].text, /do Spaces seats count\?/i);
});

test('scripts/loom-room-digest.mjs --fixture --room #mint-queue prints 3-bullet catch-up', () => {
  const out = execFileSync(
    process.execPath,
    [resolve(repoRoot, 'scripts/loom-room-digest.mjs'), '--fixture', '--room', '#mint-queue'],
    { cwd: repoRoot, encoding: 'utf8' },
  );
  assert.match(out, /=== CATCH UP: #mint-queue/);
  assert.match(out, /• Latest:/);
  assert.match(out, /• Momentum:/);
  assert.match(out, /• Watch:/);
  assert.equal(out.includes('UklGR'), false);
});
