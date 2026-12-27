#!/usr/bin/env node
// The last step before an upload: fewer files, same site.
//
//   node scripts/pack-dist.mjs dist                       pack a finished build, in place
//   node scripts/pack-dist.mjs --live https://pointcast.xyz   after the deploy, fetch two files from every pack
//
// Cloudflare Pages takes at most 20,000 files in one deployment. This does three things to the build:
//
//   1. A stylesheet that only one page uses moves into that page. Same bytes, one request less.
//   2. The little pages people send each other (/hi/) carry their own stylesheet and script instead of loading them.
//   3. The sets in src/lib/packs.mjs move into /_pack, a few files each. Every address keeps working.
//
// Each set is checked before its files are removed: if anything is odd, that set stays as it was, with a warning. A build
// that was never packed works too, so a failure here must not stop a deploy. How to add a set: docs/PACKS.md.
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PACKS, PICTURES, packable, readShard, redirectRule, shardOf, shardPath, typeOf, writeShard } from '../src/lib/packs.mjs';

const LARGEST = 20 * 1024 * 1024; // Cloudflare refuses a file over 25 MiB
const DYNAMIC_RULES = 100; // and more than 100 rules with a * or a :placeholder
const sha = (bytes) => createHash('sha256').update(bytes).digest('hex');
const warn = (text) => console.log(process.env.GITHUB_ACTIONS ? `::warning title=Packs::${text}` : `warning: ${text}`);

function filesUnder(dir, deep = true, prefix = '', out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : 1))) {
    if (entry.isDirectory()) { if (deep) filesUnder(path.join(dir, entry.name), deep, `${prefix}${entry.name}/`, out); }
    else out.push(prefix + entry.name);
  }
  return out;
}

const rulesIn = (text) => text.split('\n').map((line) => line.trim()).filter((line) => line && !line.startsWith('#')).map((line) => line.split(/\s+/));

/** Folders whose pages carry a Content-Security-Policy in _headers. */
function guardedFolders(dist) {
  const file = path.join(dist, '_headers'), out = [];
  let at = '';
  for (const line of fs.existsSync(file) ? fs.readFileSync(file, 'utf8').split('\n') : []) {
    if (/^\S/.test(line)) at = line.trim().replace(/\*.*$/, '');
    else if (/content-security-policy/i.test(line)) out.push(at);
  }
  return out;
}

// ---- 1. stylesheets that belong to one page -------------------------------------------------------------------------

const TEXT = /\.(html|js|mjs|css|json|xml|txt|md|svg|webmanifest)$/i;

