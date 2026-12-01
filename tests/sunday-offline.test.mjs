import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createHash } from 'node:crypto';
import { JSDOM } from 'jsdom';

const root = new URL('../public/sunday/', import.meta.url).pathname;
const source = readFileSync(path.join(root, 'sw.js'), 'utf8');
const manifest = JSON.parse(readFileSync(path.join(root, 'asset-manifest.json'), 'utf8'));
const origin = 'https://pointcast.xyz';

function worker(code = source, { store = new Map(), failAsset = null, edition = 'current', online = true } = {}) {
  const handlers = {}, fetched = [], replies = [];
  const state = { skipped: 0, claimed: 0, opened: 0 };
  const key = input => new URL(typeof input === 'string' ? input : input.url, origin).href;
  const cache = name => {
    if (!store.has(name)) store.set(name, new Map());
    const entries = store.get(name);
    return {
      async addAll(urls) {
        const staged = [];
        for (const url of urls) {
          fetched.push(key(url));
          if (!online || new URL(key(url)).pathname === failAsset) throw new Error('Asset fetch failed');
          staged.push([key(url), new Response(edition + ' ' + new URL(key(url)).pathname)]);
        }
        // Cache.addAll commits atomically; one failed asset leaves no partial set.
        for (const [url, response] of staged) entries.set(url, response);
      },
      async match(input) { return entries.get(key(input))?.clone(); },
    };
  };
  const context = vm.createContext({
    URL, Request, Response,
    self: { location: new URL(origin + '/sunday/sw.js'), addEventListener: (type, listener) => { handlers[type] = listener; }, skipWaiting: async () => { state.skipped++; }, clients: { claim: async () => { state.claimed++; } } },
    caches: { open: async name => { state.opened++; return cache(name); }, keys: async () => [...store.keys()], delete: async name => store.delete(name) },
    fetch: async request => { fetched.push(key(request)); if (!online) throw new Error('Offline'); return new Response('network ' + key(request)); },
  });
  vm.runInContext(code, context);
  const name = vm.runInContext('CACHE', context), assets = Array.from(vm.runInContext('ASSETS', context));
  async function lifecycle(type) {
    let promise;
    handlers[type]({ waitUntil: value => { promise = value; } });
    assert.ok(promise, type + ' must hold the lifecycle open');
    return promise;
  }
  async function route(url, method = 'GET') {
    let promise = null;
    handlers.fetch({ request: new Request(new URL(url, origin), { method }), respondWith: value => { promise = value; } });
    return promise ? (await promise).text() : null;
  }
  async function message(data, withPort = true) {
    let promise;
    const before = replies.length;
    handlers.message({ data, ports: withPort ? [{ postMessage: value => replies.push(JSON.parse(JSON.stringify(value))) }] : [], waitUntil: value => { promise = value; } });
    await promise;
    return replies.slice(before);
  }
  return { name, assets, state, store, fetched, lifecycle, route, message };
}

test('offline manifest closes over every local page asset and module import', () => {
  const w = worker();
  assert.deepEqual(w.assets, manifest.files);
  assert.equal(new Set(w.assets).size, w.assets.length);
  for (const asset of w.assets) {
    assert.ok(asset.startsWith('/sunday/'));
    assert.ok(!asset.includes('..') && !asset.includes('?'));
    const file = path.join(root, asset.slice('/sunday/'.length), asset.endsWith('/') ? 'index.html' : '');
    assert.ok(existsSync(file), 'missing cache asset ' + asset);
    const text = readFileSync(file, 'utf8');
    if (asset.endsWith('/')) {
      for (const match of text.matchAll(/<(?:script|img|link)\b[^>]*(?:src|href)="([^"]+)"[^>]*>/g)) {
        const url = new URL(match[1], origin + asset);
        if (url.origin === origin && url.pathname.startsWith('/sunday/') && !url.pathname.endsWith('sitemap.xml')) {
          assert.ok(w.assets.includes(url.pathname), asset + ' depends on uncached ' + url.pathname);
        }
      }
    }
    if (/\.m?js$/.test(asset)) {
      for (const match of text.matchAll(/\bfrom\s+['"](\.[^'"]+)['"]/g)) {
        assert.ok(w.assets.includes(new URL(match[1], origin + asset).pathname), 'uncached module import ' + match[1]);
      }
    }
  }
  for (const slug of ['window', 'seam', 'cup', 'clock']) assert.ok(w.assets.includes('/sunday/' + slug + '/'));
  assert.ok(!w.assets.includes('/sunday/sw.js'));
});

