import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  SCHEMA_VERSION, LIMITS, utcTimestamp, evidenceState, sentimentBalance,
  priceContext, resolutionEV, validateContext, validatePacket,
} from '../src/index.mjs';

const NOW = '2026-10-03T21:10:00Z';
const VERIFIED = '2026-10-03T20:00:00Z';
const SERIES = {
  'fed-target-upper': 'fed', 'treasury-2y': 'treasury', 'treasury-10y': 'treasury',
  'us-cpi-yoy': 'bls', 'us-unemployment': 'bls',
};
const clone = value => structuredClone(value);
const close = (actual, expected, tolerance = 1e-12) => {
  assert.ok(Math.abs(actual - expected) <= tolerance, `${actual} should equal ${expected}`);
};
function freeze(value) {
  if (value && typeof value === 'object') {
    Object.values(value).forEach(freeze);
    Object.freeze(value);
  }
  return value;
}

// Entirely invented test records. example.test URLs are never requested, and
// these values are schema fixtures rather than assertions about government data.
function contextFixture() {
  return {
    registry: 'pointcast.business-feels/v1', status: 'snapshot', verifiedAt: VERIFIED, generatedAt: NOW,
    selection: Object.keys(SERIES), lastError: null,
    series: Object.entries(SERIES).map(([id, sourceId]) => {
      const category = sourceId === 'fed' ? 'policy' : sourceId === 'treasury' ? 'yields' : 'economy';
      const observationDate = category === 'policy' ? '2026-09-17' : category === 'yields' ? '2026-10-02' : '2026-09-01';
      return {
        id, title: `Invented test ${id}`, category, unit: '%', frequency: 'Test frequency',
        sourceId, sourceUrl: `https://example.test/${sourceId}`, value: 1,
        observationDate, history: [{ date: observationDate, value: 1 }], status: 'snapshot',
        fetchedAt: VERIFIED, lastSuccessAt: VERIFIED, staleAfterDays: category === 'policy' ? 14 : category === 'yields' ? 5 : 75,
        delivery: 'snapshot', drivers: 'Synthetic schema-test drivers', matters: 'Test only', context: 'No actual observation claimed',
      };
    }),
    sourceHealth: ['fed', 'treasury', 'bls'].map(id => ({
      id, title: `Invented health ${id}`, sourceUrl: `https://example.test/${id}`,
      frequency: 'Test frequency', licenseUrl: `https://example.test/${id}/terms`, status: 'snapshot',
      fetchedAt: VERIFIED, lastSuccessAt: VERIFIED, lastAttemptAt: VERIFIED, lastError: null,
      reason: 'Synthetic validation fixture', cacheSeconds: 0, runtimeEnabled: false, delivery: 'snapshot',
    })),
    provenance: { verificationDate: '2026-10-03', evidence: 'Invented schema-test evidence, no external data', files: [{ file: 'synthetic-test.json', bytes: 10, sha256: 'a'.repeat(64) }] },
    disclosures: ['Invented context records for validator tests only.'],
  };
}
function packetFixture() {
  const rule = {
    id: 'test-rule', title: 'Invented dated fact', text: 'A rule used solely for schema testing.',
    entity: 'Invented entity', product: 'Invented product', jurisdictions: ['US'], factStatus: 'unresolved',
    checkedAt: VERIFIED, staleAfterHours: 168, sourceRefs: ['context:fed'], limitations: 'Not legal clearance.',
    effectiveDate: '2027-01-01',
  };
  rule.state = evidenceState(rule, NOW);
  return {
    schemaVersion: SCHEMA_VERSION, generatedAt: NOW, verifiedAt: VERIFIED,
    releaseState: 'private-prototype', networkEnabled: false, codeLicense: 'pending-owner-approval',
    sourceCatalog: [
      ...['fed', 'treasury', 'bls'].map(id => ({ id: `context:${id}`, title: `Invented source ${id}`, url: `https://example.test/${id}`, publisher: 'Synthetic schema fixture', checked: '2026-10-03', canonicalRegistry: 'pointcast.business-feels/v1' })),
      { id: 'synthetic-fixture', title: 'Original synthetic fixture', url: null, publisher: 'PointCast educational fixture', checked: '2026-10-03', kind: 'original-synthetic', canonicalRegistry: SCHEMA_VERSION, localPath: 'src/data/prediction-library-tracker.json' },
    ],
    rules: [rule],
    permissions: [{ id: 'test-permission', sourceId: 'synthetic-fixture', status: 'synthetic-only', checkedAt: VERIFIED, reason: 'Original invented data only', sourceRefs: ['synthetic-fixture'], allowedUses: ['Paper learning'], excludedUses: ['Live trading'], networkEnabled: false }],
    context: contextFixture(),
    fixture: {
      id: 'invented-index-a', mode: 'synthetic', sourceRef: 'synthetic-fixture', observedAt: '2026-10-02T12:00:00Z',
      event: { question: 'Does an invented first release exceed 100?', resolutionRule: 'Synthetic first-release rule', windowEnd: '2027-01-15T10:00:00Z' },
      sentiment: { positive: 24, negative: 8, neutral: 8, method: 'Invented manual labels', sampling: 'Fictional comments' },
      market: { bid: 0.52, ask: 0.56, availableQuantity: 60, observedAt: '2026-10-02T12:00:00Z', unit: 'USD per $1 hypothetical payout' },
      forecast: { probability: 0.6, basis: 'Independent invented prior and evidence' },
      provenance: { kind: 'original-synthetic', externalDataUsed: false },
      disclosures: ['Invented prices and labels, not executable offers or calibrated probabilities.'],
    },
    scenarios: [{ id: 'scenario-1', title: 'Conditional future', description: 'If conditions change, the study may change.', triggers: 'Specified hypothetical evidence', uncertainty: 'No forecast asserted', exercise: 'Revise an invented assumption' }],
  };
}
function unavailableContext() {
  return {
    registry: 'pointcast.business-feels/v1', status: 'unavailable', verifiedAt: null, generatedAt: NOW,
    selection: Object.keys(SERIES), series: [], sourceHealth: [], provenance: { files: [] },
    lastError: { at: NOW, message: 'Canonical context failed validation.' }, disclosures: ['No observation or replacement is displayed.'],
  };
}
const evInput = (overrides = {}) => ({
  probabilityLow: 0.55, probabilityHigh: 0.65, ask: 0.56, slippage: 0.01,
  fee: 0.02, quantity: 20, voidProbability: 0.1, refund: 0.56, ...overrides,
});

