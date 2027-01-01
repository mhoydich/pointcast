/**
 * page-views — how often each page of each studio site was opened, by UTC day. One row per site, day and
 * page in D1 (AUTH_DB): a number, and nothing about who.
 *
 * Not KV, because every KV write on the account comes out of one small daily allowance that the drum and
 * presence also need (docs/decisions/2026-09-02-kv-write-diet.md), and a week of batches took longer to add
 * up than anyone waits. Here views wait ten seconds in memory and go in together, adding to rows that are
 * already there. So nothing is sampled, and a week is one question.
 *
 * Nothing to run by hand: the first view makes the table.
 */

/** Keep in step with migrations/auth/0038_page_views.sql, which is there to read, not to run. */
export const SCHEMA = `CREATE TABLE IF NOT EXISTS page_views (
  site TEXT NOT NULL,
  day TEXT NOT NULL,
  path TEXT NOT NULL,
  views INTEGER NOT NULL,
  PRIMARY KEY (site, day, path)
) WITHOUT ROWID`;

const ADD = `INSERT INTO page_views (site, day, path, views)
  SELECT value ->> 0, value ->> 1, value ->> 2, value ->> 3 FROM json_each(?1) WHERE true
  ON CONFLICT (site, day, path) DO UPDATE SET views = views + excluded.views`;

/**
 * Not pages. A page made for coming back to can say which day somebody is on, as an address under /-/:
 * /-/thats-one/9 is a mark put up by somebody on their ninth day there. It is a number and nothing about who.
 * They wait in the same rows, and every count of views leaves them out. 31 means 31 or more.
 */
const RETURN_RE = /^\/-\/([\w-]{1,40})\/([1-9]|[12]\d|3[01])$/;

/** How many of a site's pages a day's answer names. The rest are in its total. */
const PLACES = 200;
// Older beacons filed /loom/index.html separately. Combine aliases before
// ranking, so two small rows cannot lose a place in the daily top 200.
const ONE_DAY = `WITH combined AS (
    SELECT site, CASE
      WHEN path = '/index.html' THEN '/'
      WHEN path GLOB '*/index.html' THEN substr(path, 1, length(path) - length('/index.html'))
      ELSE path END AS canonical, SUM(views) AS views
    FROM page_views WHERE site IN (SELECT value FROM json_each(?1)) AND day = ?2 AND path NOT GLOB '/-/*'
    GROUP BY site, canonical
  )
  SELECT site, canonical AS path, views, total FROM (
    SELECT site, canonical, views, SUM(views) OVER (PARTITION BY site) AS total, ROW_NUMBER() OVER (PARTITION BY site ORDER BY views DESC, canonical) AS place
    FROM combined
  ) WHERE place <= ${PLACES} ORDER BY site, place`;
// MIN() on its own is one step into the key; grouped, it would read the whole table.
const BEGAN = `SELECT value AS site, (SELECT MIN(day) FROM page_views WHERE site = value) AS since FROM json_each(?1)`;
const ONE_PAGE = `SELECT COALESCE(SUM(views), 0) AS views, (SELECT MIN(day) FROM page_views WHERE site = ?1) AS since
  FROM page_views WHERE site = ?1 AND path IN (?2, ?4) AND day IN (SELECT value FROM json_each(?3))`;

// '0' is the character after '/', so this is everything under /-/ and one short walk along the key for each day.
const RETURNS = `SELECT path, SUM(views) AS n FROM page_views
  WHERE site = ?1 AND day IN (SELECT value FROM json_each(?2)) AND path >= '/-/' AND path < '/-0' GROUP BY path`;

const PATH_RE = /^\/[\w\-\/.]{0,119}$/;
/** /drum/, /drum/index.html and /drum are one page. Anything that doesn't look like an address on the site is undefined. */
export function cleanPath(value) {
  if (typeof value !== 'string' || value.length > 256) return undefined;
  const raw = value.trim();
  if (!raw.startsWith('/')) return undefined;
  const path = raw.replace(/\/+$/, '').replace(/\/index\.html$/, '') || '/';
  return PATH_RE.test(path) && !path.includes('..') ? path : undefined;
}

