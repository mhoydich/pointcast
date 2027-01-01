#!/usr/bin/env node
/**
 * Tells search engines that use IndexNow (Bing and others) which pages are new or changed.
 *
 *   node scripts/indexnow-submit.mjs --save before.json     read the live sitemaps and keep them
 *   node scripts/indexnow-submit.mjs --since before.json    read them again and send what is new or has a new date
 *   node scripts/indexnow-submit.mjs https://pointcast.xyz/b/0787/ ...   send these addresses
 *
 * Add --dry-run to print the addresses and send nothing. The deploy workflow runs --save before a deploy and --since
 * after it, so only addresses that are live and in a sitemap are ever sent.
 *
 * The key is not a secret. IndexNow checks it against the file of the same name at the top of the site, public/<key>.txt.
 */
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const SITE = 'https://pointcast.xyz';
const KEY = 'ece8bd86a099ffa5896bffa492cfee7c';
/** IndexNow takes 10,000 addresses at once. A deploy adds a few; more than this means something else happened. */
const MOST = 2000;

/** Every address in a sitemap or a sitemap index, with its date when it has one. */
export function entries(xml) {
  return [...xml.matchAll(/<(?:url|sitemap)>([\s\S]*?)<\/(?:url|sitemap)>/g)].map(([, body]) => [
    body.match(/<loc>\s*([^<\s]+)\s*<\/loc>/)?.[1]?.replaceAll('&amp;', '&'),
    body.match(/<lastmod>\s*([^<\s]+)\s*<\/lastmod>/)?.[1] ?? '',
  ]).filter(([loc]) => loc);
}

/** Addresses that were not there before, or that have a different date now. */
export function changed(before, after) {
  return Object.keys(after).filter((loc) => !(loc in before) || before[loc] !== after[loc]);
}

export function payload(urls) {
  return { host: new URL(SITE).host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: urls };
}

async function liveSitemaps() {
  const get = async (url) => {
    const answer = await fetch(url, { signal: AbortSignal.timeout(20_000) });
    if (!answer.ok) throw new Error(`${url} answered ${answer.status}`);
    return entries(await answer.text());
  };
  const pages = {};
  for (const [map] of await get(`${SITE}/sitemap-index.xml`)) for (const [loc, date] of await get(map)) pages[loc] = date;
  return pages;
}

async function main(args) {
  const dry = args.includes('--dry-run');
  const [mode, file] = args.filter((arg) => arg !== '--dry-run');
  if (mode === '--save') {
    const pages = await liveSitemaps();
    await writeFile(file, JSON.stringify(pages));
    return console.log(`[indexnow] kept ${Object.keys(pages).length} addresses`);
  }
  const urls = mode === '--since'
    ? changed(JSON.parse(await readFile(file, 'utf8')), await liveSitemaps())
    : args.filter((arg) => arg.startsWith(`${SITE}/`));
  if (!urls.length) return console.log('[indexnow] nothing new to send');
  if (urls.length > MOST) throw new Error(`${urls.length} addresses look new, which is more than a deploy adds. Nothing was sent.`);
  if (dry) return console.log(urls.join('\n'));
  const answer = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload(urls)),
    signal: AbortSignal.timeout(20_000),
  });
  // 200 and 202 both mean the list was taken. Neither promises that a page gets indexed.
  if (answer.status !== 200 && answer.status !== 202) throw new Error(`IndexNow answered ${answer.status}`);
  console.log(`[indexnow] sent ${urls.length} addresses (${answer.status})`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main(process.argv.slice(2)).catch((error) => { console.error(`[indexnow] ${error.message}`); process.exitCode = 1; });
}
