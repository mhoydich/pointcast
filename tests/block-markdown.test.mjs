import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
import { blockMarkdown, prefersMarkdown } from '../functions/_lib/block-markdown.mjs';
import { byline } from '../src/lib/bylines.mjs';

const bundled = await build({
  entryPoints: [fileURLToPath(new URL('../functions/b/[file].ts', import.meta.url))],
  bundle: true,
  format: 'esm',
  write: false,
  logLevel: 'silent',
});
const { onRequest } = await import(`data:text/javascript;base64,${Buffer.from(bundled.outputFiles[0].contents).toString('base64')}`);
const bundledMw = await build({
  entryPoints: [fileURLToPath(new URL('../functions/_middleware.ts', import.meta.url))],
  bundle: true,
  format: 'esm',
  write: false,
  logLevel: 'silent',
});
const { onRequest: middleware } = await import(`data:text/javascript;base64,${Buffer.from(bundledMw.outputFiles[0].contents).toString('base64')}`);

const folder = new URL('../src/content/blocks/', import.meta.url);
const posts = readdirSync(folder)
  .filter((name) => name.endsWith('.json'))
  .map((name) => JSON.parse(readFileSync(new URL(name, folder), 'utf8')))
  .filter((post) => !post.draft);

// The fields src/pages/b/[id].json.ts writes that the Markdown uses.
const data = (post) => ({
  ...post,
  channel: { code: post.channel },
  timestamp: new Date(post.timestamp).toISOString(),
  source: post.source ?? null,
});

test('Markdown goes only to clients that name it', () => {
  // Claude Code 2.1, December 2026.
  assert.equal(prefersMarkdown('text/markdown, text/html, */*'), true);
  assert.equal(prefersMarkdown('text/markdown, text/html;q=0.9, */*;q=0.8'), true);
  assert.equal(prefersMarkdown('text/html, text/markdown;q=0.5'), false);
  assert.equal(prefersMarkdown('text/markdown;q=0, text/html'), false);
  for (const browser of ['text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8', '*/*', '', null]) {
    assert.equal(prefersMarkdown(browser), false, String(browser));
  }
});

