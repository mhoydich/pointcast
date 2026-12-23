import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { COLORS, COLUMNS, INKS, PICTURE, ROWS, buildListing, inkHex, pitchForRow, readData, runsInRow } from '../src/lib/type-in.ts';

const listing = buildListing();

test('the listing is the one that was minted: 45 lines, none wider than an Atari screen', () => {
  const lines = listing.split('\n');
  assert.equal(lines.length, 45);
  assert.ok(lines.every((l, i) => l.startsWith(`${(i + 1) * 10} `) && l.length <= 38));
  assert.equal(lines[15], '160 IF X<23 THEN 90');
  assert.equal(lines[18], '190 DATA 12,152,116,4,2,52,14,0,156');
});

test('the tape holds the same listing, record by record', async () => {
  const b = await readFile(new URL('../public/atari/type-in/type-this-in.cas', import.meta.url));
  let text = '';
  let records = 0;
  for (let i = 0; i < b.length;) {
    const id = b.toString('latin1', i, i + 4);
    const size = b.readUInt16LE(i + 4);
    const d = b.subarray(i + 8, i + 8 + size);
    i += 8 + size;
    if (id !== 'data') continue;
    records += 1;
    assert.equal(size, 132);
    let sum = 0;
    for (const v of d.subarray(0, 131)) { sum += v; if (sum > 255) sum -= 255; }
    assert.equal(sum, d[131], `checksum of record ${records}`);
    const count = d[2] === 0xfc ? 128 : d[2] === 0xfa ? d[130] : 0;
    text += [...d.subarray(3, 3 + count)].map((c) => (c === 0x9b ? '\n' : String.fromCharCode(c))).join('');
  }
  assert.equal(records, 12);
  assert.equal(text, `${listing}\n`);
});

test('DATA lines survive a round trip', () => {
  assert.deepEqual(readData(listing), { colors: COLORS, picture: PICTURE });
  assert.throws(() => buildListing(COLORS, ['9']));
  assert.throws(() => buildListing([1]));
});

test('runs cover every drawn cell once', () => {
  for (const [row, text] of PICTURE.entries()) {
    const cells = Array.from({ length: COLUMNS }, () => '.');
    for (const run of runsInRow(text, row)) for (let x = run.from; x < run.to; x += 1) cells[x] = run.digit;
    assert.equal(cells.join(''), text);
  }
  assert.equal(PICTURE.length, ROWS);
});

test('the notes climb, and every register has an ink', () => {
  assert.equal(pitchForRow(0), 186);
  assert.equal(pitchForRow(25), 36);
  assert.ok(COLORS.every((c) => inkHex(c) !== '#808080'));
  assert.ok(INKS.every((ink) => ink.value % 2 === 0 && ink.value < 256 && /^#[0-9a-f]{6}$/.test(ink.hex)));
  assert.equal(new Set(INKS.map((i) => i.value)).size, INKS.length);
});

test('block 0799 and the workbench both lead to the page', async () => {
  const read = (p) => readFile(new URL(`../${p}`, import.meta.url), 'utf8');
  const block = JSON.parse(await read('src/content/blocks/0799.json'));
  assert.equal(block.external.url, 'https://pointcast.xyz/atari/type-in/');
  assert.match(await read('src/pages/atari/index.astro'), /href="\/atari\/type-in\/"/);
  assert.match(await read('src/pages/sitemap-discovery.xml.ts'), /pointcast\.xyz\/atari\/type-in\//);
});
