// Optional end-to-end check after build:bare. Requires Playwright, Chrome and
// Node 24. Every request is served from dist/ or the isolated account fixture.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { readFile } from 'node:fs/promises';
import { resolve, sep } from 'node:path';
import { onRequest } from '../functions/api/me/mh.ts';

const { chromium } = createRequire(import.meta.url)('playwright');
const base = 'https://pointcast.xyz';
const root = resolve('dist');
const read = path => readFile(resolve(root, path));
const packet = JSON.parse(await read('mh/station.json'));
const first = Buffer.from(JSON.stringify({ ...packet, shows: packet.shows.slice(0, 1), blocks: packet.blocks.slice(0, 3) }));
const modified = structuredClone(packet);
modified.shows[0].note = '<img src=x onerror=alert(1)>';
const forged = Buffer.from(JSON.stringify(modified));
const data = new Map([
  ['session:fixture', JSON.stringify({ userId: 'fixture', sessionToken: 'fixture', expiresAt: new Date(Date.now() + 300000) })],
  ['user:fixture', JSON.stringify({ userId: 'fixture', identities: [] })],
]);
const env = { USERS: {
  get: async key => data.get(key) ?? null, put: async (key, value) => data.set(key, value), delete: async key => data.delete(key),
} };
const errors = [], writes = [];
const browser = await chromium.launch({ headless: true, executablePath: process.env.MH_BROWSER || undefined });
async function profile({ disabled = false, account = false, js = true } = {}) {
  const ctx = await browser.newContext({ serviceWorkers: 'block', javaScriptEnabled: js, viewport: { width: 1200, height: 920 } });
  if (disabled) await ctx.addInitScript(() => Object.defineProperty(window, 'indexedDB', { get() { throw new Error('denied'); } }));
  const state = { override: null, ctx };
  await ctx.route('**/*', async route => {
    const req = route.request(), url = new URL(req.url());
    if (url.origin !== base) return route.abort();
    if (url.pathname === '/api/me/mh') {
      const headers = new Headers(req.headers());
      if (account) headers.set('cookie', 'pc_session=fixture');
      if (req.method() !== 'GET') writes.push([req.method(), req.postData()]);
      const response = await onRequest({ request: new Request(req.url(), { method: req.method(), headers }), env });
      return route.fulfill({ status: response.status, headers: Object.fromEntries(response.headers), body: await response.text() });
    }
    if (req.method() !== 'GET' || url.pathname.startsWith('/api/')) return route.fulfill({ status: 404 });
    if (state.override && url.pathname === '/mh/station.json') return route.fulfill({ contentType: 'application/json', body: state.override });
    let path = resolve(root, '.' + decodeURIComponent(url.pathname));
    if (!path.startsWith(root + sep)) return route.abort();
    if (url.pathname.endsWith('/')) path += '/index.html';
    try { await route.fulfill({ path }); } catch { await route.fulfill({ status: 404 }); }
  });
  const page = await ctx.newPage();
  page.setDefaultTimeout(8500);
  page.on('pageerror', err => errors.push(err.message));
  state.page = page;
  return state;
}
const visible = (page, selector) => page.locator(selector).waitFor({ state: 'visible' });
const status = (page, selector, phrase) => page.locator(selector).filter({ hasText: phrase }).waitFor();
async function upload(page, buffer) {
  await page.setInputFiles('#file', { name: 'station.json', mimeType: 'application/json', buffer });
  await page.waitForFunction(() => !document.getElementById('file').disabled);
}
async function overflow(page, name) {
  for (const width of [320, 390, 750, 820, 1200]) {
    await page.setViewportSize({ width, height: 940 });
    const dimensions = await page.evaluate(() => [document.documentElement.scrollWidth, window.innerWidth]);
    assert.equal(dimensions[0], dimensions[1], name + ' at ' + width);
    if (process.env.MH_SCREENSHOTS) await page.screenshot({ path: resolve(process.env.MH_SCREENSHOTS, name + '-' + width + '.png'), fullPage: true });
  }
}

