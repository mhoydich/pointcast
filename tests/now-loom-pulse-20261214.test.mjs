import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (p) => readFileSync(new URL('../' + p, import.meta.url), 'utf8');

test('PointCast /now surfaces live Loom public rooms and links to Hearth and El Segundo #now', () => {
  const src = read('src/pages/now.astro');
  assert.match(src, /id="now-loom-rooms"/);
  assert.match(src, /fetch\('\/api\/loom\?compact=1'/);
  assert.match(src, /href="\/loom\/hearth\/"/);
  assert.match(src, /href="https:\/\/elsegundo\.xyz\/#now"/);
  assert.match(src, /\/loom\/hearth\/room\?to=/);
});

test('Hearth person card header links back to Full Loom and PointCast consistently', () => {
  const src = read('src/pages/loom/hearth/person.astro');
  assert.match(src, /href="\/loom#directory"[^>]*>Full Loom/);
  assert.match(src, /href="\/"[^>]*>PointCast/);
});
