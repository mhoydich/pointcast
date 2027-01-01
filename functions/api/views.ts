/**
 * GET /api/views[?path=/drum][&site=officenoun.xyz][&days=1|7] — open, anonymous page-view counts.
 * GET /api/views?returns=1[&site=officenoun.xyz][&days=1|7|31] — how many were on their first, second or ninth day.
 *
 * The numbers /api/analytics adds up by site, page and UTC day (src/lib/page-views.mjs): pointcast.xyz, which is
 * the default, and the sister sites that carry /visits.js. One page's count is read on the spot. Whole sites are
 * put together from days: one that is over is added up once and kept, and today at most every ten minutes, so
 * asking often costs next to nothing. Only sites, paths, days and counts exist here.
 */
import { cleanPath, daysBack, readDay, readPage, readReturns } from '../../src/lib/page-views.mjs';
import { COUNTED_HERE } from '../../src/lib/studio.mjs';

export { cleanPath };

interface Env {
  AUTH_DB?: D1Database;
  PC_ANALYTICS_KV?: KVNamespace;
}

type Pages = Record<string, number>;
interface Day { builtAt: string; over: boolean; since: Record<string, string>; sites: Record<string, { views: number; pages: Pages }> }
interface Site { views: number; since: string; days: Record<string, number>; pages: Pages }

const HOME = 'pointcast.xyz';
const FRESH_MS = 10 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;
/** Views wait a few seconds in memory, so a day is given a little time after midnight before it is closed. */
const SETTLE_MS = 5 * 60 * 1000;

const headers = {
  'Content-Type': 'application/json; charset=utf-8',
  'Access-Control-Allow-Origin': '*',
  'X-Robots-Tag': 'noindex',
};
const DEFINITION = 'Page views by UTC day, path only. A script in the page counts them, so visitors who block scripts are missing and the real number is higher. since is the first day counted, and partial means that falls inside the window. A site missing from sites is not counted here, which is not the same as zero.';

const RETURNS = 'For pages made for coming back to: how many times somebody did the thing there on their first day, their second, and so on. The browser remembers the days and sends the number once a day. It is a count of days, not of people, and there is nothing in it about who. 31 means 31 or more.';

async function getDay(env: Env, day: string, now: number): Promise<Day> {
  // v1 cached split /index.html entries, including closed days.
  const key = `views-day:v2:${day}`;
  let have: Day | null = null;
  try { have = await env.PC_ANALYTICS_KV?.get<Day>(key, 'json') ?? null; } catch {}
  if (have && (have.over || now - Date.parse(have.builtAt) < FRESH_MS)) return have;
  const fresh = { builtAt: new Date(now).toISOString(), over: Date.parse(day) + DAY_MS + SETTLE_MS < now, ...await readDay(env.AUTH_DB, COUNTED_HERE, day) } as Day;
  // Before the first view there is nothing worth keeping, and that view should show up at once.
  if (Object.keys(fresh.since).length) try { await env.PC_ANALYTICS_KV?.put(key, JSON.stringify(fresh), { expirationTtl: 9 * DAY_MS / 1000 }); } catch {}
  return fresh;
}

const busiest = (pages: Pages, n: number): Pages => Object.fromEntries(Object.entries(pages).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, n));

/** Every counted site over the window. builtAt and since come from today, the newest of the days. */
async function getSites(env: Env, windowDays: number, now: number): Promise<{ builtAt: string; sites: Record<string, Site> }> {
  const names = daysBack(windowDays, now);
  const days = await Promise.all(names.map((day) => getDay(env, day, now)));
  const { builtAt, since } = days[0];
  const sites: Record<string, Site> = Object.fromEntries(Object.entries(since).map(([host, first]) => [host, { views: 0, since: first, days: {}, pages: {} }]));
  days.forEach((day, i) => Object.entries(day.sites).forEach(([host, found]) => {
    const site = sites[host];
    if (!site) return;
    site.views += found.views;
    site.days[names[i]] = found.views;
    for (const [path, n] of Object.entries(found.pages)) site.pages[path] = (site.pages[path] || 0) + n;
  }));
  return { builtAt, sites };
}

const json = (body: unknown, status: number, maxAge?: number) => new Response(JSON.stringify(body), { status, headers: { ...headers, ...(maxAge ? { 'Cache-Control': `public, max-age=${maxAge}` } : {}) } });

export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
  const url = new URL(request.url);
  const returns = url.searchParams.get('returns') === '1';
  const days = url.searchParams.get('days');
  const windowDays = days === '1' ? 1 : returns && days === '31' ? 31 : 7;
  const path = cleanPath(url.searchParams.get('path'));
  if (url.searchParams.has('path') && !path) return json({ error: 'path must look like /drum' }, 400);
  const site = (url.searchParams.get('site') || HOME).toLowerCase();
  if (!COUNTED_HERE.includes(site)) return json({ error: `site must be one of: ${COUNTED_HERE.join(', ')}` }, 400);
  if (!env.AUTH_DB) return json({ schema: 'pointcast-pageviews/1', status: 'unavailable' }, 200, 60);

  const now = Date.now();
  const firstDay = daysBack(windowDays, now).at(-1)!;
  const about = (since: string | null, updatedAt: string) => ({
    schema: 'pointcast-pageviews/1', site, status: 'ok', estimated: true, updatedAt, windowDays, since, partial: !since || since > firstDay, definition: DEFINITION,
  });
  try {
    if (returns) {
      const found = await readReturns(env.AUTH_DB, site, windowDays, now);
      return json({ schema: 'pointcast-returns/1', site, status: 'ok', updatedAt: new Date(now).toISOString(), windowDays, definition: RETURNS, returns: found }, 200, 300);
    }
    if (path) {
      const { views, since } = await readPage(env.AUTH_DB, site, path, windowDays, now);
      return json({ ...about(since, new Date(now).toISOString()), path, views }, 200, 300);
    }
    const { builtAt, sites } = await getSites(env, windowDays, now);
    const one = sites[site];
    return json({
      ...about(one?.since ?? null, builtAt),
      total: one?.views ?? 0,
      days: one?.days ?? {},
      pages: busiest(one?.pages ?? {}, 50),
      sites: Object.fromEntries(Object.entries(sites).map(([host, s]) => [host, { ...s, pages: busiest(s.pages, 5) }])),
    }, 200, 300);
  } catch (error) {
    console.warn(`views: ${error instanceof Error ? error.message : 'could not be read'}`);
    return json({ schema: 'pointcast-pageviews/1', status: 'unavailable' }, 200, 60);
  }
};
