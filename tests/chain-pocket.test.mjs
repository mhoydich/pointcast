import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import test from 'node:test';
import { pocketEditions } from '../src/lib/chain-pocket.mjs';

const base = '/chain/posters/';
const read = url => readFileSync('public' + url);
const index = JSON.parse(read(base + 'editions.json'));
const editions = pocketEditions();

test('the pocket follows the gallery index, manifest order and recorded stamps', () => {
  assert.deepEqual(editions.map(e => e.id), index.editions.map(e => e.id));
  for (const [i, edition] of editions.entries()) {
    const source = index.editions[i];
    assert.equal(edition.title, source.title);
    assert.ok(Number.isInteger(edition.palette) && edition.palette >= 0 && edition.palette < 7);
    if (edition.id === 'sunny-side') assert.equal(edition.palette, 0);
    if (edition.id === 'pocket-prayers') assert.equal(edition.palette, 6);
    assert.equal(edition.href, base + '?edition=' + source.id + '#proof');
    assert.equal(edition.manifest, base + source.manifest);
    assert.equal(edition.receipt, base + source.receipt);
    const raw = read(edition.manifest);
    const receipt = JSON.parse(read(edition.receipt));
    assert.equal(edition.sha256, createHash('sha256').update(raw).digest('hex'));
    assert.equal(edition.sha256, receipt.file.sha256);
    assert.equal(edition.tx, receipt.stamp.tx);
    assert.equal(edition.block, receipt.stamp.height);
    assert.equal(edition.items.length, source.count);
    assert.deepEqual(edition.items.map(p => p.id), JSON.parse(raw).items.map(p => p.id));
  }
});

test('every preview is in the poster wall and every linked PNG matches its manifest', () => {
  const wall = read(base + 'index.html').toString();
  for (const edition of editions) {
    const { items } = JSON.parse(read(edition.manifest));
    for (const [i, print] of edition.items.entries()) {
      const original = new URL(items[i].path, 'https://pointcast.xyz' + edition.manifest);
      assert.equal(print.art, original.pathname);
      assert.equal(print.sha256, items[i].sha256);
      assert.equal(createHash('sha256').update(read(print.art)).digest('hex'), print.sha256);
      assert.match(print.alt, /\S/);
      assert.ok(print.thumb.startsWith(base));
      assert.ok(wall.includes('src="' + print.thumb.slice(base.length) + '"'), print.thumb);
      assert.equal(read(print.thumb).toString('ascii', 8, 12), 'WEBP');
    }
  }
});

test('unsafe paths, changed manifests and unrelated stamps stop the build', t => {
  const root = mkdtempSync(join(tmpdir(), 'chain-pocket-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const first = index.editions[0];
  const write = (name, bytes) => {
    mkdirSync(dirname(join(root, name)), { recursive: true });
    writeFileSync(join(root, name), bytes);
  };
  const use = edition => write('editions.json', JSON.stringify({ schema: index.schema, editions: [edition] }));
  for (const manifest of ['../manifest.json', '/manifest.json', 'https://example.org/a.json', '%2e%2e/a.json']) {
    use({ ...first, manifest });
    assert.throws(() => pocketEditions(root), /Unsafe JSON path/);
  }
  use(first);
  const raw = read(base + first.manifest);
  write(first.manifest, raw + ' ');
  assert.throws(() => pocketEditions(root), /Manifest digest mismatch/);
  write(first.manifest, raw);
  const receipt = JSON.parse(read(base + first.receipt));
  receipt.stamp.height++;
  write(first.receipt, JSON.stringify(receipt));
  assert.throws(() => pocketEditions(root), /Receipt mismatch/);
});
