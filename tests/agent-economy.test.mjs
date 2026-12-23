import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { onRequestGet as getReportHtml } from '../functions/agent-economy/index.ts';
import { onRequestGet as getReportJson, onRequestOptions as optionsReportJson } from '../functions/agent-economy.json.ts';
import { AGENT_ECONOMY_DATA } from '../functions/_lib/agent-economy-data.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (rel) => readFile(path.join(root, rel), 'utf8');

test('/agent-economy HTML Pages Function returns 200 with full report, canonical, OG and interactive hooks', async () => {
  const res = await getReportHtml({ request: new Request('https://pointcast.xyz/agent-economy') });
  assert.equal(res.status, 200);
  assert.match(res.headers.get('Content-Type') ?? '', /text\/html; charset=utf-8/);

  const html = await res.text();
  assert.match(html, /<title>Paying the Machines/);
  assert.match(html, /<link rel="canonical" href="https:\/\/pointcast\.xyz\/agent-economy">/);
  assert.match(html, /<link rel="alternate" type="application\/json" href="\/agent-economy\.json"/);
  assert.match(html, /property="og:image" content="https:\/\/cdn\.jsdelivr\.net\/gh\/mhoydich\/pointcast@a2adec9e/);
  assert.match(html, /application\/ld\+json/);
  assert.match(html, /id="ticket-pills"/);
  assert.match(html, /id="desk-calc"/);
  assert.match(html, /id="dir-search"/);
  assert.match(html, /id="chart-x402-funnel"/);
  assert.match(html, /x402 Foundation/);
  assert.match(html, /Machine Payments Protocol/);
  assert.match(html, /FIDO Alliance/);
  assert.match(html, /3,003%/);
  assert.doesNotMatch(html, /3,029%/);
  assert.doesNotMatch(html, /undefined/);
});

test('/agent-economy.json returns CORS-open machine twin synchronized with dataset', async () => {
  const res = await getReportJson({ request: new Request('https://pointcast.xyz/agent-economy.json') });
  assert.equal(res.status, 200);
  assert.match(res.headers.get('Content-Type') ?? '', /application\/json/);
  assert.equal(res.headers.get('Access-Control-Allow-Origin'), '*');

  const body = await res.json();
  assert.equal(body.slug, 'agent-economy');
  assert.equal(body.url, 'https://pointcast.xyz/agent-economy');
  assert.equal(body.keyFindings.length, 9);
  assert.equal(body.feeSchedule.length, 5);
  assert.equal(body.timeline.length, 21);
  assert.equal(body.protocols.length, 20);

  for (const finding of body.keyFindings) {
    assert.match(finding.source, /^https:\/\//);
  }
  for (const item of body.timeline) {
    assert.match(item.date, /^\d{4}-\d{2}-\d{2}$/);
    assert.match(item.source, /^https:\/\//);
  }
  for (const protocol of body.protocols) {
    assert.match(protocol.url, /^https:\/\//);
    assert.ok(protocol.limit.length > 10, `protocol ${protocol.name} should document an honest limit`);
  }

  const opt = await optionsReportJson({ request: new Request('https://pointcast.xyz/agent-economy.json', { method: 'OPTIONS' }) });
  assert.equal(opt.status, 204);
  assert.equal(opt.headers.get('Access-Control-Allow-Origin'), '*');
});

test('media assets exist and discovery files link /agent-economy and /agent-economy.json', async () => {
  for (const file of ['media/agent-economy/cover.webp', 'media/agent-economy/trust.webp', 'media/agent-economy/og.jpg']) {
    const info = await stat(path.join(root, file));
    assert.ok(info.size > 10_000, `${file} should be a non-empty image`);
  }

  const [home, llms, sitemap] = await Promise.all([
    read('src/pages/index.astro'),
    read('public/llms.txt'),
    read('src/pages/sitemap-discovery.xml.ts'),
  ]);

  assert.match(home, /path:\s*'\/agent-economy'/);
  assert.match(llms, /https:\/\/pointcast\.xyz\/agent-economy/);
  assert.match(llms, /https:\/\/pointcast\.xyz\/agent-economy\.json/);
  assert.match(sitemap, /'https:\/\/pointcast\.xyz\/agent-economy\/'/);
  assert.match(sitemap, /'https:\/\/pointcast\.xyz\/agent-economy\.json'/);
  assert.equal(AGENT_ECONOMY_DATA.images.cover.includes('media/agent-economy/cover.webp'), true);
});
