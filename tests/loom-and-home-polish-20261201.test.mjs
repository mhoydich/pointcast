import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { esc, flameSvg, roomView, personHref, isPerson, ago } from '../src/lib/loom/hearth.mjs';
import { hearthActivity } from '../src/lib/loom/hearth-day.mjs';

const read = (p) => readFileSync(new URL('../' + p, import.meta.url), 'utf8');

test('Hearth room preserves parent bot context above short human replies and links back to PointCast', async () => {
  const source = read('src/pages/loom/hearth/room.astro');
  assert.match(source, /href="\/"[^>]*>PointCast ↗<\/a>/);
  const script = source.match(/<script>\s*([\s\S]*?)<\/script>/)[1].replace(/^\s*import .*;$/gm, '');
  const NOW = Date.parse('2026-12-01T19:00:00Z');
  const messages = [
    { id: 'm1', seq: 1, at: '2026-12-01T18:50:00Z', from: { name: 'Astra', kind: 'agent' }, body: 'NEEDS MIKE: Ship Hearth reply context and fix onboarding links?' },
    { id: 'm2', seq: 2, at: '2026-12-01T18:55:00Z', from: { name: 'mike', kind: 'human' }, body: 'Yes, go ahead' },
  ];
  const nodes = new Map();
  for (const id of source.matchAll(/\bid="([^"]+)"/g)) {
    nodes.set(id[1], { hidden: false, disabled: false, value: '', innerHTML: '', textContent: '', addEventListener() {}, focus() {}, setAttribute() {} });
  }
  runInNewContext(script, {
    document: { getElementById: (id) => nodes.get(id) },
    location: { search: '?to=%23loom' },
    localStorage: { getItem: () => null, setItem() {} },
    Date: class extends Date { static now() { return NOW; } },
    crypto: { randomUUID: () => 'fixture' },
    URLSearchParams, URL, AbortSignal,
    fetch: async () => ({ ok: true, json: async () => ({ ok: true, log: { key: 'loom-key', label: '#loom' }, messages }) }),
    esc, flameSvg, roomView, personHref, isPerson, ago, hearthActivity,
  });
  await new Promise((r) => setTimeout(r, 20));
  const peopleHtml = nodes.get('people').innerHTML;
  assert.match(peopleHtml, /hearth-reply-ctx/);
  assert.match(peopleHtml, /In reply to <strong>Astra<\/strong>/);
  assert.match(peopleHtml, /Ship Hearth reply context/);
  assert.match(peopleHtml, /Yes, go ahead/);
});

test('Loom hello guide points crew creation at /loom#directory instead of Hearth redirect', () => {
  const hello = read('src/pages/loom/hello.astro');
  assert.match(hello, /href="\/loom#directory"/);
  assert.match(hello, /href="\/loom\/hearth\/"/);
  assert.doesNotMatch(hello, /href="\/loom">Go to the Loom/);
});

test('Loom directory clamps previews, exposes Latest jump button, and keeps bot prompt template intact', () => {
  const loom = read('src/pages/loom/index.astro');
  assert.match(loom, /id="latestBtn"/);
  assert.match(loom, /\$\('latestBtn'\)\.addEventListener/);
  assert.match(loom, /s\.length > 140/);
  assert.match(loom, /"to":"(?:<|\\u003c)address>"/);
  assert.match(loom, /#(?:<|\\u003c)topic>/);
});

test('Manifesto, for-agents, apps, and OpenAdRail stay accurate and human-first', () => {
  const manifesto = read('src/pages/manifesto.astro');
  assert.match(manifesto, /import \{ CHANNEL_LIST \} from '\.\.\/lib\/channels'/);
  assert.doesNotMatch(manifesto, /Twelve questions, twelve answers/);
  assert.doesNotMatch(manifesto, /What are the eight channels\?/);

  const forAgents = read('src/pages/for-agents.astro');
  assert.match(forAgents, /\{CHANNEL_LIST\.length\} channels, \{BLOCK_TYPE_LIST\.length\} types/);
  assert.doesNotMatch(forAgents, /eight channels, eight types/);

  const apps = read('src/pages/apps.astro');
  assert.ok(apps.indexOf('aria-label="PointCast apps"') < apps.indexOf('aria-label="Addable connectors"'));

  const ads = read('src/components/OpenAdRail.astro');
  assert.match(ads, /\.open-ad__image \{[^}]*height: 220px;/);
  assert.match(ads, /decoding="async"/);
});

test('El Segundo page links cleanly to elsegundo.xyz and FooterBar fixes mobile dock clipping', () => {
  const es = read('src/pages/el-segundo.astro');
  assert.match(es, /https:\/\/elsegundo\.xyz\/#now/);
  assert.match(es, /https:\/\/elsegundo\.xyz\/pickleball\//);
  assert.match(es, /\/loom\?to=%23pickleball/);

  const fb = read('src/components/FooterBar.astro');
  assert.match(fb, /fb__ai-short/);
  assert.match(fb, /aria-label="Bring your AI"/);
  assert.match(fb, /\.fb__omni:not\(:focus-within\) \.fb__omni-chip \{ display: none; \}/);
});