test('package remains private and unlicensed; schema refs and declared bounds are coherent', () => {
  const config = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
  const schema = JSON.parse(readFileSync(new URL('../schema.json', import.meta.url), 'utf8'));
  assert.equal(config.private, true);
  assert.equal(config.license, 'UNLICENSED');
  assert.equal(config.dependencies, undefined);
  assert.equal(schema.properties.schemaVersion.const, SCHEMA_VERSION);
  assert.equal(schema.additionalProperties, false);
  assert.equal(schema.$defs.rule.additionalProperties, false);
  assert.equal(schema.$defs.contextSeries.additionalProperties, true);
  assert.equal(schema.$defs.sourceHealth.additionalProperties, true);
  const visit = value => {
    if (!value || typeof value !== 'object') return;
    if (value.$ref) assert.ok(schema.$defs[value.$ref.replace('#/$defs/', '')], `Missing schema reference ${value.$ref}`);
    Object.values(value).forEach(visit);
  };
  visit(schema);
  assert.ok(Object.values(LIMITS).every(Number.isFinite));
  assert.ok(Object.isFrozen(LIMITS));
});

test('UTC dates preserve input and permit exactly five minutes of supplied-clock skew', () => {
  assert.equal(utcTimestamp('2024-02-29T12:34:56.123Z', NOW), '2024-02-29T12:34:56.123Z');
  assert.equal(utcTimestamp('2026-10-03T21:15:00Z', NOW), '2026-10-03T21:15:00Z');
  assert.throws(() => utcTimestamp('2026-10-03T21:15:00.001Z', NOW), /five minutes/);
  assert.throws(() => utcTimestamp(NOW, new Date(NaN)), /valid date/);
});

