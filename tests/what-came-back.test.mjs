import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, statSync } from 'node:fs';

const at = (f) => new URL('../public/use-ai/what-came-back/' + f, import.meta.url);
const page = readFileSync(at('index.html'), 'utf8'), js = readFileSync(at('page.js'), 'utf8'), css = readFileSync(at('style.css'), 'utf8');
const keys = [...js.matchAll(/\{ k: '([a-z]+)'/g)].map((m) => m[1]);

test('every job has a first try and a second one, and they are small', () => {
  assert.ok(keys.length >= 6);
  for (const k of keys) for (const n of [1, 2]) { const f = at(`img/${k}-${n}.webp`); assert.ok(existsSync(f), `${k}-${n}`); assert.ok(statSync(f).size < 220e3, `${k}-${n} is too heavy`); }
});
test('every job has a note, a pencil mark and words for people who cannot see the pictures', () => {
  const n = keys.length, count = (r) => (js.match(r) || []).length;
  assert.equal(count(/\n\s+note: '/g), n); assert.equal(count(/\n\s+mark: \[/g), n); assert.equal(count(/\n\s+a: '[^']{12,}', b: '[^']{12,}'/g), n);
});
test('nothing is loaded from anywhere else', () => {
  assert.doesNotMatch(page, /<(script|link|img)[^>]+(src|href)="https?:\/\/(?!pointcast\.xyz)/); assert.doesNotMatch(css, /url\(["']?https?:/);
});
test('the guide points here, and here points back', () => {
  assert.match(readFileSync(new URL('../public/use-ai/index.html', import.meta.url), 'utf8'), /href="what-came-back\/"/); assert.match(page, /href="\.\.\/">Back to How to use AI/);
});
