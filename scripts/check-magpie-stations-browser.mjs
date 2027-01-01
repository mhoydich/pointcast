// End-to-end browser verification for Magpie Station Desk, hosted /s/<CODE>/
// stations, /stations/ dial, and Sparrow /sparrow/stations/ follow + update checks.
// Serves dist/ + live in-process Functions backed by in-memory SQLite. No production writes.
import assert from 'node:assert/strict';
import { checkLightTowers } from './lib/check-light-towers.mjs';
import { createRequire } from 'node:module';
import { readFile } from 'node:fs/promises';
import { resolve, sep } from 'node:path';
import { onRequest as stationsIndex } from '../functions/api/stations/index.ts';
import { onRequest as stationCodeApi } from '../functions/api/stations/[code].ts';
import { onRequest as hostedStationRoute } from '../functions/s/[[path]].ts';
import { onRequest as meStationsApi } from '../functions/api/me/stations.ts';
import { onRequest as meMhApi } from '../functions/api/me/mh.ts';
import { createSqliteD1, seedAuthUsers } from '../tests/_helpers/sqlite-d1.mjs';

const reqMod = createRequire(import.meta.url);
const playwright = (() => {
  try { return reqMod('playwright'); }
  catch { return reqMod('playwright-core'); }
})();
const base = 'https://pointcast.xyz';
const root = resolve('dist');
const mhFeedText = await readFile(resolve(root, 'mh/latest.json'), 'utf8');

