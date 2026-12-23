import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { onRequestGet } from '../functions/claude-5-6/index.ts';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (rel) => readFile(path.join(root, rel), 'utf8');
const res = await onRequestGet({ request: new Request('https://pointcast.xyz/claude-5-6') });
const html = await res.text();
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
const data = (name, close) => new Function(`return ${script.slice(script.search(new RegExp(`const ${name} ?=`))).replace(/^[^=]*=/, '').split(`\n${close};`)[0]}\n${close}`)();
const MODELS = data('MODELS', ']');
const EFFORTS = data('EFFORTS', '}');
const BENCH = data('BENCH', '}');

test('the report is served whole, with a canonical link and a pinned preview picture', async () => {
  assert.equal(res.status, 200);
  assert.match(res.headers.get('Content-Type') ?? '', /text\/html; charset=utf-8/);
  assert.match(html, /<link rel="canonical" href="https:\/\/pointcast\.xyz\/claude-5-6">/);
  assert.match(html, /property="og:image" content="https:\/\/cdn\.jsdelivr\.net\/gh\/mhoydich\/pointcast@[0-9a-f]{40}\/media\/5-6\/og\.jpg"/);
  assert.ok((await stat(path.join(root, 'media/5-6/og.jpg'))).size > 10_000);
  assert.doesNotMatch(html, /undefined|NaN/);
});

test('a cost shown twice is the same cost both times', () => {
  const cost = Object.fromEntries(MODELS.map((m) => [m.id, `$${m.cost.toFixed(2)}`]));
  assert.equal(EFFORTS.medium.aa, cost['opus-med']);
  assert.equal(EFFORTS.high.aa, cost['opus-high']);
  assert.equal(EFFORTS.xhigh.aa, cost['opus-xhigh']);
  assert.equal(EFFORTS.max.aa, cost['opus-max']);
  assert.ok(html.includes(`Opus 5.6 at Max · ${cost['opus-max']} a task`));
});

test('Vals AI is only credited with the settings it tested', () => {
  assert.equal(EFFORTS.medium.vals, 'Not tested');
  assert.equal(EFFORTS.xhigh.vals, 'Not tested');
});

test('every bar compares Opus 5.6 with a different, named model, and losses are shown', () => {
  const rows = [...BENCH.build, ...BENCH.truth];
  for (const row of rows) assert.match(row.rn, /^(Claude (Fable 5\.2|Opus 5\.5)|GPT-6\.3 Astra|Gemini 4 Neon)$/);
  assert.ok(BENCH.build.every((row) => row.o > row.r));
  assert.ok(BENCH.truth.filter((row) => row.o < row.r).length >= 3);
});

test('readers can see who made it, what it cites, and what is an ad', () => {
  assert.match(html, /Gemini 4 Neon wrote it and Claude Opus 5\.6 checked it/);
  const sources = html.split('SOURCES, CHECKED')[1].match(/<a href="https:\/\/[^"]+">/g);
  assert.ok(sources.length >= 12);
  assert.match(html, />AD</);
});

test('the front page, the sitemap and llms.txt link it', async () => {
  assert.match(await read('src/pages/index.astro'), /path:\s*'\/claude-5-6'/);
  assert.match(await read('src/pages/sitemap-discovery.xml.ts'), /'https:\/\/pointcast\.xyz\/claude-5-6'/);
  assert.match(await read('public/llms.txt'), /\(https:\/\/pointcast\.xyz\/claude-5-6\)/);
});
