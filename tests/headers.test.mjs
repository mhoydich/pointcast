// public/_headers: Cloudflare reads the first 100 rules and ignores the rest without a word. On December 22, 2026 the file
// had 111, and the last eleven did nothing: one was a page's security policy.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const rules = [];
for (const line of readFileSync(new URL('../public/_headers', import.meta.url), 'utf8').split('\n')) {
  if (!line.trim() || line.startsWith('#')) continue;
  if (/^\S/.test(line)) rules.push([line.trim(), []]); else rules.at(-1)[1].push(line.trim());
}
/** What Cloudflare sends for a file: every matching rule in order, "! Name" takes a header off, a repeat is added on. */
function sent(path, header) {
  let values = [];
  for (const [rule, lines] of rules.slice(0, 100)) {
    if (!new RegExp(`^${rule.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*')}$`).test(path)) continue;
    for (const line of lines.filter((l) => l.startsWith('!'))) if (line.slice(1).trim().toLowerCase() === header) values = [];
    for (const line of lines) { const [, name, value] = line.match(/^([^!:]+):\s*(.*)$/) ?? []; if (name?.toLowerCase() === header) values.push(value); }
  }
  return values.join(', ');
}
const cache = (path) => sent(path, 'cache-control');

test('Cloudflare reads every rule', () => {
  assert.ok(rules.length <= 100, `${rules.length} rules. Cloudflare ignores everything after the 100th. Join some with a *.`);
  for (const [rule] of rules) assert.ok((rule.match(/\*/g) ?? []).length <= 1, `${rule}: one * at most`);
  assert.match(sent('/ai-grand-prix/', 'content-security-policy'), /default-src 'self'/);
  assert.equal(new Set(rules.map(([rule]) => rule)).size, rules.length, 'one rule for each address');
});

test('a page is never kept, and every other file is kept and checked', () => {
  for (const page of ['/', '/pray/', '/b/0771/', '/nouns-money/gallery/']) assert.equal(cache(page), 'no-store, max-age=0', page);
  for (const file of ['/pray/eighty-four/media/cover.webp', '/four-seasons/card.jpg', '/street/street.svg', '/street/street.css', '/chain/yard/app.js', '/mood/x.json']) assert.equal(cache(file), 'no-cache', file);
  for (const file of ['/_astro/x.css', '/images/og/x.png', '/images/og-home-v3.png', '/images/og-drum.svg']) assert.equal(cache(file), 'public, max-age=31536000, immutable', file);
  assert.equal(sent('/', 'link').split('rel=').length, 4, 'the front door keeps its three links');
});
