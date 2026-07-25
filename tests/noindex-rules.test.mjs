import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

import {
  computeSupersededRoutes,
  isNoindexRoute,
  matchesStaticNoindexRule,
  normalizeRoute,
} from '../src/lib/noindex-rules.mjs';

test('normalizeRoute strips trailing slashes but keeps the root', () => {
  assert.equal(normalizeRoute('/'), '/');
  assert.equal(normalizeRoute('/drum/'), '/drum');
  assert.equal(normalizeRoute('/drum'), '/drum');
});

test('only strictly intermediate versions are superseded', () => {
  const superseded = computeSupersededRoutes(['/drum', '/drum-v2', '/drum-v3', '/drum-v4']);
  assert.ok(superseded.has('/drum-v2'), 'v2 is superseded by v4');
  assert.ok(superseded.has('/drum-v3'), 'v3 is superseded by v4');
  assert.ok(!superseded.has('/drum-v4'), 'the highest version is kept');
  assert.ok(!superseded.has('/drum'), 'the unversioned base is always kept');
});

test('a lone versioned page is never superseded', () => {
  const superseded = computeSupersededRoutes(['/solitaire-v2']);
  assert.equal(superseded.size, 0);
});

test('version families do not bleed into each other', () => {
  const superseded = computeSupersededRoutes(['/drum-v2', '/drum-v9', '/drum-runner-v1', '/drum-runner-v2']);
  assert.ok(superseded.has('/drum-v2'));
  assert.ok(superseded.has('/drum-runner-v1'));
  assert.ok(!superseded.has('/drum-runner-v2'), 'highest in its own family');
  assert.ok(!superseded.has('/drum-v9'));
});

test('admin, receipts, and dated pages match the static rules', () => {
  assert.ok(matchesStaticNoindexRule('/admin'));
  assert.ok(matchesStaticNoindexRule('/admin/deploy'));
  assert.ok(matchesStaticNoindexRule('/ues/completion-receipt'));
  assert.ok(matchesStaticNoindexRule('/sprint-3-receipt'));
  assert.ok(matchesStaticNoindexRule('/sprint-overnight-2026-05-10'));
  assert.ok(matchesStaticNoindexRule('/pointcast-shrine-20260723'));

  assert.ok(!matchesStaticNoindexRule('/'));
  assert.ok(!matchesStaticNoindexRule('/almanac/el-segundo'));
  assert.ok(!matchesStaticNoindexRule('/el-segundo'));
});

test('/admin is not matched by a page that merely starts with the letters', () => {
  assert.ok(!matchesStaticNoindexRule('/administrative-notes'));
});

test('isNoindexRoute combines both rule sets', () => {
  const superseded = computeSupersededRoutes(['/drum-v2', '/drum-v3']);
  assert.ok(isNoindexRoute('/drum-v2', superseded));
  assert.ok(isNoindexRoute('/drum-v2/', superseded), 'trailing slash is normalised');
  assert.ok(isNoindexRoute('/admin/deploy', superseded));
  assert.ok(!isNoindexRoute('/drum-v3', superseded));
  assert.ok(!isNoindexRoute('/almanac/el-segundo/sunset', superseded));
});

test('the real page tree keeps every canonical route indexable', () => {
  const pagesDir = fileURLToPath(new URL('../src/pages', import.meta.url));

  const collect = (dir, prefix = '') => {
    const routes = [];
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      if (entry.isDirectory()) {
        routes.push(...collect(path.join(dir, entry.name), `${prefix}/${entry.name}`));
      } else if (entry.name.endsWith('.astro')) {
        const base = entry.name.replace(/\.astro$/, '');
        routes.push(base === 'index' ? prefix || '/' : `${prefix}/${base}`);
      }
    }
    return routes;
  };

  const routes = collect(pagesDir);
  const superseded = computeSupersededRoutes(routes);

  // The surfaces this work exists to rank must never be excluded.
  for (const keep of ['/', '/almanac', '/el-segundo', '/agent-readiness', '/agent-native-publishing']) {
    assert.ok(!isNoindexRoute(keep, superseded), `${keep} must stay indexable`);
  }

  // Sanity: the rule should be doing something, but not swallowing the site.
  const excluded = routes.filter((r) => isNoindexRoute(r, superseded));
  assert.ok(excluded.length > 0, 'expected some superseded versions to be found');
  assert.ok(
    excluded.length < routes.length * 0.15,
    `excluded ${excluded.length} of ${routes.length} routes — that is too aggressive`,
  );
});
