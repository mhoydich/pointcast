import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { JSDOM } from 'jsdom';

const html = readFileSync(new URL('../public/chain/yard/index.html', import.meta.url), 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
const API = 'https://yard-test.example/node';
// The card's publish_block; all network responses below are mocked.
const HASH = 'a4e0a1e30139340932ca23277a5c7137645db8decb7b065b34970b2981f81948';
const HEIGHT = 13513;
const GENESIS = 'a'.repeat(64);
const included = { status: 'included', height: HEIGHT, index: 1 };
const rawTx = (title) => ({ tx: { type: 'publish_block', channel: 'BOT', title, sender: 'test-agent', nonce: 1 } });
const settle = () => new Promise((resolve) => setImmediate(resolve));

const SNAP_URL = 'https://pointcast.xyz/chain/yard/snapshot.json';
const SNAP = {
  format: 'pointcast-chain-snapshot/v1',
  status: { height: 3, genesis_hash: GENESIS, network: 'devnet' },
  params: { anchor_interval: 100 },
  blocks: [1, 2, 3].map((height) => ({ header: { height, timestamp: 1 }, txs: [] })),
};

// tips: what successive GET /status calls answer (the last one repeats);
// genesisAfter: the genesis reported from the second /status on;
// snapshot: boot a recording — 'meta' (pointcast.xyz as served, no api=),
// 'param' (?snapshot=, with api= too when withApi) or 'fallback' (api= given,
// the node does not answer); snapStatus: what the snapshot URL answers;
// lens: ?lens=; mints: put an edition_mint in the linked block and near the tip.
async function yard(t, { tx = HASH, lookup = included, tip = HEIGHT + 1, tips = [tip], genesisAfter = GENESIS, missingBlock = false,
  snapshot = false, withApi = false, snapStatus = 200, lens = null, mints = false, api = API } = {}) {
  const query = new URLSearchParams(snapshot === 'meta' || (snapshot === 'param' && !withApi) ? {} : { api });
  if (snapshot === 'param') query.set('snapshot', './snapshot.json');
  if (lens) query.set('lens', lens);
  if (tx !== null) query.set('tx', tx);
  const dom = new JSDOM(html, { url: `https://pointcast.xyz/chain/yard/?${query}`, runScripts: 'outside-only' });
  t.after(async () => { await settle(); dom.window.close(); });
  const w = dom.window;
  const calls = [], intervals = [], scrolled = [];
  // Execute the real startup, fetching, selection and panel code. Only the
  // canvas surface and background timers are inert; no actual HTTP is allowed.
  w.matchMedia = (query) => ({ matches: query.includes('reduced-motion'), addEventListener() {} });
  w.ResizeObserver = class { observe() {} };
  w.requestAnimationFrame = () => 1;
  w.setTimeout = () => 1;
  w.clearTimeout = () => {};
  w.setInterval = (fn, ms) => { intervals.push({ fn, ms }); return intervals.length; };
  w.HTMLCanvasElement.prototype.getContext = () => new Proxy({}, { get: (o, key) => o[key] ?? (() => {}) });
  w.HTMLElement.prototype.getBoundingClientRect = () => ({ width: 900, height: 600, left: 0, top: 0 });
  w.HTMLElement.prototype.scrollIntoView = function () { scrolled.push(this.id); };
  let served = 0;
  w.fetch = async (url, options = {}) => {
    assert.equal(options.method || 'GET', 'GET');
    if (String(url) === SNAP_URL) {
      assert.ok(snapshot, `only a recording fetches the snapshot: ${url}`);
      calls.push(String(url));
      const text = JSON.stringify(SNAP);
      return { ok: snapStatus < 400, status: snapStatus, headers: { get: () => null }, text: async () => text, json: async () => JSON.parse(text) };
    }
    assert.ok(String(url).startsWith(API + '/'), `must use api= node: ${url}`);
    const path = String(url).slice(API.length);
    calls.push(path);
    if (snapshot) { assert.equal(snapshot, 'fallback', `a recording must not ask the node: ${path}`); throw new Error('offline'); }
    let body, status = 200;
    if (path === '/status') {
      tip = tips[Math.min(served, tips.length - 1)];
      body = { height: tip, genesis_hash: served ? genesisAfter : GENESIS, network: 'devnet' };
      served++;
    }
    else if (path === '/params') body = { anchor_interval: 100 };
    else if (path === '/anchors') body = { anchors: [] };
    else if (path === `/tx/${HASH}`) {
      if (lookup instanceof Error) throw lookup;
      body = lookup;
      if (lookup === null) status = 404;
    } else if (path.startsWith('/raw/blocks?')) {
      const q = new URL(API + path).searchParams;
      const from = Number(q.get('from')), limit = Number(q.get('limit'));
      body = { blocks: Array.from({ length: Math.max(0, Math.min(limit, tip - from + 1)) }, (_, i) => {
        const height = from + i;
        const mint = { tx: { type: 'edition_mint', edition: 'ed-1', sender: 'test-agent', nonce: 2 } };
        return { header: { height, timestamp: 1 }, txs: height === HEIGHT ? [rawTx('Other post'), rawTx('Linked post'), ...(mints ? [mint] : [])]
          : mints && height === tip - 10 ? [mint] : [] };
      }).filter((b) => !missingBlock || b.header.height !== HEIGHT) };
    } else if (path.startsWith('/block/')) {
      const height = Number(path.slice('/block/'.length));
      body = { height, txs: height === HEIGHT ? [
        { hash: 'b'.repeat(64), kind: 'publish_block', payload: { title: 'Other post' } },
        { hash: HASH, kind: 'publish_block', payload: { title: 'Linked post' } },
      ] : [] };
    } else if (path === '/net' || path.startsWith('/checkpoints?')) { status = 404; body = {}; }
    else assert.fail(`unexpected request: ${path}`);
    return { ok: status < 400, status, headers: { get: () => null }, json: async () => body };
  };
  // Capture completion without exposing test hooks in the shipped page.
  w.eval(script.replace('boot().catch(', 'window.yardReady = boot().catch('));
  await w.yardReady;
  await settle(); // the open panel's asynchronous /block card redraw
  if (snapStatus < 400) assert.doesNotMatch(w.document.getElementById('msg').textContent, /NO SIGNAL/);
  return { w, doc: w.document, calls, intervals, scrolled };
}

for (const tip of [HEIGHT + 1, HEIGHT + 7000]) {
  test(`tx= opens and highlights its block on api= (tip ${tip})`, async (t) => {
    const { doc, calls, intervals, scrolled } = await yard(t, { tip });
    assert.ok(calls.includes(`/tx/${HASH}`));
    assert.equal(doc.getElementById('panel').hidden, false);
    assert.equal(doc.getElementById('panel-title').textContent, '№ 13,513');
    assert.match(doc.getElementById('sr-sel').textContent, /^Block 13513:/);
    assert.equal(doc.getElementById('follow').getAttribute('aria-pressed'), 'false');
    assert.equal(doc.getElementById('s-txs').textContent, '2');
    assert.equal(doc.getElementById('live-tally').textContent, '');
    const cards = doc.querySelectorAll('#panel-body .txc');
    assert.equal(cards.length, 2);
    assert.equal(cards[0].classList.contains('tx-target'), false);
    assert.equal(cards[1].id, 'linked-tx');
    assert.equal(cards[1].getAttribute('aria-current'), 'true');
    assert.match(cards[1].textContent, /Linked transaction/);
    assert.match(cards[1].textContent, /Linked post/);
    assert.ok(scrolled.includes('linked-tx'));
    if (tip > HEIGHT + 6000) {
      assert.ok(calls.includes(`/raw/blocks?from=${HEIGHT}&limit=500`));
      assert.match(doc.getElementById('v-src').textContent, /and linked block №13,513/);
    }
    // The periodic panel refresh must retain the marker, too.
    intervals.find(({ ms }) => ms === 15000).fn();
    await settle();
    assert.equal(doc.querySelectorAll('.tx-target').length, 1);
    assert.equal(doc.querySelectorAll('.txc')[1].classList.contains('tx-target'), true);
    // The existing height box still opens another loaded block normally.
    doc.getElementById('goto-h').value = String(tip);
    doc.getElementById('goto').dispatchEvent(new doc.defaultView.Event('submit', { cancelable: true }));
    assert.equal(doc.getElementById('panel-title').textContent, `№ ${tip.toLocaleString('en-US')}`);
    assert.equal(doc.querySelector('.tx-target'), null);
  });
}

for (const [label, lookup] of [
  ['404', null], ['network failure', new Error('offline')], ['pending', { status: 'pending' }],
  ['invalid height', { ...included, height: -1 }], ['invalid index', { ...included, index: 2 }],
]) {
  test(`tx= ${label} leaves the yard at the tip with a plain message`, async (t) => {
    const { doc } = await yard(t, { lookup });
    assert.equal(doc.getElementById('follow').getAttribute('aria-pressed'), 'true');
    assert.equal(doc.getElementById('panel').hidden, true);
    assert.equal(doc.querySelector('.tx-target'), null);
    assert.equal(doc.getElementById('s-tip').textContent, '№13,514');
    assert.equal(doc.getElementById('v-src').hidden, false);
    assert.equal(doc.getElementById('v-src').textContent, "Transaction wasn't found on this node. Showing the tip.");
  });
}

test('tx= with an unavailable block falls back to the tip', async (t) => {
  const { doc } = await yard(t, { missingBlock: true });
  assert.equal(doc.getElementById('panel').hidden, true);
  assert.equal(doc.getElementById('follow').getAttribute('aria-pressed'), 'true');
  assert.match(doc.getElementById('v-src').textContent, /Transaction wasn't found/);
});

test('an invalid tx= is displayed as a miss without requesting an arbitrary path', async (t) => {
  const { doc, calls } = await yard(t, { tx: '../status?<script>alert(1)</script>' });
  assert.ok(!calls.some((p) => p.startsWith('/tx/')));
  assert.equal(doc.getElementById('panel').hidden, true);
  assert.match(doc.getElementById('v-src').textContent, /Transaction wasn't found/);
  assert.equal(doc.getElementById('v-src').querySelector('script'), null);
});

test('no tx= keeps startup and the go-to height box unchanged', async (t) => {
  const { doc, calls } = await yard(t, { tx: null, tip: 3 });
  assert.ok(!calls.some((p) => p.startsWith('/tx/')));
  assert.equal(doc.getElementById('panel').hidden, true);
  assert.equal(doc.getElementById('follow').getAttribute('aria-pressed'), 'true');
  assert.equal(doc.getElementById('s-tip').textContent, '№3');
  assert.equal(doc.getElementById('v-src').hidden, true);
  doc.getElementById('goto-h').value = '2';
  doc.getElementById('goto').dispatchEvent(new doc.defaultView.Event('submit', { cancelable: true }));
  assert.equal(doc.getElementById('panel-title').textContent, '№ 2');
  assert.equal(doc.getElementById('panel').hidden, false);
  assert.equal(doc.querySelector('.tx-target'), null);
});

test('an old linked block stays out of the loaded range: stats, go-to and checkpoint walk', async (t) => {
  const tip = HEIGHT + 7000, floor = tip - 6000 + 1; // MAX_LOAD = 6000
  const { doc, calls } = await yard(t, { tip });
  assert.equal(doc.getElementById('panel-title').textContent, '№ 13,513');
  assert.equal(doc.getElementById('v-src').textContent,
    `Showing the latest 6,000 blocks and linked block №13,513, loaded on its own: the timeline starts at №${floor.toLocaleString('en-US')}, after it.`);
  assert.equal(doc.getElementById('s-txs-l').textContent, `Txs since №${floor.toLocaleString('en-US')} + №13,513`);
  // A height in the gap is reported against the contiguous range.
  doc.getElementById('goto-h').value = String(HEIGHT + 100);
  doc.getElementById('goto').dispatchEvent(new doc.defaultView.Event('submit', { cancelable: true }));
  assert.equal(doc.getElementById('v-src').textContent,
    `№13,613 is not in the yard (loaded: №${floor.toLocaleString('en-US')}–№${tip.toLocaleString('en-US')}).`);
  // The Witness lens walks checkpoints from the loaded floor, not from the linked block.
  doc.getElementById('wlens-btn').click();
  await settle();
  const cp = calls.filter((p) => p.startsWith('/checkpoints?'));
  assert.equal(cp[0], `/checkpoints?from=${floor}&to=${floor + 999}`);
});

test('tx= sealed after the yard read /status: re-reads /status and loads every block up to it', async (t) => {
  // the first read is three blocks behind the transaction, so 13,511 and 13,512 must be loaded too
  const { doc, calls } = await yard(t, { tips: [HEIGHT - 3, HEIGHT + 1] });
  assert.equal(calls.filter((p) => p === '/status').length, 2);
  assert.ok(calls.some((p) => p.startsWith(`/raw/blocks?from=${HEIGHT - 2}&`)));
  assert.equal(doc.getElementById('panel').hidden, false);
  assert.equal(doc.getElementById('panel-title').textContent, '№ 13,513');
  assert.equal(doc.getElementById('s-tip').textContent, '№13,514');
  assert.equal(doc.querySelectorAll('.tx-target').length, 1);
  assert.equal(doc.getElementById('s-txs-l').textContent, `Txs since №${(HEIGHT - 3 - 5999).toLocaleString('en-US')}`);
  assert.doesNotMatch(doc.getElementById('v-src').textContent, /wasn't found/);
  // no gap: the block between the first tip and the transaction opens from the go-to box
  doc.getElementById('goto-h').value = String(HEIGHT - 1);
  doc.getElementById('goto').dispatchEvent(new doc.defaultView.Event('submit', { cancelable: true }));
  assert.equal(doc.getElementById('panel-title').textContent, '№ 13,512');
});

for (const [label, opts] of [
  ['the node still behind the transaction', { tips: [HEIGHT - 1, HEIGHT - 1] }],
  ['a different chain on the second read', { tips: [HEIGHT - 1, HEIGHT + 1], genesisAfter: 'c'.repeat(64) }],
]) {
  test(`tx= past the tip with ${label} is a plain miss`, async (t) => {
    const { doc, calls } = await yard(t, opts);
    assert.ok(!calls.some((p) => p.startsWith(`/raw/blocks?from=${HEIGHT}&`) || p.startsWith(`/raw/blocks?from=${HEIGHT - 2}&`)));
    assert.equal(doc.getElementById('panel').hidden, true);
    assert.equal(doc.getElementById('s-tip').textContent, '№13,512');
    assert.equal(doc.getElementById('v-src').textContent, "Transaction wasn't found on this node. Showing the tip.");
  });
}

const NOTE = /The \?tx= link was not looked up: a transaction opens only on a live chain node \((.+)\), and this page is showing a recording\.$/;

test('tx= on the recording (no api=) says it needs a live node, after the line that says what the recording is', async (t) => {
  const plain = (await yard(t, { snapshot: 'meta', tx: null })).doc.getElementById('v-src').textContent;
  assert.match(plain, /^Static snapshot:/);
  const { doc, calls } = await yard(t, { snapshot: 'meta' });
  assert.deepEqual(calls, [SNAP_URL]);
  assert.equal(doc.getElementById('s-tip').textContent, '№3');
  assert.equal(doc.getElementById('panel').hidden, true);
  assert.equal(doc.getElementById('v-src').hidden, false);
  const text = doc.getElementById('v-src').textContent;
  assert.ok(text.startsWith(plain + ' '), `the recording's own line stays first: ${text}`);
  assert.equal(text.match(NOTE)[1], "add ?api= with the node's URL");
});

test('tx= with ?snapshot= and ?api= says ?snapshot= wins, not "add ?api="', async (t) => {
  const { doc, calls } = await yard(t, { snapshot: 'param', withApi: true });
  assert.deepEqual(calls, [SNAP_URL]);
  const text = doc.getElementById('v-src').textContent;
  assert.match(text, /^Static snapshot:/);
  assert.equal(text.match(NOTE)[1], '?snapshot= is used ahead of ?api=, so remove ?snapshot=');
});

test('tx= with ?snapshot= alone asks to drop it and add ?api= (adding ?api= alone would not do)', async (t) => {
  const { doc } = await yard(t, { snapshot: 'param' });
  assert.equal(doc.getElementById('v-src').textContent.match(NOTE)[1], "remove ?snapshot= and add ?api= with the node's URL");
});

test('tx= with an ?api= that is not an http(s) URL: no node was asked, and the note says why', async (t) => {
  const { doc, calls } = await yard(t, { snapshot: 'fallback', api: 'localhost:8545' });
  assert.deepEqual(calls, [SNAP_URL]);
  const text = doc.getElementById('v-src').textContent;
  assert.match(text, /^Static snapshot:.*\?api=localhost:8545 is not an http\(s\) URL/);
  assert.equal(text.match(NOTE)[1], '?api= must be an http(s) URL');
});

test('on a recording, a go-to miss is added after the recording line and the ?tx= note, not in their place', async (t) => {
  const { doc } = await yard(t, { snapshot: 'meta' });
  const before = doc.getElementById('v-src').textContent;
  assert.match(before, NOTE);
  for (const n of ['99', '98']) { // twice: misses do not pile up
    doc.getElementById('goto-h').value = n;
    doc.getElementById('goto').dispatchEvent(new doc.defaultView.Event('submit', { cancelable: true }));
  }
  assert.equal(doc.getElementById('v-src').textContent, `${before} №98 is not in the yard (loaded: №1–№3).`);
});

test('tx= when the api= node does not answer: the recording keeps its reason, and the note follows it', async (t) => {
  const { doc, calls } = await yard(t, { snapshot: 'fallback' });
  assert.deepEqual(calls, ['/status', SNAP_URL]);
  const text = doc.getElementById('v-src').textContent;
  assert.match(text, /^Static snapshot:/);
  assert.match(text, /no node answered at \?api=https:\/\/yard-test\.example\/node \(offline\)/);
  assert.equal(text.match(NOTE)[1], 'no node answered, as above');
});

test('tx= with no recording at all (NO SIGNAL) adds no claim that a recording is showing', async (t) => {
  const { doc } = await yard(t, { snapshot: 'meta', snapStatus: 404 });
  assert.match(doc.getElementById('msg').textContent, /NO SIGNAL/);
  assert.doesNotMatch(doc.getElementById('v-src').textContent, /tx= link|showing a recording/);
});

test('the recording without tx= shows no such note', async (t) => {
  const { doc } = await yard(t, { snapshot: 'meta', tx: null });
  assert.equal(doc.getElementById('s-tip').textContent, '№3');
  assert.doesNotMatch(doc.getElementById('v-src').textContent, /tx= link/);
});

test('the Mints lens names the outside linked block it counts, as the Txs tile does', async (t) => {
  const tip = HEIGHT + 7000, floor = tip - 6000 + 1;
  const { doc } = await yard(t, { tip, lens: 'mints', mints: true });
  assert.equal(doc.getElementById('mints').hidden, false);
  const strip = doc.getElementById('mints-body').textContent;
  assert.match(strip, new RegExp(`counting the loaded blocks №${floor.toLocaleString('en-US')}–№${tip.toLocaleString('en-US')} \\+ №13,513:`));
  assert.match(strip, /ed-1 ×2/);
});

test('the Mints lens without an outside block names only the loaded range', async (t) => {
  const tip = HEIGHT + 7000, floor = tip - 6000 + 1;
  const { doc } = await yard(t, { tip, lens: 'mints', mints: true, tx: null });
  const strip = doc.getElementById('mints-body').textContent;
  assert.match(strip, new RegExp(`counting the loaded blocks №${floor.toLocaleString('en-US')}–№${tip.toLocaleString('en-US')}:`));
  assert.match(strip, /ed-1 ×1/);
});
