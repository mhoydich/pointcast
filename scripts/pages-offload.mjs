#!/usr/bin/env node
// Keeps frozen archives out of the main Cloudflare Pages upload.
//
// Pages refuses a deployment of more than 20,000 files on the current plan.
// The folders listed in scripts/pages-offload.json are large sets of files
// that rarely change. They stay in this repo, which remains their source, so
// the build, the tests and local dev are unchanged. At deploy time they go to
// a second Pages project (the archive), and the main site redirects to it:
//
//   stage   moves the listed folders out of dist/ into an archive folder,
//           copies in the folders listed under "extra", writes the archive's
//           manifest and headers, and adds one redirect per folder to
//           dist/_redirects, so the old URL on pointcast.xyz answers 302.
//   status  says whether the live archive already holds exactly these files
//           ("current") or has to be published ("stale").
//   verify  checks that the live archive serves every file with the right
//           size and content type, and one file per folder byte for byte.
//           The main site is deployed only after this passes.
//
// Usage:
//   node scripts/pages-offload.mjs stage [dist] <archive folder>
//   node scripts/pages-offload.mjs status <archive folder>
//   node scripts/pages-offload.mjs verify <archive folder>

import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
export const CONFIG_PATH = path.join(HERE, 'pages-offload.json');
export const MANIFEST = 'archive-manifest.json';
const MAX_FILE_BYTES = 25 * 1024 * 1024; // Pages limit for one file
const MAX_FILES = 20000; // Pages limit for one deployment

// Types the archive must report. A file with another extension only needs a 200.
const TYPES = {
  webp: 'image/webp', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg',
  gif: 'image/gif', svg: 'image/svg+xml', avif: 'image/avif',
  mp4: 'video/mp4', webm: 'video/webm', mp3: 'audio/mpeg', wav: 'audio/wav',
  json: 'application/json', pdf: 'application/pdf',
};
// These may be compressed in transit, so their reported length is not compared.
const COMPRESSIBLE = new Set(['svg', 'json', 'txt', 'css', 'js', 'html', 'xml']);

const ARCHIVE_HEADERS = `# Written by scripts/pages-offload.mjs. Files keep their names when they change,
# so they are cached for a day and revalidated, not marked immutable.
/*
  Cache-Control: public, max-age=86400, stale-while-revalidate=604800
  Access-Control-Allow-Origin: *
  X-Content-Type-Options: nosniff

/${MANIFEST}
  ! Cache-Control
  Cache-Control: no-store

/
  ! Cache-Control
  Cache-Control: public, max-age=300
`;

const ARCHIVE_INDEX = `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>PointCast archive</title>
<body style="font:16px/1.5 system-ui,sans-serif;max-width:36rem;margin:15vh auto;padding:0 1rem">
<h1>PointCast archive</h1>
<p>Static files for <a href="https://pointcast.xyz/">pointcast.xyz</a>. There is nothing to browse here.</p>
</body>
</html>
`;

// With a 404 page of its own, Pages answers 404 for a file it does not hold.
// Without one it would answer 200 with the index page, for any path.
const ARCHIVE_404 = `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Not in the PointCast archive</title>
<body style="font:16px/1.5 system-ui,sans-serif;max-width:36rem;margin:15vh auto;padding:0 1rem">
<h1>Not in the archive</h1>
<p>This file is not part of the PointCast archive. Try <a href="https://pointcast.xyz/">pointcast.xyz</a>.</p>
</body>
</html>
`;

export function loadConfig(file = CONFIG_PATH) {
  return validateConfig(JSON.parse(fs.readFileSync(file, 'utf8')));
}

const isPrefix = (value) => typeof value === 'string' && /^\/[A-Za-z0-9._-]+\/[A-Za-z0-9._/-]+\/$/.test(value) && !value.includes('..') && !value.includes('//');