test('worker and manifest revision matches deterministic generated file contents', () => {
  const files = (directory, prefix = '') => readdirSync(directory, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name)).flatMap(entry => {
    if (['sw.js', 'asset-manifest.json'].includes(entry.name)) return [];
    return entry.isDirectory() ? files(path.join(directory, entry.name), prefix + entry.name + '/') : [prefix + entry.name];
  });
  const hash = createHash('sha256');
  for (const name of files(root)) { hash.update(name); hash.update(readFileSync(path.join(root, name))); }
  assert.equal(manifest.revision, hash.digest('hex').slice(0, 16), 'rerun the generator after any published asset changes');
  assert.equal(worker().name, 'rainy-sunday-' + manifest.revision);
});

test('install precaches the entire exhibition before skipping waiting', async () => {
  const w = worker();
  await w.lifecycle('install');
  assert.equal(w.state.skipped, 1);
  assert.equal(w.store.get(w.name).size, w.assets.length);
  assert.equal(w.fetched.length, w.assets.length);
});

test('failed install cannot replace an intact earlier Sunday cache', async () => {
  const prior = worker(source.replace(/const CACHE='[^']+';/, "const CACHE='rainy-sunday-previous';"), { edition: 'previous' });
  await prior.lifecycle('install');
  const next = worker(source, { store: prior.store, failAsset: '/sunday/engine.mjs' });
  await assert.rejects(next.lifecycle('install'), /Asset fetch failed/);
  assert.equal(next.state.skipped, 0);
  assert.equal(next.store.get(prior.name).size, prior.assets.length);
  assert.equal(next.store.get(next.name).size, 0);
});

test('activation deletes only older Sunday caches and claims after a complete install', async () => {
  const store = new Map([['other-site-v1', new Map()], ['rainy-sunday-old', new Map()], ['pmm-2026-10-22a', new Map()]]);
  const w = worker(source, { store });
  await w.lifecycle('install'); await w.lifecycle('activate');
  assert.deepEqual([...store.keys()].sort(), ['other-site-v1', 'pmm-2026-10-22a', w.name].sort());
  assert.equal(w.state.claimed, 1);
  assert.equal(store.get(w.name).size, w.assets.length);
});

test('cache-first playback ignores query variation and never intercepts other routes, origins or methods', async () => {
  const w = worker(); await w.lifecycle('install'); w.fetched.length = 0;
  assert.equal(await w.route('/sunday/window/?edition=1'), 'current /sunday/window/');
  assert.equal(await w.route('/sunday/engine.mjs?v=1'), 'current /sunday/engine.mjs');
  assert.equal(w.fetched.length, 0);
  for (const url of ['/api/auth/session', '/sunday.json', '/sunday-other/', '/tone-bloom/', '/sunday/unknown.mjs', '/sunday/sw.js', 'https://other.invalid/sunday/engine.mjs']) {
    assert.equal(await w.route(url), null, url);
  }
  assert.equal(await w.route('/sunday/engine.mjs', 'POST'), null);
  assert.equal(await w.route('/sunday/engine.mjs', 'HEAD'), null);
  assert.equal(w.fetched.length, 0);
});

test('a missing known asset goes to the network; a failed network is not falsely satisfied', async () => {
  const w = worker();
  assert.match(await w.route('/sunday/engine.mjs'), /^network /);
  assert.deepEqual(w.fetched, [origin + '/sunday/engine.mjs']);
  const offline = worker(source, { online: false });
  await assert.rejects(offline.route('/sunday/engine.mjs'), /Offline/);
});

test('cache verification repairs eviction only from the fixed asset list and confirms completeness', async () => {
  const w = worker(); await w.lifecycle('install');
  w.store.delete(w.name); w.fetched.length = 0;
  const response = await w.message({ type: 'VERIFY_SUNDAY_CACHE', url: 'https://attacker.invalid/never-fetch' });
  assert.deepEqual(response, [{ ok: true, revision: manifest.revision }]);
  assert.equal(w.store.get(w.name).size, w.assets.length);
  assert.deepEqual(w.fetched, w.assets.map(asset => origin + asset));
  w.fetched.length = 0;
  assert.deepEqual(await w.message({ type: 'VERIFY_SUNDAY_CACHE' }), [{ ok: true, revision: manifest.revision }]);
  assert.equal(w.fetched.length, 0, 'intact cache does not redownload');
});

test('failed cache repair reports failure and unrelated messages perform no work', async () => {
  const w = worker(source, { failAsset: '/sunday/cup/' });
  assert.deepEqual(await w.message({ type: 'VERIFY_SUNDAY_CACHE' }), [{ ok: false }]);
  assert.equal(w.store.get(w.name).size, 0);
  w.fetched.length = 0;
  const opened = w.state.opened;
  for (const data of [null, {}, { type: 'DELETE_ALL_CACHES' }, { type: 'FETCH', url: '/api/auth/session' }]) assert.deepEqual(await w.message(data), []);
  assert.deepEqual(await w.message({ type: 'VERIFY_SUNDAY_CACHE' }, false), []);
  assert.equal(w.fetched.length, 0);
  assert.equal(w.state.opened, opened);
});

function offlineUI(t) {
  const dom = new JSDOM('<button data-offline>Keep this Sunday offline</button><span data-offline-status role="status">Not saved.</span>');
  const timers = new Map(); let id = 0, replyPort = null, requested = null;
  class Channel {
    constructor() {
      this.port1 = { onmessage: null, closed: false, close() { this.closed = true; } };
      this.port2 = { reply: data => { if (!this.port1.closed) this.port1.onmessage?.({ data }); } };
    }
  }
  const active = { state: 'activated', postMessage(data, ports) { requested = data; replyPort = ports[0]; } };
  const runtime = readFileSync(path.join(root, 'runtime.mjs'), 'utf8').replace(/^import .*;\n/gm, '');
  vm.runInNewContext(runtime, {
    document: dom.window.document, window: dom.window,
    navigator: { serviceWorker: { register: async (url, options) => { assert.equal(url, '/sunday/sw.js'); assert.equal(options.scope, '/sunday/'); return { active }; } } },
    MessageChannel: Channel,
    setTimeout: (fn, ms) => { const next = ++id; timers.set(next, { fn, ms }); return next; },
    clearTimeout: timer => timers.delete(timer),
  });
  t.after(() => dom.window.close());
  return {
    button: dom.window.document.querySelector('button'), status: dom.window.document.querySelector('[role="status"]'),
    flush: () => new Promise(resolve => setImmediate(resolve)),
    requested: () => requested,
    reply: data => replyPort.reply(data),
    timeout: () => { for (const timer of timers.values()) timer.fn(); },
  };
}

test('offline UI claims success only after the worker verifies actual cached assets', async t => {
  const ui = offlineUI(t); ui.button.click(); await ui.flush();
  assert.equal(ui.button.disabled, true);
  assert.match(ui.status.textContent, /Saving/);
  assert.equal(ui.requested().type, 'VERIFY_SUNDAY_CACHE');
  ui.reply({ ok: true }); await ui.flush();
  assert.match(ui.status.textContent, /^Saved\./);
  assert.equal(ui.button.disabled, false);
});

test('missing cache and missing acknowledgment never produce a false offline-ready message', async t => {
  for (const action of ['failure', 'timeout']) {
    const ui = offlineUI(t); ui.button.click(); await ui.flush();
    if (action === 'failure') ui.reply({ ok: false }); else ui.timeout();
    await ui.flush();
    assert.match(ui.status.textContent, /unavailable/);
    assert.doesNotMatch(ui.status.textContent, /^Saved\./);
    assert.equal(ui.button.disabled, false);
  }
});
