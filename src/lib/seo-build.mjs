/** Rendered-page SEO normalizer. Head metadata is deliberately scoped to the
 * document head: SVG titles are accessible labels, not page titles. */
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ogAssetExists, routeExists } from './seo-paths.mjs';
import { isNoindexPath, originalPathFor, originalUrlFor } from './seo-rules.mjs';
import { isSignalAtlasPreview } from './signal-atlas-boundary.mjs';

const ORIGIN = 'https://pointcast.xyz';
const FALLBACK_IMAGE = `${ORIGIN}/images/og/og-home-v5.png`;
const ROOT = fileURLToPath(new URL('../..', import.meta.url));
const tag = (html, name) => [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, 'gi'))];
const attr = (value, name) => value.match(new RegExp(`\\b${name}\\s*=\\s*(["'])(.*?)\\1`, 'i'))?.[2] ?? '';
const text = (value) => value.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<[^>]+>/gi, ' ').replace(/&nbsp;/gi, ' ').replace(/&amp;/gi, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();
const clip = (value, max) => {
  const clean = text(value);
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1).replace(/\s+\S*$/, '').trim();
  return `${cut || clean.slice(0, max - 1).trim()}…`;
};

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    return entry.isDirectory() ? walk(path) : entry.name.endsWith('.html') ? [path] : [];
  });
}

function pathFor(file, outDir) {
  const local = relative(outDir, file).replace(/\\/g, '/');
  return local === 'index.html' ? '/' : local.endsWith('/index.html') ? `/${local.slice(0, -'index.html'.length)}` : `/${local.slice(0, -'.html'.length)}`;
}

/** The first real sentence on the page: no menus, headers, footers, forms or breadcrumbs. */
function lead(html) {
  const words = html.replace(/<(nav|header|footer|aside|form|button|dialog|noscript|template|svg)\b[\s\S]*?<\/\1>/gi, ' ');
  const main = words.match(/<(main|article)\b[^>]*>([\s\S]*?)<\/\1>/i)?.[2] ?? words;
  return [...main.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)].map((match) => text(match[1])).find((value) => value.length >= 50 && !/[←›]/.test(value)) ?? '';
}

/** HTML lets a page leave out <head> and <body>. Then the head is everything before the first tag that belongs in the body.
 * Only a page that names itself (a title and a canonical of its own) counts, so drafts, ad files and verification files stay as they are. */
