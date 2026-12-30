import assert from 'node:assert/strict';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { tmpdir } from 'node:os';
import test from 'node:test';
import { JSDOM } from 'jsdom';
import { normalizeGeneratedSeo, countSvgTitles } from '../src/lib/seo-build.mjs';
import { MUST_BE_ZERO, blocking, scan } from '../scripts/seo-scan.mjs';

const dist = new URL('../dist', import.meta.url);
const allowlist = JSON.parse(readFileSync(new URL('../docs/seo/onpage-allowlist.json', import.meta.url), 'utf8')).exceptions;

function htmlFiles(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const file = join(directory, entry.name);
    return entry.isDirectory() ? htmlFiles(file) : entry.name.endsWith('.html') ? [file] : [];
  });
}

function copyFixture(count = 50) {
  const source = new URL('../dist', import.meta.url);
  const temp = mkdtempSync(join(tmpdir(), 'pointcast-seo-'));
  const files = htmlFiles(source.pathname);
  const required = ['index.html', 'timeline/index.html', 'town/index.html', '25/2029/index.html']
    .map((relative) => join(source.pathname, relative));
  const selected = [...new Set([...required.filter(existsSync), ...files])].slice(0, count);
  for (const file of selected) {
    const target = join(temp, file.slice(source.pathname.length + 1));
    mkdirSync(dirname(target), { recursive: true });
    cpSync(file, target, { recursive: true });
  }
  return temp;
}

test('rendered HTML meets PointCast on-page SEO invariants', (t) => {
  if (!existsSync(dist)) {
    const reason = 'dist/ is absent. Run npm run build:bare && npm test to exercise the rendered-site audit.';
    console.warn(`[seo-test] SKIPPED: ${reason}`);
    t.diagnostic(reason);
    return;
  }
  const result = scan();
  const unexpected = Object.entries(result.defects).flatMap(([kind, examples]) =>
    examples.filter(({ path }) => !allowlist?.[kind]?.includes(path)).map(({ path, detail }) => `${kind}: ${path}${detail ? ` (${detail})` : ''}`),
  );
  assert.deepEqual(unexpected, [], `On-page SEO defects remain:\n${unexpected.slice(0, 50).join('\n')}`);
});

test('site-verification files are crawlable assets, not authored HTML pages', () => {
  const fixture = mkdtempSync(join(tmpdir(), 'pointcast-seo-verification-'));
  try {
    writeFileSync(join(fixture, 'googlef8cd34fe0ae765d9.html'), 'google-site-verification: googlef8cd34fe0ae765d9.html\n');
    const result = scan({ distDir: fixture, publicDir: fixture, functionsDir: fixture });
    assert.deepEqual(result.pages, []);
    assert.deepEqual(result.defects, {});
  } finally {
    rmSync(fixture, { recursive: true, force: true });
  }
});

test('normalizer is idempotent and preserves inline SVG titles', (t) => {
  if (!existsSync(dist)) { t.diagnostic('Skipped: dist/ is absent; run npm run build:bare first.'); return; }
  const fixture = copyFixture();
  try {
    const beforeSvg = htmlFiles(fixture).reduce((total, file) => total + countSvgTitles(readFileSync(file, 'utf8')), 0);
    normalizeGeneratedSeo(fixture, { info() {} });
    const afterFirst = new Map(htmlFiles(fixture).map((file) => [file.slice(fixture.length), readFileSync(file, 'utf8')]));
    const afterSvg = [...afterFirst.values()].reduce((total, html) => total + countSvgTitles(html), 0);
    normalizeGeneratedSeo(fixture, { info() {} });
    const afterSecond = new Map(htmlFiles(fixture).map((file) => [file.slice(fixture.length), readFileSync(file, 'utf8')]));
    assert.ok(beforeSvg > 0, 'fixture did not include any inline SVG <title> labels');
    assert.equal(afterSvg, beforeSvg, 'inline SVG <title> labels changed during normalization');
    assert.deepEqual(afterSecond, afterFirst, 'normalizing the same 50 pages twice changed bytes');
  } finally {
    rmSync(fixture, { recursive: true, force: true });
  }
});

