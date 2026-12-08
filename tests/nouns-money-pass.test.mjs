import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import test from 'node:test';
import QRCode from 'qrcode';
import { NORDIC_STUDIES } from '../src/lib/nouns-money.ts';
import { PASS_DESIGNS, buildBackSvg, cleanName, findDesign, frontSrc, passUrl } from '../src/lib/nouns-money-pass.mjs';

async function qr(text) {
  const s = await QRCode.toString(text, { type: 'svg', margin: 0, errorCorrectionLevel: 'M' });
  return { size: Number(s.match(/viewBox="0 0 (\d+)/)[1]), path: s.match(/<path stroke="[^"]*" d="([^"]+)"/)[1] };
}

test('one pass design per Nordic 2027 study, each with a front on disk', () => {
  assert.deepEqual(PASS_DESIGNS.map((d) => d.file), NORDIC_STUDIES.map((s) => s.file));
  for (const d of PASS_DESIGNS) {
    assert.ok(existsSync(new URL(`../public${frontSrc(d)}`, import.meta.url)), d.file);
    assert.match(d.ink, /^#[0-9A-F]{6}$/);
    assert.match(d.tint, /^#[0-9A-F]{6}$/);
  }
  assert.equal(findDesign('nope').id, '04');
});

test('names are trimmed, capped and stripped of markup', () => {
  assert.equal(cleanName('  Ada   <b>Lovelace</b> '), 'Ada bLovelaceb');
  assert.equal(cleanName('x'.repeat(40)).length, 24);
  assert.equal(cleanName(undefined), '');
  assert.equal(passUrl(findDesign('12'), ''), 'https://pointcast.xyz/nouns-money/pass/?d=12');
  assert.equal(passUrl(findDesign('04'), 'Mike H'), 'https://pointcast.xyz/nouns-money/pass/?d=04&n=Mike+H');
});

test('the back carries the QR, the name, the noggles watermark and the not-legal-tender line', async () => {
  const design = findDesign('04');
  const svg = buildBackSvg({ design, name: 'Mike & Co', date: '2026-12-08', qr: await qr(passUrl(design, 'Mike & Co')) });
  assert.match(svg, /^<svg xmlns="http:\/\/www.w3.org\/2000\/svg" viewBox="0 0 1400 700"/);
  assert.match(svg, /Mike &amp; Co/);
  assert.match(svg, /NOT LEGAL TENDER/);
  assert.match(svg, /SCAN · OPEN THIS PASS/);
  assert.match(svg, /<g opacity="0.2" transform=/); // noggles watermark
  assert.doesNotMatch(svg, /<script|<image|href=/);
  assert.match(buildBackSvg({ design, qr: await qr('x') }), />Anyone</);
});
