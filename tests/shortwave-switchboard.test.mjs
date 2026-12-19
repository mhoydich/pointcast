import test from 'node:test';
import assert from 'node:assert/strict';
import schedule from '../src/data/courts-schedule.json' with { type: 'json' };
import {
  CALL_MS, LOCATION_ID, PARK_ID, QUESTION, courtSignal, postedSessions, recSessions, townLine,
} from '../src/lib/rec-park.mjs';

const now = Date.parse('2026-12-12T19:00:00-08:00');
const iso = delta => new Date(now + delta).toISOString();
const park = schedule.courts.find(c => c.id === PARK_ID);
const wait = { status: 'single', support: 1, value: '1-4', ageMin: 44, liveUntil: iso(30_000) };
const feed = reading => ({
  serverTime: iso(0),
  courts: [
    { id: 'courts', live: { readings: { wait } } },
    { id: PARK_ID, live: { readings: { wait: reading } } },
  ],
});

test('only a recent Rec Park report can describe the rack, up to its exact expiry', () => {
  assert.equal(courtSignal(feed(wait), now).title, '1–4 paddles');
  assert.equal(courtSignal(feed(wait), now + 30_000), null);
  assert.equal(courtSignal(feed(null), now), null);
  assert.equal(courtSignal(feed({ ...wait, value: '0' }), now).title, 'Empty rack');
  assert.equal(courtSignal(feed({ ...wait, value: 'booked' }), now).title, 'No open court');
  for (const change of [{ value: 'cant' }, { support: 0 }, { liveUntil: 'invalid' }, { ageMin: 45 }, { status: 'none' }]) {
    assert.equal(courtSignal(feed({ ...wait, ...change }), now), null);
  }
  assert.equal(courtSignal({ ...feed(wait), serverTime: iso(-180_000) }, now), null);
});

test('one recent question, with town replies isolated from field evidence and agent chatter', () => {
  const q = { at: iso(-90_000), text: QUESTION, via: 'page' };
  const note = { at: iso(-15_000), text: '↩ guest · #RecPark just finishing', via: 'bar' };
  const ignored = [
    { ...note, at: iso(-100_000) }, { ...note, via: 'agent' }, { ...note, text: '#recpark-west' },
    { ...note, at: iso(60_000) }, { ...note, at: iso(-CALL_MS) },
  ];
  assert.equal(townLine([q, ...ignored], now).message, undefined);
  assert.deepEqual(townLine([note, q, ...ignored], now), { question: q, message: note });
  assert.equal(townLine([q], now + CALL_MS).question, undefined);
});

test('use session registration, even when the section shows zero openings', () => {
  const session = {
    id: 'one', locationId: LOCATION_ID, capacity: 24, participantCount: 4,
    startsAt: iso(60_000), endsAt: iso(180_000),
  };
  const section = {
    name: '3.5 Intermediate Drop In - December', status: 'ACTIVE', openSlots: 0, defaultPrice: 500,
    sessions: [session, session, { ...session, id: 'two', canceledAt: iso(0) },
      { ...session, id: 'three', locationId: 'another-park' }, { ...session, id: 'four', participantCount: null }],
  };
  const program = sections => ({ data: { programName: 'Drop-in Pickleball', sections } });
  const results = recSessions(program([section]));
  assert.equal(results.length, 2);
  assert.deepEqual(results[0], { level: '3.5', start: now + 60_000, end: now + 180_000, fee: '$5', count: 4, capacity: 24 });
  assert.equal(results[1].count, null);
  assert.deepEqual(recSessions(program([{ ...section, canceledAt: iso(0) }])), []);
  assert.deepEqual(recSessions(program([])), []);
  assert.throws(() => recSessions({}));
});

test('offline fallback reproduces the 22 December dates, with no December 5, seat counts or January extrapolation', () => {
  const all = postedSessions(park.blocks, Date.parse('2026-12-01T12:00:00-08:00'));
  assert.equal(all.length, 22);
  assert.equal(all.filter(s => s.level === '3.5').length, 7);
  assert.ok(all.every(s => s.count === null && s.capacity === null));
  assert.equal(all[0].start, Date.parse('2026-12-04T09:00:00-08:00'));
  assert.equal(all[1].start, Date.parse('2026-12-06T09:00:00-08:00'));
  assert.equal(all.at(-1).end, Date.parse('2026-12-28T19:00:00-08:00'));
  assert.deepEqual(postedSessions(park.blocks, Date.parse('2026-12-29T00:00:00-08:00')), []);
});
