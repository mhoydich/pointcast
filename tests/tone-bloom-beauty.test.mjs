import test from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULTS, normalizeState, renderSVG, lissajousPoints, stateSearch, stateFromSearch, makeScore, soundEvent } from '../public/tone-bloom-research/beauty/beauty-core.mjs';

test('shared score round-trips every control without hidden randomness', () => {
  const state = { seed: 934, ratio: '3:5', repeats: 11, phase: 137, palette: 'night', tempo: 121 };
  assert.deepEqual(stateFromSearch(stateSearch(state)), state);
  assert.equal(renderSVG(state), renderSVG(stateFromSearch(stateSearch(state))));
  assert.deepEqual(makeScore(state).state, state);
});
test('untrusted URL state is bounded and cannot inject SVG markup', () => {
  const state = stateFromSearch('?seed=NaN&repeats=999999&phase=-20&ratio=%3Cscript%3E&palette=__proto__&tempo=0');
  assert.deepEqual(state, { ...DEFAULTS, repeats: 12, phase: 0, tempo: 48 });
  assert.doesNotMatch(renderSVG({ palette: '<script>', seed: '<script>' }), /<script>/);
  assert.equal(normalizeState({ palette: 'constructor' }).palette, 'orchid');
});
test('integer-frequency Lissajous curves close and stay within the declared radius', () => {
  for (const ratio of ['1:1', '2:3', '3:4', '3:5', '5:8']) {
    const points = lissajousPoints({ ratio });
    assert.ok(Math.hypot(points.at(0)[0] - points.at(-1)[0], points.at(0)[1] - points.at(-1)[1]) < 1e-9);
    assert.ok(points.every(point => point.every(n => Math.abs(n) <= 222)));
  }
});
test('the seed varies only ornament, not the mathematical curve or sound', () => {
  assert.notEqual(renderSVG({ seed: 1 }), renderSVG({ seed: 2 }));
  assert.deepEqual(lissajousPoints({ seed: 1 }), lissajousPoints({ seed: 2 }));
  assert.deepEqual(soundEvent({ seed: 1 }, 3), soundEvent({ seed: 2 }, 3));
});
test('sound exactly follows the declared pitch ratio, tempo, and repeat cycle', () => {
  const first = soundEvent({ ratio: '2:3', tempo: 120, repeats: 5 }, 0);
  assert.deepEqual(first, { frequencies: [220, 330], seconds: .5, index: 0 });
  assert.deepEqual(soundEvent({ repeats: 5 }, 5), soundEvent({ repeats: 5 }, 0));
  assert.deepEqual(soundEvent({ ratio: '5:8' }, 1).frequencies, [352]);
});
