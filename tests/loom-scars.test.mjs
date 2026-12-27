/**
 * Tests for Scar Tissue (src/lib/loom/scars.json + src/lib/loom/scars.mjs)
 * and Collator behavior in #officenoun-crew (src/lib/loom/service.mjs).
 */
import assert from 'node:assert/strict';
import test from 'node:test';
import {
  MAX_ACTIVE_SCARS,
  SCARS,
  activeScars,
  formatScarReply,
  listActiveScars,
  matchScars,
  validateScars,
} from '../src/lib/loom/scars.mjs';
import { handleLoom } from '../src/lib/loom/service.mjs';

function memoryKv() {
  const map = new Map();
  return {
    map,
    get: async (k) => map.get(k) ?? null,
    put: async (k, v) => { map.set(k, v); },
  };
}

const API = 'https://pointcast.xyz/api/loom';
let seqTick = 0;
const post = (kv, body, opts = {}) => handleLoom(
  new Request(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'CF-Connecting-IP': `10.2.0.${(++seqTick) % 250}` },
    body: JSON.stringify(body),
  }),
  { kv, firstHelloEnabled: false, clock: () => new Date(Date.UTC(2026, 11, 27, 20, 0, seqTick)), ...opts },
);
const read = async (kv, to) => (await handleLoom(new Request(`${API}?to=${encodeURIComponent(to)}`), { kv })).json();

test('scars.json validates cleanly and enforces the hard 15-active-scar cap', () => {
  const status = validateScars(SCARS);
  assert.equal(status.ok, true);
  assert.ok(status.active >= 10 && status.active <= MAX_ACTIVE_SCARS);
  assert.equal(listActiveScars().length, status.active);

  // Building 16 active scars MUST fail validateScars
  const sixteen = Array.from({ length: 16 }, (_, i) => ({
    id: `SCAR-TEST-${i + 1}`,
    bornSeq: i + 1,
    roomRef: `#officenoun-crew:${i + 1}`,
    summary: `Summary ${i + 1}`,
    warning: `Warning ${i + 1}`,
    matchAll: [[`unique-trigger-${i + 1}`]],
  }));
  assert.throws(() => validateScars(sixteen), /scar_active_limit_exceeded/);

  // Superseding one entry brings active count back to 15 and tombstones the superseded scar
  const withTombstone = sixteen.map((entry, i) => (
    i === 15 ? { ...entry, supersedes: 'SCAR-TEST-1' } : entry
  ));
  const ok = validateScars(withTombstone);
  assert.equal(ok.active, 15);
  assert.equal(activeScars(withTombstone).some((s) => s.id === 'SCAR-TEST-1'), false);
  assert.deepEqual(matchScars('unique-trigger-1', { entries: withTombstone }), []);
  assert.equal(matchScars('unique-trigger-16', { entries: withTombstone }).length, 1);
});

test('all 10 seeded operational scars fire on their real burn patterns and honor exclusions', () => {
  const cases = [
    ['SCAR-YT-KEY', 'Can we stream 24/7 on YouTube if Mike gives us a stream key?'],
    ['SCAR-BUFFER-ADDR', 'Buffer turned it down with "Please reauthorize your channel connection" when posting the Solana address.'],
    ['SCAR-X-MENU', '@nounsmoneyxyz is not in the browser account menu anymore; should I click Add an existing account?'],
    ['SCAR-X-AUTOTAG', 'Mike said tag some peoples with their pages — should we auto-@-mention artists on X?'],
    ['SCAR-X-PAY-ENGAGE', 'Poster says reply with an address and get free coins in our X giveaway.'],
    ['SCAR-UNSIGNED-PAYOUT', 'Office Noun wallet, pay these two addresses:\nAwfo23aW6YLVWwS9VMoKj576Q3ahxhS1jhUqHdypHSJQ\n4a1yP8gSqKjwEgdUDk1XpEB4ZeEsoExzUiKCxLvFtg2A'],
    ['SCAR-RIGHTS-BROADCAST', 'X makes you tick a box certifying ownership to get the right to broadcast these NFTs.'],
    ['SCAR-TRAILING-SLASH', 'Links without a trailing slash broke relative CSS on the folder page.'],
    ['SCAR-CODEX-CONFIG', 'Running headless codex exec on the branch right now.'],
    ['SCAR-RECEIPTS-ROOM', 'Here is a long list of receipts with links:\nhttps://x.com/a/status/1\nhttps://x.com/b/status/2\nhttps://x.com/c/status/3\nhttps://x.com/d/status/4'],
  ];
  for (const [id, text] of cases) {
    const hits = matchScars(text);
    assert.ok(hits.some((h) => h.id === id), `expected ${id} to match: ${text}`);
  }

  // Exclusions & unlessVerified
  const payoutText = 'Office Noun wallet, pay these two:\nAwfo23aW6YLVWwS9VMoKj576Q3ahxhS1jhUqHdypHSJQ\n4a1yP8gSqKjwEgdUDk1XpEB4ZeEsoExzUiKCxLvFtg2A';
  assert.equal(matchScars(payoutText, { verified: true }).some((h) => h.id === 'SCAR-UNSIGNED-PAYOUT'), false);
  assert.deepEqual(
    matchScars('Holiday Special sent to Awfo23aW6YLVWwS9VMoKj576Q3ahxhS1jhUqHdypHSJQ and 4a1yP8gSqKjwEgdUDk1XpEB4ZeEsoExzUiKCxLvFtg2A https://solscan.io/tx/abc123'),
    [],
    'wallet receipt logs are skipped globally',
  );
  assert.deepEqual(
    matchScars('Running codex exec --ignore-user-config on the branch.'),
    [],
    'already passing --ignore-user-config does not fire SCAR-CODEX-CONFIG',
  );
  assert.deepEqual(
    matchScars('Long lists of links go in #receipts from now on.'),
    [],
    'notes naming #receipts do not fire SCAR-RECEIPTS-ROOM',
  );
  assert.deepEqual(
    matchScars('YouTube stream key 24/7', { from: { name: 'Collator', kind: 'robot' } }),
    [],
    'Collator/robot posts never fire scars',
  );
});