test('UTC validation rejects rollover dates, offsets, missing time and nonfinite now', () => {
  for (const invalid of ['2026-02-29T00:00:00Z', '2026-04-31T00:00:00Z', '2026-13-01T00:00:00Z', '2026-10-03T24:00:00Z', '2026-10-03T21:10:60Z', '2026-10-03T21:10:00+00:00', '2026-10-03', 'not a date', null]) {
    assert.throws(() => utcTimestamp(invalid, NOW));
  }
  assert.throws(() => utcTimestamp(NOW, Infinity), TypeError);
  assert.throws(() => utcTimestamp(NOW, '2026-02-29T00:00:00Z'), RangeError);
});

test('evidence thresholds are inclusive and missing verification is unavailable', () => {
  const checkedAt = '2026-09-26T21:10:00Z';
  const state = evidenceState({ checkedAt, staleAfterHours: 168 }, NOW);
  assert.equal(state.status, 'snapshot');
  assert.equal(state.ageHours, 168);
  assert.equal(evidenceState({ checkedAt, staleAfterHours: 168 }, '2026-10-03T21:10:00.001Z').status, 'stale');
  const absent = evidenceState({ checkedAt: null, staleAfterHours: 168 }, NOW);
  assert.equal(absent.status, 'unavailable');
  assert.equal(absent.ageHours, null);
  assert.equal(absent.lastSuccessAt, null);
  assert.throws(() => evidenceState({ checkedAt: null, staleAfterHours: 168 }, new Date(NaN)), TypeError);
});

test('failed evidence preserves last good timestamp and error without shared mutation', () => {
  const input = freeze({ checkedAt: VERIFIED, staleAfterHours: 168, lastSuccessAt: VERIFIED, lastAttemptAt: NOW, lastError: { at: NOW, message: 'Synthetic source failure' } });
  const original = clone(input);
  const result = evidenceState(input, NOW);
  assert.equal(result.status, 'stale');
  assert.equal(result.checkedAt, VERIFIED);
  assert.equal(result.lastSuccessAt, VERIFIED);
  assert.deepEqual(result.lastError, input.lastError);
  assert.notEqual(result.lastError, input.lastError);
  result.lastError.message = 'Changed return only';
  assert.deepEqual(input, original);
  assert.equal(evidenceState({ checkedAt: null, staleAfterHours: 168, lastError: input.lastError }, NOW).status, 'unavailable');
});

test('evidence rejects invalid thresholds, future failure times and inverted attempts', () => {
  for (const staleAfterHours of [0, -1, Infinity, NaN, 8761]) assert.throws(() => evidenceState({ checkedAt: VERIFIED, staleAfterHours }, NOW));
  assert.throws(() => evidenceState({ checkedAt: VERIFIED, staleAfterHours: 168, lastSuccessAt: NOW, lastAttemptAt: VERIFIED }, NOW), /cannot follow/);
  assert.throws(() => evidenceState({ checkedAt: VERIFIED, staleAfterHours: 168, lastError: { at: '2026-10-03T21:16:00Z', message: 'Future failure' } }, NOW), /five minutes/);
  assert.throws(() => evidenceState({ checkedAt: VERIFIED, staleAfterHours: 168, lastError: { at: NOW, message: 42 } }, NOW), TypeError);
});

test('sentiment reports descriptive balance and sample share with neutral items retained', () => {
  const input = freeze({ positive: 24, negative: 8, neutral: 8 });
  assert.deepEqual(sentimentBalance(input), { total: 40, balance: 0.4, positiveShare: 0.6 });
  assert.deepEqual(sentimentBalance({ positive: 0, negative: 0, neutral: 40 }), { total: 40, balance: 0, positiveShare: 0 });
  assert.equal(sentimentBalance({ positive: 0, negative: 1, neutral: 0 }).balance, -1);
  assert.equal(sentimentBalance({ positive: 100000, negative: 100000, neutral: 100000 }).total, 300000);
  assert.deepEqual(input, { positive: 24, negative: 8, neutral: 8 });
});

