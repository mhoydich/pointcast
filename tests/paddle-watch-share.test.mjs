import assert from 'node:assert/strict';
import test from 'node:test';
import { readWatchLink, WatchShortlists, watchShareUrl } from '../src/lib/paddle-watch-share.ts';

const ids = new Set(['rpm-jade', 'b', 'c', 'd', 'e', 'f']);
const since = '2026-09-21';
const shared = { picked: ['rpm-jade', 'b'], since };
const fragment = '#paddles=rpm-jade,b&since=' + since;

test('shortlist links put only the model IDs and cutoff in the fragment', () => {
  const url = new URL(watchShareUrl('https://pointcast.xyz', shared));
  assert.equal(url.href, 'https://pointcast.xyz/paddles/watch' + fragment);
  assert.equal(url.search, '');
  assert.deepEqual(readWatchLink(url.hash, ids), { list: shared });
  assert.deepEqual(readWatchLink('#since=' + since + '&paddles=rpm-jade%2Cb%2Crpm-jade', ids), { list: shared });
  assert.equal(readWatchLink('', ids), null);
  assert.equal(readWatchLink('#watch-log', ids), null);
});

test('shared links require known IDs, up to five different models and one real cutoff date', () => {
  const parse = (models, day) => readWatchLink('#paddles=' + models + '&since=' + day, ids);
  assert.deepEqual(parse('rpm-jade,b,c,d,e', '2024-02-29').list.picked, [...ids].slice(0, 5));
  for (const models of ['', 'unknown', 'b,unknown', 'b,', [...ids].join(',')]) {
    assert.ok(parse(models, since).error, models);
  }
  for (const day of ['', '0000-01-01', '2026-02-29', '2026-9-21', '2026-13-05']) {
    assert.ok(parse('rpm-jade', day).error, day);
  }
  assert.ok(readWatchLink('#paddles=b', ids).error);
  assert.ok(readWatchLink(fragment + '&since=2026-09-22', ids).error);
  assert.ok(readWatchLink(fragment + '&paddles=b', ids).error);
});

test('opening or leaving a shared list preserves saved picks and cutoff; Save is explicit', () => {
  const personal = { picked: ['c'], since: '2025-01-01' };
  const writes = [];
  const view = new WatchShortlists(personal, list => writes.push(structuredClone(list)));
  view.shared = readWatchLink(fragment, ids);
  assert.deepEqual(view.current, shared);
  view.edit({ picked: ['b'], since });
  assert.deepEqual(view.current, shared);
  view.closeShared(false);
  assert.deepEqual(view.current, personal);
  view.shared = readWatchLink('#paddles=unknown&since=' + since, ids);
  view.closeShared(true);
  assert.deepEqual(view.current, personal);
  assert.deepEqual(writes, []);
  view.shared = readWatchLink(fragment, ids);
  view.closeShared(true);
  assert.equal(view.shared, null);
  assert.deepEqual(view.current, shared);
  assert.deepEqual(writes, [shared]);
  const empty = { picked: [], since };
  view.edit(empty);
  assert.deepEqual(writes, [shared, empty]);
});