test('identity H1 hooks survive the rendered SEO pass', (t) => {
  if (!existsSync(dist)) { t.diagnostic('Skipped: dist/ is absent; run npm run build:bare first.'); return; }
  const me = new JSDOM(readFileSync(new URL('../dist/me/index.html', import.meta.url), 'utf8'));
  const profile = new JSDOM(readFileSync(new URL('../dist/profile/index.html', import.meta.url), 'utf8'));
  assert.ok(me.window.document.querySelector('[data-me-name]'));
  assert.ok(profile.window.document.querySelector('#identity-name'));
});

const page = ({ title = 'A page', canonical, extra = '' }) => `<!doctype html><html lang="en"><head><title>${title}</title>`
  + '<meta name="description" content="Long enough to count as a real description of what is on this page.">'
  + `<link rel="canonical" href="${canonical}"><meta property="og:image" content="https://example.com/card.png">${extra}`
  + '<script type="application/ld+json">{"@type":"WebPage"}</script></head><body><h1>A page</h1></body></html>';

test('--check stops on mistakes, and leaves matters of taste to the report', () => {
  const fixture = mkdtempSync(join(tmpdir(), 'pointcast-seo-check-'));
  const write = (file, html) => { mkdirSync(dirname(join(fixture, file)), { recursive: true }); writeFileSync(join(fixture, file), html); };
  try {
    write('good/index.html', page({ canonical: 'https://pointcast.xyz/good/' }));
    write('elsewhere/index.html', page({ canonical: 'https://pointcast.xyz/other/' }));
    write('hidden/index.html', page({ canonical: 'https://pointcast.xyz/hidden/', extra: '<meta name="robots" content="noindex">' }));
    write('no-heading/index.html', page({ canonical: 'https://pointcast.xyz/no-heading/' }).replace('<h1>A page</h1>', ''));
    write('sitemap-0.xml', ['good/', 'hidden/', 'never-built/'].map((path) => `<url><loc>https://pointcast.xyz/${path}</loc></url>`).join(''));
    const result = scan({ distDir: fixture, publicDir: fixture, functionsDir: fixture });
    const found = blocking(result).map(({ kind, path, detail }) => `${kind}: ${detail || path}`).sort();
    assert.deepEqual(found, [
      'canonical: not self: https://pointcast.xyz/other/',
      'noindex page appears in sitemap: /hidden/',
      'sitemap: page is not in the build: https://pointcast.xyz/never-built/',
    ]);
    assert.ok(result.defects['h1: count is not one'], 'a missing heading is still reported');
    assert.ok(!MUST_BE_ZERO.includes('h1: count is not one'));
    assert.deepEqual(blocking(result, { 'canonical: not self': ['/elsewhere/'] }).map(({ kind }) => kind).sort(), [
      'noindex page appears in sitemap', 'sitemap: page is not in the build',
    ], 'an accepted exception does not stop the build');
  } finally {
    rmSync(fixture, { recursive: true, force: true });
  }
});

test('forwarding redirect stubs do not trigger blocking canonical errors', () => {
  const fixture = mkdtempSync(join(tmpdir(), 'pointcast-seo-redirect-'));
  const write = (file, html) => { mkdirSync(dirname(join(fixture, file)), { recursive: true }); writeFileSync(join(fixture, file), html); };
  try {
    write('tv/hermosa/index.html', '<!doctype html><html lang="en"><head><title>Hermosa TV</title><meta http-equiv="refresh" content="0; url=/tv/#hermosa"></head><body><h1>Hermosa TV</h1></body></html>');
    write('random/index.html', '<!doctype html><html lang="en"><head><title>Random</title><meta http-equiv="refresh" content="0; url=/b/0001"><link rel="canonical" href="https://pointcast.xyz/random/"></head><body><h1>Random</h1></body></html>');
    const result = scan({ distDir: fixture, publicDir: fixture, functionsDir: fixture });
    assert.deepEqual(blocking(result), []);
  } finally {
    rmSync(fixture, { recursive: true, force: true });
  }
});
