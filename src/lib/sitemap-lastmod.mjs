/**
 * Real sitemap `<lastmod>` dates from source metadata and (when git history is
 * actually present, not a depth-1 shallow checkout) the last commit that changed
 * a page's source file. When no real date is known, returns `undefined` so the
 * sitemap omits `<lastmod>` rather than stamping build time.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = typeof __PC_PUBLIC_DIR__ === 'string'
  ? dirname(__PC_PUBLIC_DIR__)
  : fileURLToPath(new URL('../..', import.meta.url));

const SITEMAP_PUBLISHED = '2026-10-05T12:00:00.000Z';
const SITEMAP_DATED_PATHS = new Set([
  '/grok',
  '/sky-calls',
  '/prices',
  '/weather/world',
  '/case-studies/a-bots-visit',
  '/front-desk/agents',
]);
const FILM_UPLOAD_DATE = '2026-12-27T18:00:00.000Z'; // 2026-12-27T10:00:00-08:00 in film-page.mjs

const gitCache = new Map();
const sourceCache = new Map();

function toIso(value) {
  if (!value) return undefined;
  const raw = typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value.trim())
    ? `${value.trim()}T12:00:00.000Z`
    : value;
  const parsed = new Date(raw);
  return Number.isNaN(parsed.getTime()) ? undefined : parsed.toISOString();
}

export function newerIso(a, b) {
  const isoA = toIso(a);
  const isoB = toIso(b);
  if (!isoA) return isoB;
  if (!isoB) return isoA;
  return isoA >= isoB ? isoA : isoB;
}

/**
 * Maps repo-relative paths to their most recent real commit date.
 * Returns an empty Map if git is unavailable or the checkout has <= 1 commit
 * (such as GitHub Actions' default shallow clone). On a deeper shallow clone,
 * ignores commits at the shallow boundary so grafted files keep no fake date.
 */
export function gitCommitDates(repoRoot = ROOT) {
  if (gitCache.has(repoRoot)) return gitCache.get(repoRoot);
  const dates = new Map();
  gitCache.set(repoRoot, dates);
  const git = (args) => execFileSync('git', ['-C', repoRoot, ...args], {
    encoding: 'utf8',
    maxBuffer: 64 * 1024 * 1024,
    stdio: ['ignore', 'pipe', 'ignore'],
  });
  try {
    const count = Number(git(['rev-list', '--count', 'HEAD']).trim());
    if (!Number.isFinite(count) || count <= 1) return dates;
    const isShallow = git(['rev-parse', '--is-shallow-repository']).trim() === 'true';
    const boundary = isShallow
      ? new Set(git(['rev-list', '--max-parents=0', 'HEAD']).trim().split(/\s+/).filter(Boolean))
      : new Set();
    const log = git(['log', '--format=__COMMIT__%H %cI', '--name-only']);
    let currentIso;
    let skipCommit = false;
    for (const line of log.split('\n')) {
      if (!line) continue;
      if (line.startsWith('__COMMIT__')) {
        const [hash, stamp] = line.slice('__COMMIT__'.length).split(' ');
        skipCommit = boundary.has(hash);
        currentIso = skipCommit ? undefined : toIso(stamp);
        continue;
      }
      if (!skipCommit && currentIso && !dates.has(line)) dates.set(line, currentIso);
    }
  } catch {
    // No git binary or not a git checkout: leave empty and fall back to source dates.
  }
  return dates;
}

function readJsonSafe(file) {
  try {
    return existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : null;
  } catch {
    return null;
  }
}

function addCollectionJsonDates(dates, dir, routePrefix, field) {
  if (!existsSync(dir)) return;
  for (const name of readdirSync(dir)) {
    if (!name.endsWith('.json')) continue;
    const data = readJsonSafe(join(dir, name));
    if (!data || data.draft) continue;
    const key = data.slug ?? data.issue ?? name.slice(0, -5);
    const iso = toIso(data[field]);
    if (key && iso) dates.set(`${routePrefix}${key}`, iso);
  }
}

function addCollectionMdDates(dates, dir, routePrefix) {
  if (!existsSync(dir)) return;
  for (const name of readdirSync(dir)) {
    if (!name.endsWith('.md')) continue;
    try {
      const head = readFileSync(join(dir, name), 'utf8').slice(0, 1200);
      if (/^draft:\s*true\b/m.test(head)) continue;
      const dateMatch = head.match(/^date:\s*["']?([^"'\n]+)["']?/m);
      const iso = toIso(dateMatch?.[1]?.trim());
      if (iso) dates.set(`${routePrefix}${name.slice(0, -3)}`, iso);
    } catch { /* ignore unreadable file */ }
  }
}