export function validateConfig(config) {
  const { host, project, branch, prefixes, extra = [] } = config;
  if (typeof host !== 'string' || !/^https:\/\/[a-z0-9.-]+$/.test(host)) {
    throw new Error('pages-offload.json: "host" must be an https origin with no path and no trailing slash, like https://name.pages.dev.');
  }
  if (!/^[a-z0-9][a-z0-9-]{0,57}$/.test(project ?? '')) throw new Error('pages-offload.json: "project" must be the name of the archive Pages project.');
  if (project === 'pointcast') throw new Error('pages-offload.json: "project" must not be the main site\'s project.');
  if (!/^[A-Za-z0-9._/-]+$/.test(branch ?? '')) throw new Error('pages-offload.json: "branch" must name the branch the archive is deployed to.');
  if (!Array.isArray(prefixes) || !Array.isArray(extra)) throw new Error('pages-offload.json: "prefixes" and "extra" must be lists.');
  for (const prefix of prefixes) {
    // At least two segments, so a typo can never offload a whole top-level folder.
    if (!isPrefix(prefix)) throw new Error(`pages-offload.json: prefix "${prefix}" must look like /folder/subfolder/ (leading and trailing slash, at least two levels).`);
  }
  for (const entry of extra) {
    if (typeof entry?.from !== 'string' || !/^[A-Za-z0-9._-]+(\/[A-Za-z0-9._-]+)*$/.test(entry.from) || entry.from.includes('..')) {
      throw new Error(`pages-offload.json: extra "from" must be a folder in the repo, like media/reel/v (got "${entry?.from}").`);
    }
    if (entry.from === 'dist' || entry.from.startsWith('dist/') || entry.from === 'public' || entry.from.startsWith('public/')) {
      throw new Error(`pages-offload.json: extra "from" is for folders outside the build. List "${entry.from}" under "prefixes" instead.`);
    }
    if (!isPrefix(entry.to)) throw new Error(`pages-offload.json: extra "to" must look like /folder/subfolder/ (got "${entry.to}").`);
  }
  const all = [...prefixes, ...extra.map((entry) => entry.to)];
  if (new Set(all).size !== all.length) throw new Error('pages-offload.json: a folder is listed twice.');
  for (const a of all) {
    for (const b of all) {
      if (a !== b && a.startsWith(b)) throw new Error(`pages-offload.json: "${a}" is inside "${b}". List only the outer one.`);
    }
  }
  return { ...config, extra };
}

export function redirectLine(config, prefix) {
  return `${prefix}*  ${config.host}${prefix}:splat  302`;
}

function walk(dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (entry.isFile()) out.push(full);
  }
  return out.sort();
}

const toDir = (root, prefix) => path.join(root, ...prefix.split('/').filter(Boolean));
const urlPathOf = (root, file) => '/' + path.relative(root, file).split(path.sep).map(encodeURIComponent).join('/');
const sha256 = (buffer) => crypto.createHash('sha256').update(buffer).digest('hex');

function moveFile(from, to) {
  fs.mkdirSync(path.dirname(to), { recursive: true });
  try {
    fs.renameSync(from, to);
  } catch (error) {
    if (error.code !== 'EXDEV') throw error;
    fs.copyFileSync(from, to);
    fs.rmSync(from);
  }
}

function removeEmptyDirs(dir, stopAt) {
  let current = dir;
  while (current.startsWith(stopAt + path.sep) && current !== stopAt) {
    if (!fs.existsSync(current) || fs.readdirSync(current).length > 0) return;
    fs.rmdirSync(current);
    current = path.dirname(current);
  }
}

const MARKER = '# Archived folders. Written by scripts/pages-offload.mjs from scripts/pages-offload.json.';

