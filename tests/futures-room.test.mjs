import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { FUTURES_CASES, FUTURES_SOURCES, FUTURES_MODEL_VERSION, caseDefaults } from '../src/data/futures-room.mjs';
import { calculateFuturesCase, compareFuturesCase, validateAssumptions, defaultFuturesState, exportFuturesState, restoreFuturesState, publicFuturesCase } from '../src/lib/futures-room.mjs';

const values = result => Object.fromEntries(result.outputs.map(metric => [metric.id, metric.value]));
const near = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1e-8, `${actual} differs from ${expected}`);

test('agreed fictional café reproduces the seed without extra payroll', () => {
  const result = calculateFuturesCase('business', caseDefaults('business'));
  assert.equal(result.valid, true);
  const output = values(result);
  assert.equal(output.revenue, 32760);
  assert.equal(output.contribution, 22932);
  near(output.result, 3932);
  assert.equal(output.breakEven, 150);
  assert.equal(output.assumedCapacity, 240);
  assert.equal(output.capacityHeadroom, 60);
});

test('whole-order ceiling respects exact and fractional break-even boundaries', () => {
  for (const [input, expected] of [
    [{ ticket: 2, days: 25, variablePercent: 80 }, 1900],
    [{ ticket: 2.5, days: 19, variablePercent: 68 }, 1250],
    [{ ticket: 5, days: 19, variablePercent: 68 }, 625],
    [{ ticket: 7, days: 26, variablePercent: 30 }, 150],
    [{ ticket: 2, days: 25, variablePercent: 79.9 }, 1891],
    [{ ticket: 100, days: 31, variablePercent: 0, fixedCosts: 0 }, 0],
    [{ ticket: 0.1, days: 1, variablePercent: 99.9, fixedCosts: 200000 }, 2000000000],
  ]) {
    const result = calculateFuturesCase('business', { ...caseDefaults('business'), ...input });
    assert.equal(result.valid, true);
    assert.equal(values(result).breakEven, expected);
  }
});

test('invalid, missing, impossible and fractional quantities fail clearly', () => {
  for (const input of [{ ticket: 0 }, { ticket: -1 }, { days: 0 }, { days: 32 }, { days: 1.5 }, { orders: -1 }, { orders: 180.5 }, { orders: NaN }, { fixedCosts: Infinity }, { variablePercent: 100 }, { dailyHours: 25 }, { ticket: null }]) {
    const result = calculateFuturesCase('business', { ...caseDefaults('business'), ...input });
    assert.equal(result.valid, false, JSON.stringify(input));
    assert.ok(result.errors.length);
    assert.deepEqual(result.outputs, []);
  }
  assert.ok(validateAssumptions('spaces', { ...caseDefaults('spaces'), sessionHours: 24, hoursPerWeek: 12 }).length);
  assert.ok(validateAssumptions('spaces', { ...caseDefaults('spaces'), accessReserve: 800 }).length);
  assert.ok(validateAssumptions('clothing', { ...caseDefaults('clothing'), layers: 2.5 }).length);
  assert.ok(validateAssumptions('clothing', { ...caseDefaults('clothing'), material: 'certified protective fabric' }).length);
});

test('single-input changes record deltas and leave independent outputs alone', () => {
  const a = caseDefaults('business'), b = { ...a, ticket: 8 };
  const comparison = compareFuturesCase('business', a, b);
  assert.equal(comparison.valid, true);
  assert.deepEqual(comparison.changedInputs.map(input => input.id), ['ticket']);
  const delta = values({ outputs: comparison.deltas });
  assert.equal(delta.revenue, 180 * 26);
  near(delta.contribution, 180 * 26 * 0.7);
  near(delta.result, 180 * 26 * 0.7);
  assert.equal(delta.assumedCapacity, 0);
  assert.equal(delta.capacityHeadroom, 0);
  const costShare = compareFuturesCase('business', a, { ...a, variablePercent: 35 });
  assert.equal(costShare.changedInputs[0].delta, 5);
  assert.equal(costShare.changedInputs[0].deltaMeaning, 'percentage points');
  near(values({ outputs: costShare.deltas }).contribution, -1638);
});

test('volume always requests a staffing check and fails the assumed cap when exceeded', () => {
  const within = calculateFuturesCase('business', { ...caseDefaults('business'), orders: 200 });
  assert.equal(within.checks.find(item => item.id === 'staffing').status, 'unknown');
  const exceeded = calculateFuturesCase('business', { ...caseDefaults('business'), orders: 260 });
  assert.equal(exceeded.checks.find(item => item.id === 'capacity').status, 'gap');
  assert.equal(exceeded.checks.find(item => item.id === 'viability').status, 'unknown');
  const fractionalCap = calculateFuturesCase('business', { ...caseDefaults('business'), dailyHours: 1.5, ordersPerHour: 15 });
  assert.equal(values(fractionalCap).assumedCapacity, 22);
});

test('room budget uses weeks convention and cannot verify lawful use', () => {
  const result = calculateFuturesCase('spaces', caseDefaults('spaces'));
  assert.equal(result.valid, true);
  assert.equal(values(result).sessions, 12);
  assert.equal(values(result).visits, 120);
  assert.equal(values(result).plannedArea, 680);
  assert.equal(values(result).monthlyCost, 3200);
  assert.equal(values(result).budgetRemaining, 300);
  assert.equal(result.checks.find(item => item.id === 'permission').status, 'unknown');
  const changed = calculateFuturesCase('spaces', caseDefaults('spaces', true));
  assert.equal(changed.checks.find(item => item.id === 'staff').status, 'gap');
  assert.equal(changed.checks.find(item => item.id === 'permission').status, 'unknown');
});

