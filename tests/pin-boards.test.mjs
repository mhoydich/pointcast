import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const src = readFileSync(new URL('../functions/_lib/pin-boards.ts', import.meta.url), 'utf8');
const chips = JSON.parse(readFileSync(new URL('../public/chips/chips.json', import.meta.url), 'utf8'));

test('every Paint Chips board has a counter entry pointing at its Pinterest board', () => {
  for (const b of chips.boards) {
    assert.ok(src.includes(`slug: '${b.slug}'`), `missing ${b.slug}`);
    assert.ok(src.includes(`url: '${b.url}'`), `wrong url for ${b.slug}`);
    assert.match(b.url, /^https:\/\/www\.pinterest\.com\/hoydich\/[a-z0-9-]+\/$/);
  }
});

test('each board has six chips with names and a four-part paint', () => {
  for (const b of chips.boards) {
    assert.equal(b.colors.length, 6); assert.equal(b.names.length, 6);
    for (const c of b.colors) assert.match(c, /^#[0-9a-f]{6}$/);
    for (const k of ['b', 'a', 'h', 'g']) assert.ok(b.paint[k] >= 0 && b.paint[k] < 6);
    assert.equal(b.traits.length, 4);
  }
});
