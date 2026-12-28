import { test } from 'node:test';
import assert from 'node:assert/strict';
import { EDITION, EVENT, jumps, result, sea, tide } from '../public/float/tide.mjs';
import { read } from '../public/pray/float/scene.js';
import { isStandaloneStaticRoom } from '../src/lib/standalone-static-rooms.mjs';
import { playlist, program } from '../src/lib/float/playlist.mjs';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
const file = name => readFileSync(join(import.meta.dirname, '..', name), 'utf8');
const page = file('public/float/index.html');
const now = Date.parse('2026-12-28T21:00:00Z');
const reading = { observedAt: '2026-12-28T20:26:00.000Z', heightM: 1.3, dominantPeriodS: 13 };
const packet = { schemaVersion: 'pointcast-waves-v1', station: { id: '46221' }, observation: reading };

test('the invitation opens the exact five-second film edition and a private way back to the fire', () => {
  const gift = read(EDITION);
  assert.equal(gift.secs, 5);
  assert.equal(gift.glass, 4821);
  assert.equal(gift.thread, '88ec');
  assert.equal(gift.day, 20261228);
  assert.ok(page.includes('/pray/float/' + EDITION));
  assert.ok(page.includes('/pray/float/#fire'));
  for (const p of ['/float', '/float/', '/float/room.mjs']) assert.ok(isStandaloneStaticRoom(p));
  for (const p of ['/floats', '/b/float', '/float-me']) assert.equal(isStandaloneStaticRoom(p), false);
});

test('the clock accepts only plausible, recent observations from the intended buoy', () => {
  assert.deepEqual(sea(packet, now), { period: 13, height: 1.3, at: reading.observedAt, live: true });
  const practice = { period: 10, height: null, at: null, live: false };
  for (const p of [undefined, null, {}, { ...packet, station: { id: '000' } }, { ...packet, schemaVersion: 'v0' }]) assert.deepEqual(sea(p, now), practice);
  for (const patch of [{ heightM: 45 }, { dominantPeriodS: '13' }, { dominantPeriodS: 0 }, { heightM: NaN },
    { dominantPeriodS: Infinity }, { observedAt: 'not a date' }, { observedAt: '2026-12-29T18:00:00Z' }]) {
    assert.deepEqual(sea({ ...packet, observation: { ...reading, ...patch } }, now), practice);
  }
  assert.deepEqual(sea(packet, Date.parse(reading.observedAt) + 5400001), practice);
});

test('everyone gets the same crest, including just before or after the second turns', () => {
  for (const period of [3, 8.1, 10, 13, 24, 35]) {
    const t = Math.floor(now / (period * 1000)) * period * 1000;
    assert.equal(tide(period, t).height, 1);
    assert.equal(tide(period, t - 123).until, 123);
    assert.equal(tide(period, t + 123).until, period * 1000 - 123);
    for (const dx of [-651, -650, -20, 0, 650, 651]) {
      assert.deepEqual(result(period, t + dx), { beat: t, offset: dx, hit: Math.abs(dx) <= 650 });
    }
  }
});

test('live signals drop local echoes, old messages, duplicates, chat and untrusted payloads', () => {
  const s = { event: EVENT, id: 'signal-a', sid: 'visitor1', x: 2500, hue: 42, at: now };
  const seen = new Map();
  const take = signals => jumps({ signals }, 'self', seen, now);
  assert.deepEqual(take({}), []);
  assert.deepEqual(take([null, {}, { ...s, at: now - 5001 }, { ...s, at: now + 2000 }, { ...s, sid: 'self' },
    { ...s, event: 'chat' }, { ...s, at: Infinity }, { ...s, id: 'x'.repeat(81) }]), []);
  assert.deepEqual(take([s, s, { ...s, id: 'b', x: 7500, hue: 180 }]), [{ hit: true, side: -1 }, { hit: false, side: 1 }]);
  assert.deepEqual(take([s]), []);
  assert.equal(take(Array.from({ length: 900 }, (_, i) => ({ ...s, id: String(i) }))).length, 80);
  jumps({ signals: [] }, 'self', seen, now + 8000);
  assert.equal(seen.size, 0);
});

test('live HLS advances in six-second steps with the same timestamps and discontinuity numbers across lap boundaries', () => {
  const master = file('public/_redirects').match(/^\/float\/tape\/\* (https:\/\/cdn\.jsdelivr\.net\/gh\/mhoydich\/pointcast@[a-f0-9]{40}\/media\/float\/tape\/:splat) 302$/m);
  assert.ok(master);
  assert.ok(page.includes('/float/live.m3u8'));
  const known = new Map(), seen = new Set();
  for (let dt = 0; dt <= 126000; dt += 1000) {
    const lines = playlist(now + dt).trim().split('\n');
    assert.equal(lines[0], '#EXTM3U');
    assert.equal(lines.filter(l => l.startsWith('#EXTINF:6.')).length, 6);
    assert.ok(lines.includes('#EXT-X-MAP:URI="/float/tape/head.mp4"'));
    assert.ok(!lines.includes('#EXT-X-ENDLIST'));
    const start = +lines.find(l => l.startsWith('#EXT-X-MEDIA-SEQUENCE:')).split(':')[1];
    assert.equal(start, Math.floor((now + dt) / 6000) - 6);
    let disc = +lines.find(l => l.startsWith('#EXT-X-DISCONTINUITY-SEQUENCE:')).split(':')[1];
    let i = start, wall;
    for (const l of lines) {
      if (l === '#EXT-X-DISCONTINUITY') disc++;
      if (l.startsWith('#EXT-X-PROGRAM-DATE-TIME:')) wall = Date.parse(l.slice(l.indexOf(':') + 1));
      if (l.startsWith('/float')) {
        assert.match(l, /^\/float\/tape\/sea-0[0-9]\.m4s$/);
        assert.equal(disc, Math.floor(i / 10)); assert.equal(wall, i * 6000);
        if (known.has(i)) assert.deepEqual(known.get(i), [l, disc, wall]);
        known.set(i++, [l, disc, wall]); seen.add(l);
      }
    }
    assert.equal(i, start + 6);
  }
  assert.equal(seen.size, 10);
});

test('stream cannot be cached as a static playlist and only handles reads', async () => {
  for (const [method, status] of [['GET', 200], ['HEAD', 200], ['OPTIONS', 204], ['POST', 405]]) {
    const res = program(new Request('https://pointcast.xyz/float/live.m3u8', { method }), now);
    assert.equal(res.status, status);
    assert.equal(res.headers.get('Cache-Control'), 'no-store');
    assert.equal(res.headers.get('Content-Type'), 'application/vnd.apple.mpegurl');
    assert.equal(res.headers.get('Access-Control-Allow-Origin'), '*');
    assert.equal(await res.text(), method === 'GET' ? playlist(now) : '');
  }
});
