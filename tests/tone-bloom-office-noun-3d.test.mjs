import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import vm from 'node:vm';
import { OFFICE_NOUN_SPEC, applyOfficeNoun3D } from '../docs/loom/tone-bloom-office-noun-3d/apply.mjs';

const ROOT = path.resolve(import.meta.dirname, '..');
const PATCHED_HTML_PATH = path.join(ROOT, 'docs/loom/tone-bloom-office-noun-3d/field-v2-index.html');

function decodeSpecGrid(spec) {
  const grid = Array.from({ length: 32 }, () => new Array(32).fill(null));
  for (const part of spec.parts) {
    const bytes = part.data.slice(2).match(/../g).map((h) => parseInt(h, 16));
    const top = bytes[1], right = bytes[2], left = bytes[4];
    let x = left, y = top;
    for (let i = 5; i < bytes.length; i += 2) {
      const len = bytes[i], idx = bytes[i + 1], col = idx ? spec.palette[idx] : null;
      for (let n = 0; n < len; n++) {
        if (col && y >= 0 && y < 32 && x >= 0 && x < 32) grid[y][x] = col;
        x++;
        if (x >= right) { x = left; y++; }
      }
    }
  }
  return grid;
}

test('OFFICE_NOUN_SPEC decodes to a whole 32x32 CC0 Noun (head, body, accessory, glasses)', () => {
  const grid = decodeSpecGrid(OFFICE_NOUN_SPEC);
  let filled = 0;
  let headPixels = 0;
  let bodyPixels = 0;
  let glassesPixels = 0;
  for (let y = 0; y < 32; y++) {
    for (let x = 0; x < 32; x++) {
      const c = grid[y][x];
      if (!c) continue;
      filled++;
      if (y < 21) headPixels++;
      if (y >= 21) bodyPixels++;
      if (c === '#f3322c') glassesPixels++;
    }
  }
  assert.equal(filled, 447, 'Day 278 Office Noun should have 447 filled CC0 pixels');
  assert.ok(headPixels > 180, 'should include full coffee mug head');
  assert.ok(bodyPixels > 120, 'should include full body and tie down to row 31');
  assert.ok(glassesPixels > 30, 'should include red noggles');

  // Cross-check against officenoun/public/office-noun.js when sibling repo is mounted
  const officeTraitsPath = path.resolve(ROOT, '../officenoun/public/office-traits.js');
  const officeNounPath = path.resolve(ROOT, '../officenoun/public/office-noun.js');
  if (fs.existsSync(officeTraitsPath) && fs.existsSync(officeNounPath)) {
    const sandbox = { globalThis: {} };
    sandbox.globalThis = sandbox;
    vm.runInNewContext(fs.readFileSync(officeTraitsPath, 'utf8'), sandbox);
    vm.runInNewContext(fs.readFileSync(officeNounPath, 'utf8'), sandbox);
    const official = sandbox.OfficeNoun.forDay(OFFICE_NOUN_SPEC.day);
    assert.equal(JSON.stringify(grid), JSON.stringify(official.grid), 'decoded 32x32 grid must match OfficeNoun.forDay(278) pixel for pixel');
  }
});

test('patched field-v2-index.html swaps box character and glasses icon while preserving room audio, desk, and controls', () => {
  const html = fs.readFileSync(PATCHED_HTML_PATH, 'utf8');

  // Old standalone glasses card icon and box + two red squares are gone
  assert.doesNotMatch(html, /<rect x="9" y="15" width="12" height="10" rx="2"\/>/);
  assert.doesNotMatch(html, /3D Extruded Head Cube/);
  assert.doesNotMatch(html, /3D Crimson Enamel Twin-Square Frame/);

  // New whole CC0 Office Noun helper, flat card icon, and pixel-for-pixel 3D extrusion are present
  assert.match(html, /const OFFICE_NOUN_CC0 = \(\(\) => \{/);
  assert.match(html, /glyph: OFFICE_NOUN_CC0\.cardSvg/);
  assert.match(html, /Pixel-for-Pixel 3D Extruded Whole Office Noun/);
  assert.match(html, /shape-rendering="crispEdges"/);

  // Desk plane, 5 desk nodes, sound voice, and controls remain intact
  assert.match(html, /drawPoly3D\(\[\[-1\.25,0\.45,-0\.55\],\[1\.25,0\.45,-0\.55\],\[1\.35,0\.45,0\.65\],\[-1\.35,0\.45,0\.65\]\]/);
  assert.match(html, /const labels = \['KEYS', 'COFFEE', 'STAMP', 'BELL', 'WINDOW'\];/);
  assert.match(html, /'office-noun': \{ type: 'bandpass', freq: 520, q: 1\.5, vol: 0\.045 \}/);
  assert.match(html, /actionLabel: 'Clock Out', duration: 150, keyLabel: 'C Maj9', voice: 'press'/);

  // CC0 guard & self-contained invariants from Tone Bloom Field Edition
  assert.doesNotMatch(html, /\b(noggles|nounish)\b/i);
  assert.doesNotMatch(html, /<(script|link|img)[^>]+(src|href)\s*=\s*["']https?:/i);

  // Patch function is idempotent on already-patched HTML
  assert.equal(applyOfficeNoun3D(html), html);
});
