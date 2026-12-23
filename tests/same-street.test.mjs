import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { buildings, sprite } from '../scripts/street/art.mjs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const register = JSON.parse(read('src/data/constellation.json'));

test('eight addresses stand on the street, each with a building', () => {
  assert.equal(register.street.length, 8);
  assert.deepEqual(register.street.map((s) => s.id).sort(), [...buildings].sort());
  assert.equal(new Set(register.street.map((s) => s.url)).size, 8);
  for (const s of register.street) {
    assert.match(s.url, /^https:\/\/[^?#]+\/$/, s.id);
    for (const key of ['name', 'line', 'about']) assert.ok(s[key]?.length > 2, `${s.id} ${key}`);
    assert.doesNotMatch(`${s.name} ${s.line} ${s.about}`, /[\u2013\u2014]|cannabis|dispensary/i);
  }
});

test('nobody is listed twice', () => {
  const host = (url) => new URL(url).host.replace(/^www\./, '');
  const street = register.street.filter((s) => s.id !== 'university').map((s) => host(s.url));
  const side = register.satellites.map((s) => host(s.url));
  assert.equal(new Set([...street, ...side]).size, street.length + side.length);
});

test('the drawing file is what the drawing code makes, and carries no script', () => {
  assert.equal(read('public/street/street.svg'), sprite());
  assert.doesNotMatch(sprite(), /<script|javascript:|on\w+=|https?:\/\/(?!www\.w3\.org)/i);
});

test('every ordinary page ends on the street, and the front door and the register place their own', () => {
  const layout = read('src/layouts/BlockLayout.astro');
  assert.equal((layout.match(/<SameStreet /g) || []).length, 1);
  assert.match(layout, /\{street && <SameStreet here=\{street\} \/>\}/);
  const skip = new RegExp(layout.match(/const street = \/(.+?)\/\.test\(Astro\.url\.pathname\) \? ''/)[1]);
  for (const path of ['/', '/constellation', '/constellation/']) assert.ok(skip.test(path), path);
  for (const path of ['/about/', '/ues/', '/constellations/', '/drum']) assert.ok(!skip.test(path), path);
  for (const page of ['src/pages/index.astro', 'src/pages/constellation.astro']) assert.equal((read(page).match(/<SameStreet band=\{false\} \/>/g) || []).length, 1, page);
});
