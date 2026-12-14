import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { aiServiceSearchEntry, aiServiceTitle, assertAIService, assertAIServiceDirectory } from '../src/lib/ai-service-directory.mjs';
import { projectSearchRows, searchRows } from '../src/lib/pointcast-search.mjs';
import { parseSitemap } from '../scripts/lib/discovery-audit.mjs';

const file = path => new URL('../' + path, import.meta.url);
const read = path => readFileSync(file(path), 'utf8');
const { services } = assertAIServiceDirectory(JSON.parse(read('src/data/ai-services/directory.json')));

test('AI guides have distinct titles and keep unconfirmed identities explicit in search', () => {
  const titles = services.map(aiServiceTitle);
  assert.equal(new Set(titles).size, services.length);
  for (const service of services) {
    const title = aiServiceTitle(service);
    assert.ok(title.startsWith(service.name));
    assert.doesNotMatch(title, /PointCast/i, 'BlockLayout supplies the suffix');
    if (service.identityStatus === 'unresolved') {
      assert.match(title, /unconfirmed/i);
      assert.match(aiServiceSearchEntry(service).description, /unconfirmed/i);
    }
  }
  assert.ok(read('src/pages/ai/services/[slug].astro').includes('title={aiServiceTitle(service)}'));
});

test('public search finds tools by name, task and prior name without embedding the full directory', () => {
  const rows = projectSearchRows([], [], services.map(aiServiceSearchEntry));
  assert.equal(rows.length, services.length);
  for (const [query, slug] of [['AI detector', 'zerogpt'], ['false positives', 'zerogpt'], ['Flow Music', 'google-labs'],
    ['NotebookLM', 'gemini-notebook'], ['video editing', 'youcut'], ['Google AI Studio', 'google-ai-studio']]) {
    const hits = searchRows(rows, query, 'PROJECT');
    assert.ok(hits.some(row => row.url === '/ai/services/' + slug), query);
  }
  assert.equal(searchRows(rows, 'ZeroGPT')[0].title, 'ZeroGPT');
  assert.ok(!JSON.stringify(rows).includes('sourceIds'));
  assert.ok(read('src/pages/search.astro').includes('aiDirectory.services.map(aiServiceSearchEntry)'));
});

test('each featured answer cites its sources and preserves the separate pricing and privacy dates', () => {
  const profiles = services.filter(service => service.spotlight);
  for (const slug of ['google-labs', 'zerogpt']) {
    const profile = profiles.find(service => service.slug === slug);
    assert.ok(profile);
    assert.ok(profile.spotlight.sourceIds.length);
    assert.ok(profile.pricing.checkedDate <= profile.checkedDate);
    assert.ok(profile.privacy.checkedDate <= profile.checkedDate);
    assert.throws(() => assertAIService({ ...profile,
      spotlight: { ...profile.spotlight, sourceIds: ['broken-reference'] } }), /known source/);
  }
  const links = [...read('src/components/AIServiceShelf.astro').matchAll(/href="\/ai\/services\/([\w-]+)\/"/g)];
  assert.ok(links.length >= 2);
  for (const [, slug] of links) assert.ok(services.some(service => service.slug === slug), slug);
});

const indexUrl = 'https://pointcast.xyz/sitemap-index.xml';
const maps = [...read('public/robots.txt').matchAll(/^Sitemap:\s+(\S+)/gmi)]
  .map(match => match[1]).filter(url => url !== indexUrl);
test('the production index is configured with the separate URL sets from robots.txt', () => {
  const list = read('astro.config.mjs').match(/customSitemaps: githubPages \? \[\] : \[([\s\S]*?)\]/)[1];
  assert.deepEqual([...list.matchAll(/'([^']+)'/g)].map(match => match[1]).sort(), [...maps].sort());
});

const built = 'dist/sitemap-index.xml';
test('the rendered production sitemap links each feed once and never points to itself',
  { skip: !existsSync(file(built)) || process.env.POINTCAST_GITHUB_PAGES === '1' }, () => {
    const { kind, urls } = parseSitemap(read(built));
    assert.equal(kind, 'index');
    assert.ok(!urls.includes(indexUrl));
    for (const url of [...maps, 'https://pointcast.xyz/sitemap-0.xml']) {
      assert.equal(urls.filter(loc => loc === url).length, 1, url);
    }
  });
