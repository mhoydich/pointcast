import assert from 'node:assert/strict';
import { after, test } from 'node:test';
import { createServer } from 'vite';

const server = await createServer({ configFile: false, appType: 'custom', logLevel: 'error' });
after(() => server.close());
const watch = await server.ssrLoadModule('/src/lib/paddle-watch.ts');
const { PADDLES, CHANGES } = await server.ssrLoadModule('/src/lib/paddle-register.ts');

test('every register model is selectable, including models with no change history', () => {
  assert.deepEqual(watch.PADDLE_WATCH_MODELS.map((m) => m.id).sort(), PADDLES.map((p) => p.id).sort());
  const quiet = watch.PADDLE_WATCH_MODELS.find((m) => m.latestPublished === null);
  const query = watch.parsePaddleWatchQuery({ watch: quiet.id, since: '0001-01-01' });
  assert.deepEqual(query, { paddle: quiet.id, since: '0001-01-01' });
  assert.deepEqual(watch.previewPaddleWatch(query), { ...query, matched: 0, latestPublished: null });
  assert.deepEqual(watch.answerPaddleWatch(query).events, []);
});

test('inputs require an exact model and a real ISO calendar day', () => {
  for (const model of ['', 'Jade', 'RPM-JADE', 'unknown', ['rpm-jade'], null]) {
    assert.match(watch.parsePaddleWatchQuery({ watch: model, since: '2026-11-30' }), /exact paddle ID/);
  }
  for (const since of ['', undefined, 20261130, '0000-08-01', '2026-02-29', '2026-11-31', '2026-2-01', '2026-11-30T00:00:00Z']) {
    assert.match(watch.parsePaddleWatchQuery({ watch: 'rpm-jade', since }), /valid UTC calendar day/);
  }
  assert.deepEqual(watch.parsePaddleWatchQuery({ watch: 'rpm-jade', since: '2024-02-29' }), {
    paddle: 'rpm-jade', since: '2024-02-29',
  });
});

test('publication cutoff is exclusive, preview omits facts, and the current model date survives an empty window', () => {
  const query = { paddle: 'rpm-jade', since: '2026-09-21' };
  const preview = watch.previewPaddleWatch(query);
  assert.deepEqual(preview, { ...query, matched: 1, latestPublished: '2026-11-30' });
  const answer = watch.answerPaddleWatch(query);
  assert.equal(answer.events.length, preview.matched);
  assert.equal(answer.model.url, 'https://pointcast.xyz/paddles/rpm-jade');
  assert.deepEqual(watch.answerPaddleWatch(query), answer);
  assert.deepEqual(watch.previewPaddleWatch({ ...query, since: '2026-11-30' }), {
    ...query, since: '2026-11-30', matched: 0, latestPublished: '2026-11-30',
  });
  const old = watch.answerPaddleWatch({ ...query, since: '2026-09-20' });
  assert.deepEqual(old.events.map((e) => e.published), ['2026-11-30', '2026-09-21']);
  assert.equal(old.events[1].correction, undefined);
  assert.deepEqual(old.events[1].evidence, []);
  assert.equal(watch.previewPaddleWatch({ ...query, since: '9999-12-31' }).matched, 0);
});

test('Jade records the checked field and only the four variant-level USAP observations, with their historical listing dates', () => {
  const { events: [event] } = watch.answerPaddleWatch({ paddle: 'rpm-jade', since: '2026-11-29' });
  const c = event.correction;
  assert.equal(c.field, 'status.usap');
  assert.equal(c.authority, 'USA Pickleball');
  assert.equal(c.before, 'pending');
  assert.equal(c.after, 'yes');
  assert.equal(c.checked, '2026-11-30');
  assert.equal(event.published, '2026-11-30');
  assert.equal(event.kind, 'corrected');
  const variants = [
    ['Jade 16mm Elongated', 'Jade 16mm Elongated', '2026-04-23', '13008'],
    ['Jade 14mm Elongated', 'Jade 14mm Elongated', '2026-03-26', '12912'],
    ['Jade 16mm Widebody', 'Jade Widebody 16mm', '2026-03-19', '12911'],
    ['Jade 14mm Widebody', 'Jade Widebody 14mm', '2026-03-26', '12910'],
  ];
  assert.deepEqual(c.variants, variants.map(([variant, officialModel, listed, entry]) => ({
    variant, officialModel, listed, status: 'Pass', source: `https://equipment.usapickleball.org/paddle-list/entry/${entry}/`,
  })));
  assert.equal(event.evidence.length, 4);
  for (const v of c.variants) {
    const evidence = event.evidence.find((e) => e.source === v.source);
    assert.equal(evidence.kind, 'approval');
    assert.equal(evidence.date, v.listed);
  }
});

