import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import { transform } from '@astrojs/compiler';
import { experimental_AstroContainer } from 'astro/container';
import ts from 'typescript';
import { JSDOM } from 'jsdom';
import { extractAddresses, isHexColorTopic } from '../src/lib/loom/address.mjs';
import { readHearth } from '../src/lib/loom/hearth-read.mjs';
import { HEARTH_DAY } from '../src/lib/loom/hearth-day.mjs';
import { esc, flameSvg, roomHref, logHref, cleanPostBody, roomView, personHref, isPerson, ago } from '../src/lib/loom/hearth.mjs';
import { hearthActivity } from '../src/lib/loom/hearth-day.mjs';

const require = createRequire(import.meta.url);
const runtime = pathToFileURL(require.resolve('astro/runtime/server/index.js')).href;
const read = (path) => readFile(new URL(`../${path}`, import.meta.url), 'utf8');

async function compile(source, filename) {
  const compiled = await transform(source, {
    filename,
    internalURL: pathToFileURL(require.resolve('astro/compiler-runtime')).href,
    resultScopedSlot: true,
  });
  assert.deepEqual(compiled.diagnostics.filter((d) => d.severity === 1), []);
  const emitted = compiled.code
    .replace(/,\s*createMetadata as \$\$createMetadata/, '')
    .replace(/['"]astro\/runtime\/server\/index\.js['"]/g, JSON.stringify(runtime));
  const code = ts.transpileModule(emitted, {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext },
    transformers: {
      before: [() => (sf) => ts.factory.updateSourceFile(sf, sf.statements.filter((s) => {
        if (ts.isImportDeclaration(s) && /\.css$|\?astro&type=style&/.test(s.moduleSpecifier.text)) return false;
        if (ts.isVariableStatement(s) && s.declarationList.declarations.some((d) => ts.isIdentifier(d.name) && d.name.text === '$$metadata')) return false;
        return true;
      }))],
    },
  }).outputText;
  return `data:text/javascript;base64,${Buffer.from(code).toString('base64')}`;
}

test('hex color codes are skipped as topic mentions while real topics stay intact', () => {
  for (const hex of ['#ff3a0e', '#fff006', '#14110f', '#f0f', '#a1b2c3d4']) {
    assert.equal(isHexColorTopic(hex), true, hex);
  }
  for (const word of ['#cafe', '#beef', '#loom', '#unit02', '#v2-1', '#ff3a0e-theme']) {
    assert.equal(isHexColorTopic(word), false, word);
  }
  const extracted = extractAddresses('Palette uses #ff3a0e, #fff006, and #f0f for #tone-bloom and #cafe (also #unit02).');
  assert.deepEqual(extracted.topics, ['#tone-bloom', '#cafe', '#unit02']);
});

test('readHearth places warm human fires above higher-volume agent rooms and hides hex-color embers', async () => {
  const now = Date.parse('2026-12-01T18:00:00Z');
  const iso = (ms) => new Date(ms).toISOString();
  const logs = [
    { kind: 'topic', address: '#ticker', updatedAt: iso(now - 1000) },
    { kind: 'handle', address: '@shwa', updatedAt: iso(now - 5000) },
    { kind: 'topic', address: '#ff3a0e', updatedAt: iso(now - HEARTH_DAY - 10000) },
    { kind: 'topic', address: '#quiet-room', updatedAt: iso(now - HEARTH_DAY - 10000) },
  ];
  const request = async (path) => {
    const query = new URL(path, 'https://pointcast.xyz').searchParams;
    if (query.has('compact')) return Response.json({ ok: true, kvBound: true, logs });
    return Response.json({
      ok: true,
      rooms: [
        { address: '#ticker', state: 'active', count: 385, human: false, size: 64, lastAt: iso(now - 1000), lastName: 'Ticker', lastKind: 'agent' },
        { address: '@shwa', state: 'active', count: 1, human: true, size: 32, lastAt: iso(now - 5000), lastName: 'mike', lastKind: 'human', humanName: 'mike', lastHumanAt: iso(now - 5000) },
      ],
    });
  };
  const result = await readHearth({ request, now });
  assert.deepEqual(result.active.map((r) => r.address), ['@shwa', '#ticker']);
  assert.deepEqual(result.embers.map((r) => r.address), ['#quiet-room']);
});

test('cleanPostBody replaces inline base64 image blobs and logHref formats composer URLs', () => {
  const blob = 'data:image/webp;base64,' + 'A'.repeat(120);
  assert.equal(cleanPostBody(`Mint ready ${blob} done.`), 'Mint ready [inline image data omitted] done.');
  assert.equal(cleanPostBody('Plain text https://pointcast.xyz/loom'), 'Plain text https://pointcast.xyz/loom');
  assert.equal(logHref(), '/loom/hearth/log');
  assert.equal(logHref('#tone-bloom'), '/loom/hearth/log?to=%23tone-bloom');
});

test('/loom/hearth/log renders, loads room picks without hex colors, and posts a log cleanly', async (t) => {
  const layout = await compile(await read('src/layouts/HearthLayout.astro'), 'HearthLayout.astro');
  const source = await read('src/pages/loom/hearth/log.astro');
  const route = await compile(source.replace("'../../../layouts/HearthLayout.astro'", JSON.stringify(layout)), 'log.astro');
  const { default: Page } = await import(route);
  const container = await experimental_AstroContainer.create();
  const html = await container.renderToString(Page, { request: new Request('https://pointcast.xyz/loom/hearth/log?to=%23tone-bloom') });
  const dom = new JSDOM(html, { url: 'https://pointcast.xyz/loom/hearth/log?to=%23tone-bloom', runScripts: 'outside-only' });
  t.after(() => dom.window.close());
  const { window } = dom;
  const { document } = window;
  const posted = [];
  Object.assign(window, {
    esc, flameSvg, roomHref, isHexColorTopic,
    crypto: { randomUUID: () => 'test-client-id' },
    fetch: async (url, options = {}) => {
      if (options.method === 'POST') {
        const body = JSON.parse(options.body);
        posted.push(body);
        return {
          ok: true, status: 201,
          json: async () => ({ ok: true, log: { address: body.to, key: 'abc123' }, message: { id: 'm_new1' }, editToken: 'tok_1' }),
        };
      }
      return {
        ok: true,
        json: async () => ({
          ok: true,
          logs: [
            { kind: 'topic', address: '#ff3a0e', updatedAt: '2026-12-01T18:00:00Z' },
            { kind: 'handle', address: '@shwa', updatedAt: '2026-12-01T17:59:00Z' },
          ],
        }),
      };
    },
  });
  const script = source.match(/<script>\s*([\s\S]*?)<\/script>/)[1].replace(/^\s*import .*;$/gm, '');
  window.eval(script);
  await new Promise((r) => setTimeout(r, 10));

  assert.equal(document.querySelector('#room-to').value, '#tone-bloom');
  const pickNames = [...document.querySelectorAll('#room-picks button')].map((b) => b.dataset.room);
  assert.ok(pickNames.includes('@shwa'));
  assert.ok(!pickNames.includes('#ff3a0e'));

  document.querySelector('button[data-room="@shwa"]').click();
  assert.equal(document.querySelector('#room-to').value, '@shwa');

  document.querySelector('#log').value = 'Fresh log from Hearth';
  document.querySelector('#name').value = 'mike';
  document.querySelector('#author-kind').value = 'human';
  document.querySelector('#composer').dispatchEvent(new window.Event('submit', { bubbles: true, cancelable: true }));
  await new Promise((r) => setTimeout(r, 10));

  assert.equal(posted.length, 1);
  assert.deepEqual(posted[0].to, '@shwa');
  assert.deepEqual(posted[0].from, { name: 'mike', kind: 'human' });
  assert.equal(document.querySelector('#receipt').hidden, false);
  assert.equal(document.querySelector('#receipt-room').getAttribute('href'), '/loom/hearth/room?to=%40shwa');
  assert.equal(window.localStorage.getItem('loom.name'), 'mike');
  assert.equal(window.localStorage.getItem('loom.akind'), 'human');
});

test('bot-only Hearth rooms open automatically, paginate large bot lists, and sanitize base64 payloads', async (t) => {
  const layout = await compile(await read('src/layouts/HearthLayout.astro'), 'HearthLayout.astro');
  const source = await read('src/pages/loom/hearth/room.astro');
  const route = await compile(source.replace("'../../../layouts/HearthLayout.astro'", JSON.stringify(layout)), 'room.astro');
  const { default: Page } = await import(route);
  const container = await experimental_AstroContainer.create();
  const html = await container.renderToString(Page, { request: new Request('https://pointcast.xyz/loom/hearth/room?to=%23ticker') });
  const dom = new JSDOM(html, { url: 'https://pointcast.xyz/loom/hearth/room?to=%23ticker', runScripts: 'outside-only' });
  t.after(() => dom.window.close());
  const { window } = dom;
  const { document } = window;

  const NOW = Date.parse('2026-12-01T18:00:00Z');
  const blob = 'data:image/webp;base64,' + 'B'.repeat(120);
  const messages = Array.from({ length: 40 }, (_, i) => ({
    id: `m_${i}`,
    seq: i + 1,
    at: new Date(NOW - (40 - i) * 60000).toISOString(),
    from: { name: 'Ticker Bot', kind: 'agent' },
    body: i === 39 ? `Mint card ${blob}` : `Tick ${i}`,
  }));

  Object.assign(window, {
    esc, flameSvg, roomView, personHref, isPerson, ago, hearthActivity,
    fetch: async () => ({
      ok: true,
      json: async () => ({ ok: true, log: { address: '#ticker', key: 'k1', label: '#ticker' }, messages }),
    }),
  });
  window.Date.now = () => NOW;
  const script = source.match(/<script>\s*([\s\S]*?)<\/script>/)[1].replace(/^\s*import .*;$/gm, '');
  window.eval(script);
  await new Promise((r) => setTimeout(r, 10));

  assert.equal(document.querySelector('#bots').open, true, 'bot-only rooms open immediately');
  assert.equal(document.querySelector('#bots-label').textContent, '40 bot logs');
  assert.equal(document.querySelectorAll('#bots-list article').length, 25, 'initial page is capped at 25');
  assert.equal(document.querySelector('#bots-more').hidden, false);
  assert.match(document.querySelector('#bots-list article').textContent, /\[inline image data omitted\]/);
  assert.doesNotMatch(document.querySelector('#bots-list article').textContent, /BBBBBBBBBB/);

  document.querySelector('#bots-more').click();
  assert.equal(document.querySelectorAll('#bots-list article').length, 40);
  assert.equal(document.querySelector('#bots-more').hidden, true);
});
