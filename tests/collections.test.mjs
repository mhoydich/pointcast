// pointcast.xyz/collections/: every tray opens, every picture is there, and nothing gets connected or saved
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { isStandaloneStaticRoom } from '../src/lib/standalone-static-rooms.mjs';
const at = new URL('../public/', import.meta.url), read = (f) => readFileSync(new URL(f, at), 'utf8');
const data = JSON.parse(read('collections/officenoun.json'));

test('trays have their own names, and their pictures and links work', () => {
  assert.equal(new Set(data.sets.map((s) => s.id)).size, data.sets.length);
  assert.equal(data.sets.filter((s) => s.rest).length, 1);
  for (const s of data.sets) {
    assert.match(s.id, /^[a-z-]+$/); assert.ok(s.name && s.say, s.id);
    for (const p of [...(s.pieces || []), ...(s.empty || [])]) {
      assert.match(p.url, /^https:\/\//, p.name);
      if (p.pic?.startsWith('/')) assert.ok(existsSync(new URL('.' + p.pic, at)), p.pic);
      if (s.plates) assert.ok(!p.pic, `${p.name} is a name plate`);
    }
  }
});
test('the page keeps nothing, and is served as written', () => {
  const js = read('collections/collections.js');
  for (const no of ['localStorage', 'sessionStorage', 'document.cookie', 'sendBeacon', 'innerHTML']) assert.ok(!js.includes(no), no);
  assert.equal(isStandaloneStaticRoom('/collections/'), true); assert.equal(isStandaloneStaticRoom('/collection/'), false);
});
test('a .tez name turns into an address', () => {
  // Asked for one field, TzKT answers with a list of just that field: [{ address: "tz1…" }], not [{ address: { address } }].
  assert.match(read('collections/collections.js'), /select=address`\)\)\[0\]\?\.address;/);
});
