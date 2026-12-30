import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import test from 'node:test';
import { byline } from '../src/lib/bylines.mjs';
import { buildArticleJsonLd } from '../src/lib/seo.ts';

const root = new URL('../', import.meta.url);
const read = (rel) => readFileSync(new URL(rel, root), 'utf8');

test('bylines follow VOICE.md across every published block', () => {
  const dir = new URL('../src/content/blocks/', import.meta.url);
  const blocks = readdirSync(dir)
    .filter((name) => name.endsWith('.json'))
    .map((name) => JSON.parse(readFileSync(new URL(name, dir), 'utf8')))
    .filter((block) => !block.draft);
  assert.ok(blocks.length >= 500);
  for (const block of blocks) {
    const info = byline(block.author, block.source);
    const isMike = block.author === 'mike' || block.author === 'mh+cc';
    assert.equal(info.name.includes('Mike'), isMike, `block ${block.id}`);
    assert.equal(JSON.stringify(info.author ?? null).includes('#person'), isMike, `block ${block.id}`);
    if (block.author === 'guest') assert.equal(info.author, undefined, `guest block ${block.id}`);
  }
  assert.deepEqual(byline('guest', 'New Bot / Grok Bot draft'), { name: 'Grok Bot', author: undefined, credit: 'Grok Bot' });
  assert.deepEqual(byline('guest', 'community guest'), { name: 'a guest', author: undefined, credit: undefined });
});

test('buildArticleJsonLd supports agent org authors, guests without author, creditText, and image', () => {
  const base = { id: '0787', title: 'Sunset', description: 'Winter dates.', datePublished: '2026-12-07T00:00:00.000Z', channel: { name: 'Front Door', url: 'https://pointcast.xyz/c/front-door/' }, url: 'https://pointcast.xyz/b/0787/' };
  const cc = byline('cc');
  const ccLd = buildArticleJsonLd({ ...base, author: cc.author ?? null, creditText: cc.credit, image: 'https://pointcast.xyz/images/og/b/0787.png' });
  assert.deepEqual(ccLd.author, { '@id': 'https://pointcast.xyz/#org' });
  assert.equal(ccLd.creditText, 'Claude Code');
  assert.equal(ccLd.image, 'https://pointcast.xyz/images/og/b/0787.png');

  const guest = byline('guest', 'Grok Bot');
  const guestLd = buildArticleJsonLd({ ...base, author: guest.author ?? null, creditText: guest.credit });
  assert.equal('author' in guestLd, false, 'guest articles omit schema.org author');
  assert.equal(guestLd.creditText, 'Grok Bot');
});

test('Block page template uses shared bylines, visible H1, trailing-slash canonicals, and Markdown alternate', () => {
  const page = read('src/pages/b/[id].astro');
  const card = read('src/components/BlockCard.astro');
  const layout = read('src/layouts/BlockLayout.astro');
  assert.match(page, /import \{ byline \} from '\.\.\/\.\.\/lib\/bylines\.mjs'/);
  assert.match(page, /const title = `\$\{block\.data\.title\} · № \$\{block\.data\.id\}`/);
  assert.match(page, /type: 'text\/markdown', href: `\/b\/\$\{block\.data\.id\}\.md`/);
  assert.match(page, /url: `https:\/\/pointcast\.xyz\/b\/\$\{block\.data\.id\}\/`/);
  assert.doesNotMatch(page, /<h1 class="sr-only">/);
  assert.doesNotMatch(page, /encodingFormat: 'application\/json'/);
  assert.match(card, /detail \? <h1 class="block-card__title">\{data\.title\}<\/h1>/);
  assert.match(layout, /const namesSite = \/\\bpointcast\\b\/i\.test\(title\);/);
});
