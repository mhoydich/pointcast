import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { build } from 'esbuild';
import { staticPublicPages, wantsIndexing } from '../src/lib/static-public-pages.mjs';

const page = (extra = '', path = '/x/') => `<!doctype html><head><title>A page</title><meta name="description" content="A page that says what it is in a sentence."><link rel="canonical" href="https://pointcast.xyz${path}">${extra}</head>`;

test('a page is listed only when it asks to be', () => {
  assert.equal(wantsIndexing(page(), '/x/'), true);
  assert.equal(wantsIndexing(page().replace('rel="canonical"', 'rel=canonical'), '/x/'), true);
  assert.equal(wantsIndexing(page('', '/x'), '/x/'), true);
  assert.equal(wantsIndexing(page('', '/y/'), '/x/'), false, 'names another page');
  assert.equal(wantsIndexing(page('<meta name="robots" content="noindex, follow">'), '/x/'), false, 'noindex');
  assert.equal(wantsIndexing(page('<meta http-equiv="refresh" content="0;url=/y/">'), '/x/'), false, 'a redirect');
  assert.equal(wantsIndexing(page().replace(/<link[^>]+>/, ''), '/x/'), false, 'names nothing');
  assert.equal(wantsIndexing(page().replace(/<meta name="description"[^>]+>/, ''), '/x/'), false, 'no description');
});

test('the static pages people are sent to are found, and the private ones are not', () => {
  const found = new Set(staticPublicPages(new URL('../public', import.meta.url).pathname));
  for (const path of ['/which-door/', '/whip-round/', '/people/']) assert.ok(found.has(`https://pointcast.xyz${path}`), path);
  for (const url of found) assert.doesNotMatch(url, /\/(?:admin|me|messages)\//, url);
  assert.equal(new Set([...found].map((u) => u.toLowerCase())).size, found.size);
});

test('the discovery sitemap adds them after its own lines, once each', () => {
  const source = readFileSync(new URL('../src/pages/sitemap-discovery.xml.ts', import.meta.url), 'utf8');
  assert.match(source, /staticPublicPages\(\)\.filter\(\(loc\) => !listed\.has\(loc\)\)/);
  for (const path of ['2027', 'saturday', 'radius', 'yc', 'pray/gong', 'pray/breath']) assert.ok(source.includes(`'https://pointcast.xyz/${path}/'`), path);
});

// The first version read process.cwd(). It passed here and listed nothing on the live site, because the production
// bundle swaps `process` for a browser stand-in whose cwd() is '/'. This runs it the way the real build does.
test('it still finds the pages inside the production bundle, where process.cwd() is a stand-in', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'static-pages-')), out = join(dir, 'bundle.mjs');
  try {
    await build({
      stdin: { contents: "globalThis.process = { cwd: () => '/', env: {} }; const { staticPublicPages } = await import('./src/lib/static-public-pages.mjs'); export const pages = staticPublicPages();", resolveDir: new URL('..', import.meta.url).pathname, loader: 'js' },
      bundle: true, format: 'esm', platform: 'node', outfile: out, logLevel: 'silent',
      define: { __PC_PUBLIC_DIR__: JSON.stringify(new URL('../public', import.meta.url).pathname) },
    });
    const real = globalThis.process;
    let pages;
    try { ({ pages } = await import(out)); } finally { globalThis.process = real; }
    assert.ok(pages.length > 300, `found ${pages.length}`);
    assert.ok(pages.includes('https://pointcast.xyz/which-door/'));
  } finally { rmSync(dir, { recursive: true, force: true }); }
});
