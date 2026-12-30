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
  // Utility screens and review pages that already declare noindex in HTML.
  '/art/v2/',
  '/art/v2/commerce/',
  '/brick-choir/home-join/',
  '/brick-choir/join/',
  '/brick-choir/lanes-join/',
  '/brick-choir/park-join/',
  '/brick-choir/rally-join/',
  // One token holder's own tool: it prepares a batch for their wallet.
  '/carry/',
  '/check-in/',
  '/loom/classic/',
  '/nouns/drum-club/bandmates/launch/',
  '/nouns-money/newest-holders/',
  '/office/',
  '/rewards/start/',
  '/station/party/',
  '/ues/plugin-field-guide/',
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
  '/random/', // Static meta refresh to a selected block.
  '/ads/department/', // Forwards to /ad-department/.
]);
// Pages that only send people on: one stop on the TV dial, one saved beat.
const REDIRECT_SHAPES = [/^\/tv\/(?!assets\/)[^/]+\/$/, /^\/nouns\/drum-club\/bandmates\/play\/[^/]+\/$/];

// Whole sections kept out of search and the sitemap. /pickleball/rankings/ is a preview
// until Mike says, naming it, that it goes live.
export const NOINDEX_PREFIXES = [
  '/pickleball/rankings/',
  '/admin/',
  '/messages/',
  '/nouns-money/note/',
  // Share cards. Each repeats the page it was made from.
  '/tide/share/',
  '/u/',
  // One wallet's shelf.
  '/collect/@',
];

export function isNoindexPath(pathname, now = new Date()) {
  const path = pathname.endsWith('/') ? pathname : `${pathname}/`;
  return NOINDEX_PATHS.has(path) || NOINDEX_PREFIXES.some((p) => path.startsWith(p)) || isFutureAlmanacCard(pathname, now);
}

export function isRedirectPath(pathname) {
  const path = pathname.endsWith('/') || pathname.includes('.') ? pathname : `${pathname}/`;
  return REDIRECT_PATHS.has(path) || REDIRECT_SHAPES.some((shape) => shape.test(path));
}

/** A page that is also at another address, or an earlier version of one. It stays open to people; search engines are pointed at the original. */
export const ORIGINALS = new Map([
  ['/gallery/today/', '/gallery/2026-07-22/'], // Change this with the edition /gallery/today shows.
  ['/night-pond/', '/pond/'],
  // Word-for-word copies whose main home is nounsmoney.xyz. Keep /nouns-money/gallery/ on its own canonical.
  ['/nouns-money/links/', 'https://nounsmoney.xyz/links/'],
  ['/nouns-money/after-hours/', 'https://nounsmoney.xyz/after-hours/'],
  ['/nouns-money/agents/', 'https://nounsmoney.xyz/agents/'],
  ['/nouns-money/bot-money/', 'https://nounsmoney.xyz/bot-money/'],
  ['/nouns-money/good-tidings/', 'https://nounsmoney.xyz/good-tidings/'],
  ['/nouns-money/nouns-100/', 'https://nounsmoney.xyz/nouns-100/'],
  ['/nouns-money/nouns-100/editions/dream-museum/', 'https://nounsmoney.xyz/nouns-100/editions/dream-museum/'],
  ['/nouns-money/nouns-100/editions/luna/', 'https://nounsmoney.xyz/nouns-100/editions/luna/'],
  ['/nouns-money/nouns-100/editions/pocket-prints/', 'https://nounsmoney.xyz/nouns-100/editions/pocket-prints/'],
  ['/nouns-money/nouns-100/editions/pop-archive/', 'https://nounsmoney.xyz/nouns-100/editions/pop-archive/'],
  ['/nouns-money/nouns-100/editions/sol/', 'https://nounsmoney.xyz/nouns-100/editions/sol/'],
  ['/nouns-money/nouns-100/editions/terra/', 'https://nounsmoney.xyz/nouns-100/editions/terra/'],
  ['/nouns-money/music/', 'https://nounsmoney.xyz/music/'],
  ['/nouns-money/music/regional-print/', 'https://nounsmoney.xyz/music/regional-print'],
  ['/nouns-money/music/regional-print.html', 'https://nounsmoney.xyz/music/regional-print'],
  ['/nouns-money/collected/regional/print-collection/', 'https://nounsmoney.xyz/music/regional-print'],
  ['/nouns-money/collected/regional/print-collection.html', 'https://nounsmoney.xyz/music/regional-print'],
]);

export function originalPathFor(pathname) {
  const path = pathname.endsWith('/') || pathname.includes('.') ? pathname : `${pathname}/`;
  const block = path.match(/^\/sparrow\/b\/([^/]+)\/$/);
  const handle = path.match(/^\/p\/@([^/]+)\/$/);
  const version = path.match(/^(\/(?:wellspring|games\/noun-pickleball)\/)versions\/[^/]+\/$/);
  return block ? `/b/${block[1]}/` : handle ? `/p/${handle[1]}/` : version ? version[1] : ORIGINALS.get(path) ?? pathname;
}

export const originalUrlFor = (pathname) => new URL(originalPathFor(pathname), 'https://pointcast.xyz').href;
