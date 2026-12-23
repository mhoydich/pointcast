import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const page = readFileSync(new URL('../public/loom/feed/index.html', import.meta.url), 'utf8');
const front = readFileSync(new URL('../src/pages/loom/index.astro', import.meta.url), 'utf8');

test('the feed shows other people’s words as text, never as markup', () => {
  assert.doesNotMatch(page, /innerHTML|outerHTML|insertAdjacentHTML|document\.write|\beval\(|new Function/);
  assert.doesNotMatch(page, /<script[^>]+src=/);
  assert.match(page, /split\(\/\(https\?:/, 'only http(s) addresses become links');
});

test('it uses the public Loom API and says what it can’t promise', () => {
  assert.match(page, /const API='https:\/\/pointcast\.xyz\/api\/loom'/);
  assert.match(page, /Names aren’t signed yet, so anyone could type this one\./);
  assert.match(page, /Everything on the Loom is public\./);
});

test('people can get to it from the Loom', () => {
  assert.equal(front.match(/href="\/loom\/feed\/"/g)?.length, 2);
});
