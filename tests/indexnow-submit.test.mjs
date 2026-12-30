import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { changed, entries, payload } from '../scripts/indexnow-submit.mjs';

const map = (...rows) => `<?xml version="1.0"?><urlset>${rows.map(([loc, date]) => `<url><loc>${loc}</loc>${date ? `<lastmod>${date}</lastmod>` : ''}</url>`).join('')}</urlset>`;

test('a sitemap and a sitemap index are read the same way', () => {
  assert.deepEqual(
    entries(map(['https://pointcast.xyz/b/0787/', '2026-12-29'], ['https://pointcast.xyz/a/?x=1&amp;y=2'])),
    [['https://pointcast.xyz/b/0787/', '2026-12-29'], ['https://pointcast.xyz/a/?x=1&y=2', '']],
  );
  assert.deepEqual(
    entries('<sitemapindex><sitemap><loc> https://pointcast.xyz/sitemap-0.xml </loc></sitemap></sitemapindex>'),
    [['https://pointcast.xyz/sitemap-0.xml', '']],
  );
});

test('only new addresses and new dates are sent', () => {
  const before = { 'https://pointcast.xyz/a/': '', 'https://pointcast.xyz/b/0001/': '2026-12-01', 'https://pointcast.xyz/gone/': '' };
  const after = { 'https://pointcast.xyz/a/': '', 'https://pointcast.xyz/b/0001/': '2026-12-30', 'https://pointcast.xyz/new/': '' };
  assert.deepEqual(changed(before, after), ['https://pointcast.xyz/b/0001/', 'https://pointcast.xyz/new/']);
  assert.deepEqual(changed(after, after), []);
});

test('the key is the public file at the top of the site', () => {
  const { host, key, keyLocation, urlList } = payload(['https://pointcast.xyz/new/']);
  assert.equal(host, 'pointcast.xyz');
  assert.equal(readFileSync(new URL(`../public/${key}.txt`, import.meta.url), 'utf8').trim(), key);
  assert.equal(keyLocation, `https://pointcast.xyz/${key}.txt`);
  assert.deepEqual(urlList, ['https://pointcast.xyz/new/']);
});

test('dry-run prints only pointcast.xyz addresses and sends nothing', () => {
  const script = fileURLToPath(new URL('../scripts/indexnow-submit.mjs', import.meta.url));
  const out = execFileSync(process.execPath, [
    script,
    '--dry-run',
    'https://pointcast.xyz/b/0787/',
    'https://example.com/off-host/',
  ], { encoding: 'utf8' });
  assert.equal(out.trim(), 'https://pointcast.xyz/b/0787/');
});

test('a deploy keeps the sitemaps first and sends the difference last, and neither step can fail it', () => {
  const steps = readFileSync(new URL('../.github/workflows/cloudflare-pages.yml', import.meta.url), 'utf8').split(/\n {6}- name: /);
  const at = (text) => steps.findIndex((step) => step.includes(text));
  assert.ok(at('--save') > 0 && at('--save') < at('pages deploy dist') && at('--since') > at('Smoke test'));
  for (const step of [steps[at('--save')], steps[at('--since')]]) assert.match(step, /continue-on-error: true/);
});

test('the open /api/indexnow relay and its unused key file are removed', () => {
  assert.equal(existsSync(new URL('../functions/api/indexnow.ts', import.meta.url)), false);
  assert.equal(existsSync(new URL('../public/7cfcd69005fbce08d7e35e7e37bbbde3.txt', import.meta.url)), false);
});
