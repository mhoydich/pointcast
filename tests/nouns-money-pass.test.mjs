import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import QRCode from 'qrcode';
import {
  FAMILIES, FUTURE_LINES, PALETTES, PASS_COUNT, buildBackSvg, buildFrontSvg, clampId, cleanName, nounSrc, passUrl, pattern, version,
} from '../src/lib/nouns-money-pass.mjs';

const noun = (id) => readFileSync(new URL(`../public${nounSrc(id)}`, import.meta.url), 'utf8');
async function qr(text) {
  const s = await QRCode.toString(text, { type: 'svg', margin: 0, errorCorrectionLevel: 'M' });
  return { size: Number(s.match(/viewBox="0 0 (\d+)/)[1]), path: s.match(/<path stroke="[^"]*" d="([^"]+)"/)[1] };
}

test('100 versions: unique lines, unique family x palette, official Noun art for each', () => {
  assert.equal(PASS_COUNT, 100);
  assert.equal(new Set(FUTURE_LINES).size, 100);
  assert.equal(FAMILIES.length * PALETTES.length, 100);
  const combos = new Set();
  for (let id = 0; id < 100; id++) {
    const v = version(id);
    combos.add(`${v.family}/${v.palette.key}`);
    assert.match(noun(id), new RegExp(`aria-label="Official Noun ${id}"`));
  }
  assert.equal(combos.size, 100);
});

test('patterns are deterministic and differ between versions', () => {
  assert.equal(pattern(42), pattern(42));
  const all = new Set(Array.from({ length: 100 }, (_, i) => pattern(i)));
  assert.equal(all.size, 100);
});

test('ids, names and links', () => {
  assert.equal(clampId('42'), 42);
  for (const bad of ['100', '-1', '4.2', 'x', '', null]) assert.equal(clampId(bad), null);
  assert.equal(cleanName('  Ada   <b>Lovelace</b> '), 'Ada bLovelaceb');
  assert.equal(cleanName('x'.repeat(40)).length, 24);
  assert.equal(passUrl(7, ''), 'https://pointcast.xyz/nouns-money/pass/?v=7');
  assert.equal(passUrl(42, 'Mike H'), 'https://pointcast.xyz/nouns-money/pass/?v=42&n=Mike+H');
});

test('no denominations: a pass shows no value numerals, only the Noun number and date', async () => {
  for (const id of [0, 42, 99]) {
    const front = buildFrontSvg({ id, name: 'Mike & Co', date: '2026-12-08', nounSvg: noun(id) });
    const back = buildBackSvg({ id, qr: await qr(passUrl(id, 'Mike & Co')) });
    assert.match(front, /Mike &amp; Co/);
    assert.match(front, /NOT LEGAL TENDER/);
    assert.match(back, /SCAN · OPEN THIS PASS/);
    assert.match(back, /THE FUTURE OF MONEY/);
    for (const svg of [front, back]) {
      const words = [...svg.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]).join(' ');
      const stripped = words.replace(/NOUN \d+/, '').replace(/\d{4}-\d{2}-\d{2}/, '').replace(/CC0/g, '');
      assert.doesNotMatch(stripped, /\d/, `numeral on ${id}: ${stripped}`);
      assert.doesNotMatch(svg, /<script|<image|href=/);
    }
  }
});
