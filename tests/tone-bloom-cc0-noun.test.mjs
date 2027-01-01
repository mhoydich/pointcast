import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';
import { renderSeed } from '../src/lib/nouns-parts.mjs';
import { installPortrait } from '../docs/loom/tone-bloom-cc0-noun/apply.mjs';

const kit = new URL('../docs/loom/tone-bloom-cc0-noun/', import.meta.url);
const source = readFileSync(new URL('portrait.js', kit), 'utf8');

test('every canvas tile pixel equals the full officially numbered Noun 0', () => {
  const { svg } = renderSeed({ background: 0, body: 14, accessory: 132, head: 94, glasses: 18 });
  const original = readFileSync(new URL('../public/images/noggle-reserve/noun-0000-original.svg', import.meta.url), 'utf8');
  assert.equal(svg, original.trim());
  const expected = Array(1024).fill('#d5d7e1');
  for (const [, width, x, y, color] of svg.matchAll(/<rect width="(\d+)" height="10" x="(\d+)" y="(\d+)" fill="(#[\da-f]+)"/g)) {
    const index = Number(y) / 10 * 32 + Number(x) / 10;
    expected.fill(color, index, index + Number(width) / 10);
  }
  const actual = [];
  const context = { fillRect(x, y, w, h) {
    assert.equal(w, 1);
    assert.equal(h, 1);
    actual[y * 32 + x] = this.fillStyle;
  } };
  vm.runInNewContext(source, { document: { createElement: () => ({ getContext: () => context }) } });
  assert.deepEqual(actual, expected);
});

function fixture(spatial) {
  const drawing = spatial
    ? '// 3D Extruded Head Cube\n        drawCube();\n        // 5 Hovering 3D Spatial Desk Nodes'
    : '// Daily Office Noun geometric desk companion\n      drawHead();\n      // Five tactile desk instruments';
  const end = spatial ? '      }\n    }\n\n    /* =========================================================================\n       8. UI WIRING */' : '    }\n\n    function hexAlpha() {}';
  return `    const ROOMS = [
      {id: 'office-noun', num: '03', tagline: 'Desk.', glyph: \`<svg>fake</svg>\`},
      {id: 'nouns-money', num: '04'}];
      ${drawing}
      playStation();
${end}`;
}

for (const edition of ['classic', 'spatial']) {
  test(edition + ' replaces only the identified companion and keeps the desk stations', () => {
    const html = fixture(edition === 'spatial');
    const result = installPortrait(html, edition);
    assert.match(result, /placeNounZero\((ctx|fx),/);
    assert.match(result, /paintNounZero\(\);/);
    assert.match(result, /playStation\(\);/);
    assert.match(result, /tagline: 'Noun 0 by Nouns DAO \(CC0\)/);
    assert.doesNotMatch(result, /drawCube\(|drawHead\(|<svg>fake/);
    assert.equal(installPortrait(result, edition), result);
    assert.throws(() => installPortrait(html.replace("id: 'office-noun'", "id: 'another-room'"), edition), /Unexpected room/);
  });
}

test('the Spatial frame clears every key with either camera tilt', () => {
  const html = installPortrait(fixture(true), 'spatial');
  const drawing = html.slice(html.indexOf('const desk = project3D('), html.indexOf('// 5 Hovering'));
  for (const slope of [-17, 0, 17]) {
    const rowY = x => 460 + slope * x;
    let bottom;
    vm.runInNewContext(drawing, {
      project3D: x => ({ x, y: rowY(x), s: 100 }),
      W: 390, H: 844, fx: {}, state: { reducedMotion: true }, bob: 0,
      placeNounZero: (_, x, y) => { bottom = y; },
    });
    for (const x of [-0.92, -0.46, 0, 0.46, 0.92]) {
      const circleTop = rowY(x) - 24 - 0.7;
      assert.ok(circleTop - (bottom + 2) >= 8);
    }
  }
});