export function inlineOnePageStyles(dist) {
  const folder = path.join(dist, '_astro');
  const sheets = new Map(filesUnder(folder, false).filter((n) => n.endsWith('.css')).map((name) => [name, { count: 0, where: '' }]));
  if (!sheets.size) return { moved: 0, kept: 0 };
  for (const name of filesUnder(dist)) {
    if (!TEXT.test(name)) continue;
    const text = fs.readFileSync(path.join(dist, name), 'utf8');
    if (!text.includes('.css')) continue;
    for (const [found] of text.matchAll(/[A-Za-z0-9_@.%[\]~$+-]+\.css/g)) {
      let sheet = sheets.get(found);
      if (!sheet && found.includes('%')) { try { sheet = sheets.get(decodeURIComponent(found)); } catch { /* not a file name */ } }
      if (sheet) { sheet.count += 1; sheet.where = name; }
    }
  }
  const guarded = guardedFolders(dist), byPage = new Map();
  for (const [name, { count, where }] of sheets) {
    if (count === 1 && where.endsWith('.html')) byPage.set(where, [...(byPage.get(where) ?? []), name]);
  }
  let moved = 0;
  for (const [page, names] of byPage) {
    if (guarded.some((prefix) => `/${page}`.startsWith(prefix))) continue;
    const file = path.join(dist, page);
    let html = fs.readFileSync(file, 'utf8');
    if (/http-equiv\s*=\s*["']?content-security-policy/i.test(html)) continue;
    const done = [];
    for (const name of names) {
      const css = fs.readFileSync(path.join(folder, name), 'utf8').replace(/^\uFEFF/, '').replace(/^@charset [^;]+;/, '').trim();
      const local = [...css.matchAll(/url\(\s*(["']?)([^"')]*)\1\s*\)/g)].some(([, , to]) => !/^(?:\/|data:|https?:|#)/i.test(to));
      if (local || /<\/style|<!--|@import/i.test(css)) continue;
      const tag = [...html.matchAll(/<link\b[^>]*>/gi)].find(([t]) => t.includes(name) || t.includes(encodeURI(name)));
      if (!tag || !/\brel\s*=\s*["']?stylesheet["'\s>]/i.test(tag[0]) || /\b(?:media|disabled|title|onload|integrity)\b/i.test(tag[0].replace(/href\s*=\s*("[^"]*"|'[^']*'|\S+)/i, ''))) continue;
      // Link preview robots read only the start of a page, so a long style must not push the preview tags down.
      if (css.length > 6000 && /<meta\b[^>]*(?:og:|twitter:)/i.test(html.slice(tag.index))) continue;
      html = `${html.slice(0, tag.index)}<style>${css}</style>${html.slice(tag.index + tag[0].length)}`;
      done.push(name);
    }
    if (!done.length) continue;
    fs.writeFileSync(file, html);
    for (const name of done) fs.rmSync(path.join(folder, name));
    moved += done.length;
  }
  return { moved, kept: sheets.size - moved };
}

// ---- 2. the little pages people send each other ----------------------------------------------------------------------

const PRESENT = /<script src="\/(?:hi|es)\/gift\.js"><\/script>/;
const FOLDS = /<link rel="stylesheet" href="\/([a-z]+(?:\/[a-z0-9-]+)*\.css)">|<script src="\/([a-z]+(?:\/[a-z0-9-]+)*\.js)"><\/script>/g;

/** Why a stylesheet or a script has to stay a file of its own, or '' when it can move into a page. */
export function staysAFile(name, text) {
  if (name.endsWith('.css')) return /url\(\s*["']?(?!["'\/#\s]|data:|https?:)/i.test(text) || /<\/style|<!--|@import/i.test(text) ? 'it reads files beside it' : '';
  // A script that asks for its own address, or starts a worker from it, needs one.
  if (/\bcurrentScript\b|\bserviceWorker\b|\bimportScripts\b|\bimport\.meta\b/.test(text) || text.includes(name.split('/').pop())) return 'it uses its own address';
  if (/\bimport\(\s*["'`](?!\/|https?:)/.test(text) || /\b(?:Worker|addModule)\(\s*["'`](?!\/|https?:|data:|blob:)/.test(text)) return 'it loads files beside it';
  return /<\/script|<!--/i.test(text) ? 'it would end the tag around it' : '';
}

/**
 * Each present is a few pages: the one you make it on and the one that arrives, in English and in Spanish. All of them share
 * one stylesheet, each language shares one script, and nothing outside the present loads them (tests/packs.test.mjs checks
 * that). So they move into the pages, and whoever opens a present waits for two files less.
 */
export function foldPresents(dist) {
  const guarded = guardedFolders(dist), texts = new Map(), users = new Map(), keep = new Set();
  const read = (name) => fs.readFileSync(path.join(dist, name), 'utf8');
  const rooms = fs.readdirSync(dist, { withFileTypes: true }).filter((d) => d.isDirectory() && /^[a-z]+$/.test(d.name)).map((d) => d.name)
    .filter((room) => fs.existsSync(path.join(dist, room, 'index.html')) && PRESENT.test(read(`${room}/index.html`)));
  for (const room of rooms) for (const at of [`${room}/`, `es/${room}/`]) {
    for (const name of filesUnder(path.join(dist, at))) if (/\.(?:html|js|css|json)$/.test(name)) texts.set(at + name, { room, text: read(at + name) });
  }
  for (const [where, { room, text }] of texts) {
    const page = where.endsWith('.html') && !/http-equiv\s*=\s*["']?content-security-policy/i.test(text) && !guarded.some((prefix) => `/${where}`.startsWith(prefix));
    const rest = page ? text.replace(FOLDS, (tag, css, js) => { const name = css ?? js; users.set(name, new Set([...(users.get(name) ?? []), where])); return ''; }) : text;
    // A file that anything names in another way stays: a worker, a list, a page with rules of its own, another present.
    for (const [, folder = room, name] of rest.matchAll(/(?:\b([a-z]+)\/)?([a-z0-9-]+\.(?:css|js))\b/g)) keep.add(`${folder}/${name}`).add(`es/${folder}/${name}`);
  }
  const folded = new Map();
  for (const [name, by] of users) {
    const own = texts.get(name);
    if (!own || keep.has(name) || by.size > 6 || [...by].some((page) => texts.get(page).room !== own.room)) continue;
    const text = own.text.replace(/^\uFEFF/, '').trim();
    if (!staysAFile(name, text)) folded.set(name, name.endsWith('.css') ? `<style>${text.replace(/^@charset [^;]+;/, '')}</style>` : `<script>${text}</script>`);
  }
  const pages = new Set([...folded.keys()].flatMap((name) => [...users.get(name)]));
  for (const page of pages) fs.writeFileSync(path.join(dist, page), texts.get(page).text.replace(FOLDS, (tag, css, js) => folded.get(css ?? js) ?? tag));
  for (const name of folded.keys()) fs.rmSync(path.join(dist, name));
  return { moved: folded.size, pages: pages.size };
}

// ---- 3. packs -------------------------------------------------------------------------------------------------------

/** Packs one set in place. Returns what it did, or { skipped } and leaves the files alone. */
export function packOne(dist, set, rules) {
  const { from, only, shards } = PACKS[set], dir = path.join(dist, from);
  const all = filesUnder(dir, !only), names = only ? all.filter((n) => n.endsWith(`.${only}`)) : all;
  if (!names.length) return { skipped: 'nothing there' };
  // A picture set's redirect catches everything under its folder, so every file there has to be a picture.
  const odd = names.find((n) => !packable(n) || (!only && !(n.split('.').pop().toLowerCase() in PICTURES)));
  if (odd) return { skipped: `${from}${odd} can't be packed` };
  if (!only) {
    const caught = rules.find(([rule]) => (rule.endsWith('*') ? from.startsWith(rule.slice(0, -1)) || rule.startsWith(from) : rule.startsWith(from)));
    if (caught) return { skipped: `_redirects already sends ${caught[0]} somewhere` };
    if (rules.filter(([rule]) => /[*:]/.test(rule)).length >= DYNAMIC_RULES) return { skipped: `_redirects is full (${DYNAMIC_RULES} rules with a *)` };
  }
  const piles = Array.from({ length: shards }, () => []);
  for (const name of names) {
    const bytes = fs.readFileSync(path.join(dir, name));
    piles[shardOf(name, shards)].push({ name, bytes, tag: sha(bytes).slice(0, 16) });
  }
  const packed = piles.map((pile) => writeShard(pile));
  const big = packed.findIndex((bytes) => bytes.length > LARGEST);
  if (big >= 0) return { skipped: `${shardPath(set, big)} would be over 20 MB. Raise "shards" in src/lib/packs.mjs` };
  for (const [i, pile] of piles.entries()) for (const { name, bytes } of pile) {
    const back = readShard(packed[i], name);
    if (!back || Buffer.compare(Buffer.from(back.bytes), bytes) !== 0 || back.type !== typeOf(name)) return { skipped: `${name} didn't come back the same` };
  }
  const version = sha(packed.map(sha).join()).slice(0, 10);
  for (const [i, bytes] of packed.entries()) {
    const file = path.join(dist, shardPath(set, i));
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, bytes);
  }
  if (!only) {
    const rule = redirectRule(set, version);
    fs.appendFileSync(path.join(dist, '_redirects'), `\n${rule}\n`);
    rules.push(rule.split(' '));
    fs.rmSync(dir, { recursive: true });
  } else for (const name of names) fs.rmSync(path.join(dir, name));
  const flat = piles.flat().sort((a, b) => (a.name < b.name ? -1 : 1));
  const samples = [flat[0], flat[flat.length - 1]].map(({ name, tag }) => ({ url: from + name, tag, type: typeOf(name) }));
  return { files: names.length, shards, version, samples };
}

export function packDist(dist) {
  const styles = inlineOnePageStyles(dist);
  console.log(`stylesheets: ${styles.moved} moved into the one page that uses them, ${styles.kept} left as files`);
  let presents = { moved: 0, pages: 0 };
  try { presents = foldPresents(dist); } catch (error) { warn(`the little pages left as they were: ${error.message}.`); }
  console.log(`little pages: ${presents.moved} stylesheets and scripts moved into the ${presents.pages} pages that use them`);
  const file = path.join(dist, '_redirects');
  const rules = rulesIn(fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : ''), index = {};
  let before = 0, after = 0;
  for (const set of Object.keys(PACKS)) {
    let result;
    try { result = packOne(dist, set, rules); } catch (error) { result = { skipped: error.message }; }
    if (result.skipped) { warn(`${set} left as it was: ${result.skipped}.`); continue; }
    before += result.files; after += result.shards; index[set] = result;
    console.log(`${set}: ${result.files} files in ${result.shards}`);
  }
  if (after) fs.writeFileSync(path.join(dist, '_pack/index.json'), JSON.stringify(index));
  console.log(`${styles.moved + presents.moved + before - after} fewer files in the upload`);
  return { styles, presents, index };
}

// ---- after the deploy -----------------------------------------------------------------------------------------------

/** Fetches two files from every pack at their own addresses and compares them with what was packed. */
export async function checkLive(origin, index, { get = fetch, tries = 6, wait = 5000 } = {}) {
  const bad = [];
  for (const { samples } of Object.values(index)) for (const { url, tag, type } of samples) {
    let seen = '';
    for (let i = 0; i < tries && seen !== 'ok'; i += 1) {
      if (i) await new Promise((r) => setTimeout(r, wait));
      try {
        const res = await get(origin + url), bytes = Buffer.from(await res.arrayBuffer());
        const kind = (res.headers.get('content-type') ?? '').split(';')[0];
        seen = !res.ok ? `answered ${res.status}` : sha(bytes).slice(0, 16) !== tag ? 'is not the file that was packed' : kind !== type ? `came as ${kind}` : 'ok';
      } catch (error) { seen = `failed: ${error.message}`; }
    }
    if (seen !== 'ok') bad.push(`${url} ${seen}`);
  }
  return bad;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [first = 'dist', second] = process.argv.slice(2);
  if (first === '--live') {
    const list = path.resolve('dist/_pack/index.json');
    if (!fs.existsSync(list)) console.log('This build has no packs.');
    else {
      const index = JSON.parse(fs.readFileSync(list, 'utf8')), bad = await checkLive(second, index);
      for (const line of bad) console.log(process.env.GITHUB_ACTIONS ? `::error title=Packed file::${line}` : line);
      if (bad.length) process.exitCode = 1;
      else console.log(`${Object.keys(index).length} packs answer at their old addresses on ${second}`);
    }
  } else {
    if (!fs.existsSync(first)) throw new Error(`${first} does not exist. Build first.`);
    packDist(first);
  }
}
