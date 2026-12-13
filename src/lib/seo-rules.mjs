import { isFutureAlmanacCard } from './almanac-seo.mjs';

/** Paths that deliberately stay public but must never be indexed or listed. */
export const NOINDEX_PATHS = new Set([
  '/catan/flyer/',
  '/25/thanks/',
  '/auth/project/',
  '/beach-commons/v6/thanks/',
  '/desk/',
  '/me/',
  '/messages/',
  '/cartography/pilot/',
  '/cartography/sprint/',
  // Field Reports: /court is the courts spot under a short name (/r/courts is
  // the page to index), /r/me is one phone's own card, and /r/assign is the
  // house's assignment desk.
  '/court/',
  '/r/me/',
  '/r/assign/',
  // The reserved /r/board id only redirects to /pickleball (the page to index).
  '/r/board/',
  // The launchpad case study stays unlisted until its case-06 entry ships.
  '/case-studies/launchpad/',
]);

// Sources with permanent redirects in public/_redirects or Pages middleware.
// Keep the slash variants together so sitemap producers cannot re-list them.
export const REDIRECT_PATHS = new Set([
  '/noggle-reserve/',
  '/noggle-reserve/index.html',
  '/noggle-reserve.json',
  '/dashboard/',
  '/login/',
  '/minted/',
  '/profile/',
  '/sitemap.xml',
]);

// Whole sections kept out of search and the sitemap. /pickleball/rankings/ is a preview
// until Mike says, naming it, that it goes live.
export const NOINDEX_PREFIXES = ['/pickleball/rankings/'];

export function isNoindexPath(pathname, now = new Date()) {
  const path = pathname.endsWith('/') ? pathname : `${pathname}/`;
  return NOINDEX_PATHS.has(path) || NOINDEX_PREFIXES.some((p) => path.startsWith(p)) || isFutureAlmanacCard(pathname, now);
}

export function isRedirectPath(pathname) {
  const path = pathname.endsWith('/') || pathname.includes('.') ? pathname : `${pathname}/`;
  return REDIRECT_PATHS.has(path);
}
