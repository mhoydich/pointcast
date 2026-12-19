import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { JSDOM } from 'jsdom';
import { projectSearchRows, searchRows } from '../src/lib/pointcast-search.mjs';

const read = p => readFileSync(new URL('../' + p, import.meta.url), 'utf8');
const legal = read('src/pages/paddles/legal.astro');
const flx = JSON.parse(read('src/data/paddle-register.json')).enrich['neonic-flx'];

test('FLX timelines link the exact Swift and Frost records, without assuming UPA-A approval', () => {
  const page = read('src/pages/paddles/[id].astro');
  assert.ok(legal.includes('/paddles/neonic-flx#usap-records'));
  assert.ok(page.includes('id="usap-records"') && page.includes('href="/paddles/legal/"'));
  for (const [name, entry] of [['Swift FLX', 12934], ['Frost FLX', 13191]]) {
    const source = 'https://equipment.usapickleball.org/paddle-list/entry/' + entry + '/';
    assert.equal(flx.timeline.find(e => e.kind === 'approval' && e.text.includes(name))?.source, source);
    assert.equal(flx.variants.find(v => v.name.startsWith(name))?.thicknessMm, 16);
    assert.ok(page.includes(source));
  }
  assert.equal(flx.status.upaa, 'unknown');
});

test('the finder joins rulebooks by path and never changes the complete lists', () => {
  const ui = legal.slice(legal.indexOf('<div id="paddle-finder"'), legal.indexOf('</header>'));
  const group = (id, status) => '<section id="' + id + '"><details><summary><b>' + status +
    '</b></summary><ul class="list"><li><a href="/paddles/neonic-flx">Neonic Swift FLX · Frost FLX</a></li></ul></details></section>';
  const { document } = new JSDOM(ui + group('upaa','Not confirmed') + group('usap','On the list')).window;
  const input = document.getElementById('paddle-query');
  assert.ok(document.getElementById('paddle-finder').hidden);
  const script = legal.match(/<script is:inline[^>]*>([\s\S]*?)<\/script>/)[1];
  runInNewContext(script, {document});
  assert.equal(document.getElementById('paddle-finder').hidden, false);
  function query(term) {
    input.value = term;
    input.dispatchEvent(new document.defaultView.Event('input'));
    return document.querySelector('#paddle-hits');
  }
  const result = query('flx NEONIC');
  assert.equal(result.querySelectorAll('a').length, 1);
  assert.equal(result.querySelector('a').getAttribute('href'), '/paddles/neonic-flx');
  assert.match(result.textContent, /USAP · On the list.*UPA-A · Not confirmed/);
  assert.equal(query('Frost-FLX').children.length, 1);
  assert.equal(query('<img src=x>').children.length, 0);
  assert.match(document.getElementById('paddle-count').textContent, /official lists/);
  assert.equal(query('').textContent, '');
  assert.equal(document.querySelectorAll('details:not([open]) .list a').length, 2);
});

test('PointCast search exposes visitor paths with matching park and music links', () => {
  const starts = read('src/pages/search.astro').match(/const startingPoints = (\[[\s\S]*?\]);/)[1];
  const rows = projectSearchRows([], [], runInNewContext(starts));
  for (const [query,url] of [['paddle approval','/paddles/legal/'],['Frost FLX','/paddles/neonic-flx'],
    ['Bloom Room','/play/games/micro-bloom/'],['Bloom Rush','/play/games/bloom-rush/'],['plane spotting','/el-segundo/']]) {
    assert.ok(searchRows(rows, query).some(r => r.url === url.replace(/\/$/, '')), query);
  }
  const city = read('src/pages/el-segundo.astro');
  const parks = JSON.parse(read('public/shortwave/park-radio/parks.json'));
  for (const id of [6,19,8]) {
    assert.ok(parks.some(p => p.id === id));
    assert.ok(city.includes('/shortwave/park-radio/?park=' + id + '"'));
  }
  const music = read('public/pray/sea-glass/index.html');
  const landing = read('src/pages/play/games/[slug].astro');
  for (const slug of ['micro-bloom', 'bloom-rush']) {
    assert.ok(music.includes('/play/games/' + slug + '/'));
    assert.ok(landing.includes('/play/games/' + slug + '/'));
  }
  assert.ok(landing.includes('/pray/sea-glass/'));
  assert.ok(read('src/pages/keyboard-rush.astro').includes('/pray/sea-glass/'));
});
