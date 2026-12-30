import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { normalizeGeneratedSeo } from '../src/lib/seo-build.mjs';
import { routeExists } from '../src/lib/seo-paths.mjs';
import { originalPathFor, originalUrlFor } from '../src/lib/seo-rules.mjs';

// HTML lets a page leave out <head> and <body>, and about a thousand pages in public/ do. They get the same care as the rest.
const TOY = `<!doctype html>
<html lang="es-MX">
<meta charset="utf-8">
<title>una bengala</title>
<meta name="description" content="escribe en la oscuridad.">
<link rel="canonical" href="https://pointcast.xyz/es/one/">
<link rel="stylesheet" href="/es/one/one.css">
<canvas id="c"></canvas>
<script src="/es/one/one.js"></script>
</html>
`;
const FILES = {
  'es/one/index.html': TOY,
  'hidden/index.html': TOY.replace('<title>', '<meta name="robots" content="noindex">\n<title>'),
  'draft/index.html': TOY.replace(/<link rel="canonical"[^>]*>\n/, ''),
  'moved/index.html': TOY.replace('<title>', '<meta http-equiv="refresh" content="0; url=/x/">\n<title>'),
  'u/somebody/index.html': '<!doctype html><html lang="en"><head><meta name="robots" content="index, follow, max-snippet:-1"><title>somebody</title></head><body><main><h1>somebody</h1></main></body></html>',
  'menu/index.html': '<!doctype html><html lang="en"><head><title>Rooms</title></head><body><nav><p>← Home · Rooms · Shop · About · Everything else on the whole site</p></nav><main><h1>Rooms</h1><p>Every room on the hall has a door, a light and something to do in it.</p></main></body></html>',
  'nouns-money/agents/index.html': '<!doctype html><html lang="en"><head><title>Agents</title><meta name="description" content="Ten Nouns Money companions."><link rel="canonical" href="https://nounsmoney.xyz/agents/"></head><body><h1>Agents</h1></body></html>',
  'nouns-money/music/regional-print.html': '<!doctype html><html lang="en"><head><title>Regional Print</title><meta name="description" content="Regional print sheets."></head><body><h1>Regional Print</h1></body></html>',
};

function build() {
  const dist = mkdtempSync(join(tmpdir(), 'pointcast-seo-'));
  for (const [file, html] of Object.entries(FILES)) { mkdirSync(dirname(join(dist, file)), { recursive: true }); writeFileSync(join(dist, file), html); }
  return dist;
}

test('a page without a written head gets its share tags, structured data and one heading, and keeps its body', () => {
  const dist = build();
  const read = (file) => readFileSync(join(dist, file), 'utf8');
  try {
    normalizeGeneratedSeo(dist, {});
    const page = read('es/one/index.html');
    const count = (part) => page.split(part).length - 1;
    for (const part of ['<title>', 'name="description"', 'rel="canonical"', 'property="og:title"', 'property="og:description"', 'property="og:url"', 'name="twitter:card"', 'application/ld+json', '<h1']) assert.equal(count(part), 1, part);
    assert.match(page, /name="description" content="escribe en la oscuridad\."/, 'its own words stay, short or not');
    assert.match(page, /<h1 class="pc-seo-heading">una bengala<\/h1>/);
    assert.ok(page.endsWith(TOY.slice(TOY.indexOf('<canvas'))), 'the body is the same');
    assert.match(page, /<link rel="stylesheet" href="\/es\/one\/one\.css">/);
    normalizeGeneratedSeo(dist, {});
    assert.equal(read('es/one/index.html'), page, 'a second run changes nothing');
  } finally { rmSync(dist, { recursive: true, force: true }); }
});

test('drafts, noindex pages and forwarding pages stay as written, and a menu is never a description', () => {
  const dist = build();
  const read = (file) => readFileSync(join(dist, file), 'utf8');
  try {
    normalizeGeneratedSeo(dist, {});
    for (const file of ['hidden/index.html', 'draft/index.html', 'moved/index.html']) assert.equal(read(file), FILES[file], file);
    assert.match(read('menu/index.html'), /name="description" content="Every room on the hall has a door, a light and something to do in it\."/);
  } finally { rmSync(dist, { recursive: true, force: true }); }
});

test('a page seo-rules.mjs keeps out of search says so, whatever its layout wrote, and a second run changes nothing', () => {
  const dist = build();
  const read = (file) => readFileSync(join(dist, file), 'utf8');
  try {
    normalizeGeneratedSeo(dist, {});
    const page = read('u/somebody/index.html');
    assert.deepEqual(page.match(/<meta name="robots"[^>]*>/g), ['<meta name="robots" content="noindex">']);
    normalizeGeneratedSeo(dist, {});
    assert.equal(read('u/somebody/index.html'), page);
  } finally { rmSync(dist, { recursive: true, force: true }); }
});

test('copies keep their original canonical via seo-rules.mjs, including nounsmoney.xyz mirrors', () => {
  assert.equal(originalPathFor('/sparrow/b/0787/'), '/b/0787/');
  assert.equal(originalPathFor('/p/@mike/'), '/p/mike/');
  assert.equal(originalUrlFor('/nouns-money/agents/'), 'https://nounsmoney.xyz/agents/');
  assert.equal(originalUrlFor('/nouns-money/music/regional-print'), 'https://nounsmoney.xyz/music/regional-print');
  assert.equal(originalUrlFor('/nouns-money/collected/regional/print-collection'), 'https://nounsmoney.xyz/music/regional-print');
  assert.equal(originalUrlFor('/nouns-money/gallery/'), 'https://pointcast.xyz/nouns-money/gallery/');
  const dist = build();
  const read = (file) => readFileSync(join(dist, file), 'utf8');
  try {
    normalizeGeneratedSeo(dist, {});
    assert.match(read('nouns-money/agents/index.html'), /<link rel="canonical" href="https:\/\/nounsmoney\.xyz\/agents\/">/);
    assert.match(read('nouns-money/music/regional-print.html'), /<link rel="canonical" href="https:\/\/nounsmoney\.xyz\/music\/regional-print">/);
    assert.match(read('nouns-money/music/regional-print.html'), /<meta property="og:url" content="https:\/\/nounsmoney\.xyz\/music\/regional-print">/);
  } finally { rmSync(dist, { recursive: true, force: true }); }
});

test('seo-paths treats bare directories without index.html as 404s and recognizes optional [[path]].ts functions', () => {
  const fixture = mkdtempSync(join(tmpdir(), 'pointcast-paths-'));
  try {
    mkdirSync(join(fixture, 'dist/folder-only/child'), { recursive: true });
    writeFileSync(join(fixture, 'dist/folder-only/child/index.html'), '<h1>Child</h1>');
    mkdirSync(join(fixture, 'functions/clips'), { recursive: true });
    writeFileSync(join(fixture, 'functions/clips/[[path]].ts'), 'export const onRequest = () => new Response();');
    const roots = { distDir: join(fixture, 'dist'), publicDir: join(fixture, 'public'), functionsDir: join(fixture, 'functions') };
    assert.equal(routeExists('https://pointcast.xyz/folder-only/', roots), false);
    assert.equal(routeExists('https://pointcast.xyz/folder-only/child/', roots), true);
    assert.equal(routeExists('https://pointcast.xyz/clips/', roots), true);
    assert.equal(routeExists('https://pointcast.xyz/clips/for/', roots), true);
  } finally { rmSync(fixture, { recursive: true, force: true }); }
});
