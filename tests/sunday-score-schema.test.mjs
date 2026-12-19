import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { ENGINE_VERSION, SCORE_SCHEMA, SLUGS, LIMITS, demoScore, validateScore } from '../public/sunday/protocol.mjs';
const schema = JSON.parse(readFileSync(new URL('../public/sunday/score.schema.json', import.meta.url), 'utf8'));
// Ajv is already present in PointCast's dependency lock; this adds no dependency.
const Ajv2020 = createRequire(import.meta.url)('ajv/dist/2020.js').default;
const structural = new Ajv2020({ allErrors: true }).compile(schema);
const runtimeAccepts = score => { try { validateScore(score); return true; } catch { return false; } };

test('published schema compiles and matches runtime version and bounds', () => {
  assert.equal(schema.properties.schema.const, SCORE_SCHEMA);
  assert.equal(schema.properties.engine.const, ENGINE_VERSION);
  assert.deepEqual(schema.properties.instrument.enum, SLUGS);
  assert.equal(schema.properties.events.maxItems, LIMITS.maxEvents);
  assert.equal(schema.properties.durationMs.maximum, LIMITS.maxScoreMs);
  for (const score of [...SLUGS.map(demoScore), ...schema.examples]) {
    assert.equal(structural(score), true, JSON.stringify(structural.errors));
    assert.equal(runtimeAccepts(score), true);
  }
});

test('structural schema and runtime reject the same malformed public boundary cases', () => {
  const base = demoScore('window');
  const changeEvent = patch => ({ ...base, events: [{ ...base.events[0], ...patch }] });
  const invalid = [
    { ...base, schema: 'tone-bloom.score.v2' }, { ...base, engine: 'arbitrary-script' },
    { ...base, instrument: 'unknown' }, { ...base, extra: true }, { ...base, version: 2 },
    { ...base, events: [] }, { ...base, events: Array(257).fill(base.events[0]) },
    changeEvent({ midi: 35 }), changeEvent({ midi: 97 }), changeEvent({ midi: 60.5 }),
    changeEvent({ velocity: -0.1 }), changeEvent({ velocity: 1.1 }),
    changeEvent({ durationMs: 49 }), changeEvent({ durationMs: 6001 }),
    changeEvent({ atMs: -1 }), changeEvent({ atMs: 119951 }), changeEvent({ atMs: 0.5 }),
    changeEvent({ execute: 'code' }), { ...base, events: [null] },
  ];
  for (const score of invalid) {
    assert.equal(structural(score), false, JSON.stringify(score));
    assert.equal(runtimeAccepts(score), false, JSON.stringify(score));
  }
});

test('schema explicitly delegates arithmetic invariants to the runtime validator', () => {
  assert.match(schema.$comment, /twelve overlapping/);
  const base = demoScore('window');
  const invalid = [
    { ...base, durationMs: 100 },
    { ...base, durationMs: 120000, events: [{ atMs: 119000, midi: 60, velocity: 0.5, durationMs: 6000 }] },
    { ...base, durationMs: 2200, events: Array(13).fill(base.events[0]) },
  ];
  for (const score of invalid) {
    assert.equal(structural(score), true, 'Arithmetic invariant is intentionally runtime-owned.');
    assert.equal(runtimeAccepts(score), false);
  }
  const cup = { ...base, instrument: 'cup', durationMs: 16000, events: [{ ...base.events[0], durationMs: 16000 }] };
  assert.equal(structural(cup), true); assert.equal(runtimeAccepts(cup), true);
  cup.events[0].durationMs = 16001;
  assert.equal(structural(cup), false); assert.equal(runtimeAccepts(cup), false);
});
