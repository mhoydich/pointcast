import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { pathToFileURL } from 'node:url';
import { CATALOG_HEAD, catalogText, writeLlmsFiles } from '../src/lib/llms-build.mjs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('llms.txt short guide stays concise, absolute and wired at build time', () => {
  const short = read('src/data/llms-short.txt');
  const catalogSource = read('public/llms.txt');

  // An assistant reads /llms.txt whole; public/llms.txt had grown to 210 KB before the split.
  assert.ok(short.split('\n').length <= 100, 'keep src/data/llms-short.txt under 100 lines; new pages go in public/llms.txt');
  assert.ok(short.length <= 12_000, 'keep src/data/llms-short.txt under 12,000 characters');

  for (const url of [
    'https://pointcast.xyz/llms-catalog.txt',
    'https://pointcast.xyz/api/mcp-v2',
    'https://pointcast.xyz/agent-kit.md',
    'https://pointcast.xyz/manifesto/',
  ]) {
    assert.ok(short.includes(url), `short guide missing ${url}`);
  }

  for (const line of short.split('\n').filter((l) => l.startsWith('- '))) {
    assert.match(line, /^- \[[^\]]+\]\(https:\/\/pointcast\.xyz\/[^)]*\): \S/, line);
  }
  const allLinks = [...short.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)].map((m) => m[1]);
  assert.ok(allLinks.length >= 40, `expected at least 40 links, saw ${allLinks.length}`);
  for (const link of allLinks) {
    assert.match(link, /^https:\/\/pointcast\.xyz\//, `non-absolute link in short guide: ${link}`);
  }

  // The Loom front door pointers stay near the top of the published short guide.
  const top = short.split('\n').slice(0, 15).join('\n');
  for (const token of ['/loom/topic/', '/loom.json', '/api/loom', 'loom_read', 'loom_append', 'format=rss', 'button.js']) {
    assert.ok(top.includes(token), `short guide top missing ${token}`);
  }

  // public/llms.txt notes where it is published, and the build splits it cleanly.
  assert.match(catalogSource.split('\n').slice(0, 6).join('\n'), /llms-catalog\.txt/);
  const builtCatalog = catalogText(catalogSource);
  assert.ok(builtCatalog.startsWith(CATALOG_HEAD));
  assert.ok(builtCatalog.length > short.length);

  const tmp = mkdtempSync(join(tmpdir(), 'pc-llms-'));
  try {
    writeLlmsFiles(pathToFileURL(`${tmp}/`));
    assert.equal(readFileSync(join(tmp, 'llms.txt'), 'utf8'), short);
    assert.equal(readFileSync(join(tmp, 'llms-catalog.txt'), 'utf8'), builtCatalog);
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }

  // Astro build wires the integration, and studio search reads the full catalog.
  assert.match(read('astro.config.mjs'), /\bllmsFiles\(\)/);
  assert.match(read('src/lib/studio.mjs'), /catalog: 'https:\/\/pointcast\.xyz\/llms-catalog\.txt'/);
});
