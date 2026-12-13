import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../public/nouns-money/home-2027/index.html', import.meta.url), 'utf8');
const js = readFileSync(new URL('../public/nouns-money/home-2027/home.js', import.meta.url), 'utf8');
const css = readFileSync(new URL('../public/nouns-money/home-2027/home.css', import.meta.url), 'utf8');

test('home-2027 ledger contains all 57 entries with matching Loom thread links', () => {
  const rows = html.match(/<li class="row" data-do="(?:loom|play|make|read|join)">/g) || [];
  const loomLinks = html.match(/class="row-loom" href="https:\/\/pointcast\.xyz\/loom\?to=/g) || [];
  assert.equal(rows.length, 57);
  assert.equal(loomLinks.length, 57);
});

test('home-2027 surfaces Dec 8-10 releases and Loom conduit markers', () => {
  for (const needle of ['Pass It On', 'Pocket Set', 'Loom Market', 'Good Tidings', 'Wellspring Flow Commons', 'Signal 2027', '#nouns-money']) {
    assert.ok(html.includes(needle), `missing ${needle}`);
  }
  assert.ok(html.includes('id="pulse-holders"'));
  assert.ok(html.includes('id="pulse-loom"'));
});

test('home-2027 keeps privacy hygiene, house disclaimers, and no noggles-only marks', () => {
  assert.ok(!html.includes('917-687-1575'), 'raw phone number should not appear in public footer');
  assert.ok(!html.includes('M0 3h27v8h10V3h27v23'), 'no noggles-only mark allowed (whole Nouns only)');
  assert.ok(html.includes('src="nouns/mint-noun.svg"'));
  assert.ok(html.includes('src="nouns/purple-rain-noun.svg"'));
  assert.ok(html.includes('src="nouns/googol-noun.svg"'));
  assert.ok(html.includes('No cash value'));
  assert.ok(html.includes('Independent of Nouns DAO'));
  assert.ok(html.includes('https://pointcast.xyz/loom?to=%40mike'));
});

test('home-2027 weaves PointCast town doors and authentic CC0 whole-Noun SVGs', () => {
  for (const href of ['https://pointcast.xyz/wellspring/', 'https://pointcast.xyz/winter-light', 'https://pointcast.xyz/nouns/drum-club/']) {
    assert.ok(html.includes(href), `missing PointCast weave link ${href}`);
  }
  for (const fname of ['mint-noun.svg', 'purple-rain-noun.svg', 'googol-noun.svg', 'pacific-bloom-noun.svg', 'gift-07-noun.svg']) {
    const svg = readFileSync(new URL(`../public/nouns-money/home-2027/nouns/${fname}`, import.meta.url), 'utf8');
    assert.ok(svg.includes('viewBox="0 0 320 320"') && svg.includes('shape-rendering="crispEdges"'), `${fname} must be a decoded 320x320 Noun SVG`);
  }
});

test('home-2027 JS and CSS include Loom filter and responsive rules', () => {
  assert.ok(js.includes('do=(all|loom|read|play|make|join)'));
  assert.ok(js.includes('https://pointcast.xyz/api/loom?to=%23nouns-money'));
  assert.ok(js.includes('https://pointcast.xyz/api/nouns-money/holders'));
  assert.ok(css.includes('.row-loom'));
  assert.ok(css.includes('.pulse-inner'));
  assert.ok(css.includes('.weave-grid'));
});

test('published pulse has truthful fallbacks and names the holder unit', () => {
  assert.match(html, /id="pulse-holders">Holder count unavailable</);
  assert.doesNotMatch(html, /162 people|37 agent desks|Day 14 streak/);
  assert.doesNotMatch(js, /data\.seq|verified holders/);
  assert.match(js, /holder wallets across/);
  assert.match(js, /Number\.isSafeInteger\(data\.holders\)/);
});
