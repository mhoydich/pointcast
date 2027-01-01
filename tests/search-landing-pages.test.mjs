import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { JSDOM } from 'jsdom';
import { isNoindexPath, isRedirectPath } from '../src/lib/seo-rules.mjs';
import { staticPublicPages } from '../src/lib/static-public-pages.mjs';
import { parseRobots, robotsDecision } from '../scripts/lib/discovery-audit.mjs';

const read = (path) => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const origin = 'https://pointcast.xyz';
const page = (path) => new JSDOM(read('public' + path + 'index.html'), { url: origin + path }).window.document;

test('the discovery sitemap includes the static rooms linked from each public directory', () => {
  const sitemap = read('src/pages/sitemap-discovery.xml.ts');
  const robots = parseRobots(read('public/robots.txt'));
  // What the route lists: its own lines, then every static page that names itself and has no line of its own.
  const lines = [...sitemap.matchAll(/\['https:\/\/pointcast\.xyz([^']+)'/g)].map(([, path]) => path.replace(/\/$/, ''));
  const urls = [...lines, ...staticPublicPages().map((url) => new URL(url).pathname.slice(0, -1)).filter((path) => !lines.includes(path))];
  const expected = new Set(['/pray/', '/pray/rooms/', '/pray/sea-glass/', '/pray/town-blessings/record/',
    '/shortwave/park-radio/', '/shortwave/club/xe/', '/shortwave/by-ear/side-b/', '/loom/humans/', '/nouns-money/ether-tides/']);
  for (const hub of ['/pray/', '/froggos/', '/chain/posters/']) {
    expected.add(hub);
    for (const a of page(hub).querySelectorAll('a[href]')) {
      const url = new URL(a.href);
      if (url.origin === origin && url.pathname.startsWith(hub) && url.pathname.endsWith('/')) expected.add(url.pathname);
    }
  }
  for (const path of expected) {
    assert.equal(urls.filter(u => u === path.slice(0, -1)).length, 1, path);
    assert.ok(!isNoindexPath(path) && !isRedirectPath(path), path);
    const source = read('public' + path + 'index.html');
    assert.doesNotMatch(source, /<meta\b[^>]*\bnoindex\b/i, path);
    for (const bot of ['Googlebot', 'bingbot', 'OAI-SearchBot', 'Claude-SearchBot', 'PerplexityBot']) {
      assert.equal(robotsDecision(robots, bot, path).allowed, true, bot + ' ' + path);
    }
  }
});

test('a reader can find the music collection and identify the opening piece before scripts run', () => {
  for (const path of ['/pray/', '/pray/rooms/']) {
    const links = [...page(path).links].map(a => a.href);
    assert.ok(links.includes(origin + '/pray/sea-glass/'));
  }
  const doc = page('/pray/sea-glass/');
  assert.match(doc.querySelector('h1').textContent, /Sea Glass/);
  assert.match(doc.querySelector('#poster').alt, /First Light/);
  assert.equal(doc.querySelector('#name').textContent, 'First Light');
  assert.ok([...doc.links].some(a => a.href === origin + '/pray/rooms/'));
});

test('the HTML guide and the playable stations agree on names, links and access', () => {
  const doc = page('/shortwave/park-radio/');
  const parks = JSON.parse(read('public/shortwave/park-radio/parks.json'));
  assert.equal(doc.querySelectorAll('#list a').length, parks.length);
  for (const park of parks) {
    const link = doc.querySelector('#station-' + park.id + ' a');
    assert.ok(link.textContent.startsWith(park.name), park.name);
    assert.equal(link.href, new URL(park.url).href, park.name);
    assert.equal(/restricted access/i.test(link.textContent), park.access.startsWith('Restricted'), park.name);
  }
});