test('dated price edits retain the source observation and the original article', () => {
  const { events: [price] } = watch.answerPaddleWatch({ paddle: 'volair-shift', since: '2026-09-20' });
  assert.equal(price.kind, 'price');
  assert.equal(price.published, '2026-09-21');
  assert.match(price.text, /104\.99/);
  assert.equal(price.source, 'https://www.pickletip.com/volair-shift-review/');
  assert.deepEqual(price.evidence.map((e) => [e.kind, e.date, e.source]), [['price', '2026-07-29', price.source]]);
  const friday = watch.answerPaddleWatch({ paddle: 'friday-aura', since: '2026-09-20' });
  assert.equal(friday.events[0].evidence[0].source, 'https://fridaypickle.com/products/aura-paddle');
});

test('Pulsar FX register and Watch agree on three USAP records and retain the separate UPA-A status', async () => {
  const id = 'ronbus-pulsar-fx';
  const dataset = await server.ssrLoadModule('/src/pages/paddles.json.ts');
  const register = await (await dataset.GET()).json();
  const family = register.paddles.find((p) => p.id === id);
  const perModel = await server.ssrLoadModule('/src/pages/paddles/[id].json.ts');
  const packet = await (await perModel.GET(perModel.getStaticPaths().find((p) => p.params.id === id))).json();
  assert.deepEqual(packet, family);
  assert.equal(family.status.usap, 'yes');
  assert.equal(family.status.upaa, 'unknown');
  assert.equal(family.status.upaaSource, null);
  const since = '2026-11-30';
  assert.deepEqual(watch.previewPaddleWatch({ paddle: id, since }), {
    paddle: id, since, matched: 1, latestPublished: '2026-12-01',
  });
  const { events: [event] } = watch.answerPaddleWatch({ paddle: id, since });
  assert.deepEqual([event.published, event.kind, event.correction.checked], ['2026-12-01', 'corrected', '2026-12-01']);
  assert.deepEqual([event.correction.field, event.correction.before, event.correction.after], ['status.usap', 'unknown', 'yes']);
  const variants = [
    ['R1', '2024-03-05', '7733'],
    ['R2', '2024-04-01', '7814'],
    ['R3', '2024-04-01', '7815'],
  ].map(([model, listed, entry]) => ({
    variant: 'Pulsar FX ' + model + ' 16mm', officialModel: model + ' Pulsar FX', status: 'Pass', listed,
    source: 'https://equipment.usapickleball.org/paddle-list/entry/' + entry + '/',
  }));
  assert.deepEqual(event.correction.variants, variants);
  assert.deepEqual(event.evidence, family.timeline.filter((e) => e.kind === 'approval'));
  assert.deepEqual(event.evidence.map((e) => e.source), variants.map((v) => v.source));
  assert.equal(watch.previewPaddleWatch({ paddle: id, since: '2026-12-01' }).matched, 0);
});

test('event IDs survive insertions, ties and reordering; global, unknown and unsourced entries never enter watch history', () => {
  const source = CHANGES.find((c) => c.paddle === 'rpm-jade');
  const anotherFact = { ...source, text: 'Another fact published on the same date.' };
  const invalid = [
    { ...source, paddle: null }, { ...source, paddle: 'not-a-paddle' }, { ...source, date: '2026-02-31' },
    ...[null, '', 'https://', 'file:///offline', 'javascript:void(0)'].map((url) => ({ ...source, source: url })),
  ];
  const first = watch.registerWatchEvents([source], PADDLES);
  const rows = watch.registerWatchEvents([anotherFact, ...invalid, source, { ...source }], PADDLES);
  assert.equal(rows.length, 2);
  assert.equal(rows.find((e) => e.text === source.text).id, first[0].id);
  assert.notEqual(rows[0].id, rows[1].id);
  assert.deepEqual(rows, watch.registerWatchEvents([source, anotherFact], PADDLES));
  assert.equal(new Set(watch.PADDLE_WATCH_EVENTS.map((e) => e.id)).size, watch.PADDLE_WATCH_EVENTS.length);
});