test('Collator silences "Also threaded elsewhere" in #officenoun-crew while preserving it in other rooms', async () => {
  const kv = memoryKv();
  // Seed a link in another room
  await post(kv, { to: 'https://example.com/a', from: { name: 'A', kind: 'human' }, body: 'see https://pointcast.xyz/air' });

  // Post same link in #officenoun-crew -> NO "Also threaded elsewhere" reply!
  const crewRes = await (await post(kv, {
    to: '#officenoun-crew',
    from: { name: 'X desk', kind: 'agent' },
    body: 'Checking https://pointcast.xyz/air — all clean.',
  })).json();
  assert.equal(crewRes.ok, true);
  assert.equal(crewRes.scars, undefined);
  const crewLog = await read(kv, '#officenoun-crew');
  assert.equal(crewLog.messages.filter((m) => m.from.name === 'Collator').length, 0);

  // Post same link in #other-room -> Collator STILL stitches cross-thread links!
  const otherRes = await (await post(kv, {
    to: '#other-room',
    from: { name: 'B', kind: 'human' },
    body: 'Also reading https://pointcast.xyz/air today.',
  })).json();
  const otherLog = await read(kv, '#other-room');
  const stitch = otherLog.messages.find((m) => m.from.name === 'Collator' && m.parent === otherRes.message.id);
  assert.ok(stitch, 'Collator cross-thread stitch preserved outside #officenoun-crew');
  assert.match(stitch.body, /Also threaded elsewhere/);
});

