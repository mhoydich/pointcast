import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const page = await readFile(new URL('../public/call/index.html', import.meta.url), 'utf8');
const listing = /<pre id="list"[^>]*>([\s\S]*?)<\/pre>/.exec(page)[1].replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const picture = JSON.parse(/const PIC = (\[.*?\]);/.exec(page)[1]);
const font = JSON.parse(/const FONT = (\{.*?\});/.exec(page)[1]);

test('the listing is 61 numbered lines that fit an Atari screen', () => {
  const lines = listing.split('\n');
  assert.equal(lines.length, 61);
  assert.ok(lines.every((l, i) => l.startsWith(`${(i + 1) * 10} `) && l.length <= 38));
});

test('the page draws the same picture and dials the same number as the program', () => {
  assert.deepEqual(listing.split('\n').slice(32).map((l) => l.replace(/^\d+ DATA /, '')), picture);
  const tones = listing.split('\n').slice(30, 32).join(',').replace(/\d+ DATA /g, '').split(',').map(Number);
  assert.deepEqual(JSON.parse(/TONES = (\[\[.*?\]\]);/.exec(page)[1]).flat(), tones);
  assert.ok(listing.includes(`D$="${/NUMBER = '(\d+)'/.exec(page)[1]}"`));
});

test('the phone number is one of the numbers reserved for fiction', () => {
  assert.match(/NUMBER = '(\d+)'/.exec(page)[1], /^55501\d\d$/);
});

test('every letter a name can hold has a shape', () => {
  for (const ch of "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'.,&!-?") assert.match(font[ch], /^[0-9a-f]{14}$/);
});
