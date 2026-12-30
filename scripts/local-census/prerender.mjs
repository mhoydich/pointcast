#!/usr/bin/env node
/** Writes the census into each page's HTML, so the figures are there before any script runs.
 *
 * census.js draws a town from its data file. This runs that same script once
 * per page, without a server, and keeps what it drew inside <main id="lc-root">.
 * In a browser census.js clears that and draws it again, with the two boxes that need a server.
 *
 *   python3 scripts/local-census/build_census.py && node scripts/local-census/prerender.mjs */
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { JSDOM } from 'jsdom';

const ROOT = new URL('../../public/local-census/', import.meta.url);
const script = readFileSync(new URL('census.js', ROOT), 'utf8');
const MAIN = /(<main id="lc-root">)[\s\S]*?(<\/main>)/;

export async function drawn(html) {
  const dom = new JSDOM(html.replace(MAIN, '$1$2'), { url: 'https://pointcast.xyz/local-census/', runScripts: 'outside-only' });
  const { window } = dom;
  window.fetch = async (url) => {
    if (!url.startsWith('/local-census/')) throw new Error('no server while building');
    return { ok: true, json: async () => JSON.parse(readFileSync(new URL(url.slice('/local-census/'.length), ROOT), 'utf8')) };
  };
  window.eval(html.match(/<script>(window\.LOCAL_CENSUS = .*?;)<\/script>/)[1]);
  window.eval(script);
  await new Promise((done) => setTimeout(done, 50));
  const main = window.document.getElementById('lc-root');
  main.querySelectorAll('[hidden]').forEach((node) => node.remove());
  const words = main.innerHTML;
  window.close();
  if (!/<h1>/.test(words)) throw new Error('census.js drew nothing');
  return html.replace(MAIN, (_all, open, close) => `${open}${words}${close}`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const pages = ['', ...readdirSync(ROOT, { withFileTypes: true }).filter((entry) => entry.isDirectory()).map((entry) => `${entry.name}/`)].map((dir) => new URL(`${dir}index.html`, ROOT)).filter((file) => existsSync(file));
  for (const file of pages) writeFileSync(file, await drawn(readFileSync(file, 'utf8')));
  console.log(`${pages.length} census pages written`);
}
