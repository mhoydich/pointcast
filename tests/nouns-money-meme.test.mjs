import assert from 'node:assert/strict';
import test from 'node:test';
import {
  MEME_KEEP_HOLDERS, buildMemeBack, buildMemeFront, changesOf, decodeMeme, encodeMeme, holder, memeName, memeUrl, originate, passOn,
} from '../src/lib/nouns-money-meme.mjs';

const QR = { size: 21, path: 'M0 0.5h7' };

test('a lineage starts from a Noun and its holder', () => {
  const m = originate(42, 'Mike');
  assert.equal(m.gen, 1);
  assert.equal(m.mutations, 0);
  assert.deepEqual(m.holders, ['Mike']);
  assert.equal(holder(m), 'Mike');
  assert.throws(() => originate(42, '   '));
});

test('passing on is faithful to the parent and the recipient, and varies across recipients', () => {
  const m = originate(7, 'Ada');
  assert.deepEqual(passOn(m, 'Ben'), passOn(m, 'Ben'));
  const { holders: _a, ...upper } = passOn(m, 'Ben');
  const { holders: _b, ...lower } = passOn(m, 'ben');
  assert.deepEqual(upper, lower);
  const kids = ['Ben', 'Cy', 'Dee', 'Eli', 'Fen', 'Gus', 'Hal', 'Ivy'].map((n) => passOn(m, n));
  assert.equal(new Set(kids.map((k) => k.seed)).size, kids.length);
  for (const k of kids) {
    assert.equal(k.noun, 7);
    assert.equal(k.gen, 2);
    assert.equal(k.mutations, changesOf(k).length);
  }
});

test('over many generations things mutate, the Noun never does, and the tree keeps the latest holders', () => {
  let m = originate(3, 'Root');
  for (let i = 0; i < 60; i++) m = passOn(m, `p${i}`);
  assert.equal(m.gen, 61);
  assert.equal(m.noun, 3);
  assert.ok(m.mutations > 5);
  assert.equal(m.holders.length, MEME_KEEP_HOLDERS);
  assert.equal(holder(m), 'p59');
});

test('the link carries the whole pass in the fragment and rejects junk', () => {
  let m = originate(99, 'Zoë O’Neil-Smith');
  m = passOn(passOn(m, 'Ada Lovelace'), 'Bo');
  const url = memeUrl(m);
  assert.match(url, /^https:\/\/pointcast\.xyz\/nouns-money\/pass-it-on\/#p=1\./);
  assert.deepEqual(decodeMeme(url.split('#')[1]), m);
  assert.deepEqual(decodeMeme('#' + encodeMeme(m)), m);
  for (const bad of ['', '#', '#p=', '#p=2.1.1.1.1.a.1.0.0.x', '#p=1.100.1.1.1.a.1.0.0.x', '#p=1.1.1.1.1.a.1.0.9.x', '#p=1.1.1.1.1.a.1.0.0', '#p=1.1.1.1.1.a.1.0.0.%E0%A4%A']) {
    assert.equal(decodeMeme(bad), null, bad);
  }
  assert.equal(memeName('a.b<c>'), 'abc');
});

test('front and back show the holder and lineage, escape names, and carry no script', () => {
  let m = originate(1, "Ann O'Bo");
  m = passOn(m, 'Cy');
  const front = buildMemeFront(m, '<svg viewBox="0 0 320 320"><rect width="10" height="10"/></svg>');
  const back = buildMemeBack(m, QR);
  assert.match(front, /HELD BY/);
  assert.match(front, />Cy</);
  assert.match(front, /Ann O&#39;Bo/);
  assert.match(front, /GENERATION 2/);
  assert.match(back, /Scan to receive\./);
  for (const svg of [front, back]) {
    assert.match(svg, /NOT LEGAL TENDER/);
    assert.doesNotMatch(svg, /<script|<image|href=/);
  }
});