test('sentiment rejects empty, fractional, missing, excessive and nonnumeric samples', () => {
  assert.throws(() => sentimentBalance({ positive: 0, negative: 0, neutral: 0 }), /at least one/);
  for (const positive of [-1, 0.5, 100001, NaN, Infinity, '24', undefined]) assert.throws(() => sentimentBalance({ positive, negative: 8, neutral: 8 }));
});

test('synthetic price context validates book depth and keeps prices separate from probabilities', () => {
  const input = freeze({ bid: 0.52, ask: 0.56, availableQuantity: 60, observedAt: VERIFIED });
  const output = priceContext(input, NOW);
  close(output.midpoint, 0.54);
  close(output.spread, 0.04);
  assert.equal(output.mode, 'synthetic');
  assert.equal(output.observedAt, VERIFIED);
  assert.equal(output.probability, undefined);
  assert.equal(priceContext({ ...input, bid: 0, ask: 0 }, NOW).spread, 0);
  assert.equal(priceContext({ ...input, bid: 0, ask: 1 }, NOW).midpoint, 0.5);
  assert.deepEqual(input, { bid: 0.52, ask: 0.56, availableQuantity: 60, observedAt: VERIFIED });
});

test('synthetic prices reject crossed/empty books, unsupported quantities and future evidence', () => {
  const input = { bid: 0.52, ask: 0.56, availableQuantity: 60, observedAt: VERIFIED };
  assert.throws(() => priceContext({ ...input, bid: 0.57 }, NOW), /cannot exceed/);
  for (const availableQuantity of [0, -1, 1.5, 100001, Infinity]) assert.throws(() => priceContext({ ...input, availableQuantity }, NOW));
  for (const bid of [-0.01, 1.01, NaN, '0.5']) assert.throws(() => priceContext({ ...input, bid }, NOW));
  assert.throws(() => priceContext({ ...input, observedAt: '2027-01-01T00:00:00Z' }, NOW), /five minutes/);
});

test('resolution EV matches independent conditional non-void arithmetic and total branch nets', () => {
  const input = freeze(evInput());
  const result = resolutionEV(input);
  close(result.unitCost, 0.59);
  close(result.expectedPayoutLow, 0.551);
  close(result.expectedPayoutHigh, 0.641);
  close(result.evPerUnitLow, -0.039);
  close(result.evPerUnitHigh, 0.051);
  close(result.totalLow, -0.78);
  close(result.totalHigh, 1.02);
  close(result.totalCost, 11.8);
  close(result.netIfYes, 8.2);
  close(result.netIfNo, -11.8);
  close(result.netIfVoid, -0.6);
  assert.deepEqual(input, evInput());
});

test('all-void and no-void endpoints retain fixed costs; fee can wipe out an edge', () => {
  const allVoid = resolutionEV(evInput({ probabilityLow: 0, probabilityHigh: 1, voidProbability: 1, refund: 0.5 }));
  close(allVoid.expectedPayoutLow, 0.5);
  close(allVoid.expectedPayoutHigh, 0.5);
  close(allVoid.totalLow, -1.8);
  close(allVoid.totalHigh, -1.8);
  close(resolutionEV(evInput({ probabilityLow: 0.6, probabilityHigh: 0.6, voidProbability: 0, refund: 0 })).totalLow, 0.2);
  close(resolutionEV(evInput({ probabilityLow: 0.56, probabilityHigh: 0.56, ask: 0.55, slippage: 0, fee: 0.02, quantity: 100, voidProbability: 0 })).totalLow, -1);
});

