import { readFileSync } from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';

const read = (path, encoding = 'utf8') => readFileSync(new URL('../' + path, import.meta.url), encoding);
const routes = [
  '/froggos/el-segundo/', '/loom/chapel/', '/loom/last-light/',
  '/loom/super-micro/', '/micro-club/', '/pond-radio/',
  '/pond-radio/story/', '/pray/giant-flame/', '/soup/',
];
const origin = 'https://pointcast.xyz';

test('public editions have one discovery entry and a site search and reading guide link', () => {
  const sitemap = read('src/pages/sitemap-discovery.xml.ts');
  const search = read('src/pages/search.astro');
  const guide = read('public/llms.txt');
  for (const path of routes) {
    assert.equal(sitemap.split("'" + origin + path + "'").length - 1, 1, path);
    assert.equal(search.split("slug: '" + path + "'").length - 1, 1, path);
    assert.ok(guide.includes('(' + origin + path + ')'), path);
    const page = read('public' + path + 'index.html');
    assert.match(page, /<title>[^<]+<\/title>/i, path);
    assert.match(page, /<h1\b/i, path);
    assert.match(page, /<meta name="description" content="[^"]+"/i, path);
    assert.ok(page.includes('<link rel="canonical" href="' + origin + path + '"'), path);
    assert.doesNotMatch(page, /<meta[^>]*noindex/i, path);
  }
});

test('shareable images match the art embedded in the standalone editions', () => {
  for (const [path, image, source] of [
    ['/pond-radio/', '/pond-radio/story/cover.jpg', '/pond-radio/story/'],
    ['/pond-radio/story/', '/pond-radio/story/cover.jpg', '/pond-radio/story/'],
    ['/soup/', '/soup/poster.webp', '/soup/'],
  ]) {
    const page = read('public' + path + 'index.html');
    const head = page.split('</head>')[0];
    assert.match(head, /<head>/i, path);
    assert.ok(page.includes('</head><body>'), path);
    assert.ok(head.includes('property="og:url" content="' + origin + path + '"'), path);
    assert.ok(head.includes('property="og:image" content="' + origin + image + '"'), path);
    assert.ok(head.includes('name="twitter:image" content="' + origin + image + '"'), path);
    const art = read('public' + image, 'base64');
    assert.ok(art.length > 0 && read('public' + source + 'index.html').includes(';base64,' + art + '"'), image);
  }
});

test('editions with relative assets use the query-preserving directory redirect', () => {
  const middleware = read('functions/_middleware.ts');
  const start = middleware.lastIndexOf("if ((isGet || request.method === 'HEAD') && [", middleware.indexOf("'/micro-club',"));
  const end = middleware.indexOf('return Response.redirect(target.toString(), 301)', start);
  assert.ok(start >= 0 && end > start);
  const redirect = middleware.slice(start, end);
  for (const path of ['/micro-club', '/froggos/el-segundo', '/soup']) {
    assert.ok(redirect.includes("'" + path + "'"), path);
  }
  assert.ok(redirect.includes("new URL(url.pathname + '/', url.origin)"));
  assert.ok(redirect.includes('target.search = url.search'));
});
