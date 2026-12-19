import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';

const read = path => readFileSync(new URL('../public/' + path, import.meta.url));
const index = read('micro-club/index.html').toString();
const art = path => read('micro-club/art/' + path);
const {sleeves} = JSON.parse(art('sleeves.json'));

test('every sleeve pairs distinct original Nouns traits with a Pondware portrait', () => {
  const portraits = JSON.parse(read('froggos/pondware/portraits.json'));
  assert.equal(sleeves.length, 4);
  assert.equal(new Set(sleeves.map(s => s.token)).size, sleeves.length);
  assert.equal(new Set(sleeves.map(s => JSON.stringify(s.seed))).size, sleeves.length);
  for (const {token, frog, noun, sha256} of sleeves) {
    assert.equal('data:image/jpeg;base64,' + art(frog).toString('base64'), portraits[token]);
    for (const file of [frog, noun]) {
      assert.equal(createHash('sha256').update(art(file)).digest('hex'), sha256[file]);
    }
  }
});

test('the guide links to a playable index with a first sleeve and release history before scripts run', () => {
  assert.match(read('loom/super-micro/index.html').toString(), /href="\/micro-club\/"/);
  for (const file of [sleeves[0].noun, sleeves[0].frog]) assert.ok(index.includes('src="./art/' + file + '"'));
  assert.equal(index.match(/class="game" href=/g).length, 8);
  for (const station of ['el-segundo', 'pond', 'yoga', 'honey', 'still']) {
    assert.ok(index.includes('href="https://pointcast-micro-club.mhoydich.workers.dev/orbit/#' + station + '"'));
  }
  const entries = Array.from(index.matchAll(/<b>MC–(\d+[A-Z]?)<\/b>/g), match => match[1]);
  assert.ok(entries.includes('019'));
  assert.equal(entries.length, new Set(entries).size);
  assert.equal(entries.length, Number(index.match(/(\d+) updates shipped/)[1]));
  assert.equal(entries.length, 4 + Number(index.match(/(\d+) earlier updates/)[1]));
});