test('resolution EV rejects reversed/range-invalid assumptions, fractional quantity and overflow', () => {
  assert.throws(() => resolutionEV(evInput({ probabilityLow: 0.7 })), /cannot exceed/);
  for (const changes of [{ probabilityLow: -0.1 }, { probabilityHigh: 1.1 }, { ask: 1.1 }, { slippage: -0.01 }, { slippage: 1.1 }, { fee: -0.01 }, { fee: NaN }, { quantity: 0 }, { quantity: 1.5 }, { quantity: 100001 }, { voidProbability: 1.1 }, { refund: -0.1 }]) assert.throws(() => resolutionEV(evInput(changes)));
  assert.throws(() => resolutionEV(evInput({ fee: Number.MAX_VALUE, quantity: 2 })), /numeric range/);
});

test('valid packet supports a future resolution window without treating it as future evidence', () => {
  const packet = freeze(packetFixture());
  const original = clone(packet);
  assert.equal(validatePacket(packet, NOW), true);
  assert.equal(validateContext(packet.context, null, NOW), true);
  assert.equal(validateContext(packet.context, packet.sourceCatalog, NOW), true);
  assert.deepEqual(packet, original);
});

test('context preserves canonical extra evidence fields without opening other packet objects', () => {
  const packet = packetFixture();
  packet.context.series[0].releaseNote = 'Authored canonical note';
  packet.context.series[0].history[0].revisionNote = 'Authored history note';
  packet.context.sourceHealth[0].ownerNote = 'Authored health note';
  packet.context.provenance.selectionNote = 'Authored provenance note';
  assert.equal(validatePacket(freeze(packet), NOW), true);
  for (const add of [p => { p.unrelated = true; }, p => { p.rules[0].venuePayload = {}; }, p => { p.fixture.market.account = 'none'; }, p => { p.context.unrelated = true; }]) {
    const invalid = packetFixture(); add(invalid);
    assert.throws(() => validatePacket(invalid, NOW), /not supported/);
  }
});

test('packet requires envelope, provenance, units, status and stable source references', () => {
  const mutations = [
    p => { delete p.verifiedAt; }, p => { p.networkEnabled = true; }, p => { p.codeLicense = 'MIT'; },
    p => { delete p.fixture.provenance; }, p => { p.fixture.provenance.externalDataUsed = true; },
    p => { delete p.fixture.market.unit; }, p => { p.fixture.market.unit = 'probability'; },
    p => { delete p.context.series[0].status; }, p => { delete p.context.provenance; },
    p => { p.rules[0].sourceRefs = ['missing-source']; }, p => { p.permissions[0].sourceId = 'missing-source'; },
    p => { p.context.series[0].sourceId = 'bls'; }, p => { p.sourceCatalog[0].id = 'missing-alias'; },
  ];
  for (const mutate of mutations) { const packet = packetFixture(); mutate(packet); assert.throws(() => validatePacket(packet, NOW)); }
});

test('packet rejects duplicate IDs/references, computed-state mismatch and expired metadata masquerading as current', () => {
  const duplicate = packetFixture(); duplicate.sourceCatalog.push(clone(duplicate.sourceCatalog[0]));
  assert.throws(() => validatePacket(duplicate, NOW), /duplicate ID/);
  const repeated = packetFixture(); repeated.rules[0].sourceRefs.push(repeated.rules[0].sourceRefs[0]);
  assert.throws(() => validatePacket(repeated, NOW), /duplicate references/);
  const falseState = packetFixture(); falseState.rules[0].state.lastSuccessAt = NOW;
  assert.throws(() => validatePacket(falseState, NOW), /does not match/);
  const future = packetFixture(); future.generatedAt = '2027-01-01T00:00:00Z';
  assert.throws(() => validatePacket(future, NOW), /five minutes/);
  const inverted = packetFixture(); inverted.verifiedAt = '2026-10-03T21:11:00Z';
  assert.throws(() => validatePacket(inverted, NOW), /cannot follow/);
});

