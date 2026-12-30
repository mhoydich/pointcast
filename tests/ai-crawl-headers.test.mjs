import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createServer } from 'vite';
import { isNoindexPath, isRedirectPath } from '../src/lib/seo-rules.mjs';

test('account shells use the shared noindex policy, leaving public lookalikes alone', async () => {
  for (const name of ['me', 'messages', 'messages/chain', 'messages/demo']) {
    assert.equal(isNoindexPath('/' + name), true);
    assert.equal(isNoindexPath('/' + name + '/'), true);
    const source = await readFile(new URL('../src/pages/' + name + '.astro', import.meta.url), 'utf8');
    assert.match(source, /<BlockLayout\b[^>]*\snoindex\b/);
  }
  for (const path of ['/admin/deploy/', '/admin/feedback', '/office/', '/loom/classic/', '/station/party/', '/brick-choir/park-join/', '/nouns-money/note/123/']) {
    assert.equal(isNoindexPath(path), true, path);
  }
  assert.equal(isRedirectPath('/random/'), true);
  assert.equal(isRedirectPath('/random.json'), false);
  for (const path of ['/meditate/', '/messages-in-art/', '/pray/', '/play/']) {
    assert.equal(isNoindexPath(path), false);
  }
});

test('the AI reader preserves route headers, private caching directives and JSON-LD', async (t) => {
  const server = await createServer({configFile:false,appType:'custom',logLevel:'error',optimizeDeps:{noDiscovery:true,entries:[],include:[]},server:{middlewareMode:true,hmr:false,ws:false}});
  const previous = globalThis.HTMLRewriter;
  t.after(async () => { globalThis.HTMLRewriter = previous; await server.close(); });
  let scripts;
  let selectors = [];
  globalThis.HTMLRewriter = class {
    on(selector, handler) {
      selectors.push(selector);
      if (selector === 'script') scripts = handler;
      return this;
    }
    transform(response) { return response; }
  };
  const { onRequest } = await server.ssrLoadModule('/functions/_middleware.ts');
  const visit = async (path, headers = {}, ua = 'OAI-SearchBot') => {
    selectors = [];
    return onRequest({
      request: new Request('https://pointcast.xyz' + path, { headers: {accept: 'text/html', 'user-agent': ua} }),
      env:{}, waitUntil:()=>{},
      next: async () => new Response('<html></html>', {headers: {'content-type':'text/html', ...headers}}),
    });
  };
  for (const path of ['/me/', '/messages/', '/desk/']) {
    const result = await visit(path);
    assert.equal(result.headers.get('x-robots-tag'), 'noindex');
    assert.equal(result.headers.get('cache-control'), null);
  }
  const loom = await visit('/loom/topic/test/', {'X-Robots-Tag':'noindex, follow','Cache-Control':'public, max-age=60'});
  assert.equal(loom.headers.get('x-robots-tag'), 'noindex, follow');
  assert.equal(loom.headers.get('cache-control'), 'public, max-age=60');
  for (const policy of ['no-store, max-age=0', 'private, max-age=30', 'no-cache', 'public, max-age=120']) {
    assert.equal((await visit('/pray/', {'Cache-Control':policy})).headers.get('cache-control'), policy);
  }
  const session = await visit('/pray/', {'Set-Cookie':'test=1'});
  assert.equal(session.headers.get('cache-control'), null);
  assert.equal(session.headers.get('set-cookie'), 'test=1');
  const publicPage = await visit('/meditate/');
  assert.equal(publicPage.headers.get('x-robots-tag'), 'index, follow');
  assert.match(publicPage.headers.get('x-agent-mode'), /stripped/);
  assert.ok(
    selectors.some((s) => s.includes('aside[data-dock]') && s.includes('aside.open-ad-rail') && s.includes('aside[data-loom-margin]') && s.includes('section[data-town-line]')),
    'interior pages drop repeating chrome strips in AI reading mode',
  );
  await visit('/');
  assert.ok(
    !selectors.some((s) => s.includes('aside[data-dock]')),
    'the home page keeps its own strips in AI reading mode',
  );
  assert.equal((await visit('/pray/', {}, 'Googlebot')).headers.get('x-agent-mode'), null);
  for (const [type, expected] of [['application/ld+json',false],['module',true],[null,true]]) {
    let removed = false;
    scripts.element({getAttribute:() => type,remove:() => {removed = true;}});
    assert.equal(removed, expected);
  }
});
