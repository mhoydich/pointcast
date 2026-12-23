#!/usr/bin/env node
// Packs folders of small pictures into a few files, so they take a few places in the Pages upload instead of hundreds.
//
//   node scripts/pack-folder.mjs            write every pack in src/lib/packs.mjs
//   node scripts/pack-folder.mjs SET        write one
//   node scripts/pack-folder.mjs --check    change nothing; exit 1 if a pack and its originals differ
//
// Originals: media/{folder}. Packs: public/_pack/{set}/NN.bin. How to add one: docs/PACKS.md.
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PACKS, packable, redirectRule, shardOf, shardPath, writeShard } from '../src/lib/packs.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const LARGEST = 20 * 1024 * 1024; // Cloudflare refuses a file over 25 MiB

export function originals(set, root = ROOT) {
  const dir = path.join(root, 'media', PACKS[set].from), out = [];
  const walk = (at, prefix) => {
    for (const entry of readdirSync(at, { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : 1))) {
      if (entry.isDirectory()) walk(path.join(at, entry.name), `${prefix}${entry.name}/`);
      else out.push({ name: prefix + entry.name, file: path.join(at, entry.name) });
    }
  };
  walk(dir, '');
  return out;
}

export function buildPack(set, root = ROOT) {
  const { shards } = PACKS[set], piles = Array.from({ length: shards }, () => []);
  for (const { name, file } of originals(set, root)) {
    if (!packable(name)) throw new Error(`${set}: ${name} can't be packed. Use a plain name and a picture type from src/lib/packs.mjs.`);
    const bytes = readFileSync(file);
    piles[shardOf(name, shards)].push({ name, bytes, tag: createHash('sha256').update(bytes).digest('hex').slice(0, 16) });
  }
  return piles.map((pile, i) => {
    const bytes = writeShard(pile);
    if (bytes.length > LARGEST) throw new Error(`${set}: ${shardPath(set, i)} would be ${bytes.length} bytes. Raise "shards".`);
    return { file: path.join(root, 'public', shardPath(set, i)), bytes, count: pile.length };
  });
}

function main(args) {
  const check = args.includes('--check'), only = args.find((a) => !a.startsWith('--'));
  if (only && !Object.hasOwn(PACKS, only)) throw new Error(`No pack called ${only} in src/lib/packs.mjs.`);
  let wrong = 0;
  for (const set of only ? [only] : Object.keys(PACKS)) {
    const built = buildPack(set), files = built.reduce((n, s) => n + s.count, 0);
    if (check) {
      const bad = built.filter((s) => !existsSync(s.file) || Buffer.compare(readFileSync(s.file), Buffer.from(s.bytes)) !== 0);
      wrong += bad.length;
      console.log(`${set}: ${files} pictures in ${built.length} files, ${bad.length ? `${bad.length} out of date. Run node scripts/pack-folder.mjs ${set}` : 'up to date'}`);
      continue;
    }
    const dir = path.dirname(built[0].file);
    rmSync(dir, { recursive: true, force: true });
    mkdirSync(dir, { recursive: true });
    for (const s of built) writeFileSync(s.file, s.bytes);
    console.log(`${set}: ${files} pictures in ${built.length} files, the largest ${Math.round(Math.max(...built.map((s) => s.bytes.length)) / 1024)} KB`);
    console.log(`  public/_redirects needs: ${redirectRule(set)}`);
  }
  if (wrong) process.exitCode = 1;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main(process.argv.slice(2));