test('stored rule age is checked precisely at generation while saved snapshots remain valid later', () => {
  const packet = packetFixture();
  const later = '2026-12-01T00:00:00Z';
  assert.equal(validatePacket(packet, later), true, 'validation does not turn an old saved state into a new source check');
  assert.equal(validateContext(packet.context, null, later), true);
  assert.equal(evidenceState(packet.rules[0], later).status, 'stale', 'a separate present-time age calculation can be stale');
  for (const ageHours of [0, 1e200]) {
    const invalid = packetFixture(); invalid.rules[0].state.ageHours = ageHours;
    assert.throws(() => validatePacket(invalid, NOW), /generation-time evidence age/);
  }
  const rounding = packetFixture(); rounding.rules[0].state.ageHours += 1e-10;
  assert.equal(validatePacket(rounding, NOW), true);
  rounding.rules[0].state.ageHours += 1e-8;
  assert.throws(() => validatePacket(rounding, NOW), /generation-time evidence age/);
});

test('child evidence and context generation cannot outrun their stored enclosing clock', () => {
  const packet = packetFixture();
  packet.context.generatedAt = '2026-10-03T21:15:00.001Z';
  assert.throws(() => validatePacket(packet, '2026-10-04T00:00:00Z'), /five minutes/);
  const futureRule = packetFixture();
  futureRule.rules[0].checkedAt = '2026-10-03T21:16:00Z';
  futureRule.rules[0].state = evidenceState(futureRule.rules[0], '2026-10-04T00:00:00Z');
  assert.throws(() => validatePacket(futureRule, '2026-10-04T00:00:00Z'), /five minutes/);
  const futureFailure = contextFixture();
  futureFailure.lastError = { at: '2026-10-03T22:00:00Z', message: 'After context generation' };
  futureFailure.status = 'stale';
  assert.throws(() => validateContext(futureFailure, null, '2026-10-04T00:00:00Z'), /five minutes/);
});

test('source URLs exclude credentials and synthetic material has no invented public URL', () => {
  for (const url of ['http://example.test/data', 'https://user:pass@example.test/data', 'https:///example.test/data', 'javascript:alert(1)', null]) {
    const packet = packetFixture(); packet.sourceCatalog[0].url = url;
    assert.throws(() => validatePacket(packet, NOW));
  }
  const synthetic = packetFixture(); synthetic.sourceCatalog.at(-1).url = 'https://example.test/invented';
  assert.throws(() => validatePacket(synthetic, NOW), /must be null/);
  const traversal = packetFixture(); traversal.sourceCatalog.at(-1).localPath = 'src/data/../../private.json';
  assert.throws(() => validatePacket(traversal, NOW), /authored/);
});

test('canonical context validates policy age from last-success verification rather than effective date', () => {
  const context = contextFixture();
  context.series[0].observationDate = '2020-01-01';
  context.series[0].history = [{ date: '2020-01-01', value: 1 }];
  assert.equal(validateContext(context, null, NOW), true, 'old policy effective date does not age recent verification');
  context.series[0].lastSuccessAt = '2026-09-01T00:00:00Z';
  assert.throws(() => validateContext(context, null, NOW), /status conflicts/);
  context.series[0].status = 'stale'; context.sourceHealth[0].status = 'stale'; context.status = 'stale';
  assert.equal(validateContext(context, null, NOW), true);
});

test('fixed canonical categories prevent policy-clock relabeling; actual policy permits no history', () => {
  const context = contextFixture();
  context.series[0].history = [];
  assert.equal(validateContext(context, null, NOW), true, 'canonical Fed currently has no history');
  const treasury = context.series.find(series => series.id === 'treasury-2y');
  treasury.category = 'policy'; treasury.observationDate = '2020-01-01'; treasury.history = [];
  assert.throws(() => validateContext(context, null, NOW), /fixed canonical/);
});

