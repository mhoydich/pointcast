import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { onRequestGet as getStudyHtml } from '../functions/ues/office-noun-froggo-pump/index.ts';
import { onRequestGet as getStudyJson, onRequestOptions as optionsStudyJson } from '../functions/ues/office-noun-froggo-pump.json.ts';
import { UES_STUDY_DATA } from '../functions/_lib/ues-office-noun-froggo-data.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (rel) => readFile(path.join(root, rel), 'utf8');

test('/ues/office-noun-froggo-pump returns 200 with full UES Case 06 monograph, pinned art, and interactive labs', async () => {
  const res = await getStudyHtml({ request: new Request('https://pointcast.xyz/ues/office-noun-froggo-pump') });
  assert.equal(res.status, 200);
  assert.match(res.headers.get('Content-Type') ?? '', /text\/html; charset=utf-8/);

  const html = await res.text();
  assert.match(html, /<title>Office Noun, Froggos &amp; Pump\.fun · University of El Segundo Definitive Study<\/title>/);
  assert.match(html, /<link rel="canonical" href="https:\/\/pointcast\.xyz\/ues\/office-noun-froggo-pump">/);
  assert.match(html, /<link rel="alternate" type="application\/json" href="\/ues\/office-noun-froggo-pump\.json"/);
  assert.match(html, /property="og:image" content="https:\/\/cdn\.jsdelivr\.net\/gh\/mhoydich\/pointcast@e0e01733/);
  assert.match(html, /hero-campus-study\.webp/);
  assert.match(html, /three-moneys-plate\.webp/);
  assert.match(html, /pond-office-bridge\.webp/);
  assert.match(html, /application\/ld\+json/);
  assert.match(html, /id="tl-pills"/);
  assert.match(html, /id="sol-slider"/);
  assert.match(html, /id="rule-pills"/);
  assert.match(html, /id="chart-forensics"/);
  assert.match(html, /id="stripe-canvas"/);
  assert.match(html, /id="coin-search"/);
  assert.match(html, /id="chart-ledger"/);
  assert.match(html, /id="quiz-host"/);
  assert.match(html, /id="download-receipt"/);
  assert.match(html, /8eR2JE36nE1J4DDYJugm5yCE4nxEtkfkoS5eCmcg8UKu/);
  assert.match(html, /KT1QqTVamPvqEHMCKkzvYN8mxsxCCYjQKsdD/);
  assert.doesNotMatch(html, /\bundefined\b/);

  const ldMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(ldMatch, 'JSON-LD script block must exist');
  const ld = JSON.parse(ldMatch[1]);
  assert.equal(ld['@type'], 'ScholarlyArticle');

  const jsMatch = html.match(/<script>([\s\S]*?)<\/script>/);
  assert.ok(jsMatch, 'Inline lab script block must exist');
  assert.doesNotThrow(() => new Function(jsMatch[1]), 'Inline JS must parse with zero syntax errors');
});

test('/ues/office-noun-froggo-pump.json returns CORS-open machine twin with complete 58-coin and Froggos archives', async () => {
  const res = await getStudyJson({ request: new Request('https://pointcast.xyz/ues/office-noun-froggo-pump.json') });
  assert.equal(res.status, 200);
  assert.match(res.headers.get('Content-Type') ?? '', /application\/json/);
  assert.equal(res.headers.get('Access-Control-Allow-Origin'), '*');

  const body = await res.json();
  assert.equal(body.id, 'office-noun-froggo-pump');
  assert.equal(body.caseCode, 'UES Case 06');
  assert.equal(body.chronology.length, 24);
  assert.equal(body.threeMoneys.length, 3);
  assert.equal(body.coins58.length, 58);
  assert.equal(body.froggosArchive.mailbagGifts.length, 11);
  assert.equal(body.froggosArchive.rooms.length, 12);
  assert.equal(body.tezosLedger.projects.length, 9);
  assert.equal(body.tezosLedger.wallets.length, 7);
  assert.equal(body.findings.length, 7);
  assert.equal(body.seminarChecks.length, 4);

  const office = body.coins58.find((c) => c.ticker === 'OFFICENOUN');
  assert.equal(office.mint, '8eR2JE36nE1J4DDYJugm5yCE4nxEtkfkoS5eCmcg8UKu');
  assert.equal(office.series, 'originals');

  const deskpay = body.coins58.find((c) => c.ticker === 'DESKPAY');
  assert.equal(deskpay.venue, 'meteora');

  for (const item of body.chronology) {
    assert.match(item.date, /^\d{4}-\d{2}-\d{2}$/);
    assert.match(item.url, /^https:\/\//);
  }
  for (const s of body.sources) {
    assert.match(s.url, /^https:\/\//);
  }

  const opt = await optionsStudyJson({ request: new Request('https://pointcast.xyz/ues/office-noun-froggo-pump.json', { method: 'OPTIONS' }) });
  assert.equal(opt.status, 204);
  assert.equal(opt.headers.get('Access-Control-Allow-Origin'), '*');
});

test('media plates exist and UES + PointCast discovery files link /ues/office-noun-froggo-pump', async () => {
  for (const file of [
    'media/ues-office-noun-froggo/hero-campus-study.webp',
    'media/ues-office-noun-froggo/three-moneys-plate.webp',
    'media/ues-office-noun-froggo/pond-office-bridge.webp',
    'media/ues-office-noun-froggo/og.jpg',
  ]) {
    const info = await stat(path.join(root, file));
    assert.ok(info.size > 10_000, `${file} should be a non-empty image`);
  }

  const [uesFront, casebook, home, llms, sitemap] = await Promise.all([
    read('src/data/ues-front-door.json'),
    read('src/data/ues-business-cases.json'),
    read('src/pages/index.astro'),
    read('public/llms.txt'),
    read('src/pages/sitemap-discovery.xml.ts'),
  ]);

  assert.match(uesFront, /"id":\s*"office-noun-froggo-pump"/);
  assert.match(casebook, /"id":\s*"office-noun-froggo-pump"/);
  assert.match(home, /path:\s*'\/ues\/office-noun-froggo-pump'/);
  assert.match(llms, /https:\/\/pointcast\.xyz\/ues\/office-noun-froggo-pump/);
  assert.match(llms, /https:\/\/pointcast\.xyz\/ues\/office-noun-froggo-pump\.json/);
  assert.match(sitemap, /'https:\/\/pointcast\.xyz\/ues\/office-noun-froggo-pump\/'/);
  assert.match(sitemap, /'https:\/\/pointcast\.xyz\/ues\/office-noun-froggo-pump\.json'/);
  assert.equal(UES_STUDY_DATA.images.hero.includes('media/ues-office-noun-froggo/hero-campus-study.webp'), true);
});
