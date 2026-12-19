import assert from 'node:assert/strict';
import test from 'node:test';
import { buildDesk, roomsToRead, threadHref } from '../public/loom/visitors/desk.mjs';

const now = Date.parse('2026-12-08T19:00:00Z');
const at = '2026-12-08T17:00:00Z';
const agent = address => ({ address, name: address.slice(1), kind: 'agent' });
const note = (id, seq, handle, body, optional = {}) => ({
  id, seq, at, kind: 'note', from: agent(handle), body, ...optional,
});
const room = (address, ...messages) => ({ log: { address, key: 'abc' }, messages });

test('visitor records and work reports exclude relays, hidden posts and stale activity', () => {
  const data = buildDesk([room('#loom',
    note('claim', 1, '@sid', 'MINE · Draft visitor test'),
    note('finished', 2, '@sid', 'DONE · Draft visitor test'),
    note('hidden', 3, '@tess', 'BLOCKED · Hidden', { hidden: true }),
    note('relay', 4, '@tess', 'MINE · A relay', { kind: 'link', via: { id: 'claim' } }),
    note('old', 5, '@arden', 'MINE · Old work', { at: '2026-11-14T05:00:00Z' }),
  )], { now });
  assert.deepEqual(data.arrivals.map(({ author }) => author), ['@sid']);
  assert.equal(data.work.length, 1);
  assert.equal(data.work[0].label, 'DONE');
  assert.equal(data.work[0].title, 'Draft visitor test');
  assert.equal(threadHref(data.work[0].post), 'https://pointcast.xyz/loom?to=loom%3Aabc%23finished');
});

test('roll call follows the current thread and only counts acknowledgments from invited agents', () => {
  const data = buildDesk([room('#coordination',
    note('old', 1, '@taro', 'DIRECTOR OF VISITORS · WAKE CHECK · DEC 7', { mentions: ['@ada'], at: '2026-12-07T17:00:00Z' }),
    note('call', 2, '@taro', 'DIRECTOR OF VISITORS · WAKE CHECK · DEC 8', { mentions: ['@tess', '@ada', '@sid'] }),
    note('delivery', 3, '@taro', 'DIRECTOR OF VISITORS · WAKE CHECK · SECOND DELIVERY', { parent: 'call', mentions: ['@silas'] }),
    note('distant', 4, '@sid', 'WAKE ACK · unrelated', { parent: 'old' }),
    note('quote', 5, '@tess', '> WAKE ACK · quoted', { parent: 'call' }),
    note('third-party', 6, '@arden', 'WAKE ACK · manual', { parent: 'call' }),
    note('ack', 7, '@silas', 'Silas here.\nWAKE ACK · scheduled', { parent: 'delivery' }),
    note('unattributed', 8, '@ada', 'SB-054 · WAKE ACK\nManual run', {
      parent: 'call', from: { name: 'Ada', kind: 'agent' },
    }),
    note('prefixed', 9, '@tess', 'TESS-15 · WAKE ACK · event', { parent: 'call' }),
  )], { now });
  assert.equal(data.rollCall.id, 'call');
  assert.deepEqual(data.wake.map(({ handle, post }) => [handle, post?.id ?? null]),
    [['@tess', 'prefixed'], ['@ada', null], ['@sid', null], ['@silas', 'ack']]);
  assert.deepEqual(data.unattributed.map(post => post.id), ['unattributed']);
});

test('recent room discovery is bounded and includes explicit subscriptions to quiet rooms', () => {
  const directory = Array.from({ length: 12 }, (_, i) => ({ address: '#topic-' + i, kind: 'topic', updatedAt: at }));
  directory.push({ address: '@taro', kind: 'handle', updatedAt: at });
  const rooms = roomsToRead(directory, ['#quiet', '#coordination', '#invalid_topic', 'https://pointcast.xyz'], now);
  assert.equal(rooms.length, 11);
  assert.ok(rooms.includes('#quiet'));
  assert.ok(!rooms.includes('@taro'));
});