test('source aliases, successful timestamps and latest observation history remain coherent', () => {
  const badAlias = packetFixture(); badAlias.sourceCatalog[1].url = 'https://other.example/';
  assert.throws(() => validatePacket(badAlias, NOW), /canonical catalog alias/);
  const wrongValue = contextFixture(); wrongValue.series[1].history.at(-1).value = 49.99;
  assert.throws(() => validateContext(wrongValue, null, NOW), /headline date\/value/);
  const wrongDate = contextFixture(); wrongDate.series[1].observationDate = '2026-09-30';
  assert.throws(() => validateContext(wrongDate, null, NOW), /headline date\/value/);
  const noHistory = contextFixture(); noHistory.series[1].history = [];
  assert.throws(() => validateContext(noHistory, null, NOW), /headline date\/value/);
  const noSuccess = contextFixture(); noSuccess.sourceHealth[2].lastSuccessAt = null; noSuccess.sourceHealth[2].fetchedAt = null;
  assert.throws(() => validateContext(noSuccess, null, NOW), /dated successful evidence/);
});

test('known optional metadata stays typed even in preserved or unavailable provenance', () => {
  for (const change of [c => { c.series[0].preliminary = 'false'; }, c => { c.series[0].dateMeaning = ['invented']; }]) {
    const context = contextFixture(); change(context);
    assert.throws(() => validateContext(context, null, NOW));
  }
  const badEvidence = unavailableContext(); badEvidence.provenance.evidence = 123;
  assert.throws(() => validateContext(badEvidence, null, NOW), /evidence/);
  const badDate = unavailableContext(); badDate.provenance.verificationDate = '2026-02-30';
  assert.throws(() => validateContext(badDate, null, NOW), /calendar/);
});

test('canonical context refuses malformed histories, timestamps, hashes and missing native facets', () => {
  const mutations = [
    c => { c.series[1].history.push(clone(c.series[1].history[0])); },
    c => { c.series[1].history[0].date = '2026-02-30'; },
    c => { c.series[1].history[0].date = '2027-01-01'; },
    c => { c.series[1].history[0].value = Infinity; },
    c => { c.series[1].value = 1; c.series[1].observationDate = null; },
    c => { c.sourceHealth[0].lastSuccessAt = NOW; },
    c => { delete c.sourceHealth[0].licenseUrl; },
    c => { c.provenance.files[0].sha256 = 'not-a-hash'; },
    c => { c.provenance.files = []; },
    c => { c.verifiedAt = null; },
    c => { c.selection.pop(); },
  ];
  for (const mutate of mutations) { const context = contextFixture(); mutate(context); assert.throws(() => validateContext(context, null, NOW)); }
});

test('failed canonical source retains good values/dates while stale labels expose the error', () => {
  const context = contextFixture();
  const treasury = context.sourceHealth.find(source => source.id === 'treasury');
  treasury.lastAttemptAt = NOW; treasury.lastError = { at: NOW, message: 'Synthetic failed read' }; treasury.status = 'stale';
  context.series.filter(series => series.sourceId === 'treasury').forEach(series => { series.status = 'stale'; });
  context.status = 'stale';
  const before = clone(context);
  assert.equal(validateContext(freeze(context), null, NOW), true);
  assert.deepEqual(context, before);
  assert.equal(treasury.lastSuccessAt, VERIFIED);
  assert.equal(context.series[1].value, 1);
  const hidden = clone(context); hidden.status = 'snapshot';
  assert.throws(() => validateContext(hidden, null, NOW), /cannot label/);
  const falseSource = clone(context); falseSource.sourceHealth[1].status = 'snapshot';
  assert.throws(() => validateContext(falseSource, null, NOW), /retained failure current/);
});

test('unavailable context is explicit and cannot retain guessed numeric replacement evidence', () => {
  const context = freeze(unavailableContext());
  assert.equal(validateContext(context, null, NOW), true);
  const packet = packetFixture(); packet.context = clone(context);
  assert.equal(validatePacket(packet, NOW), true);
  for (const mutate of [c => { delete c.verifiedAt; }, c => { c.lastError = null; }, c => { c.series = [contextFixture().series[0]]; }, c => { c.provenance.files = contextFixture().provenance.files; }]) {
    const invalid = unavailableContext(); mutate(invalid);
    assert.throws(() => validateContext(invalid, null, NOW));
  }
});

