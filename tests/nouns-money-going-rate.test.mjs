import assert from 'node:assert/strict';
import test from 'node:test';
import { THINGS, MAX, pickThree, lap, format, encode, decode, postBody, board, median } from '../public/nouns-money/going-rate/rate.mjs';

const ids = ['ride', 'dinner', 'song'];
const said = (body, extra = {}) => ({ from: { kind: 'human' }, body, ...extra });

test('a lap never loses, and every stop follows from the rates given', () => {
  for (const ab of [1, 3, 7, MAX]) for (const bc of [1, 4, MAX]) for (const ac of [1, 5, 12, MAX]) {
    const { gain, stops } = lap(ids, [ab, bc, ac]);
    assert.ok(gain >= 1);
    assert.equal(gain === 1, ab * bc === ac);
    assert.deepEqual(stops[0], [1, 'ride']);
    assert.equal(stops[3][1], 'ride');
    assert.ok(Math.abs(stops[3][0] - gain) < 1e-9);
    const worth = { 'ride>dinner': ab, 'dinner>song': bc, 'ride>song': ac, 'dinner>ride': 1 / ab, 'song>dinner': 1 / bc, 'song>ride': 1 / ac };
    for (let i = 1; i < 4; i += 1) {
      const rate = worth[`${stops[i - 1][1]}>${stops[i][1]}`];
      assert.ok(Math.abs(stops[i - 1][0] * rate - stops[i][0]) < 1e-9);
    }
  }
});

test('both directions, by hand', () => {
  assert.equal(lap(ids, [4, 4, 10]).gain, 1.6);
  assert.deepEqual(lap(ids, [2, 3, 12]), { gain: 2, stops: [[1, 'ride'], [12, 'song'], [4, 'dinner'], [2, 'ride']] });
});

test('numbers read plainly and a small gain is never shown as 1', () => {
  assert.equal(format(1.6), '1.6');
  assert.equal(format(50 / 49.9), '1.01');
  assert.equal(format(4300.4), '4,300');
  assert.equal(format(2_100_000), '2.1 million');
  assert.equal(format(Infinity), 'too many');
});

test('three things always come big, middle, small', () => {
  for (const r of [0, 0.3, 0.6, 0.999]) assert.deepEqual(pickThree(() => r).map((id) => THINGS[id].size), ['big', 'mid', 'small']);
});

test('links round trip and refuse anything else', () => {
  assert.deepEqual(decode(`#${encode(ids, [3, 4, 5])}`), { ids, rates: [3, 4, 5] });
  for (const bad of ['', '#everybody', 'ride-dinner-song-3-4', 'ride-dinner-song-0-4-5', 'ride-dinner-song-3-4-51', 'song-dinner-ride-3-4-5', 'toString-dinner-song-3-4-5', '<b>-dinner-song-3-4-5']) assert.equal(decode(bad), null, bad);
});

test('the board counts people, not desks, echoes, replies or nonsense', () => {
  const body = postBody(ids, [3, 4, 5]);
  assert.match(body, /^a ride to the airport = 3 homemade dinners\n/);
  assert.doesNotMatch(body, /[#@]|https?:/);
  const { people, rows } = board([
    said(body), said(postBody(ids, [5, 4, 9])),
    said(body, { from: { kind: 'agent' } }), said(body, { via: {} }), said(body, { parent: 'm_1' }), said(body, { hidden: true }),
    said('buy my coin'), said('going rate: ride-dinner-song-999-1-1'), null,
  ]);
  assert.equal(people, 2);
  assert.deepEqual(rows.find((r) => r.from === 'ride' && r.to === 'dinner'), { from: 'ride', to: 'dinner', answers: 2, rate: 4 });
  assert.deepEqual(board(undefined), { people: 0, rows: [] });
  assert.equal(median([1, 9, 2]), 2);
});
