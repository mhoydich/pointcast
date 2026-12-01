/** The exhibition is static and anonymous; no global account bridge or writes. */
export function isRainySundayPath(pathname) {
  return typeof pathname === 'string' && (
    pathname === '/sunday.json' || pathname === '/sunday' || pathname.startsWith('/sunday/')
  );
}

const DIRECTORIES = new Set([
  '/sunday', '/sunday/window', '/sunday/seam', '/sunday/cup', '/sunday/clock',
  '/sunday/research', '/sunday/catalog', '/sunday/studies', '/sunday/workbench',
]);

/** Keep relative links and service-worker scope correct for known directories. */
export function rainySundayDirectoryRedirect(requestUrl) {
  const target = new URL(requestUrl);
  if (!DIRECTORIES.has(target.pathname)) return null;
  target.pathname += '/';
  return Response.redirect(target.toString(), 308);
}