test('partial missing context is explicitly stale; all missing context must fail closed', () => {
  const partial = contextFixture();
  const missing = partial.series.find(series => series.id === 'treasury-2y');
  missing.value = null; missing.observationDate = null; missing.status = 'unavailable'; missing.history = [];
  assert.throws(() => validateContext(partial, null, NOW), /incomplete/);
  partial.status = 'stale';
  assert.equal(validateContext(partial, null, NOW), true);
  assert.equal(partial.series.find(series => series.id === 'treasury-10y').value, 1);
  const allMissing = contextFixture();
  allMissing.series.forEach(series => { series.value = null; series.observationDate = null; series.status = 'unavailable'; series.history = []; });
  allMissing.sourceHealth.forEach(source => { source.status = 'unavailable'; source.lastSuccessAt = null; source.fetchedAt = null; source.lastAttemptAt = null; });
  assert.throws(() => validateContext(allMissing, null, NOW), /explicit unavailable/);
  allMissing.status = 'stale';
  assert.throws(() => validateContext(allMissing, null, NOW), /explicit unavailable/);
});

test('comparison rejects information after its paper timestamp and suppresses no source mismatch', () => {
  const futureInformation = packetFixture(); futureInformation.fixture.market.observedAt = '2026-10-02T13:00:00Z';
  assert.throws(() => validatePacket(futureInformation, NOW), /comparison timestamp/);
  const external = packetFixture(); external.fixture.sourceRef = 'context:fed';
  assert.throws(() => validatePacket(external, NOW), /synthetic-fixture/);
});

test('packet bounds reject excessive arrays, cycles, unsafe keys and nonfinite JSON values', () => {
  const tooMany = packetFixture(); tooMany.scenarios = Array.from({ length: 13 }, (_, i) => ({ ...tooMany.scenarios[0], id: `scenario-${i}` }));
  assert.throws(() => validatePacket(tooMany, NOW), /1 to 12/);
  const cycle = packetFixture(); cycle.context.provenance.loop = cycle;
  assert.throws(() => validatePacket(cycle, NOW), /cycle/);
  const unsafe = packetFixture(); unsafe.context.provenance.extra = JSON.parse('{"__proto__":{"polluted":true}}');
  assert.throws(() => validatePacket(unsafe, NOW), /not supported/);
  assert.equal({}.polluted, undefined);
  const nonfinite = packetFixture(); nonfinite.context.provenance.extra = NaN;
  assert.throws(() => validatePacket(nonfinite, NOW), /finite/);
  const deep = packetFixture(); let node = deep.context.provenance;
  for (let i = 0; i < 20; i += 1) { node.nested = {}; node = node.nested; }
  assert.throws(() => validatePacket(deep, NOW), /complexity/);
});

test('all operations remain synchronous and usable with network/timer paths disabled', () => {
  const original = { fetch: globalThis.fetch, setTimeout: globalThis.setTimeout, setInterval: globalThis.setInterval };
  const denied = () => { throw new Error('Unexpected external activity'); };
  try {
    globalThis.fetch = denied; globalThis.setTimeout = denied; globalThis.setInterval = denied;
    assert.equal(validatePacket(packetFixture(), NOW), true);
    assert.equal(validateContext(contextFixture(), null, NOW), true);
    assert.equal(evidenceState({ checkedAt: VERIFIED, staleAfterHours: 168 }, NOW).status, 'snapshot');
    assert.equal(sentimentBalance({ positive: 1, negative: 0, neutral: 0 }).balance, 1);
    assert.equal(priceContext({ bid: 0.5, ask: 0.5, availableQuantity: 1, observedAt: VERIFIED }, NOW).spread, 0);
    assert.equal(typeof resolutionEV(evInput()).totalLow, 'number');
  } finally { Object.assign(globalThis, original); }
});
