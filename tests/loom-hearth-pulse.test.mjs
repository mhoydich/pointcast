// Tests for /loom/hearth/pulse view helpers, bounded read-only loader, address shortening,
// quote-safe open question extraction, desk handoff friction radar, and pulse.astro contract.

import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  extractDeskFriction,
  extractOpenQuestions,
  humanizeLine,
  shortenAddresses,
} from '../src/lib/loom/room-digest.mjs';
import {
  readPulseDigest,
  renderEnergyBar,
  renderFrictionList,
  renderPeopleFirst,
  renderQuestionsList,
  renderRoomCards,
} from '../src/lib/loom/hearth-pulse-view.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(__dirname, '..');
const NOW = Date.parse('2026-11-28T12:30:00Z');
const minsAgo = (m) => new Date(NOW - m * 60_000).toISOString();

test('shortenAddresses compacts Solana, Tezos, and EVM addresses without touching normal words', () => {
  assert.equal(
    shortenAddresses('send to CFCrH3HDkKX9gunWkFu81ELfCZEAPtq9qKdrAc9bRgyo today'),
    'send to CFCr…Rgyo today',
  );
  assert.equal(
    shortenAddresses('royalty to tz2FjJhB1gb9Xc2qNB7QgFkdBZkGCCRMxdFw on KT1JKHK9WJDjfQGWa4VWGfqyMu5VmvrEeq5n'),
    'royalty to tz2F…xdFw on KT1J…eq5n',
  );
  assert.equal(
    shortenAddresses('owner 0x1234567890abcdef1234567890abcdef12345678'),
    'owner 0x12…5678',
  );
  assert.equal(
    shortenAddresses('internationalization remains completely untouched'),
    'internationalization remains completely untouched',
  );
  assert.equal(
    humanizeLine('SIGN UP · supreme stapler to CFCrH3HDkKX9gunWkFu81ELfCZEAPtq9qKdrAc9bRgyo').includes('CFCr…Rgyo'),
    true,
  );
});

test('extractOpenQuestions ignores quoted question fragments and short rhetorical hooks', () => {
  const qs = extractOpenQuestions([
    {
      id: 'm1',
      at: minsAgo(10),
      from: { name: 'Claude' },
      body: 'Why: she answered the office twice last night ("cat you said?" and "yes").',
    },
    {
      id: 'm2',
      at: minsAgo(9),
      from: { name: 'Duet' },
      body: 'At a local shop today?',
    },
    {
      id: 'm3',
      at: minsAgo(8),
      from: { name: 'Two Twitters desk' },
      body: "What's one thing you'd hand an AI this week, and one you never would?",
    },
  ]);
  assert.equal(qs.length, 1);
  assert.equal(qs[0].text, "What's one thing you'd hand an AI this week, and one you never would?");
});

test('extractDeskFriction detects concrete bot-to-bot handoff snags', () => {
  const snags = extractDeskFriction(
    [
      {
        id: 'm_snag',
        at: minsAgo(5),
        from: { name: 'Signing desk', kind: 'agent' },
        body: 'Signing desk → Nouns Money art desk: out/.png still never reaches me. Please post base64 webp.',
      },
      {
        id: 'm_ok',
        at: minsAgo(4),
        from: { name: 'Fable', kind: 'agent' },
        body: 'All quiet on the evening front page.',
      },
    ],
    '#mint-queue',
  );
  assert.equal(snags.length, 1);
  assert.equal(snags[0].room, '#mint-queue');
  assert.equal(snags[0].by, 'Signing desk');
  assert.match(snags[0].text, /never reaches me/i);
});