const db = createSqliteD1();
seedAuthUsers(db, ['listener']);
const kvData = new Map();
const env = {
  AUTH_DB: db,
  USERS: {
    get: async (k) => kvData.get(k) ?? null,
    put: async (k, v) => kvData.set(k, v),
    delete: async (k) => kvData.delete(k),
  },
  ASSETS: {
    fetch: async (req) => {
      if (new URL(req.url).pathname === '/mh/latest.json') {
        return new Response(mhFeedText, { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
      }
      return new Response('Not Found', { status: 404 });
    },
  },
};

const errors = [];
const engine = process.env.MH_ENGINE || 'chromium';
assert.ok(['chromium','firefox','webkit'].includes(engine),'Choose chromium, firefox or webkit for MH_ENGINE');
const browser = await playwright[engine].launch({ headless:true, executablePath:process.env.MH_BROWSER || undefined });

async function openProfile({ account = false } = {}) {
  const ctx = await browser.newContext({
    serviceWorkers: 'block',
    viewport: { width: 1200, height: 920 },
  });
  await ctx.route('**/*', async (route) => {
    const req = route.request();
    const url = new URL(req.url());
    if (url.origin !== base) return route.abort();

    const makeReq = () => {
      const headers = new Headers(req.headers());
      if (account) headers.set('cookie', 'pc_session=listener');
      headers.set('cf-connecting-ip', '198.51.100.99');
      const init = { method: req.method(), headers };
      if (req.method() !== 'GET' && req.method() !== 'HEAD') {
        const postData = req.postDataBuffer();
        if (postData) init.body = postData;
      }
      return new Request(req.url(), init);
    };

    const respondWith = async (res) => {
      const buf = Buffer.from(await res.arrayBuffer());
      return route.fulfill({
        status: res.status,
        headers: Object.fromEntries(res.headers),
        body: buf,
      });
    };

    if (url.pathname === '/api/stations') {
      return respondWith(await stationsIndex({ request: makeReq(), env }));
    }
    const codeMatch = /^\/api\/stations\/([^/]+)$/.exec(url.pathname);
    if (codeMatch) {
      return respondWith(await stationCodeApi({ request: makeReq(), env, params: { code: decodeURIComponent(codeMatch[1]) } }));
    }
    if (url.pathname === '/api/me/stations') {
      return respondWith(await meStationsApi({ request: makeReq(), env }));
    }
    if (url.pathname === '/api/me/mh') {
      return respondWith(await meMhApi({ request: makeReq(), env }));
    }
    if (url.pathname === '/s' || url.pathname.startsWith('/s/')) {
      const pathParts = url.pathname.replace(/^\/s\/?/, '').split('/').filter(Boolean);
      return respondWith(await hostedStationRoute({ request: makeReq(), env, params: { path: pathParts } }));
    }
    if (req.method() !== 'GET' || url.pathname.startsWith('/api/')) {
      return route.fulfill({ status: 404 });
    }
    let filePath = resolve(root, '.' + decodeURIComponent(url.pathname));
    if (!filePath.startsWith(root + sep)) return route.abort();
    if (url.pathname.endsWith('/')) filePath += '/index.html';
    try {
      await route.fulfill({ path: filePath });
    } catch {
      try {
        await route.fulfill({ path: filePath + '/index.html' });
      } catch {
        await route.fulfill({ status: 404 });
      }
    }
  });
  const page = await ctx.newPage();
  page.setDefaultTimeout(20_000);
  page.on('pageerror', (err) => errors.push(err.message));
  return { ctx, page };
}

async function checkOverflow(page, label) {
  for (const width of [320, 390, 750, 820, 1200]) {
    await page.setViewportSize({ width, height: 940 });
    const [scrollW, innerW] = await page.evaluate(() => [document.documentElement.scrollWidth, window.innerWidth]);
    assert.equal(scrollW, innerW, `Horizontal overflow on ${label} at ${width}px (${scrollW} > ${innerW})`);
  }
  await page.setViewportSize({ width: 1200, height: 920 });
}

try {
  // 1. Broadcaster profile: /magpie demo clip → send to station → claim DESK9 → broadcast live!
  const broadcaster = await openProfile();
  const bp = broadcaster.page;
  await bp.goto(base + '/magpie/');
  await bp.locator('#mg-demo').click();
  await bp.locator('.mg-to-station').first().click();
  await bp.waitForURL(base + '/magpie/station/');
  await bp.locator('#clip-banner').waitFor({ state: 'visible' });
  await checkOverflow(bp, 'magpie-station-before-sign');

  await bp.fill('#code', 'DESK9');
  await bp.locator('#code-availability').filter({ hasText: 'Available' }).waitFor();
  await bp.fill('#title', 'First wave from Magpie');
  await bp.fill('#note', 'Signed right in the browser and broadcast to PointCast.');
  await bp.click('#sign');

  await bp.locator('.receipt-item').filter({ hasText: 'Verified live' }).waitFor();
  await bp.locator('#open-live').waitFor({ state: 'visible' });
  await checkOverflow(bp, 'magpie-station-live');

  // Downloads work cleanly (signed .station.json + offline reader HTML).
  const [dlJson] = await Promise.all([bp.waitForEvent('download'), bp.click('#save-file')]);
  const downloadedPacket = JSON.parse(await readFile(await dlJson.path(), 'utf8'));
  assert.equal(downloadedPacket.code, 'DESK9');
  assert.equal(downloadedPacket.shows.length, 1);

  const [dlHtml] = await Promise.all([bp.waitForEvent('download'), bp.click('#save-edition')]);
  const downloadedHtml = await readFile(await dlHtml.path(), 'utf8');
  assert.ok(downloadedHtml.includes('First wave from Magpie'));

  // Reload /magpie/station/ → restores key and station from IndexedDB, then broadcasts Show 2!
  await bp.reload();
  await bp.locator('#station-code-head').filter({ hasText: 'DESK9' }).waitFor();
  await bp.fill('#title', 'Second wave at dusk');
  await bp.fill('#note', 'Extending the exact same station key.');
  await bp.click('#sign');
  await bp.locator('#station-count').filter({ hasText: '2 shows' }).waitFor();
  await bp.locator('.receipt-item').filter({ hasText: 'Verified live' }).waitFor();
  console.log('PASS  broadcaster clip handoff, claim, WASM signing, live read-back, reload restore, and Show 2 extension');

  // 2. Listener profile: /stations/ dial → /s/DESK9/ WASM verification & follow → /sparrow/stations/ live update!
  const listener = await openProfile({ account: true });
  const lp = listener.page;
  await lp.goto(base + '/stations/');
  await lp.locator('.station-card').filter({ hasText: 'DESK9' }).waitFor();
  await checkOverflow(lp, 'stations-directory');

  await lp.locator('.station-card a', { hasText: 'DESK9' }).click();
  await lp.waitForURL(base + '/s/DESK9/');
  await lp.locator('#badge[data-checked]').waitFor();
  await checkOverflow(lp, 'hosted-station-page');

  // Follow on device + follow on PointCast account.
  await lp.click('#follow');
  await lp.locator('#follow[data-followed]').waitFor();
  await lp.click('#account-link');
  await lp.click('#cloud');
  await lp.locator('#remote-status').filter({ hasText: 'Following DESK9 on your account' }).waitFor();

  // Open Sparrow My stations → see DESK9 on device & account.
  await lp.goto(base + '/sparrow/stations/');
  await lp.locator('#stations button', { hasText: 'DESK9' }).waitFor();
  await lp.locator('#account-info').filter({ hasText: 'DESK9' }).waitFor();
  await lp.locator('#stations button', { hasText: 'DESK9' }).click();
  await lp.locator('#shows article').nth(1).waitFor();
  assert.equal(await lp.locator('#shows article').count(), 2);

  // Broadcaster posts Show 3 → Listener checks live updates in Sparrow and saves!
  await bp.fill('#title', 'Third wave tonight');
  await bp.fill('#note', 'Checking Sparrow live update detection.');
  await bp.click('#sign');
  await bp.locator('#station-count').filter({ hasText: '3 shows' }).waitFor();

  await lp.click('#check-live');
  await lp.locator('#status').filter({ hasText: 'new signed shows' }).waitFor();
  await lp.click('#accept');
  await lp.locator('#status').filter({ hasText: 'Saved the station' }).waitFor();
  assert.equal(await lp.locator('#shows article').count(), 3);
  await checkOverflow(lp, 'sparrow-stations-with-hosted');
  console.log('PASS  listener directory discovery, /s/DESK9/ WASM verification, device + account follows, and Sparrow live update');

  await checkLightTowers({ openProfile, base, checkOverflow });
  assert.deepEqual(errors, []);
  console.log('PASS  zero page errors and zero horizontal overflow across all five viewport widths');
} finally {
  await browser.close();
}