try {
  const a = await profile({ account: true });
  const p = a.page;
  await p.goto(base + '/mh/');
  await visible(p, '#badge[data-checked]');
  await overflow(p, 'station');
  await p.click('#play');
  await visible(p, '#play[data-playing]');
  await p.waitForFunction(() => document.querySelector('#call').currentTime > .3);
  await p.click('#play');
  await p.click('#follow');
  await visible(p, '#follow[data-followed]');
  await p.reload();
  await visible(p, '#follow[data-followed]');
  assert.deepEqual(writes, []);
  await p.click('#account-link');
  await p.click('#cloud');
  await status(p, '#remote-status', 'Following on your account');
  await p.click('#follow');
  await status(p, '#notice', 'removed');
  await p.reload();
  await status(p, '#account-link', 'Following on my account');
  await visible(p, '#follow:not([data-followed])');
  await p.click('#account-link');
  await p.click('#cloud');
  await status(p, '#remote-status', 'Account follow removed');
  assert.deepEqual(writes, [['PUT', null], ['DELETE', null]]);
  assert.equal(data.size, 2);
  console.log('PASS  device and account subscriptions, audio, five screen widths');

  const b = await profile();
  const other = b.page;
  await other.goto(base + '/sparrow/stations/');
  await visible(other, '#file');
  await upload(other, first);
  await status(other, '#status', 'First visit');
  await other.click('#accept');
  await status(other, '#status', 'Saved the station');
  await overflow(other, 'reader');
  await upload(other, first);
  await status(other, '#status', 'Already saved');
  await upload(other, forged);
  await visible(other, '#status[data-error]');
  assert.equal(await other.locator('#reader').isVisible(), false);
  assert.equal(await other.locator('#shows img').count(), 0);
  await other.click('#stations button');
  await status(other, '#status', 'Saved on this device.');
  assert.equal(await other.locator('#shows article').count(), 1);
  const [download] = await Promise.all([other.waitForEvent('download'), other.click('#download')]);
  assert.deepEqual(await readFile(await download.path()), first);
  // Independently open the real MH file in another tab. Both tabs saw the old tip.
  const later = await b.ctx.newPage();
  await later.goto(base + '/sparrow/stations/');
  await visible(later, '#file');
  await upload(later, await read('mh/station.json'));
  await status(later, '#status', 'continues');
  await other.click('#remove');
  await status(other, '#status', 'Removed');
  await later.click('#accept');
  await status(later, '#status', 'another tab');
  assert.equal(await later.locator('#stations button').count(), 0);
  await later.close();
  await upload(other, first);
  await other.click('#accept');
  await status(other, '#status', 'Saved the station');
  await other.goto(base + '/sparrow/');
  await status(other, '#sp-mh', (packet.shows.length - 1) + ' new');
  await other.reload();
  await status(other, '#sp-mh', (packet.shows.length - 1) + ' new');
  await other.click('#sp-mh');
  await visible(other, '#follow[data-followed]');
  await status(other, '#notice', 'since your last visit');
  await other.goto(base + '/sparrow/');
  await status(other, '#sp-mh', 'following');
  await other.goto(base + '/sparrow/b/0806/');
  assert.equal(await other.evaluate(() => typeof window.__sparrow?.scheduleReaderMirror), 'function');
  await other.goto(base + '/sparrow/stations/');
  await visible(other, '#file');
  await upload(other, first);
  await status(other, '#status', 'older');
  await other.click('#stations button');
  await status(other, '#status', 'Saved on this device.');
  assert.equal(await other.locator('#shows article').count(), packet.shows.length);
  console.log('PASS  second device, import, replay, tampering, export, stale tabs, unread marker and rollback');

  b.override = first;
  await other.goto(base + '/mh/');
  await status(other, '#notice', 'different editions');
  assert.equal(await other.locator('#badge[data-checked]').count(), 0);
  assert.equal(await other.locator('#follow').isVisible(), false);
  const blocked = (await profile({ disabled: true })).page;
  await blocked.goto(base + '/mh/');
  await status(blocked, '#notice', 'storage is unavailable');
  assert.equal(await blocked.locator('#follow').isVisible(), false);
  await visible(blocked, '#badge[data-checked]');
  const plain = (await profile({ js: false })).page;
  await plain.goto(base + '/mh/');
  assert.equal(await plain.locator('.broadcasts article').count(), packet.shows.length);
  assert.equal(await plain.locator('#badge[data-checked]').count(), 0);
  await visible(plain, 'noscript a');
  assert.equal(writes.length, 2);
  assert.deepEqual(errors, []);
  console.log('PASS  mixed editions, blocked storage, no JavaScript, no unexpected writes or page errors');
} finally { await browser.close(); }