/** Real dates embedded in repository content/data files (independent of git depth). */
export function sourceLastmodMap(repoRoot = ROOT) {
  if (sourceCache.has(repoRoot)) return sourceCache.get(repoRoot);
  const dates = new Map();
  sourceCache.set(repoRoot, dates);

  const census = readJsonSafe(join(repoRoot, 'public/local-census/region.json'));
  const censusIso = toIso(census?.snapshot);
  if (censusIso) {
    dates.set('/local-census', censusIso);
    for (const town of census.towns ?? []) {
      const slug = town?.slug ?? town?.id;
      if (slug) dates.set(`/local-census/${slug}`, censusIso);
    }
    const censusDir = join(repoRoot, 'public/local-census');
    if (existsSync(censusDir)) {
      for (const entry of readdirSync(censusDir, { withFileTypes: true })) {
        if (entry.isDirectory() && existsSync(join(censusDir, entry.name, 'index.html'))) {
          dates.set(`/local-census/${entry.name}`, censusIso);
        }
      }
    }
  }

  const jobs = readJsonSafe(join(repoRoot, 'public/opportunities/catalog.json'));
  const jobsIso = toIso(jobs?.reviewedAt);
  if (jobsIso) dates.set('/jobs', jobsIso);
  for (const edition of jobs?.internshipEditions ?? []) {
    const route = edition?.route?.replace(/\/$/, '');
    const iso = toIso(edition?.asOfDate);
    if (route && iso) dates.set(route, iso);
  }

  addCollectionJsonDates(dates, join(repoRoot, 'src/content/products'), '/products/', 'addedAt');
  addCollectionJsonDates(dates, join(repoRoot, 'src/content/polls'), '/poll/', 'openedAt');
  addCollectionJsonDates(dates, join(repoRoot, 'src/content/gallery'), '/gallery/', 'createdAt');
  addCollectionJsonDates(dates, join(repoRoot, 'src/content/eth-legacy'), '/eth-legacy/', 'addedAt');
  addCollectionJsonDates(dates, join(repoRoot, 'src/content/seeing-the-future'), '/c/seeing-the-future/', 'date');
  addCollectionMdDates(dates, join(repoRoot, 'src/content/posts'), '/posts/');
  addCollectionMdDates(dates, join(repoRoot, 'src/content/projects'), '/projects/');

  return dates;
}

export function candidateSourceFiles(pathname) {
  const bare = pathname.replace(/\/+$/, '') || '/';
  if (bare === '/') return ['src/pages/index.astro', 'public/index.html'];
  const rel = bare.slice(1);
  const block = bare.match(/^\/b\/(\d{4})$/);
  if (block) return [`src/content/blocks/${block[1]}.json`];
  const product = bare.match(/^\/products\/([^/]+)$/);
  if (product) return [`src/content/products/${product[1]}.json`];
  const poll = bare.match(/^\/poll\/([^/]+)$/);
  if (poll) return [`src/content/polls/${poll[1]}.json`];
  const gallery = bare.match(/^\/gallery\/([^/]+)$/);
  if (gallery) return [`src/content/gallery/${gallery[1]}.json`, `src/pages/gallery/${gallery[1]}.astro`];
  const stf = bare.match(/^\/c\/seeing-the-future\/(\d{4})$/);
  if (stf) return [`src/content/seeing-the-future/${stf[1]}.json`];
  const post = bare.match(/^\/posts\/(.+)$/);
  if (post) return [`src/content/posts/${post[1]}.md`, `public/posts/${post[1]}/index.html`];
  const project = bare.match(/^\/projects\/([^/]+)$/);
  if (project) return [`src/content/projects/${project[1]}.md`];
  if (bare.startsWith('/films/')) return [];
  return [
    `public/${rel}/index.html`,
    `public/${rel}.html`,
    `src/pages/${rel}.astro`,
    `src/pages/${rel}/index.astro`,
    `functions/${rel}.ts`,
    `functions/${rel}/index.ts`,
  ];
}

export function lastmodForPath(pathname, options = {}) {
  const repoRoot = options.repoRoot ?? ROOT;
  const bare = pathname.replace(/\/+$/, '') || '/';
  const sourceDates = options.sourceDates ?? sourceLastmodMap(repoRoot);
  const gitDates = options.gitDates ?? gitCommitDates(repoRoot);

  let sourceIso = toIso(options.knownDate) ?? sourceDates.get(bare);
  if (!sourceIso) {
    const almanac = bare.match(/^\/almanac\/(\d{4}-\d{2}-\d{2})$/);
    if (almanac) sourceIso = `${almanac[1]}T12:00:00.000Z`;
    else if (bare === '/standards' || bare.startsWith('/standards/') || SITEMAP_DATED_PATHS.has(bare)) sourceIso = SITEMAP_PUBLISHED;
    else if (/^\/films\/[^/]+$/.test(bare)) sourceIso = FILM_UPLOAD_DATE;
  }

  let gitIso;
  if (gitDates.size) {
    for (const candidate of candidateSourceFiles(bare)) {
      const stamp = gitDates.get(candidate);
      if (stamp && existsSync(join(repoRoot, candidate))) gitIso = newerIso(gitIso, stamp);
    }
  }
  return newerIso(sourceIso, gitIso);
}

export function blockLastmod(id, timestamp, options = {}) {
  const repoRoot = options.repoRoot ?? ROOT;
  const gitDates = options.gitDates ?? gitCommitDates(repoRoot);
  return newerIso(timestamp, gitDates.get(`src/content/blocks/${id}.json`));
}
