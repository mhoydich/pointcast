import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { verifiedReleaseCatalog } from '../src/lib/verified-releases.mjs';

const read = (path) => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const rows = JSON.parse(read('src/data/new-today.json'));
const sample = rows.find((row) => row.evidence);

test('verified releases share the home ledger but omit older unverified lines', () => {
  const catalog = verifiedReleaseCatalog(rows);
  assert.equal(catalog.timeZone, 'America/Los_Angeles');
  assert.ok(catalog.items.length >= 4);
  assert.ok(catalog.items.every((item, i, all) => i === 0 || all[i - 1].date >= item.date));
  for (const item of catalog.items) {
    assert.equal(new URL(item.url).origin, 'https://pointcast.xyz');
    assert.ok(item.summary.length > 0);
    assert.match(item.evidence, /^https:\/\/github\.com\/mhoydich\/pointcast\//);
  }
  assert.ok(!catalog.items.some((item) => item.title === 'Baby Bonfire'));
});

test('untrusted proof is absent and verified rows reject malformed days, links or duplicates', () => {
  assert.deepEqual(verifiedReleaseCatalog([{ ...sample, evidence: 'https://example.org' }]).items, []);
  assert.throws(() => verifiedReleaseCatalog([{ ...sample, date: '2026-02-30' }]), /Invalid/);
  assert.throws(() => verifiedReleaseCatalog([{ ...sample, link: '//other.example' }]), /Invalid/);
  assert.throws(() => verifiedReleaseCatalog([sample, { ...sample, link: sample.link.replace(/\/$/, '') }]), /Duplicate/);
});

test('HTML and JSON share stable discovery links and the same build-time source', () => {
  const page = read('src/pages/changes/index.astro');
  const api = read('src/pages/changes.json.ts');
  for (const source of [page, api]) {
    assert.match(source, /import rows from ['"].*new-today\.json/);
    assert.match(source, /verifiedReleaseCatalog\(rows\)/);
    assert.doesNotMatch(source, /\bfetch\(/);
  }
  assert.match(page, /<time datetime=\{item\.date\}/);
  assert.match(page, /type: 'application\/json', href: '\/changes\.json'/);
  assert.match(api, /export const prerender = true/);
  assert.match(read('src/pages/latest/index.astro'), /href="\/changes\/"[^>]*>Verified releases/);
});
