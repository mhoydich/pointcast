import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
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
const row = (tab, label) => BENCH[tab].find((r) => r.l.startsWith(label));

test('the report is served whole, with a canonical link and a pinned preview picture', async () => {
  assert.equal(res.status, 200);
  assert.match(res.headers.get('Content-Type') ?? '', /text\/html; charset=utf-8/);
  assert.match(html, /<link rel="canonical" href="https:\/\/pointcast\.xyz\/claude-5-6">/);
  assert.match(html, /property="og:image" content="https:\/\/cdn\.jsdelivr\.net\/gh\/mhoydich\/pointcast@[0-9a-f]{40}\/media\/5-6\/og\.jpg"/);
  const og = await readFile(path.join(root, 'media/5-6/og.jpg'));
  let at = 2;
  while (og[at + 1] < 0xc0 || og[at + 1] > 0xc2) at += 2 + og.readUInt16BE(at + 2);
  assert.deepEqual([og.readUInt16BE(at + 7), og.readUInt16BE(at + 5)], [1200, 630]);
  assert.doesNotMatch(html, /undefined|NaN/);
});

// Score and cost per task from artificialanalysis.ai, list price from each lab, read 2026-12-23.
test('every chart point is the figure its source gives', () => {
  assert.deepEqual(Object.fromEntries(MODELS.map((m) => [m.name, [m.score, m.cost, m.list]])), {
    'Claude Opus 5.6 (Max)': [65, 11.56, '$4 / $20'],
    'Claude Opus 5.6 (Xhigh)': [62, 3.48, '$4 / $20'],
    'Claude Opus 5.6 (High)': [61, 2.2, '$4 / $20'],
    'Claude Opus 5.6 (Medium)': [59, 1.62, '$4 / $20'],
    'Claude Opus 5.6 (Low)': [59, 1.44, '$4 / $20'],
    'Claude Sonnet 5.6 (Max)': [59, 7.89, '$2 / $10'],
    'Claude Sonnet 5.6 (Xhigh)': [57, 2.83, '$2 / $10'],
    'Claude Fable 5.2 (Max)': [62, 32.63, '$8 / $40'],
    'Claude Fable 5.2 (Xhigh)': [59, 18.26, '$8 / $40'],
    'Claude Fable 5.2 (High)': [58, 11, '$8 / $40'],
    'GPT-6.3 Astra (Max)': [61, 8.06, '$8 / $40'],
    'GPT-6.3 Astra (Xhigh)': [59, 3.37, '$8 / $40'],
    'GPT-6.3 Astra (High)': [58, 2.39, '$8 / $40'],
    'Gemini 4 Neon (Xhigh)': [59, 7.52, '$3 / $15'],
    'Gemini 4 Neon (High)': [57, 4.39, '$3 / $15'],
  });
});

test('first place on one index is never claimed without third place on the other', () => {
  assert.match(html, /Intelligence Index v5\.1 with 65\. On Vals AI’s index it is third, behind GPT-6\.3 Astra and Fable 5\.2/);
  assert.match(html, /og:description" content="Opus 5\.6 is first on the Artificial Analysis index and third on the Vals Index/);
  const vals = row('truth', 'Vals Index');
  assert.deepEqual([vals.o, vals.r, vals.rn], [70, 71.7, 'GPT-6.3 Astra']);
});

test('a lead that its own source undercuts is not listed as a lead', () => {
  assert.ok(!row('build', 'OSWorld') && !row('build', 'Chartography'));
  assert.match(row('truth', 'OSWorld').n, /at least 22 of the 82 tasks in its training data/);
  assert.deepEqual([row('truth', 'Chartography').r, row('truth', 'Chartography').rn], [91.6, 'Claude Fable 5.2']);
  assert.match(row('build', 'FrontierCode').n, /Opus at Xhigh, Neon at High/);
  assert.match(row('build', 'Terminal-Bench 4.1').n, /Vals AI has Astra ahead/);
  assert.equal(row('truth', 'Terminal-Bench 4.1').r, 71.7);
});

test('the four checks match Anthropic’s own notes', () => {
  assert.match(html, /30-day data retention unless your organization is approved/);
  assert.match(html, /New for Sonnet: <code class="mono">between_tools<\/code>/);
  assert.doesNotMatch(html, /thinking: disabled/);
  assert.match(html, /and both models return a 400 by default/);
});

test('sound waits for a press, and the ad waits for readers who asked for less motion', () => {
  assert.match(script, /adSnd=false/);
  assert.match(script, /function chime\(i\)\{if\(!adSnd\)return;/);
  assert.match(script, /adPlay=!matchMedia\('\(prefers-reduced-motion: reduce\)'\)\.matches/);
});

test('a cost shown twice is the same cost both times', () => {
  const cost = Object.fromEntries(MODELS.map((m) => [m.id, `$${m.cost.toFixed(2)}`]));
  assert.equal(EFFORTS.low.aa, cost['opus-low']);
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

test('every bar compares Opus 5.6 with a different, named model and says who ran it, and losses are shown', () => {
  const rows = [...BENCH.build, ...BENCH.truth];
  for (const row of rows) assert.match(row.rn, /^(Claude (Fable 5\.2|Opus 5\.5)|GPT-6\.3 Astra|Gemini 4 Neon)$/);
  for (const r of rows) assert.match(r.n, /Anthropic|Artificial Analysis|Vals AI|Same test/);
  assert.ok(BENCH.build.every((row) => row.o > row.r));
  assert.ok(BENCH.truth.filter((row) => row.o < row.r).length >= 3);
});

test('readers can see who made it, what it cites, and what is an ad', () => {
  assert.match(html, /Gemini 4 Neon wrote it and Claude Opus 5\.6 checked it/);
  const sources = html.split('SOURCES, CHECKED')[1].match(/<a href="https:\/\/[^"]+">/g);
  assert.ok(sources.length >= 12);
  for (const host of ['www.anthropic.com', 'platform.claude.com', 'openai.com', 'aistudio.google.com', 'artificialanalysis.ai', 'www.vals.ai']) {
    assert.ok(sources.some((link) => link.includes(`https://${host}/`)), host);
  }
  assert.match(html, /not affiliated with or endorsed by Anthropic, OpenAI or Google/);
  assert.match(html, /CC0 art · not affiliated with Nouns DAO/);
  assert.match(html, />AD</);
});

test('the front page, the sitemap and llms.txt link it', async () => {
  assert.match(await read('src/pages/index.astro'), /path:\s*'\/claude-5-6'/);
  assert.match(await read('src/pages/sitemap-discovery.xml.ts'), /'https:\/\/pointcast\.xyz\/claude-5-6'/);
  assert.match(await read('public/llms.txt'), /\(https:\/\/pointcast\.xyz\/claude-5-6\)/);
});
