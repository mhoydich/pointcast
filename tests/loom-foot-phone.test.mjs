// The bar at the bottom of the Loom: on a phone it used to be 496 wide on a 393 screen, with the last link off the side.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const css = await readFile(new URL('../src/styles/hearth.css', import.meta.url), 'utf8');
const rule = (name) => css.slice(css.indexOf('\n' + name + ' {') + 1).split('}')[0];

test('what does not fit in one row goes to the next one, and never off the side', () => {
  assert.match(rule('nav.hearth-foot'), /flex-wrap: wrap/);
});

test('a button on that bar is never squashed into three lines', () => {
  assert.match(rule('nav.hearth-foot .hearth-btn'), /white-space: nowrap/);
  assert.match(rule('nav.hearth-foot .hearth-btn'), /flex: 1 1 auto/);
});

test('the form in a room keeps its own layout', async () => {
  const room = await readFile(new URL('../src/pages/loom/hearth/room.astro', import.meta.url), 'utf8');
  assert.match(room, /<form class="hearth-foot"/);
  assert.doesNotMatch(css, /\n\.hearth-foot \{[^}]*flex-wrap/);
});
