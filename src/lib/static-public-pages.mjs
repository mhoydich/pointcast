import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { isNoindexPath } from './seo-rules.mjs';

const ORIGIN = 'https://pointcast.xyz';
// The production bundle polyfills `process`, so process.cwd() is wrong there and this found nothing.
// Astro's `define` gives the real folder (as for og-version.mjs); tests and plain Node use cwd.
const PUBLIC_DIR = typeof __PC_PUBLIC_DIR__ === 'string' ? __PC_PUBLIC_DIR__ : join(globalThis.process?.cwd?.() ?? '.', 'public');
const attr = (tag, name) => tag.match(new RegExp(`\\b${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i'))?.slice(1).find((v) => v !== undefined) ?? '';
const bare = (path) => path.replace(/\/+$/, '') || '/';

/**
 * Is this static page asking to be found? It says so by naming itself as canonical, with a title and a
 * description, and by not saying noindex. A page that names another page, redirects, or names nothing is left out.
 */
export function wantsIndexing(html, path) {
  const head = html.slice(0, 60000);
  const tags = head.match(/<(?:meta|link)\b[^>]*>/gi) ?? [];
  const meta = (key) => tags.filter((t) => /^<meta/i.test(t) && attr(t, 'name').toLowerCase() === key).map((t) => attr(t, 'content'));
  if (/http-equiv\s*=\s*["']?refresh/i.test(head) || [...meta('robots'), ...meta('googlebot')].some((v) => /noindex/i.test(v))) return false;
  const canonical = tags.filter((t) => /^<link/i.test(t) && attr(t, 'rel').toLowerCase().split(/\s+/).includes('canonical')).map((t) => attr(t, 'href'));
  if (canonical.length !== 1 || bare(canonical[0]) !== bare(ORIGIN + path)) return false;
  return /<title[^>]*>[^<]{3,}/i.test(head) && (meta('description')[0] ?? '').trim().length > 0;
}

/** Every page under public/ that asks to be found, as canonical URLs. Paths robots.txt keeps out are not listed. */
export function staticPublicPages(root = PUBLIC_DIR) {
  if (!existsSync(root)) return [];
  const robots = join(root, 'robots.txt');
  const shut = existsSync(robots) ? [...readFileSync(robots, 'utf8').matchAll(/^Disallow:[ \t]*(\/\S+)/gim)].map((m) => m[1].replace(/\*.*$/, '')).filter((p) => p.length > 1) : [];
  const found = [];
  const walk = (dir, path) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      if (entry.isDirectory()) { if (!/^[._]/.test(entry.name)) walk(join(dir, entry.name), `${path}${entry.name}/`); continue; }
      if (entry.name !== 'index.html' || path === '/' || isNoindexPath(path) || shut.some((p) => path.startsWith(p))) continue;
      if (wantsIndexing(readFileSync(join(dir, entry.name), 'utf8'), path)) found.push(ORIGIN + path);
    }
  };
  walk(root, '/');
  return found.sort();
}
