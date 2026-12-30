import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { spanishFront } from '../scripts/es-presents/hi.mjs';

const PUBLIC = new URL('../public/', import.meta.url);
const read = (rel) => readFileSync(new URL(rel, PUBLIC), 'utf8');

test('public/es/hi/index.html matches scripts/es-presents/hi.mjs output and links Spanish presents', () => {
  const en = read('hi/index.html');
  const es = read('es/hi/index.html');
  const expected = spanishFront(en, (path) => existsSync(new URL(`es${path}index.html`, PUBLIC)));
  assert.equal(es, expected, 'run node scripts/es-presents/hi.mjs after editing /hi/ or adding a Spanish page');

  assert.match(es, /^<!doctype html>\n<html lang="es">/);
  assert.ok(es.includes('<link rel="canonical" href="https://pointcast.xyz/es/hi/">'));
  assert.ok(es.includes('<link rel="alternate" hreflang="en" href="https://pointcast.xyz/hi/">'));
  assert.ok(es.includes('<link rel="alternate" hreflang="es" href="https://pointcast.xyz/es/hi/">'));
  assert.ok(es.includes('<link rel="alternate" hreflang="x-default" href="https://pointcast.xyz/hi/">'));
  assert.ok(en.includes('<link rel="alternate" hreflang="es" href="https://pointcast.xyz/es/hi/">'));

  const esLinks = new Set([...es.matchAll(/href="(\/es\/[^"#]+\/)"/g)].map((m) => m[1]));
  assert.ok(esLinks.size > 200, `expected >200 unique /es/ links, got ${esLinks.size}`);
  for (const path of esLinks) {
    assert.ok(existsSync(new URL(`${path.slice(1)}index.html`, PUBLIC)), `linked page exists: ${path}`);
  }
});

test('public/_redirects forwards /es and /es/ to /es/hi/', () => {
  const redirects = read('_redirects');
  assert.match(redirects, /^\/es\s+\/es\/hi\/\s+302$/m);
  assert.match(redirects, /^\/es\/\s+\/es\/hi\/\s+302$/m);
});
