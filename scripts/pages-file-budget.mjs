#!/usr/bin/env node
// File count for the Cloudflare Pages upload.
//
// Cloudflare Pages accepts at most 20,000 files in one deployment on the
// current plan, and says so only at upload, after a green build. This script
// counts dist/ before the upload. It says how much room is left and where the
// files are, and it warns while there is still time to act.
//
// It informs and does not decide: Cloudflare enforces the limit. Over the
// limit this exits 1 so the step shows red, and the deploy workflow carries on
// to the upload, which Cloudflare refuses.
//
// Usage:
//   node scripts/pages-file-budget.mjs [dist]        count and report; exit 1 over the limit
//   node scripts/pages-file-budget.mjs --delta A B   files a change adds to public/ (git refs)
//
// The numbers live in scripts/pages-file-budget.json.

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
export const CONFIG_PATH = path.join(HERE, 'pages-file-budget.json');
const DELTA_WARN = 100;
const MEDIA = new Set(['png', 'jpg', 'jpeg', 'webp', 'gif', 'avif', 'svg', 'mp4', 'webm', 'mov', 'mp3', 'wav', 'm4a', 'ogg']);
const ADVICE = 'Ways to make room are in docs/OPERATIONS.md, section 3, "The 20,000-file limit".';

export function loadConfig(file = CONFIG_PATH) {
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

export function checkLimits({ limit, warnAt }) {
  for (const [name, value] of Object.entries({ limit, warnAt })) {
    if (!Number.isInteger(value) || value <= 0) throw new Error(`pages-file-budget.json: "${name}" must be a positive whole number.`);
  }
  if (warnAt >= limit) throw new Error('pages-file-budget.json: "warnAt" must be below "limit".');
  return { limit, warnAt };
}

// What wrangler leaves out of a Pages upload, and so out of Cloudflare's count:
// these names at the top of the folder, and these names at any depth. From
// packages/wrangler/src/pages/validate.ts at the version the deploy pins
// (4.158.0). The deploy gate's `find dist -type f` counts them, so its number
// is a few higher than this one.
const SKIPPED_AT_TOP = new Set(['_worker.js', '_redirects', '_headers', '_routes.json', 'functions', '.wrangler']);
const SKIPPED_ANYWHERE = new Set(['.DS_Store', 'node_modules', '.git']);

// Counts the files Cloudflare counts under dir, grouped by top-level folder and
// by second-level folder. Like wrangler, it follows links.
export function countFiles(dir) {
  const top = new Map();
  const second = new Map();
  const skipped = [];
  let total = 0;
  const bump = (map, key) => map.set(key, (map.get(key) || 0) + 1);
  const visit = (current, parts) => {
    for (const name of fs.readdirSync(current)) {
      if (SKIPPED_ANYWHERE.has(name) || (parts.length === 0 && SKIPPED_AT_TOP.has(name))) {
        skipped.push([...parts, name].join('/'));
        continue;
      }
      let stat;
      try { stat = fs.statSync(path.join(current, name)); } catch { continue; } // a link to nothing
      if (stat.isDirectory()) visit(path.join(current, name), [...parts, name]);
      else {
        total += 1;
        bump(top, parts.length ? `${parts[0]}/` : '(files at the top level)');
        if (parts.length >= 2) bump(second, `${parts[0]}/${parts[1]}/`);
      }
    }
  };
  visit(dir, []);
  const ranked = (map) => [...map.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  return { total, top: ranked(top), second: ranked(second), skipped: skipped.sort() };
}

// Cloudflare accepts up to and including the limit.
export function assess(total, limits) {
  const status = total > limits.limit ? 'fail' : total >= limits.warnAt ? 'warn' : 'ok';
  return { status, total, headroom: limits.limit - total };
}

const n = (value) => value.toLocaleString('en-US');

function room(result) {
  return result.headroom >= 0 ? `${n(result.headroom)} to spare` : `${n(-result.headroom)} too many`;
}

export function report(counts, limits, result, { rows = 15 } = {}) {
  const lines = [];
  lines.push(`Files in the upload: ${n(result.total)} of ${n(limits.limit)} allowed (${room(result)}).`);
  lines.push(`Deploys carry a warning from ${n(limits.warnAt)} files. Above ${n(limits.limit)}, Cloudflare refuses the upload.`);
  if (counts.skipped?.length) lines.push(`Not counted, because Cloudflare's uploader leaves them out: ${counts.skipped.join(', ')}.`);
  lines.push('');
  lines.push('Largest top-level folders:');
  for (const [name, count] of counts.top.slice(0, rows)) lines.push(`  ${String(count).padStart(6)}  ${name}`);
  lines.push('');
  lines.push('Largest second-level folders:');
  for (const [name, count] of counts.second.slice(0, rows)) lines.push(`  ${String(count).padStart(6)}  ${name}`);
  return lines.join('\n');
}

export function markdown(counts, limits, result, { rows = 15 } = {}) {
  const heading = { ok: 'room to spare', warn: 'close to the limit', fail: 'over the limit' }[result.status];
  const table = (title, list) => [`| ${title} | Files |`, '| --- | ---: |', ...list.slice(0, rows).map(([name, count]) => `| \`${name}\` | ${n(count)} |`)];
  return [
    `## Pages file count: ${heading}`,
    '',
    `**${n(result.total)}** of ${n(limits.limit)} files (${room(result)}). ${ADVICE}`,
    '',
    ...table('Top-level folder', counts.top),
    '',
    ...table('Second-level folder', counts.second),
    '',
  ].join('\n');
}

function annotate(kind, title, message) {
  if (process.env.GITHUB_ACTIONS) console.log(`::${kind} title=${title}::${message.replace(/\n/g, '%0A')}`);
}

export function runBudget({ dist = 'dist', config = loadConfig(), log = console.log } = {}) {
  if (!fs.existsSync(dist)) throw new Error(`${dist} does not exist. Build first.`);
  const limits = checkLimits(config);
  const counts = countFiles(dist);
  const result = assess(counts.total, limits);
  log(report(counts, limits, result));
  return { counts, limits, result };
}

// Files a change adds to or takes out of public/, from git alone. Every file in
// public/ is copied into dist, so each one is a file in the upload.
export function staticDelta(base, head, { cwd = path.join(HERE, '..'), exec = execFileSync } = {}) {
  // -z: names come back whole, separated by NUL. Without it git quotes and
  // escapes any name that is not plain ASCII.
  const git = (filter) => exec('git', ['diff', `--diff-filter=${filter}`, '--name-only', '--no-renames', '-z', base, head, '--', 'public'], { cwd, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 })
    .split('\0').filter(Boolean);
  const added = git('A');
  const removed = git('D');
  const folders = new Map();
  for (const file of added) {
    const key = file.split('/').slice(0, 3).join('/');
    folders.set(key, (folders.get(key) || 0) + 1);
  }
  const media = added.filter((file) => MEDIA.has(path.extname(file).slice(1).toLowerCase())).length;
  return { added: added.length, removed: removed.length, media, folders: [...folders.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 5) };
}

export function deltaMessage(delta, limits) {
  const media = delta.media ? ` Of the added files, ${n(delta.media)} ${delta.media === 1 ? 'is an image, video or audio file' : 'are images, video or audio'}.` : '';
  const where = delta.folders.length ? ` Mostly in: ${delta.folders.map(([folder, count]) => `${folder} (${count})`).join(', ')}.` : '';
  return `This change adds ${n(delta.added)} and removes ${n(delta.removed)} files in public/.${media} Every file in public/ is a file in the Cloudflare Pages upload, which is limited to ${n(limits.limit)} files.${where}`;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  try {
    if (args[0] === '--delta') {
      const [, base, head] = args;
      if (!base || !head) throw new Error('usage: pages-file-budget.mjs --delta <base ref> <head ref>');
      const limits = checkLimits(loadConfig());
      const delta = staticDelta(base, head);
      const message = deltaMessage(delta, limits);
      console.log(message);
      if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `## Pages file count\n\n${message}\n`);
      if (delta.added - delta.removed >= DELTA_WARN) {
        annotate('warning', 'Pages file count', `${message} The summary of the latest "Deploy PointCast to Cloudflare Pages" run says how much room is left. ${ADVICE}`);
      } else {
        annotate('notice', 'Pages file count', message);
      }
    } else {
      const dist = args.find((arg) => !arg.startsWith('--')) || 'dist';
      const { counts, limits, result } = runBudget({ dist });
      if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, markdown(counts, limits, result) + '\n');
      if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `files=${result.total}\nheadroom=${result.headroom}\nstatus=${result.status}\nnote=${n(result.total)} of ${n(limits.limit)} (${room(result)})\n`);
      if (result.status === 'fail') {
        const message = `${n(result.total)} files in dist: ${n(-result.headroom)} over the Cloudflare Pages limit of ${n(limits.limit)}. Cloudflare will refuse this upload, and the site stays on the last deploy. ${ADVICE}`;
        annotate('error', 'Pages file count', message);
        console.error(`\nfile count: ${message}`);
        process.exit(1);
      }
      if (result.status === 'warn') {
        const message = `${n(result.total)} files in dist: ${n(result.headroom)} below the Cloudflare Pages limit of ${n(limits.limit)}. Past the limit, deploys stop. ${ADVICE}`;
        annotate('warning', 'Pages file count', message);
        console.log(`\nfile count: ${message}`);
      }
    }
  } catch (error) {
    console.error(`file count: ${error.message}`);
    process.exit(1);
  }
}
