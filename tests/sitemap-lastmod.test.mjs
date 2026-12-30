import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { blockLastmod, gitCommitDates, lastmodForPath } from '../src/lib/sitemap-lastmod.mjs';

function makeGitRepo(commits) {
  const dir = mkdtempSync(join(tmpdir(), 'pointcast-lastmod-'));
  const env = { ...process.env, GIT_AUTHOR_NAME: 'Test', GIT_AUTHOR_EMAIL: 't@example.test', GIT_COMMITTER_NAME: 'Test', GIT_COMMITTER_EMAIL: 't@example.test' };
  const git = (args, extraEnv = {}) => execFileSync('git', ['-C', dir, ...args], { env: { ...env, ...extraEnv }, stdio: 'ignore' });
  git(['init', '-q']);
  for (const { date, files, message } of commits) {
    for (const [rel, body] of Object.entries(files)) {
      const full = join(dir, rel);
      mkdirSync(join(full, '..'), { recursive: true });
      writeFileSync(full, body);
    }
    git(['add', '-A']);
    git(['commit', '-q', '--no-gpg-sign', '-m', message], { GIT_AUTHOR_DATE: date, GIT_COMMITTER_DATE: date });
  }
  return dir;
}

test('shallow depth-1 checkouts never fabricate git lastmod dates, while keeping source-known dates', () => {
  const repo = makeGitRepo([
    { date: '2026-12-30T12:00:00Z', files: { 'public/room/index.html': '<h1>Room</h1>' }, message: 'Single shallow commit' },
  ]);
  try {
    assert.equal(gitCommitDates(repo).size, 0, 'single-commit checkout must not trust git timestamps');
    assert.equal(lastmodForPath('/room/', { repoRoot: repo }), undefined, 'unknown page omits lastmod');
    assert.equal(lastmodForPath('/films/birthday', { repoRoot: repo }), '2026-12-27T18:00:00.000Z', 'films keep their real uploadDate');
    assert.equal(lastmodForPath('/almanac/2026-10-05/', { repoRoot: repo }), '2026-10-05T12:00:00.000Z');
    assert.equal(blockLastmod('0787', '2026-12-07T18:00:00.000Z', { repoRoot: repo }), '2026-12-07T18:00:00.000Z');
  } finally {
    rmSync(repo, { recursive: true, force: true });
  }
});

test('multi-commit repositories return real per-file commit dates and prefer newer edits for blocks', () => {
  const repo = makeGitRepo([
    { date: '2026-11-01T10:00:00Z', files: { 'public/a/index.html': '<h1>A</h1>', 'src/content/blocks/0787.json': '{}' }, message: 'Initial' },
    { date: '2026-12-10T15:30:00Z', files: { 'public/b/index.html': '<h1>B</h1>', 'src/content/blocks/0787.json': '{"edited":true}' }, message: 'Add B and update 0787' },
  ]);
  try {
    const dates = gitCommitDates(repo);
    assert.equal(dates.get('public/a/index.html'), '2026-11-01T10:00:00.000Z');
    assert.equal(dates.get('public/b/index.html'), '2026-12-10T15:30:00.000Z');
    assert.equal(lastmodForPath('/a/', { repoRoot: repo }), '2026-11-01T10:00:00.000Z');
    assert.equal(lastmodForPath('/b/', { repoRoot: repo }), '2026-12-10T15:30:00.000Z');
    assert.equal(lastmodForPath('/nonexistent/', { repoRoot: repo }), undefined);
    assert.equal(blockLastmod('0787', '2026-12-07T18:00:00.000Z', { repoRoot: repo }), '2026-12-10T15:30:00.000Z');
  } finally {
    rmSync(repo, { recursive: true, force: true });
  }
});

test('real repository resolves source dates for census, jobs, films, and almanac', () => {
  assert.ok(lastmodForPath('/local-census/el-segundo/') >= '2026-11-11T12:00:00.000Z');
  assert.ok(lastmodForPath('/jobs/internships/el-segundo/')?.startsWith('2026-'));
  assert.equal(lastmodForPath('/films/birthday'), '2026-12-27T18:00:00.000Z');
  assert.equal(lastmodForPath('/almanac/2026-10-05'), '2026-10-05T12:00:00.000Z');
});

test('a deeper shallow clone trusts commits after the graft and omits files only touched at the graft root', () => {
  const full = makeGitRepo([
    { date: '2026-10-01T10:00:00Z', files: { 'public/old/index.html': '<h1>Old</h1>' }, message: 'Old' },
    { date: '2026-11-01T10:00:00Z', files: { 'public/mid/index.html': '<h1>Mid</h1>' }, message: 'Mid' },
    { date: '2026-12-01T10:00:00Z', files: { 'public/new/index.html': '<h1>New</h1>' }, message: 'New' },
  ]);
  const shallow = mkdtempSync(join(tmpdir(), 'pointcast-lastmod-shallow-'));
  try {
    execFileSync('git', ['clone', '-q', '--depth', '2', `file://${full}`, shallow], { stdio: 'ignore' });
    const dates = gitCommitDates(shallow);
    assert.equal(dates.has('public/old/index.html'), false, 'grafted old file must not receive the graft commit timestamp');
    assert.equal(dates.has('public/mid/index.html'), false, 'graft commit itself is excluded as a boundary');
    assert.equal(dates.get('public/new/index.html'), '2026-12-01T10:00:00.000Z', 'commit strictly after graft is trusted');
    assert.equal(lastmodForPath('/old/', { repoRoot: shallow }), undefined);
    assert.equal(lastmodForPath('/new/', { repoRoot: shallow }), '2026-12-01T10:00:00.000Z');
  } finally {
    rmSync(full, { recursive: true, force: true });
    rmSync(shallow, { recursive: true, force: true });
  }
});
