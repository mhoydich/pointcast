/**
 * noindex-rules — the single source of truth for what stays out of the index.
 *
 * Plain JS with no Vite or Astro features, because two very different callers
 * need the same answer and they run in different worlds:
 *
 *   - src/lib/seo.ts  (Vite) feeds it routes from import.meta.glob and uses
 *     the result to emit <meta name="robots">.
 *   - astro.config.mjs (Node) feeds it routes from the filesystem and uses the
 *     result to filter the generated sitemap.
 *
 * Keeping the rules here means a page can never be noindexed in the markup but
 * still advertised in the sitemap, which is the contradictory signal this whole
 * exercise exists to remove.
 */

/** Prefixes that are never public. */
export const NOINDEX_PREFIXES = ['/admin'];

/** Sprint artifacts: receipts, and anything stamped with a build date. */
export const NOINDEX_PATTERNS = [
  /-receipt(\/|$)/,
  /\/completion-receipt(\/|$)/,
  /-\d{4}-\d{2}-\d{2}$/,
  /-\d{8}$/,
];

/** Strip a trailing slash, but leave the bare root alone. */
export function normalizeRoute(pathname) {
  return pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
}

/**
 * Given every route on the site, return the ones a higher-numbered sibling has
 * replaced — `/foo-v2` when `/foo-v3` exists.
 *
 * Only *strictly intermediate* versions are returned. The unversioned base and
 * the highest version are both kept, because one of those two is always the
 * live one and we must never guess which.
 */
export function computeSupersededRoutes(routes) {
  const highest = new Map();

  for (const route of routes) {
    const match = /^(.*)-v(\d+)$/.exec(route);
    if (!match) continue;
    const [, base, n] = match;
    highest.set(base, Math.max(highest.get(base) ?? 0, Number(n)));
  }

  const superseded = new Set();
  for (const route of routes) {
    const match = /^(.*)-v(\d+)$/.exec(route);
    if (!match) continue;
    const [, base, n] = match;
    if (Number(n) < (highest.get(base) ?? 0)) superseded.add(route);
  }
  return superseded;
}

/** True when the path is excluded by a prefix or pattern rule alone. */
export function matchesStaticNoindexRule(pathname) {
  const path = normalizeRoute(pathname);
  if (NOINDEX_PREFIXES.some((prefix) => path === prefix || path.startsWith(`${prefix}/`))) return true;
  return NOINDEX_PATTERNS.some((pattern) => pattern.test(path));
}

/** Full decision, given the precomputed superseded set. */
export function isNoindexRoute(pathname, supersededRoutes) {
  const path = normalizeRoute(pathname);
  if (matchesStaticNoindexRule(path)) return true;
  return supersededRoutes.has(path);
}