function headParts(html) {
  const match = html.match(/<head(?=[\s>])[^>]*>([\s\S]*?)<\/head>/i);
  if (match) { const start = match.index + match[0].indexOf('>') + 1; return { start, end: start + match[1].length, content: match[1] }; }
  if (/<head[\s>]/i.test(html)) return null;
  const start = html.match(/^\s*(?:<!doctype[^>]*>)?\s*(?:<!--[\s\S]*?-->\s*)*(?:<html\b[^>]*>)?/i)[0].length;
  const piece = /\s*(?:<!--[\s\S]*?-->|<(?:meta|link|base)\b[^>]*>|<(title|style|script|noscript|template)\b[^>]*>[\s\S]*?<\/\1>)/iy;
  let end = start;
  piece.lastIndex = start;
  while (piece.exec(html)) end = piece.lastIndex;
  const content = html.slice(start, end);
  const own = /<title\b/i.test(content) && tag(content, 'link').some((t) => attr(t[0], 'rel').toLowerCase() === 'canonical') && !tag(content, 'meta').some((t) => /robots|googlebot/i.test(attr(t[0], 'name')) && /noindex/i.test(attr(t[0], 'content')));
  return own ? { start, end, content } : null;
}
const FORWARDS = /<meta\b[^>]*http-equiv\s*=\s*["']?refresh/i;
const NOINDEX = /<meta\b[^>]*\bname\s*=\s*["']?(?:robots|googlebot)\b[^>]*noindex/i;

function titleFor(head, html) {
  const titles = [...head.matchAll(/<title\b[^>]*>([\s\S]*?)<\/title>/gi)];
  if (titles.length) {
    const raw = text(titles[0][1]);
    // This is the sole existing-title edit: repair a literal accidental double.
    return { title: raw.replace(/ — PointCast — PointCast$/i, ' — PointCast'), existing: true };
  }
  const raw = text(html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1] ?? '') || 'PointCast';
  const plain = raw.replace(/(?:\s*[—|·]\s*PointCast(?:\s+reader)?)+$/i, '').trim() || 'PointCast';
  const suffix = plain === 'PointCast' ? '' : ' — PointCast';
  return { title: `${clip(plain, 60 - suffix.length)}${suffix}`, existing: false };
}

/** Somebody's own words are kept, short or not. Only a page without any gets its first real sentence, or its title. */
function descriptionFor(head, html, title) {
  const existing = tag(head, 'meta').find((entry) => attr(entry[0], 'name').toLowerCase() === 'description');
  const own = existing ? attr(existing[0], 'content') : '';
  if (own.trim()) return own.length <= 160 ? own : clip(own, 160);
  return clip(lead(html) || title, 160);
}

function removeMeta(head, predicate) {
  return head.replace(/<meta\b[^>]*>/gi, (value) => predicate(value) ? '' : value);
}

function routeLabel(path) {
  const bits = path.split('/').filter(Boolean);
  if (bits[0] === 'sparrow' && bits[1] === 'b') return `Sparrow block ${bits.at(-1)}`;
  if (bits[0] === 'b') return `Block ${bits.at(-1)}`;
  return bits.at(-1)?.replace(/[-_]/g, ' ') || 'PointCast';
}

function uniqueDescription(description, path) {
  const suffix = ` (${routeLabel(path)})`;
  return `${clip(description, 160 - suffix.length)}${suffix}`;
}

function breadcrumb(path, title, roots) {
  const bits = path.split('/').filter(Boolean);
  if (bits.length < 2) return null;
  const list = [{ '@type': 'ListItem', position: 1, name: 'PointCast', item: ORIGIN }];
  let current = '';
  for (const [index, bit] of bits.entries()) {
    current += `/${bit}`;
    const itemPath = `${current}${index === bits.length - 1 && path.endsWith('/') ? '/' : ''}`;
    if (!routeExists(`${ORIGIN}${itemPath}`, roots)) continue;
    list.push({ '@type': 'ListItem', position: list.length + 1, name: index === bits.length - 1 ? title.replace(/ — PointCast$/, '') : bit.replace(/-/g, ' '), item: `${ORIGIN}${itemPath}` });
  }
  return list.length > 1 ? { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: list } : null;
}

export function countSvgTitles(html) {
  return [...html.matchAll(/<svg\b[^>]*>[\s\S]*?<\/svg>/gi)].reduce((total, match) => total + [...match[0].matchAll(/<title\b[^>]*>[\s\S]*?<\/title>/gi)].length, 0);
}

function normalizePage(html, path, roots) {
  // Isolated, noindex preview supplies its own complete head and strict CSP.
  // Do not add inline presentation or scripts to this authored experience.
  if (isSignalAtlasPreview(path)) return html;
  const parts = headParts(html);
  if (!parts || FORWARDS.test(parts.content)) return html;
  let head = parts.content;
  let rest = html.slice(parts.end);
  const canonical = originalUrlFor(path);
  const titleInfo = titleFor(head, html);
  const description = descriptionFor(head, html, titleInfo.title);
  const titleTags = [...head.matchAll(/<title\b[^>]*>[\s\S]*?<\/title>/gi)];
  if (!titleInfo.existing) head = head.replace(/<title\b[^>]*>[\s\S]*?<\/title>/gi, '');
  else if (titleTags.length === 1 && text(titleTags[0][0]) !== titleInfo.title) head = head.replace(/<title\b[^>]*>[\s\S]*?<\/title>/i, () => `<title>${titleInfo.title}</title>`);
  head = head.replace(/<meta\b[^>]*name=(["'])description\1[^>]*>/gi, '').replace(/<link\b[^>]*rel=(["'])canonical\1[^>]*>/gi, '');

  const og = tag(head, 'meta').filter((entry) => attr(entry[0], 'property').toLowerCase() === 'og:image');
  const validOg = og.length === 1 && ogAssetExists(attr(og[0][0], 'content'), roots);
  if (!validOg) {
    head = removeMeta(head, (value) => {
      const property = attr(value, 'property').toLowerCase();
      const name = attr(value, 'name').toLowerCase();
      return property === 'og:image' || property.startsWith('og:image:') || name === 'twitter:image' || name.startsWith('twitter:image:');
    });
  }
  const quoted = (value) => value.replace(/"/g, '&quot;');
  const named = (key) => tag(head, 'meta').some((entry) => (attr(entry[0], 'property') || attr(entry[0], 'name')).toLowerCase() === key);
  const shownTitle = (titleInfo.existing ? head.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)[1] : titleInfo.title).replace(/\s+/g, ' ').trim();
  // The pages seo-rules.mjs keeps out of search say so themselves, whatever their layout wrote.
  const robotsTag = (value) => attr(value, 'name').toLowerCase() === 'robots';
  const close = isNoindexPath(path) && !tag(head, 'meta').some((entry) => robotsTag(entry[0]) && /noindex/i.test(attr(entry[0], 'content')));
  if (close) head = removeMeta(head, robotsTag);
  const robots = close ? '<meta name="robots" content="noindex">' : '';
  // What a text message or a feed shows when somebody shares the page. Whatever the page says itself wins.
  // Keep /nouns-money/workshop/ strictly inside package-workshop-artifact.py's declared head-only SEO transform.
  const share = path === '/nouns-money/workshop/' ? '' : [['property', 'og:type', 'website'], ['property', 'og:site_name', 'PointCast'], ['property', 'og:title', shownTitle], ['property', 'og:description', description], ['property', 'og:url', canonical], ['name', 'twitter:card', 'summary_large_image']]
    .filter(([, key]) => !named(key)).map(([kind, key, value]) => `<meta ${kind}="${key}" content="${quoted(value)}">`).join('');
  head = `<meta name="description" content="${quoted(description)}"><link rel="canonical" href="${canonical}">${robots}${titleInfo.existing ? '' : `<title>${titleInfo.title}</title>`}${share}${head}`;
  if (!validOg) head += `<meta property="og:image" content="${FALLBACK_IMAGE}"><meta property="og:image:type" content="image/png">`;

  let open = html.slice(0, parts.start);
  const htmlTag = tag(open, 'html')[0]?.[0] ?? '';
  if (htmlTag && !/\blang=/i.test(htmlTag)) open = open.replace(/<html(\b[^>]*)>/i, '<html$1 lang="en">');
  const lang = attr(htmlTag, 'lang') || 'en';
  if (!/application\/ld\+json/i.test(html)) {
    const data = breadcrumb(path, titleInfo.title, roots) ?? { '@context': 'https://schema.org', '@type': 'WebPage', name: titleInfo.title.replace(/ — PointCast$/, ''), url: canonical, description, inLanguage: lang };
    head += `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
  }
  if (!html.includes('.pc-seo-heading')) head += '<style>.pc-seo-heading{position:absolute!important;width:1px!important;height:1px!important;padding:0!important;margin:-1px!important;overflow:hidden!important;clip:rect(0,0,0,0)!important;white-space:nowrap!important;border:0!important}</style>';
  // Never demote authored H1s: intentional secondary H1s carry JS/style hooks.
  if (!tag(html, 'h1').length) {
    const heading = `<h1 class="pc-seo-heading">${titleInfo.title.replace(/ — PointCast$/, '').replace(/&/g, '&amp;').replace(/</g, '&lt;')}</h1>`;
    rest = /<body\b[^>]*>/i.test(rest) ? rest.replace(/<body\b[^>]*>/i, (value) => value + heading) : heading + rest;
  }
  return open + head + rest;
}

export function normalizeGeneratedSeo(outDir, logger = console) {
  outDir = outDir instanceof URL ? fileURLToPath(outDir) : outDir;
  const roots = { distDir: outDir, publicDir: join(ROOT, 'public'), functionsDir: join(ROOT, 'functions') };
  let changed = 0;
  const files = walk(outDir);
  for (const file of files) {
    const source = readFileSync(file, 'utf8');
    const next = normalizePage(source, pathFor(file, outDir), roots);
    if (next !== source) { writeFileSync(file, next); changed += 1; }
  }
  const descriptions = new Map();
  for (const file of files) {
    const route = pathFor(file, outDir);
    const html = readFileSync(file, 'utf8');
    const head = headParts(html)?.content ?? '';
    // Copies, forwarding pages and pages kept out of search may say what another page says.
    if (originalPathFor(route) !== route || FORWARDS.test(head) || NOINDEX.test(head)) continue;
    const description = attr(tag(head, 'meta').find((entry) => attr(entry[0], 'name').toLowerCase() === 'description')?.[0] ?? '', 'content');
    if (description) (descriptions.get(description) ?? descriptions.set(description, []).get(description)).push(file);
  }
  for (const [description, matches] of descriptions) {
    if (matches.length < 2) continue;
    for (const file of matches) {
      const route = pathFor(file, outDir);
      const html = readFileSync(file, 'utf8');
      writeFileSync(file, html.replace(/(<meta\b[^>]*name=(["'])description\2[^>]*content=")[^"]*(")/i, (_match, prefix, _quote, suffix) => `${prefix}${uniqueDescription(description, route).replace(/"/g, '&quot;')}${suffix}`));
    }
  }
  logger.info?.(`[seo] normalized metadata for ${changed} generated HTML pages`);
}