test('clothing costs stay unquoted and material evidence remains unknown after edits', () => {
  const result = calculateFuturesCase('clothing', caseDefaults('clothing'));
  assert.equal(values(result).material, 3);
  assert.equal(values(result).sewingHours, 2);
  assert.equal(values(result).sampleCost, 116);
  const changed = calculateFuturesCase('clothing', { ...caseDefaults('clothing'), material: 'Proposed recycled shell', targetBudget: 20000 });
  assert.equal(changed.checks.find(item => item.id === 'materials').status, 'unknown');
  assert.equal(changed.checks.find(item => item.id === 'use').status, 'unknown');
});

test('exports preserve assumptions, units, source dates, model, notes and exclusions', () => {
  const state = defaultFuturesState();
  state.cases.spaces.notes = 'Private paper note, not a property record.';
  state.cases.business.b.variablePercent = 35;
  const report = exportFuturesState(state, '2026-10-04T12:00:00Z');
  assert.equal(report.modelVersion, FUTURES_MODEL_VERSION);
  assert.equal(report.exportedAt, '2026-10-04T12:00:00Z');
  assert.equal(report.synthetic, true);
  for (const item of report.cases) {
    assert.ok(item.exclusions.length);
    assert.ok(item.constraints.some(constraint => constraint.status === 'unknown'));
    assert.ok(item.assumptions.every(field => field.unit && field.defaultOrigin && field.allowedRange));
  }
  assert.equal(report.cases[0].notes, state.cases.spaces.notes);
  assert.equal(report.sources.find(item => item.id === 'object-library').observedAt, '2026-10-03');
  assert.equal(report.sources.find(item => item.id === 'object-library').referencePeriod, 'Pinned PointCast study edition 2026-10-02');
  const broken = structuredClone(state);
  broken.cases.business.a.days = 0;
  assert.equal(exportFuturesState(broken), null);
});

test('restoring rejects invalid or changed editions and never silently rebases', () => {
  const state = defaultFuturesState();
  assert.deepEqual(restoreFuturesState(state), state);
  assert.equal(restoreFuturesState({ ...state, modelVersion: 'next-version' }), null);
  assert.equal(restoreFuturesState({ ...state, evidenceEdition: '2027-01-01' }), null);
  const longNotes = structuredClone(state); longNotes.cases.spaces.notes = 'x'.repeat(2001);
  assert.equal(restoreFuturesState(longNotes), null);
  const extra = structuredClone(state); extra.cases.spaces.a.hiddenPrivateField = 'discard me';
  assert.equal(restoreFuturesState(extra).cases.spaces.a.hiddenPrivateField, undefined);
});

test('public read-only cases contain defaults and cannot leak private note values', () => {
  const state = defaultFuturesState(); state.cases.business.notes = 'private sentinel';
  exportFuturesState(state);
  for (const item of FUTURES_CASES) {
    const result = publicFuturesCase(item.id);
    assert.equal(result.readOnly, true);
    assert.equal(result.horizon, 2027);
    assert.equal(result.synthetic, true);
    assert.equal(result.notes, undefined);
    assert.ok(!JSON.stringify(result).includes('private sentinel'));
  }
  assert.equal(publicFuturesCase('missing'), null);
});

test('source hashes identify pinned local structures with explicit rights and dates', () => {
  const fields = ['id', 'publisher', 'canonicalUrl', 'evidenceClass', 'geographicScope', 'publishedAt', 'observedAt', 'referencePeriod', 'expiresAt', 'contentSha256', 'licenseStatus', 'licenseUrl', 'attribution', 'accessStatus', 'sourceStatus', 'fetchStatus', 'verificationLevel', 'hashScope', 'localSourcePath'];
  for (const source of FUTURES_SOURCES) {
    assert.ok(fields.every(field => Object.hasOwn(source, field)));
    const bytes = readFileSync(new URL(`../${source.localSourcePath}`, import.meta.url));
    assert.equal(createHash('sha256').update(bytes).digest('hex'), source.contentSha256);
    assert.match(source.note, /does not identify bytes at the public canonical URL/);
    assert.equal(source.fetchStatus, 'not attempted');
  }
});

test('browser script has no network, URL-input, tracking or automatic storage path', () => {
  const script = readFileSync(new URL('../src/scripts/futures-room.mjs', import.meta.url), 'utf8');
  assert.doesNotMatch(script, /\b(fetch|XMLHttpRequest|WebSocket|sendBeacon|history\.pushState|location\.search|setInterval)\s*\(/);
  assert.match(script, /data-save-device.*addEventListener\('click'/);
  assert.match(script, /data-load-device.*addEventListener\('click'/);
  assert.match(script, /data-erase-device.*addEventListener\('click'/);
  const page = readFileSync(new URL('../src/pages/futures-room.astro', import.meta.url), 'utf8');
  assert.doesNotMatch(page, /<form\b/i);
  assert.match(page, /<noscript>/);
  assert.match(page, /type="number".*required/);
  assert.match(page, /data-private-notes.*maxlength="2000"/);
});