// One rule per folder, after everything else: Pages wants static redirects
// before dynamic ones. Rules from an earlier run are replaced, not repeated.
export function writeRedirects(dist, config) {
  const redirectsFile = path.join(dist, '_redirects');
  const existing = fs.existsSync(redirectsFile) ? fs.readFileSync(redirectsFile, 'utf8') : '';
  const kept = existing.split('\n').filter((line) => {
    if (line.trim() === MARKER) return false;
    const source = line.trim().split(/\s+/)[0];
    return !config.prefixes.some((prefix) => source === `${prefix}*`);
  });
  while (kept.length && kept[kept.length - 1].trim() === '') kept.pop();
  if (config.prefixes.length === 0) return;
  fs.writeFileSync(redirectsFile, [...kept, '', MARKER, ...config.prefixes.map((prefix) => redirectLine(config, prefix)), ''].join('\n'));
}

export function readManifest(archive) {
  return JSON.parse(fs.readFileSync(path.join(archive, MANIFEST), 'utf8'));
}

// Moves the listed folders from dist into the archive folder and describes them.
export function stage({ dist = 'dist', archive, root = path.join(HERE, '..'), config = loadConfig(), log = console.log } = {}) {
  if (!archive) throw new Error('stage needs the archive folder to write to.');
  if (!fs.existsSync(dist)) throw new Error(`${dist} does not exist. Build first.`);
  if (fs.existsSync(archive) && fs.readdirSync(archive).length > 0) throw new Error(`${archive} is not empty. Remove it first: it has to hold this build's files only.`);
  const distRoot = path.resolve(dist);
  const archiveRoot = path.resolve(archive);
  if (archiveRoot === distRoot || archiveRoot.startsWith(distRoot + path.sep)) throw new Error('The archive folder must be outside dist.');

  // Look before moving anything, so a mistake in the list leaves dist as it was.
  const plan = [];
  for (const prefix of config.prefixes) {
    const files = walk(toDir(distRoot, prefix));
    if (files.length === 0) throw new Error(`${prefix} is listed in scripts/pages-offload.json but ${dist} holds no files there. The archive is rebuilt from this repo on every deploy, so an offloaded folder must stay in public/. Take the folder off the list if it is gone for good.`);
    plan.push({ prefix, files, move: true, base: distRoot, target: prefix });
  }
  for (const entry of config.extra) {
    const base = path.resolve(root, entry.from);
    const files = walk(base);
    if (files.length === 0) throw new Error(`${entry.from} is listed under "extra" in scripts/pages-offload.json but holds no files.`);
    if (fs.existsSync(toDir(distRoot, entry.to))) throw new Error(`${entry.to} exists in ${dist} as well as in ${entry.from}. One place only.`);
    plan.push({ prefix: entry.to, files, move: false, base, target: entry.to });
  }
  for (const step of plan) {
    for (const file of step.files) {
      const size = fs.statSync(file).size;
      if (size > MAX_FILE_BYTES) throw new Error(`${path.relative(root, file)} is ${(size / 1048576).toFixed(1)} MB. Pages serves files of up to 25 MB.`);
    }
  }
  const count = plan.reduce((sum, step) => sum + step.files.length, 0);
  if (count + 4 > MAX_FILES) throw new Error(`The archive would hold ${count} files. One Pages project takes ${MAX_FILES}; a second archive project is needed.`);

  const entries = [];
  const samples = [];
  let moved = 0;
  let copied = 0;
  for (const step of plan) {
    const from = step.move ? toDir(step.base, step.prefix) : step.base;
    for (const file of step.files) {
      const target = path.join(toDir(archiveRoot, step.target), path.relative(from, file));
      if (step.move) { moveFile(file, target); moved += 1; } else { fs.mkdirSync(path.dirname(target), { recursive: true }); fs.copyFileSync(file, target); copied += 1; }
      entries.push({ path: urlPathOf(archiveRoot, target), size: fs.statSync(target).size, sha256: sha256(fs.readFileSync(target)), folder: step.target });
    }
    if (step.move) {
      for (const file of step.files) removeEmptyDirs(path.dirname(file), distRoot);
      samples.push(urlPathOf(archiveRoot, path.join(toDir(archiveRoot, step.target), path.relative(from, step.files[0]))));
    }
    log(`offload: ${step.move ? 'moved' : 'copied'} ${step.files.length} files ${step.move ? `out of ${dist}` : `from ${path.relative(root, step.base)}`} to the archive at ${step.target}`);
  }
  entries.sort((a, b) => a.path.localeCompare(b.path));

  fs.mkdirSync(archiveRoot, { recursive: true });
  fs.writeFileSync(path.join(archiveRoot, '_headers'), ARCHIVE_HEADERS);
  fs.writeFileSync(path.join(archiveRoot, 'index.html'), ARCHIVE_INDEX);
  fs.writeFileSync(path.join(archiveRoot, '404.html'), ARCHIVE_404);
  const digest = sha256(Buffer.from(entries.map((e) => `${e.path}\t${e.size}\t${e.sha256}\n`).join('') + ARCHIVE_HEADERS + ARCHIVE_INDEX + ARCHIVE_404));
  fs.writeFileSync(path.join(archiveRoot, MANIFEST), JSON.stringify({ digest, count: entries.length, files: entries }) + '\n');

  writeRedirects(dist, config);
  log(`offload: ${entries.length} files in the archive, ${config.prefixes.length} redirects added to ${path.join(dist, '_redirects')}`);
  return { moved, copied, count: entries.length, digest, samples };
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function remoteDigest(config, digest, { fetchImpl = fetch, tries = 3, wait = 2000 } = {}) {
  let last = 'no answer';
  for (let attempt = 1; attempt <= tries; attempt += 1) {
    try {
      const res = await fetchImpl(`${config.host}/${MANIFEST}?v=${digest.slice(0, 12)}`, { redirect: 'follow' });
      if (res.status === 200) {
        try { return { digest: (await res.json()).digest || null }; } catch { return { digest: null, why: 'the manifest is not JSON' }; }
      }
      last = `HTTP ${res.status}`;
      if (res.status === 404) return { digest: null, why: last };
    } catch (error) {
      last = error?.cause?.code || error?.message || String(error);
    }
    if (attempt < tries) await sleep(wait * attempt);
  }
  return { digest: null, why: last };
}

// "current" when the live archive already holds exactly these files.
export async function status({ archive, config = loadConfig(), fetchImpl = fetch, log = console.error, tries, wait } = {}) {
  const local = readManifest(archive);
  const remote = await remoteDigest(config, local.digest, { fetchImpl, tries, wait });
  if (remote.digest === local.digest) {
    log(`offload: ${config.host} already holds these ${local.count} files`);
    return 'current';
  }
  log(`offload: ${config.host} has to be published (${remote.why || 'its files differ from this build'})`);
  return 'stale';
}

// Returns null when the live copy matches, or a short reason when it does not.
export async function checkOne(entry, config, { fetchImpl = fetch, tries = 5, wait = 2000 } = {}) {
  const ext = path.extname(entry.path).slice(1).toLowerCase();
  let last = 'no answer';
  for (let attempt = 1; attempt <= tries; attempt += 1) {
    try {
      const res = await fetchImpl(config.host + entry.path, { method: 'HEAD', headers: { 'accept-encoding': 'identity' }, redirect: 'manual' });
      if (res.status === 200) {
        const type = (res.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
        if (TYPES[ext] && type !== TYPES[ext]) return `content type ${type || 'missing'}, expected ${TYPES[ext]}`;
        const length = res.headers.get('content-length');
        if (!COMPRESSIBLE.has(ext) && !res.headers.get('content-encoding') && length !== null && Number(length) !== entry.size) {
          return `size ${length} on the archive, ${entry.size} in this build`;
        }
        return null;
      }
      last = `HTTP ${res.status}`;
    } catch (error) {
      last = error?.cause?.code || error?.message || String(error);
    }
    if (attempt < tries) await sleep(wait * attempt);
  }
  return last;
}

async function checkBytes(entry, config, { fetchImpl = fetch, tries = 5, wait = 2000 } = {}) {
  let last = 'no answer';
  for (let attempt = 1; attempt <= tries; attempt += 1) {
    try {
      const res = await fetchImpl(config.host + entry.path, { redirect: 'manual' });
      if (res.status === 200) {
        return sha256(Buffer.from(await res.arrayBuffer())) === entry.sha256 ? null : 'the archive copy differs from this build, byte for byte';
      }
      last = `HTTP ${res.status}`;
    } catch (error) {
      last = error?.cause?.code || error?.message || String(error);
    }
    if (attempt < tries) await sleep(wait * attempt);
  }
  return `could not be downloaded (${last})`;
}

function annotate(kind, title, message) {
  if (process.env.GITHUB_ACTIONS) console.log(`::${kind} title=${title}::${message.replace(/\n/g, '%0A')}`);
}

// Every file, as the live archive serves it. Throws with the list of faults.
export async function verify({ archive, config = loadConfig(), fetchImpl = fetch, log = console.log, concurrency = 12, tries, wait } = {}) {
  const local = readManifest(archive);
  const options = { fetchImpl, ...(tries ? { tries } : {}), ...(wait !== undefined ? { wait } : {}) };
  const problems = [];

  const remote = await remoteDigest(config, local.digest, options);
  if (remote.digest !== local.digest) problems.push({ path: `/${MANIFEST}`, reason: remote.why || 'the live archive is an older set of files' });

  if (problems.length === 0) {
    let next = 0;
    const worker = async () => {
      while (next < local.files.length) {
        const entry = local.files[next];
        next += 1;
        const reason = await checkOne(entry, config, options);
        if (reason) problems.push({ path: entry.path, reason });
      }
    };
    await Promise.all(Array.from({ length: Math.min(concurrency, local.files.length) }, worker));

    // One full download per folder, on top of the size and type of every file.
    const seen = new Set();
    for (const entry of local.files) {
      if (seen.has(entry.folder)) continue;
      seen.add(entry.folder);
      if (problems.some((p) => p.path === entry.path)) continue;
      const reason = await checkBytes(entry, config, options);
      if (reason) problems.push({ path: entry.path, reason });
    }
  }

  if (problems.length) {
    problems.sort((a, b) => a.path.localeCompare(b.path));
    const shown = problems.slice(0, 20).map((p) => `  ${p.path}: ${p.reason}`).join('\n');
    const more = problems.length > 20 ? `\n  and ${problems.length - 20} more` : '';
    const fix = `The main site was not deployed, so nothing on pointcast.xyz changed. Check the "${config.project}" Pages project and run the deploy again. See docs/OPERATIONS.md, section 3.`;
    annotate('error', 'Archive', `${config.host} does not serve ${problems.length} of ${local.count} archived files correctly. ${fix}`);
    throw new Error(`${config.host} does not serve ${problems.length} of ${local.count} archived files correctly:\n${shown}${more}\n${fix}`);
  }
  log(`offload: ${config.host} serves all ${local.count} archived files with the right size and type`);
  return { count: local.count };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [command, ...rest] = process.argv.slice(2);
  const output = (text) => { if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, text); };
  try {
    const config = loadConfig();
    if (command === 'stage') {
      const [dist, archive] = rest.length >= 2 ? rest : ['dist', rest[0]];
      const result = stage({ dist, archive, config });
      output(`moved=${result.moved}\ncount=${result.count}\nsamples=${result.samples.join(' ')}\nproject=${config.project}\nbranch=${config.branch}\nhost=${config.host}\n`);
    } else if (command === 'status') {
      const state = await status({ archive: rest[0], config });
      output(`state=${state}\n`);
      console.log(state);
    } else if (command === 'verify') {
      await verify({ archive: rest[0], config });
    } else {
      throw new Error('usage: pages-offload.mjs stage [dist] <archive folder> | status <archive folder> | verify <archive folder>');
    }
  } catch (error) {
    console.error(`offload: ${error.message}`);
    process.exit(1);
  }
}