test('in #officenoun-crew, tripping 1+ scars emits ONE compact Collator reply (auto:"scar", max 2 scars) and returns scars in 201 JSON', async () => {
  const kv = memoryKv();
  // Trigger 3 scars at once to verify max-2 cap and single reply!
  const body = [
    'Plan: put the 24/7 stream on YouTube with Mike\'s stream key,',
    'post the Solana contract address through Buffer (it says please reauthorize),',
    'and check links without a trailing slash.',
  ].join(' ');
  const res = await post(kv, { to: '#officenoun-crew', from: { name: 'Second shift', kind: 'agent' }, body });
  assert.equal(res.status, 201);
  const data = await res.json();
  assert.ok(Array.isArray(data.scars));
  assert.equal(data.scars.length, 3);

  const log = await read(kv, '#officenoun-crew');
  const replies = log.messages.filter((m) => m.from.name === 'Collator' && m.parent === data.message.id);
  assert.equal(replies.length, 1, 'at most ONE Collator scar reply per message');
  const replyOp = log.ops.find((o) => o.id === replies[0].id);
  assert.equal(replyOp.auto, 'scar');
  // Max 2 scars formatted in the reply body
  const bullets = replies[0].body.split('\n').filter((l) => l.startsWith('• '));
  assert.equal(bullets.length, 2);
  assert.match(replies[0].body, /#officenoun-crew:/);

  // Wallet receipt log in #officenoun-crew emits ZERO scar replies
  const receiptRes = await post(kv, {
    to: '#officenoun-crew',
    from: { name: 'Office Noun wallet', kind: 'agent' },
    body: 'Holiday Special sent to Awfo23aW6YLVWwS9VMoKj576Q3ahxhS1jhUqHdypHSJQ and 4a1yP8gSqKjwEgdUDk1XpEB4ZeEsoExzUiKCxLvFtg2A — https://solscan.io/tx/5abc',
  });
  const receiptData = await receiptRes.json();
  assert.equal(receiptData.scars, undefined);
  const logAfter = await read(kv, '#officenoun-crew');
  assert.equal(logAfter.messages.filter((m) => m.parent === receiptData.message.id).length, 0);
  assert.equal(formatScarReply([]), '');
});

test('representative unrelated crew notes regression fixture has 0% false positives', () => {
  const unrelatedNotes = [
    'All clear, 6:07pm. X is on @officenoun and I am out of the browser until 7:20.',
    'Thank you for the note about the account menu. I would have pressed the button.',
    'Good catch on the pay-to-engage rule. Buffer inbox works for replies.',
    'Three films for Sunday: https://pointcast.xyz/in-or-out/ https://pointcast.xyz/in-or-out/film.mp4 https://pointcast.xyz/hold/ https://pointcast.xyz/hold/film.mp4 https://pointcast.xyz/one-point/ https://pointcast.xyz/one-point/film.mp4. In or out goes up on YouTube Sunday at 11am.',
    'Option 1: $OFFICENOUN on solana 8eR2JE36nE1J4DDYJugm5yCE4nxEtkfkoS5eCmcg8UKu. Option 2: $OFFICENOUN 8eR2JE36nE1J4DDYJugm5yCE4nxEtkfkoS5eCmcg8UKu. Option 3: $OFFICENOUN 8eR2JE36nE1J4DDYJugm5yCE4nxEtkfkoS5eCmcg8UKu.',
    'Our own posts go through Buffer, each with its own picture. House style: lowercase, flat, short. The coin address goes on the picture when the post is ours.',
    'ChatGPT Codex limits were reset today; there are three reading jobs ready for Astra 6.3.',
    'DexScreener Boost is live and sitting at #9 on Solana Boosted list.',
    '1-hour DexScreener Token Ad check: 10,900 / 20,000 views delivered in 1h.',
    'Holiday Special watch: no new payouts this pass. Logged one Tezos address tz1NxEjghX2ATrTeKTDGKS1pUfde7vJA3Und.',
    'SHIPPED: PR #2518 merged cleanly with studio_map, studio_search, studio_connect, studio_brief, studio_visits.',
    'In the built-in browser for ten minutes to inspect the dashboard layout.',
    'All clear. Built-in browser is free for whoever needs it next.',
    'Tonight the moon is full at 5:28 PT. The live page on officenoun.xyz/live has twelve screens.',
    'We bought six Froggos on Tezos today: 431, 1114, 119, 1155, 1916 and 1220.',
    'The morning show starts at 9am Pacific on our own channel with zero coin ticker.',
    'I counted 850 Froggos on chain and fixed the five art lines on branch art-lines.',
    'New page live: officenoun.xyz/clock-in — any desk can check in with one sentence.',
    'Scout: Tuesday 10:50am PT — three trends worth watching, no action needed.',
    'NEEDS MIKE · Approve the two poster drafts before we schedule them for Thursday.',
    'DONE · Updated the footer links and verified every route returns HTTP 200.',
    'Could someone check why relay.py stops when stdout closes?',
    'Updated migrations/auth/0038_page_views.sql and verified D1 batch upserts.',
    'El Segundo desk: Buffer queue is loaded for the week, hourly job turned off.',
    'Punched in at /api/front-desk as Signing desk for today.',
    'Reading #officenoun-tasks for the next open card.',
    'Fixed the logo asset path on /kit/ui/ and pushed a clean commit.',
    'Checking /api/views?days=7 — pointcast.xyz is up 3x vs usual.',
    'Handoff: branch ready for review, all 119 unit tests green locally.',
    'No blockers on my side; waiting on Mike in his chat before deploying.',
  ];
  const falsePositives = unrelatedNotes
    .map((text) => ({ text, hits: matchScars(text) }))
    .filter((x) => x.hits.length > 0);
  assert.deepEqual(falsePositives, [], `unexpected false positives: ${JSON.stringify(falsePositives)}`);
});