test('every post turns into Markdown a reader can use on its own', () => {
  for (const post of posts) {
    const text = blockMarkdown(data(post));
    assert.ok(text.startsWith(`# ${post.title}\n`), post.id);
    assert.ok(text.includes(`https://pointcast.xyz/b/${post.id}/\n`) && text.includes('https://pointcast.xyz/llms.txt'), post.id);
    assert.doesNotMatch(text, /undefined|\[object Object\]|Invalid Date/, post.id);
    assert.doesNotMatch(text, /\]\(\//, `${post.id} has a link that only works on the site`);
    if (post.body) assert.ok(text.includes(post.body.trim().slice(0, 40).replace(/\]\(\//g, '](https://pointcast.xyz/')), post.id);
  }
});

test('Mike is named only on posts his own data gives him, and guest Grok Bot is named', () => {
  for (const post of posts) {
    const his = post.author === 'mike' || post.author === 'mh+cc';
    const b = byline(post.author, post.source ?? '');
    assert.equal(b.name.includes('Mike'), his, post.id);
    assert.equal(JSON.stringify(b).includes('#person'), his, post.id);
  }
  const grokPost = posts.find(({ id }) => id === '0666');
  if (grokPost) {
    assert.equal(byline(grokPost.author, grokPost.source ?? '').name, 'Grok Bot');
    assert.match(blockMarkdown(data(grokPost)), /Written by Grok Bot for PointCast/);
  }
});

test('/b/0787.md and a Markdown reader get the post; a browser gets the page', async () => {
  const post = posts.find(({ id }) => id === '0787');
  const env = {
    ASSETS: {
      fetch: async (request) => (new URL(request.url ?? request).pathname === '/b/0787.json'
        ? Response.json(data(post))
        : new Response('no', { status: 404 })),
    },
  };
  const next = async () => new Response('<h1>page</h1>', { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
  const ask = (path, accept, method = 'GET') => onRequest({
    request: new Request(`https://pointcast.xyz${path}`, { method, headers: accept ? { Accept: accept } : {} }),
    env,
    next,
    params: {},
  });
  for (const [path, accept] of [['/b/0787.md', 'text/html'], ['/b/0787', 'text/markdown, text/html, */*'], ['/b/0787/', 'text/markdown']]) {
    const answer = await ask(path, accept);
    assert.equal(answer.headers.get('Content-Type'), 'text/markdown; charset=utf-8', path);
    assert.equal(answer.headers.get('Vary'), 'Accept');
    assert.equal(answer.headers.get('Link'), '<https://pointcast.xyz/b/0787/>; rel="canonical"');
    assert.match(await answer.text(), /^# The earliest sunset already happened\n[\s\S]*\n- Written by Claude Code for PointCast\n/);
  }
  const page = await ask('/b/0787/', 'text/html,*/*;q=0.8');
  assert.equal(await page.text(), '<h1>page</h1>');
  assert.equal(page.headers.get('Vary'), 'Accept');
  assert.equal(await (await ask('/b/0787.md', '', 'HEAD')).text(), '');
  assert.equal(await (await ask('/b/9999.md', '')).text(), '<h1>page</h1>', 'an unknown post falls through to the site, which answers 404');
  assert.equal(await (await ask('/b/0787.json', '')).text(), '<h1>page</h1>', 'data files are untouched');
});

test('root middleware lets slashless /b/0787 and /b/0787.md reach block Markdown negotiation and Vary: Accept', async () => {
  const prevRewriter = globalThis.HTMLRewriter;
  globalThis.HTMLRewriter = class { on() { return this; } transform(res) { return res; } };
  try {
  const post = posts.find(({ id }) => id === '0787');
  const assetHits = [];
  const env = {
    ASSETS: {
      fetch: async (request) => {
        const path = new URL(request.url ?? request).pathname;
        assetHits.push(path);
        if (path === '/b/0787.json') return Response.json(data(post));
        if (path === '/b/0787/') return new Response('<!doctype html><html><head><title>0787</title></head><body><h1>page</h1></body></html>', { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
        return new Response('no', { status: 404 });
      },
    },
  };
  const runThroughMiddleware = (path, accept) => {
    const req = new Request(`https://pointcast.xyz${path}`, { headers: accept ? { Accept: accept } : {} });
    return middleware({
      request: req,
      env,
      next: (r) => onRequest({
        request: r ?? req,
        env,
        next: async () => new Response('fallback', { status: 404 }),
        params: {},
      }),
    });
  };

  // Claude Code Accept header on slashless /b/0787 must return Markdown, not static HTML.
  const mdRes = await runThroughMiddleware('/b/0787', 'text/markdown, text/html, */*');
  assert.equal(mdRes.status, 200);
  assert.equal(mdRes.headers.get('Content-Type'), 'text/markdown; charset=utf-8');
  assert.equal(mdRes.headers.get('Vary'), 'Accept');
  assert.match(await mdRes.text(), /^# The earliest sunset already happened\n/);

  // Browser Accept header on slashless /b/0787 must serve HTML with Vary: Accept.
  const htmlRes = await runThroughMiddleware('/b/0787', 'text/html,application/xhtml+xml,*/*;q=0.8');
  assert.equal(htmlRes.status, 200);
  assert.match(htmlRes.headers.get('Content-Type') || '', /^text\/html/);
  assert.match(htmlRes.headers.get('Vary') || '', /\bAccept\b/i);

  // /b/0787.md must not probe /b/0787.md/ in ASSETS.
  assetHits.length = 0;
  const dotMd = await runThroughMiddleware('/b/0787.md', 'text/html,*/*;q=0.8');
  assert.equal(dotMd.status, 200);
  assert.equal(dotMd.headers.get('Content-Type'), 'text/markdown; charset=utf-8');
  assert.equal(assetHits.includes('/b/0787.md/'), false);
  } finally {
    globalThis.HTMLRewriter = prevRewriter;
  }
});
