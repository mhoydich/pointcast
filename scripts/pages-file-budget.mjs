#!/usr/bin/env node
// File budget for the Cloudflare Pages upload.
//
// Pages refuses a deployment of more than 20,000 files on the current plan,
// and it says so only after the build, at upload time. This script counts
// dist/ before the upload, reports where the files are, warns early and stops
// the deploy while there is still room to fix it.
//
// Usage:
//   node scripts/pages-file-budget.mjs [dist]          count, report, exit 1 at failAt
//   node scripts/pages-file-budget.mjs --delta A B     static files a change adds (git refs)
//
// Limits live in scripts/pages-file-budget.json.

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
export const CONFIG_PATH = path.join(HERE, 'pages-file-budget.json');
const OFFLOAD_PATH = path.join(HERE, 'pages-offload.json');
const MAX_OVERRIDE_DAYS = 14;
const DELTA_WARN = 100;
const DOCS = 'docs/OPERATIONS.md, section 3';

export function loadConfig(file = CONFIG_PATH) {
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

// The limits in force today. A bad or expired override is ignored, with a note.
export function resolveLimits(config, today = new Date()) {
  const { limit, failAt, warnAt, override } = config;
  for (const [name, value] of Object.entries({ limit, failAt, warnAt })) {
    if (!Number.isInteger(value) || value <= 0) throw new Error(`pages-file-budget.json: "${name}" must be a positive whole number.`);
  }
  if (!(warnAt < failAt && failAt <= limit)) throw new Error('pages-file-budget.json: need warnAt < failAt <= limit.');

  const limits = { limit, failAt, warnAt, override: null, notes: [] };
  if (override === null || override === undefined) return limits;

  const day = (date) => date.toISOString().slice(0, 10);
  const until = typeof override.until === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(override.until) ? new Date(`${override.until}T23:59:59Z`) : null;
  const last = new Date(today.getTime() + MAX_OVERRIDE_DAYS * 86400000);
  let problem = null;
  if (!Number.isInteger(override.failAt) || override.failAt <= failAt) problem = `its failAt must be a whole number above ${failAt}`;
  else if (override.failAt > limit) problem = `its failAt is above the Pages limit of ${limit}, which no setting here can raise`;
  else if (!until || Number.isNaN(until.getTime())) problem = 'it needs "until": "YYYY-MM-DD"';
  else if (typeof override.reason !== 'string' || override.reason.trim().length < 10) problem = 'it needs a "reason" that says why';
  else if (day(until) < day(today)) problem = `it ran out on ${override.until}`;
  else if (day(until) > day(last)) problem = `it may run for at most ${MAX_OVERRIDE_DAYS} days, so until ${day(last)} at the latest`;

  if (problem) {
    limits.notes.push(`The override in scripts/pages-file-budget.json is ignored: ${problem}.`);
    return limits;
  }
  limits.failAt = override.failAt;
  limits.override = { failAt: override.failAt, until: override.until, reason: override.reason.trim() };
  limits.notes.push(`Override in force until ${override.until}: the deploy stops at ${override.failAt} files instead of ${failAt}. Reason: ${override.reason.trim()}`);
  return limits;
}

// Counts files under dir, grouped by top-level folder and by second-level folder.
export function countFiles(dir) {
  const top = new Map();
  const second = new Map();
  let total = 0;
  const bump = (map, key) => map.set(key, (map.get(key) || 0) + 1);
  const visit = (current, parts) => {
    for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
      if (entry.isDirectory()) visit(path.join(current, entry.name), [...parts, entry.name]);
      else if (entry.isFile()) {
        total += 1;
        bump(top, parts.length ? `${parts[0]}/` : '(files at the top level)');
        if (parts.length >= 2) bump(second, `${parts[0]}/${parts[1]}/`);
      }
    }
  };
  visit(dir, []);
  const ranked = (map) => [...map.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  return { total, top: ranked(top), second: ranked(second) };
}

export function assess(total, limits) {
  const status = total >= limits.failAt ? 'fail' : total >= limits.warnAt ? 'warn' : 'ok';
  return { status, total, headroom: limits.limit - total, untilFail: limits.failAt - total };
}

const n = (value) => value.toLocaleString('en-US');

export function report(counts, limits, result, { rows = 15 } = {}) {
  const lines = [];
  lines.push(`Files in the upload: ${n(result.total)} of ${n(limits.limit)} allowed (${n(Math.max(result.headroom, 0))} to spare).`);
  lines.push(`Warning from ${n(limits.warnAt)}, deploy stops from ${n(limits.failAt)}.`);
  for (const note of limits.notes) lines.push(note);
  lines.push('');
  lines.push('Largest top-level folders:');
  for (const [name, count] of counts.top.slice(0, rows)) lines.push(`  ${String(count).padStart(6)}  ${name}`);
  lines.push('');
  lines.push('Largest second-level folders:');
  for (const [name, count] of counts.second.slice(0, rows)) lines.push(`  ${String(count).padStart(6)}  ${name}`);
  return lines.join('\n');
}

export function markdown(counts, limits, result, { rows = 15 } = {}) {
  const heading = { ok: 'within budget', warn: 'getting close to the limit', fail: 'over budget, not deployed' }[result.status];
  const table = (title, list) => [`| ${title} | Files |`, '| --- | ---: |', ...list.slice(0, rows).map(([name, count]) => `| \`${name}\` | ${n(count)} |`)];
  return [
    `## Pages file budget: ${heading}`,
    '',
    `**${n(result.total)}** of ${n(limits.limit)} files (${n(Math.max(result.headroom, 0))} to spare). Warning from ${n(limits.warnAt)}, deploy stops from ${n(limits.failAt)}.`,
    ...limits.notes.map((note) => `\n${note}`),
    '',
    ...table('Top-level folder', counts.top),
    '',
    ...table('Second-level folder', counts.second),
    '',
  ].join('\n');
}

const ADVICE = `Make room before merging more: list a frozen folder in scripts/pages-offload.json, or take out files that are no longer used. See ${DOCS}.`;

function annotate(kind, title, message) {
  if (process.env.GITHUB_ACTIONS) console.log(`::${kind} title=${title}::${message.replace(/\n/g, '%0A')}`);
}

export function runBudget({ dist = 'dist', config = loadConfig(), today = new Date(), log = console.log } = {}) {
  if (!fs.existsSync(dist)) throw new Error(`${dist} does not exist. Build first.`);
  const limits = resolveLimits(config, today);
  const counts = countFiles(dist);
  const result = assess(counts.total, limits);
  log(report(counts, limits, result));
  return { counts, limits, result };
}

// Static files a change adds to or takes out of the upload, from git alone.
// Files in offloaded folders do not count: they never reach Pages.
export function staticDelta(base, head, { cwd = path.join(HERE, '..'), exec = execFileSync, offloaded = [] } = {}) {
  const git = (filter) => exec('git', ['diff', `--diff-filter=${filter}`, '--name-only', '--no-renames', base, head, '--', 'public'], { cwd, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 })
    .split('\n').filter(Boolean)
    .filter((file) => !offloaded.some((prefix) => `/${file}`.startsWith(`/public${prefix}`)));
  const added = git('A');
  const removed = git('D');
  const folders = new Map();
  for (const file of added) {
    const key = file.split('/').slice(0, 3).join('/');
    folders.set(key, (folders.get(key) || 0) + 1);
  }
  return { added: added.length, removed: removed.length, folders: [...folders.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5) };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  try {
    if (args[0] === '--delta') {
      const [, base, head] = args;
      if (!base || !head) throw new Error('usage: pages-file-budget.mjs --delta <base ref> <head ref>');
      const offloaded = fs.existsSync(OFFLOAD_PATH) ? JSON.parse(fs.readFileSync(OFFLOAD_PATH, 'utf8')).prefixes || [] : [];
      const limits = resolveLimits(loadConfig());
      const delta = staticDelta(base, head, { offloaded });
      const where = delta.folders.map(([folder, count]) => `${folder} (${count})`).join(', ');
      const message = `This change adds ${n(delta.added)} and removes ${n(delta.removed)} static files in public/. Every one is a file in the Pages upload, which stops at ${n(limits.failAt)} files.${where ? ` Mostly in: ${where}.` : ''}`;
      console.log(message);
      if (delta.added - delta.removed >= DELTA_WARN) {
        annotate('warning', 'Pages file budget', `${message} Check the file count in the latest "Deploy PointCast to Cloudflare Pages" run before merging. ${ADVICE}`);
      } else {
        annotate('notice', 'Pages file budget', message);
      }
    } else {
      const dist = args.find((arg) => !arg.startsWith('--')) || 'dist';
      const { counts, limits, result } = runBudget({ dist });
      if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, markdown(counts, limits, result) + '\n');
      if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `files=${result.total}\nheadroom=${result.headroom}\nstatus=${result.status}\n`);
      if (result.status === 'fail') {
        const message = `${n(result.total)} files in dist. The deploy stops at ${n(limits.failAt)} because Cloudflare Pages refuses more than ${n(limits.limit)}. Not deploying. ${ADVICE}`;
        annotate('error', 'Pages file budget', message);
        console.error(`\nfile budget: ${message}`);
        process.exit(1);
      }
      if (result.status === 'warn') {
        const message = `${n(result.total)} files in dist, ${n(result.untilFail)} short of the point where deploys stop (${n(limits.failAt)}). ${ADVICE}`;
        annotate('warning', 'Pages file budget', message);
        console.log(`\nfile budget: ${message}`);
      }
    }
  } catch (error) {
    console.error(`file budget: ${error.message}`);
    process.exit(1);
  }
}
