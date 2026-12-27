/**
 * /api/loom/before — plain HTTP work-lease & scar-tissue preflight for desks.
 *
 * Designed for both MCP desks (via /api/mcp-desk studio_before / studio_done)
 * and plain HTTP callers (Grok, browser agents, scripts).
 *
 *   GET  /api/loom/before  -> active leases + active scar list
 *   POST /api/loom/before  -> claim (default) or release (action: "done") a lease
 */
import { claimLease, compactLease, listActiveLeases, releaseLease } from '../../../src/lib/desk-leases.mjs';
import { listActiveScars, matchScars } from '../../../src/lib/loom/scars.mjs';

export interface BeforeEnv {
  AUTH_DB?: D1Database;
  DB?: D1Database;
  GITHUB_TOKEN?: string;
}

export interface CompactPr {
  repo: string;
  number: number;
  title: string;
  branch: string;
  url: string;
}

const PR_REPOS = ['mhoydich/officenoun', 'mhoydich/pointcast'] as const;
const PR_CACHE_TTL_MS = 60_000;
const PR_TIMEOUT_MS = 1_500;
const MAX_OPEN_PRS = 5;
const MAX_ACTIVE_LEASES = 10;

const HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'X-Content-Type-Options': 'nosniff',
  'Cache-Control': 'no-store',
};

const prCache = new Map<string, { at: number; items: CompactPr[] }>();

export function clearPrCache() {
  prCache.clear();
}

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), { status, headers: HEADERS });
}

function dbOf(env: BeforeEnv | undefined): D1Database | null {
  return env?.AUTH_DB ?? env?.DB ?? null;
}

async function fetchRepoPrs(
  repo: string,
  { fetchImpl = globalThis.fetch, token = '', nowMs = Date.now() }: { fetchImpl?: typeof fetch; token?: string; nowMs?: number } = {},
): Promise<CompactPr[]> {
  const cached = prCache.get(repo);
  if (cached && nowMs - cached.at < PR_CACHE_TTL_MS) return cached.items;
  try {
    const headers: Record<string, string> = {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'PointCast-Loom-Before/1.0',
    };
    if (token) headers.Authorization = `Bearer ${token}`;
    const res = await fetchImpl(`https://api.github.com/repos/${repo}/pulls?state=open&per_page=10`, {
      headers,
      signal: AbortSignal.timeout(PR_TIMEOUT_MS),
    });
    if (!res.ok) return [];
    const raw = (await res.json()) as unknown;
    if (!Array.isArray(raw)) return [];
    const items: CompactPr[] = raw.slice(0, 10).map((pr: any) => ({
      repo,
      number: Number(pr?.number) || 0,
      title: String(pr?.title ?? '').trim().slice(0, 80),
      branch: String(pr?.head?.ref ?? '').trim().slice(0, 60),
      url: String(pr?.html_url ?? '').trim(),
    })).filter((pr) => pr.number > 0 && pr.url);
    prCache.set(repo, { at: nowMs, items });
    return items;
  } catch {
    return [];
  }
}

export async function checkOpenPrs(
  queryText: string,
  { fetchImpl = globalThis.fetch, token = '', nowMs = Date.now() }: { fetchImpl?: typeof fetch; token?: string; nowMs?: number } = {},
): Promise<CompactPr[]> {
  const lists = await Promise.all(PR_REPOS.map((repo) => fetchRepoPrs(repo, { fetchImpl, token, nowMs })));
  const all = lists.flat();
  if (!all.length) return [];
  const words = [...new Set(String(queryText ?? '').toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length >= 3))];
  const score = (pr: CompactPr) => {
    const hay = `${pr.repo} ${pr.title} ${pr.branch}`.toLowerCase();
    return words.reduce((acc, w) => acc + (hay.includes(w) ? 1 : 0), 0);
  };
  return all
    .map((pr) => ({ pr, s: score(pr) }))
    .sort((a, b) => b.s - a.s || b.pr.number - a.pr.number)
    .slice(0, MAX_OPEN_PRS)
    .map(({ pr }) => pr);
}

export interface BeforeClaimInput {
  desk?: unknown;
  doing?: unknown;
  targets?: unknown;
  leaseMinutes?: unknown;
  checkPrs?: unknown;
}

export interface BeforeDoneInput {
  desk?: unknown;
  leaseId?: unknown;
  targets?: unknown;
}

export interface BeforeRuntimeOpts {
  now?: Date;
  fetchImpl?: typeof fetch;
  store?: Map<string, unknown>;
}