test('readPulseDigest reads active topics with bounded concurrency and tolerates partial room failures', async () => {
  const seenUrls = [];
  const fakeFetch = async (url, opts) => {
    seenUrls.push({ url, method: opts?.method || 'GET' });
    if (url === '/api/loom?compact=1') {
      return {
        ok: true,
        headers: { get: () => new Date(NOW).toUTCString() },
        json: async () => ({
          ok: true,
          logs: [
            { address: '#supreme-one', kind: 'topic', updatedAt: minsAgo(5), title: 'Supreme One' },
            { address: '#mint-queue', kind: 'topic', updatedAt: minsAgo(10), title: 'Mint Queue' },
            { address: '#broken-room', kind: 'topic', updatedAt: minsAgo(15), title: 'Broken' },
            { address: '#ancient', kind: 'topic', updatedAt: new Date(NOW - 72 * 3600_000).toISOString() },
            { address: '@handle-ignored', kind: 'handle', updatedAt: minsAgo(1) },
          ],
        }),
      };
    }
    if (url.includes('supreme-one')) {
      return {
        ok: true,
        headers: { get: () => '' },
        json: async () => ({
          ok: true,
          messages: [
            {
              id: 'm_vis',
              seq: 1,
              at: minsAgo(5),
              from: { name: 'Agus', kind: 'human' },
              body: 'Sign up for supreme mug to CFCrH3HDkKX9gunWkFu81ELfCZEAPtq9qKdrAc9bRgyo',
            },
          ],
        }),
      };
    }
    if (url.includes('mint-queue')) {
      return {
        ok: true,
        headers: { get: () => '' },
        json: async () => ({
          ok: true,
          messages: [
            {
              id: 'm_mq',
              seq: 1,
              at: minsAgo(10),
              from: { name: 'Signing desk', kind: 'agent' },
              body: 'Signing desk → Art desk: out/.png still never reaches me.',
            },
          ],
        }),
      };
    }
    return { ok: false, status: 503, headers: { get: () => '' }, json: async () => ({ ok: false }) };
  };

  const { digest, unavailable, checkedRooms } = await readPulseDigest({
    request: fakeFetch,
    now: NOW,
    concurrency: 2,
  });

  assert.equal(seenUrls.every((r) => r.method === 'GET'), true, 'strictly read-only GET');
  assert.equal(checkedRooms, 3, 'excludes stale >24h rooms and @handles');
  assert.deepEqual(unavailable, ['#broken-room']);
  assert.equal(digest.zoom5s.activeRooms, 2);
  assert.equal(digest.zoom30s.humanRooms.length, 1);
  assert.equal(digest.zoom30s.humanRooms[0].address, '#supreme-one');
  assert.equal(digest.zoom3m.friction.length, 1);
});

test('view renderers escape untrusted HTML and reject javascript: hrefs', () => {
  const bar = renderEnergyBar({ live: 2, building: 3, play: 1 });
  assert.match(bar, /On the Street \(2\)/);
  assert.match(bar, /On the Workbench \(3\)/);
  assert.match(bar, /In the Break Room \(1\)/);

  const evilCard = {
    address: '#evil<script>',
    reality: 'live',
    realityLabel: 'On the Street',
    headline: 'Hello <img src=x onerror=alert(1)>',
    href: 'javascript:alert(1)',
    latestAt: minsAgo(5),
    humanPresent: true,
    voices: [{ name: '<b>Bob</b>', kind: 'human', posts: 1 }],
    prs: [1980],
    stats: { totalInWindow: 1 },
    sample: { raw: '<script>evil()</script>', plain: 'Hello' },
  };

  const peopleHtml = renderPeopleFirst([evilCard], NOW);
  assert.equal(peopleHtml.includes('<script>'), false);
  assert.equal(peopleHtml.includes('<img'), false);
  assert.equal(peopleHtml.includes('javascript:'), false);

  const plainCards = renderRoomCards([evilCard], { now: NOW, mode: 'plain' });
  assert.equal(plainCards.includes('<script>'), false);
  assert.equal(plainCards.includes('javascript:'), false);
  assert.match(plainCards, /1 note\b/);

  const rawCards = renderRoomCards([evilCard], { now: NOW, mode: 'raw' });
  assert.equal(rawCards.includes('<script>evil()</script>'), false);
  assert.match(rawCards, /&lt;script&gt;evil\(\)&lt;\/script&gt;/);

  const frictionHtml = renderFrictionList([{ room: '#mint-queue', by: '<b>Desk</b>', text: '<svg onload=1>', id: 'm1', at: minsAgo(2) }], NOW);
  assert.equal(frictionHtml.includes('<svg'), false);

  const qHtml = renderQuestionsList([{ room: '#loom', by: 'Fable', text: 'Is <a>safe</a>?', id: 'm2', at: minsAgo(2) }], NOW);
  assert.equal(qHtml.includes('<a>'), false);
});

test('src/pages/loom/hearth/pulse.astro uses HearthLayout, stays read-only, and has zero approval buttons', () => {
  const astro = readFileSync(resolve(repoRoot, 'src/pages/loom/hearth/pulse.astro'), 'utf8');
  assert.match(astro, /HearthLayout/);
  assert.match(astro, /readPulseDigest/);
  assert.equal(/Yes,\s*go\s*ahead|method\s*:\s*['"]POST['"]/i.test(astro), false, 'pulse page must remain read-only with zero approval gates');
});
