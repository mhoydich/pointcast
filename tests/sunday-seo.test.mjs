import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, cpSync, mkdirSync, mkdtempSync, rmSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { JSDOM } from 'jsdom';
import { normalizeGeneratedSeo } from '../src/lib/seo-build.mjs';

const root = new URL('../public/sunday/', import.meta.url).pathname;
const pages = ['', 'window/', 'seam/', 'cup/', 'clock/', 'catalog/', 'studies/', 'research/', 'workbench/'];

test('production SEO normalization preserves Sunday artwork, controls, JSON and crawlability', () => {
  const fixture = mkdtempSync(path.join(tmpdir(), 'sunday-seo-proof-'));
  try {
    assert.ok(existsSync(path.join(root, 'poster.png')), 'the published OG image must exist before release');
    mkdirSync(path.join(fixture, 'sunday'), { recursive: true });
    cpSync(path.join(root, 'poster.png'), path.join(fixture, 'sunday/poster.png'));
    const before = new Map();
    for (const page of pages) {
      const target = path.join(fixture, 'sunday', page, 'index.html');
      mkdirSync(path.dirname(target), { recursive: true });
      cpSync(path.join(root, page, 'index.html'), target);
      before.set(page, readFileSync(target, 'utf8'));
    }
    normalizeGeneratedSeo(fixture, { info() {} });
    const normalized = new Map();
    for (const page of pages) {
      const file = path.join(fixture, 'sunday', page, 'index.html');
      const html = readFileSync(file, 'utf8'); normalized.set(page, html);
      const original = new JSDOM(before.get(page)), result = new JSDOM(html);
      try {
        const doc = result.window.document;
        assert.equal(doc.body.innerHTML, original.window.document.body.innerHTML, page + ' visible content changed');
        assert.equal(doc.documentElement.lang, 'en');
        assert.equal(doc.querySelectorAll('h1').length, 1);
        assert.equal(doc.querySelectorAll('link[rel="canonical"]').length, 1);
        assert.equal(doc.querySelector('link[rel="canonical"]').href, 'https://pointcast.xyz/sunday/' + page);
        assert.equal(doc.querySelector('meta[property="og:image"]').content, 'https://pointcast.xyz/sunday/poster.png');
        const description = doc.querySelector('meta[name="description"]').content;
        assert.ok(description.length >= 50 && description.length <= 160, page + ' description length');
        assert.ok(doc.querySelector('link[rel="alternate"][type="application/json"]'));
        assert.ok(doc.querySelector('link[rel="sitemap"]'));
        assert.ok(!doc.querySelector('meta[name="robots"]')?.content.includes('noindex'));
        assert.equal(doc.querySelectorAll('script[data-pointcast-tezos-session-bridge]').length, 0);
        const structured = [...doc.querySelectorAll('script[type="application/ld+json"]')].map(script => JSON.parse(script.textContent));
        assert.equal(structured.length, 1);
        assert.ok(structured[0]['@graph'].some(entry => entry.url === 'https://pointcast.xyz/sunday/' + page));
        const surface = doc.querySelector('.instrument-surface');
        if (surface) {
          const inks = new Set(surface.outerHTML.match(/#[0-9a-f]{6}/gi));
          const definition = JSON.parse(readFileSync(path.join(root, 'definitions', page.slice(0, -1) + '.json'), 'utf8'));
          assert.deepEqual([...inks].sort(), [...definition.palette].sort(), page + ' changed authored colors');
          assert.equal(surface.getAttribute('tabindex'), '0');
          assert.ok(surface.getAttribute('aria-label'));
          for (const id of surface.getAttribute('aria-describedby').split(/\s+/)) assert.ok(doc.getElementById(id), page + ' missing instructions ' + id);
          assert.ok(doc.querySelector('[data-stop]'));
          assert.ok(doc.querySelector('[data-status][role="status"]'));
        }
      } finally { original.window.close(); result.window.close(); }
    }
    normalizeGeneratedSeo(fixture, { info() {} });
    for (const page of pages) assert.equal(readFileSync(path.join(fixture, 'sunday', page, 'index.html'), 'utf8'), normalized.get(page), page + ' second metadata normalization changed bytes');
  } finally { rmSync(fixture, { recursive: true, force: true }); }
});
