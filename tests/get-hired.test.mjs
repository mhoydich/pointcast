import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { FIELDS, JOBS, cardSvg, cleanName, headsOf, hire, hirePath, runs } from '../public/hired/core.mjs';
import { planUnfurl } from '../src/lib/unfurl/plan.mjs';

const read = (p) => readFile(new URL(`../${p}`, import.meta.url), 'utf8');
const art = JSON.parse(await read('public/nouns-money/workshop/assets/image-data.json'));

test('the same name always gets the same hire, whatever its case', () => {
  assert.deepEqual(hire(art, 'Mike').traits, hire(art, 'mike').traits);
  assert.notDeepEqual(hire(art, 'mike', { roll: 1 }).traits, hire(art, 'mike').traits);
});
test('names are cleaned: no markup, links or separators', () => {
  assert.equal(cleanName('@officenoun'), 'officenoun');
  assert.equal(cleanName('<b>hi</b> https://a.b/c|d'), 'bhib httpsa.bcd');
  assert.equal(cleanName('\u202E\u200b'), '');
  assert.ok(cleanName('x'.repeat(90)).length <= 24);
});
test('every hire is a whole Noun: body, accessory, head and glasses, inside the grid', () => {
  for (let i = 0; i < 400; i += 1) {
    const h = hire(art, `person ${i}`);
    assert.equal(h.traits.length, 4);
    assert.ok(h.traits.every(Boolean));
    assert.ok(runs(art, h.traits).every((q) => q.x >= 0 && q.x + q.w <= 32 && q.y >= 0 && q.y < 32 && /^#[0-9a-f]{6}$/i.test(q.color)));
  }
});
test('hires spread across jobs, heads and colors', () => {
  const crowd = Array.from({ length: 2000 }, (_, i) => hire(art, `visitor${i}`));
  assert.equal(new Set(crowd.map((h) => h.job)).size, JOBS.length);
  assert.equal(new Set(crowd.map((h) => h.field)).size, FIELDS.length);
  assert.ok(new Set(crowd.map((h) => h.head)).size > headsOf(art).length * 0.95);
});
test('a shared path rebuilds the same hire, and unknown heads are ignored', () => {
  const h = hire(art, 'Gene_usdt', { head: 'frog', roll: 3 });
  const q = new URL(`https://pointcast.xyz${hirePath(h)}`).searchParams;
  assert.deepEqual(hire(art, q.get('n'), { head: q.get('h'), roll: q.get('v') }), h);
  assert.equal(hire(art, 'a', { head: '"><script>' }).chosen, '');
  assert.equal(hire(art, 'a', { roll: 'zzz' }).roll, 0);
});
test('the card escapes names', () => {
  assert.doesNotMatch(cardSvg(art, { ...hire(art, 'a'), name: '<script>' }), /<script>/);
});
test('the site unfurl layer leaves the personal card alone', () => {
  const image = 'https://pointcast.xyz/og/hired.png?n=mike';
  const plan = planUnfurl({ pathname: '/hired', search: '?n=mike', currentImage: image });
  assert.ok(!plan.image || plan.image === image, plan.image);
});
test('copy stays free of price talk', async () => {
  const text = (await read('functions/hired/page.ts')) + JSON.stringify(JOBS);
  assert.doesNotMatch(text, /\$[A-Z]{3,}|\b(buy|profit|invest|investment)\b/i);
});