const FLUSH_MS = 10_000;
/**
 * Sign-in lives in this database too, and D1 also has a daily allowance. So one running copy of the site adds
 * at most this many rows a day, and a flood of made-up addresses stops counting long before it matters.
 */
export const ROWS_A_DAY = 3000;

const noTableYet = (error) => /no such table/i.test(String(error?.message));
export const dayOf = (ms) => new Date(ms).toISOString().slice(0, 10);
/** Today and the days before it, newest first. */
export const daysBack = (count, now) => Array.from({ length: count }, (_, i) => dayOf(now - i * 86400000));

let waiting = new Map();
let store;
let timer;
let flush;
let spent = { day: '', rows: 0 };

/** Counts one view. Hand the promise to waitUntil: it settles once the view is saved, and never rejects. */
export function countView(db, site, path, now = Date.now()) {
  const day = dayOf(now);
  if (spent.day !== day) spent = { day, rows: 0 };
  const key = `${day} ${site} ${path}`;
  const row = waiting.get(key);
  if (row) row[3] += 1;
  else {
    if (spent.rows >= ROWS_A_DAY) return flush ?? Promise.resolve();
    spent.rows += 1;
    waiting.set(key, [site, day, path, 1]);
  }
  store = db;
  flush ??= new Promise((resolve) => { timer = setTimeout(resolve, FLUSH_MS); }).then(flushViews);
  return flush;
}

export async function flushViews() {
  const rows = [...waiting.values()];
  const db = store;
  waiting = new Map();
  clearTimeout(timer);
  flush = undefined;
  if (!rows.length || !db) return;
  const add = () => db.prepare(ADD).bind(JSON.stringify(rows)).run();
  try {
    try { await add(); } catch (error) {
      if (!noTableYet(error)) throw error;
      await db.prepare(SCHEMA).run();
      await add();
    }
  } catch (error) {
    console.warn(`page-views: ${rows.length} rows not saved: ${error?.message}`);
  }
}

export function resetViewsForTest() {
  clearTimeout(timer);
  waiting = new Map();
  store = flush = undefined;
  spent = { day: '', rows: 0 };
}

/** One UTC day: { sites: { 'pointcast.xyz': { views, pages: { '/drum': 9 } } }, since: { 'pointcast.xyz': its first counted day } }. */
export async function readDay(db, sites, day) {
  const want = JSON.stringify(sites);
  let answers;
  try { answers = await db.batch([db.prepare(ONE_DAY).bind(want, day), db.prepare(BEGAN).bind(want)]); } catch (error) {
    if (noTableYet(error)) return { sites: {}, since: {} };
    throw error;
  }
  const [rows, began] = answers.map((a) => a.results ?? []);
  const out = { sites: {}, since: Object.fromEntries(began.filter((r) => r.since).map((r) => [r.site, r.since])) };
  for (const { site, path, views, total } of rows) (out.sites[site] ??= { views: total, pages: {} }).pages[path] = views;
  return out;
}

/** Look up both exact keys per day, without scanning the site's other paths. */
export async function readPage(db, site, path, days, now) {
  try {
    const index = path === '/' ? '/index.html' : path + '/index.html';
    const row = await db.prepare(ONE_PAGE).bind(site, path, JSON.stringify(daysBack(days, now)), index).first();
    return { views: row?.views ?? 0, since: row?.since ?? null };
  } catch (error) {
    if (noTableYet(error)) return { views: 0, since: null };
    throw error;
  }
}

/** { 'thats-one': { 1: 12, 2: 5 } }: twelve marks by people on their first day, and five by people on their second. */
export async function readReturns(db, site, days, now) {
  let rows;
  try { rows = (await db.prepare(RETURNS).bind(site, JSON.stringify(daysBack(days, now))).all()).results ?? []; } catch (error) {
    if (noTableYet(error)) return {};
    throw error;
  }
  const out = {};
  for (const { path, n } of rows) {
    const [, page, day] = RETURN_RE.exec(path) ?? [];
    if (page) (out[page] ??= {})[day] = n;
  }
  return out;
}
