import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { onRequestGet as getReportHtml } from '../functions/agent-economy/index.ts';
import { onRequestGet as getCallsHtml } from '../functions/agent-economy/calls/index.ts';
import {
  onRequestGet as getCallsApi,
  onRequestPost as postCallsApi,
  onRequestOptions as optionsCallsApi,
} from '../functions/api/calls-agent-economy.ts';
import { onRequestGet as getReportJson, onRequestOptions as optionsReportJson } from '../functions/agent-economy.json.ts';
import { AGENT_ECONOMY_DATA } from '../functions/_lib/agent-economy-data.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (rel) => readFile(path.join(root, rel), 'utf8');

class MemoryKV {
  data = new Map();
  async get(k) {
    return this.data.has(k) ? this.data.get(k) : null;
  }
  async put(k, v) {
    this.data.set(k, v);
  }
}

test('/agent-economy HTML Pages Function returns 200 with Big 2027 Forecast Edition sections and interactive hooks', async () => {
  const res = await getReportHtml({ request: new Request('https://pointcast.xyz/agent-economy') });
  assert.equal(res.status, 200);
  assert.match(res.headers.get('Content-Type') ?? '', /text\/html; charset=utf-8/);

  const html = await res.text();
  assert.match(html, /<title>Paying the Machines — Big 2027 Forecast Edition/);
  assert.match(html, /<link rel="canonical" href="https:\/\/pointcast\.xyz\/agent-economy">/);
  assert.match(html, /<link rel="alternate" type="application\/json" href="\/agent-economy\.json"/);
  assert.match(html, /property="og:image" content="https:\/\/cdn\.jsdelivr\.net\/gh\/mhoydich\/pointcast@aeafdb4c/);
  assert.match(html, /forecast-2027\.webp/);
  assert.match(html, /winners-2027\.webp/);
  assert.match(html, /application\/ld\+json/);
  assert.match(html, /id="chart-ms-curve"/);
  assert.match(html, /id="chart-dispersion"/);
  assert.match(html, /id="chart-stablecoin-forecast"/);
  assert.match(html, /id="scenario-pills"/);
  assert.match(html, /id="calendar"/);
  assert.match(html, /id="winners"/);
  assert.match(html, /id="ticket-pills"/);
  assert.match(html, /id="desk-calc"/);
  assert.match(html, /id="dir-search"/);
  assert.match(html, /id="chart-x402-funnel"/);
  assert.match(html, /href="\/agent-economy\/calls"/);
  assert.match(html, /18 Jan 2027/);
  assert.match(html, /1 Apr 2027/);
  assert.match(html, /2 Dec 2027/);
  assert.match(html, /3,003%/);
  assert.doesNotMatch(html, /3,029%/);
  assert.doesNotMatch(html, /\bundefined\b/);
});

test('/agent-economy/calls HTML Pages Function renders all 14 dated 2027 calls and bot API instructions', async () => {
  const res = await getCallsHtml({ request: new Request('https://pointcast.xyz/agent-economy/calls') });
  assert.equal(res.status, 200);
  assert.match(res.headers.get('Content-Type') ?? '', /text\/html; charset=utf-8/);

  const html = await res.text();
  assert.match(html, /<link rel="canonical" href="https:\/\/pointcast\.xyz\/agent-economy\/calls">/);
  assert.match(html, /\/api\/calls-agent-economy/);
  assert.match(html, /id="cat-pills"/);
  assert.match(html, /"id":"ae01"/);
  assert.match(html, /"id":"ae14"/);
  assert.doesNotMatch(html, /\bundefined\b/);
});

test('/api/calls-agent-economy handles human vs bot votes, vote changes, CORS, and input validation', async () => {
  const U = 'https://pointcast.xyz/api/calls-agent-economy';
  const env = { VISITS: new MemoryKV() };
  const post = (b) =>
    postCallsApi({
      request: new Request(U, { method: 'POST', body: JSON.stringify(b) }),
      env,
    }).then((r) => r.json());
  const get = () => getCallsApi({ request: new Request(U), env }).then((r) => r.json());

  const opt = await optionsCallsApi({ request: new Request(U, { method: 'OPTIONS' }), env });
  assert.equal(opt.status, 204);
  assert.equal(opt.headers.get('Access-Control-Allow-Origin'), '*');

  assert.equal((await post({ id: 'ae01', vote: 'yes', sessionId: 'human-1' })).ok, true);
  assert.equal(
    (await post({ id: 'ae01', vote: 'no', sessionId: 'bot-1', agent: { name: 'Desk Bot', owner: '@mhoydich' } })).ok,
    true,
  );
  assert.deepEqual((await get()).calls.ae01, { yes: 1, no: 0, botYes: 0, botNo: 1 });

  // Clear rate limit key to test vote switch
  for (const k of [...env.VISITS.data.keys()]) {
    if (k.includes(':rate:')) env.VISITS.data.delete(k);
  }
  assert.equal((await post({ id: 'ae01', vote: 'no', sessionId: 'human-1' })).ok, true);
  assert.deepEqual((await get()).calls.ae01, { yes: 0, no: 1, botYes: 0, botNo: 1 });

  // Invalid call IDs and invalid votes rejected
  assert.equal((await post({ id: 'ae15', vote: 'yes', sessionId: 'x' })).reason, 'unknown-call');
  assert.equal((await post({ id: 'c01', vote: 'yes', sessionId: 'x' })).reason, 'unknown-call');
  assert.equal((await post({ id: 'ae02', vote: 'maybe', sessionId: 'x' })).reason, 'vote-must-be-yes-or-no');
  assert.equal((await post({ id: 'ae02', vote: 'yes', sessionId: '' })).reason, 'missing-session');
});

test('/agent-economy.json returns CORS-open machine twin synchronized with 2027 Forecast dataset', async () => {
  const res = await getReportJson({ request: new Request('https://pointcast.xyz/agent-economy.json') });
  assert.equal(res.status, 200);
  assert.match(res.headers.get('Content-Type') ?? '', /application\/json/);
  assert.equal(res.headers.get('Access-Control-Allow-Origin'), '*');

  const body = await res.json();
  assert.equal(body.slug, 'agent-economy');
  assert.equal(body.edition, '2027 Forecast Edition');
  assert.equal(body.url, 'https://pointcast.xyz/agent-economy');
  assert.equal(body.callsUrl, 'https://pointcast.xyz/agent-economy/calls');
  assert.equal(body.callsApiUrl, 'https://pointcast.xyz/api/calls-agent-economy');
  assert.equal(body.keyFindings.length, 10);
  assert.equal(body.scenarios2027.length, 3);
  assert.equal(body.calendar2027.length, 7);
  assert.equal(body.calls2027.length, 14);
  assert.equal(body.feeSchedule.length, 5);
  assert.equal(body.timeline.length, 22);
  assert.equal(body.protocols.length, 20);
  assert.deepEqual(body.forecastDispersion.morganStanleyCurve.baseSharePct, [1, 2, 4, 7, 10]);
  assert.deepEqual(body.forecastDispersion.morganStanleyCurve.bullSharePct, [1, 3, 6, 12, 20]);

  for (const finding of body.keyFindings) {
    assert.match(finding.source, /^https:\/\//);
  }
  for (const cal of body.calendar2027) {
    assert.match(cal.source, /^https:\/\//);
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

test('media assets exist and discovery files link /agent-economy, /agent-economy/calls and /agent-economy.json', async () => {
  for (const file of [
    'media/agent-economy/cover.webp',
    'media/agent-economy/forecast-2027.webp',
    'media/agent-economy/winners-2027.webp',
    'media/agent-economy/trust.webp',
    'media/agent-economy/og-forecast-2027.jpg',
    'media/agent-economy/og.jpg',
  ]) {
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
  assert.match(llms, /https:\/\/pointcast\.xyz\/agent-economy\/calls/);
  assert.match(llms, /https:\/\/pointcast\.xyz\/agent-economy\.json/);
  assert.match(sitemap, /'https:\/\/pointcast\.xyz\/agent-economy\/'/);
  assert.match(sitemap, /'https:\/\/pointcast\.xyz\/agent-economy\/calls\/'/);
  assert.match(sitemap, /'https:\/\/pointcast\.xyz\/agent-economy\.json'/);
  assert.equal(AGENT_ECONOMY_DATA.images.forecast2027.includes('media/agent-economy/forecast-2027.webp'), true);
  assert.equal(AGENT_ECONOMY_DATA.images.winners2027.includes('media/agent-economy/winners-2027.webp'), true);
});