export async function runBeforeClaim(
  env: BeforeEnv | undefined,
  input: BeforeClaimInput,
  opts: BeforeRuntimeOpts = {},
) {
  const db = dbOf(env);
  const now = opts.now ?? new Date();
  const rawTargets = Array.isArray(input.targets)
    ? input.targets.map((t) => String(t ?? ''))
    : (typeof input.targets === 'string' && input.targets.trim() ? [input.targets] : []);

  const claimed = await claimLease({
    db,
    ...(opts.store ? { store: opts.store } : {}),
    desk: input.desk as string,
    doing: input.doing as string,
    targets: rawTargets,
    leaseMinutes: input.leaseMinutes as number | undefined,
    now,
  });
  if (!claimed.ok) return claimed;

  const combinedText = `${String(input.doing ?? '')} ${rawTargets.join(' ')}`.trim();
  const scars = matchScars(combinedText).map(({ id, roomRef, warning }) => ({ id, roomRef, warning }));

  const openPrs = input.checkPrs === false
    ? []
    : await checkOpenPrs(combinedText, {
        fetchImpl: opts.fetchImpl ?? globalThis.fetch,
        token: env?.GITHUB_TOKEN ?? '',
        nowMs: now.getTime(),
      });

  return {
    ok: true,
    status: claimed.status,
    lease: compactLease(claimed.lease),
    conflicts: claimed.conflicts.map(compactLease),
    scars,
    openPrs,
    activeLeases: claimed.activeLeases.slice(0, MAX_ACTIVE_LEASES).map(compactLease),
  };
}

export async function runBeforeDone(
  env: BeforeEnv | undefined,
  input: BeforeDoneInput,
  opts: BeforeRuntimeOpts = {},
) {
  const db = dbOf(env);
  const now = opts.now ?? new Date();
  const rawTargets = Array.isArray(input.targets)
    ? input.targets.map((t) => String(t ?? ''))
    : (typeof input.targets === 'string' && input.targets.trim() ? [input.targets] : []);

  const res = await releaseLease({
    db,
    ...(opts.store ? { store: opts.store } : {}),
    desk: input.desk as string | null,
    leaseId: input.leaseId as string | null,
    targets: rawTargets,
    now,
  });
  if (!res.ok) return res;

  return {
    ok: true,
    status: 'released',
    released: res.released.map(compactLease),
    releasedCount: res.releasedCount,
    activeLeases: res.activeLeases.slice(0, MAX_ACTIVE_LEASES).map(compactLease),
  };
}

export async function handleLoomBefore(
  request: Request,
  env: BeforeEnv = {},
  opts: BeforeRuntimeOpts = {},
): Promise<Response> {
  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: { ...HEADERS, 'Access-Control-Max-Age': '86400' } });
  }
  const db = dbOf(env);
  const now = opts.now ?? new Date();

  if (request.method === 'GET') {
    const activeLeases = (await listActiveLeases({ db, ...(opts.store ? { store: opts.store } : {}), now }))
      .slice(0, MAX_ACTIVE_LEASES)
      .map(compactLease);
    const scars = listActiveScars();
    return json({ ok: true, activeLeases, scarsCount: scars.length, scars });
  }

  if (request.method !== 'POST') {
    return json({ ok: false, error: 'method_not_allowed' }, 405);
  }

  const length = Number(request.headers.get('content-length') ?? 0);
  if (length > 16_384) return json({ ok: false, error: 'body_too_large' }, 413);

  let body: Record<string, unknown>;
  try {
    const parsed = JSON.parse((await request.text()).slice(0, 16_384));
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('bad');
    body = parsed as Record<string, unknown>;
  } catch {
    return json({ ok: false, error: 'json_invalid' }, 400);
  }

  const action = String(body.action ?? 'claim').trim().toLowerCase();
  if (action === 'done') {
    const result = await runBeforeDone(env, body, opts);
    return json(result, result.ok ? 200 : 400);
  }
  if (action === 'claim') {
    const result = await runBeforeClaim(env, body, opts);
    return json(result, result.ok ? 200 : 400);
  }
  return json({ ok: false, error: 'action_unknown' }, 400);
}

export const onRequestOptions: PagesFunction<BeforeEnv> = () =>
  new Response(null, { status: 204, headers: { ...HEADERS, 'Access-Control-Max-Age': '86400' } });

export const onRequestGet: PagesFunction<BeforeEnv> = ({ request, env }) => handleLoomBefore(request, env);

export const onRequestPost: PagesFunction<BeforeEnv> = ({ request, env }) => handleLoomBefore(request, env);
