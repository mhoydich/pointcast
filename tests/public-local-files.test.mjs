import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const origin = 'https://pointcast.xyz';

// Static HTML attributes only: JavaScript strings may be examples, prefixes or
// unused defaults. Network availability must never make a deploy flaky.
function references(html, page) {
  const text = html.replace(/<!--[\s\S]*?-->/g, '').replace(/(<script\b[^>]*>)[\s\S]*?(<\/script\s*>)/gi, '$1$2');
  const base = new URL(page.replace(/^public/, '').replace(/index\.html$/, ''), origin);
  const baseHref = text.match(/<base\b[^>]*\bhref\s*=\s*["']([^"']+)["']/i)?.[1];
  const resolvedBase = baseHref ? new URL(baseHref, base) : base;
  const result = [];
  for (const tag of text.matchAll(/<[a-z][^>]*>/gi)) {
    for (const attr of tag[0].matchAll(/\s(href|src|poster|srcset)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/gi)) {
      const value = (attr[2] ?? attr[3] ?? attr[4]).replace(/&amp;/g, '&');
      const values = attr[1].toLowerCase() === 'srcset' && !value.startsWith('data:')
        ? value.split(',').map(part => part.trim().split(/\s+/)[0]) : [value];
      for (const raw of values) {
        if (!raw || /^(#|data:|blob:|javascript:|mailto:|tel:)/i.test(raw) || /[{}<>]/.test(raw)) continue;
        let url;
        try { url = new URL(raw, resolvedBase); } catch { continue; }
        if (url.origin !== origin || /\/api(?:\/|$)/.test(url.pathname)) continue;
        let target;
        try { target = decodeURIComponent(url.pathname); } catch { continue; }
        if (!path.posix.extname(target)) continue; // Routes are Astro/Functions' responsibility.
        result.push(target);
      }
    }
  }
  return [...new Set(result)];
}

function missing(html, page, available) {
  return references(html, page).filter(target => !available(target));
}

test('public HTML references existing local files (including redirects and generated routes)', () => {
  // The same scanner must catch a newly introduced missing image, sound or link.
  assert.deepEqual(missing('<img src="./lost.png"><audio src="../lost.mp3"></audio><a href="missing.pdf">file</a><script src="./missing.js"></script>',
    'public/example/index.html', () => false), ['/example/lost.png', '/lost.mp3', '/example/missing.pdf', '/example/missing.js']);
  assert.deepEqual(missing('<img src="/works.png"><script>const example="/absent.png"</script>',
    'public/index.html', target => target === '/works.png'), []);

  const entries = execFileSync('git', ['ls-files', '-t', '-z', '--', 'public', 'src/pages', 'media', 'functions'], { cwd: root, encoding: 'utf8' })
    .split('\0').filter(Boolean);
  // Sparse checkouts retain tracked assets without downloading gigabytes. In a
  // full deploy checkout every file is checked on disk, including deleted files.
  const sparse = new Set(entries.filter(line => line.startsWith('S ')).map(line => line.slice(2)));
  const present = file => existsSync(path.join(root, file)) || sparse.has(file);
  const redirects = readFileSync(path.join(root, 'public/_redirects'), 'utf8').split('\n')
    .filter(line => line.trim() && !line.trim().startsWith('#'))
    .map(line => {
      const [pattern, destination] = line.trim().split(/\s+/);
      return { destination, rule: new RegExp(`^${pattern.split('*').map(p => p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('(.*)')}$`) };
    });
  const generated = new Set(['/sitemap-index.xml']); // @astrojs/sitemap, astro.config.mjs
  const available = target => present(`public${target}`) || present(`src/pages${target}.ts`) ||
    present(`src/pages${target}.js`) || present(`src/pages${target}.astro`) ||
    present(`functions${target}.ts`) || present(`functions${target}.js`) ||
    generated.has(target) || redirects.some(({ rule, destination }) => {
      const match = target.match(rule);
      if (!match) return false;
      const resolved = destination.replace(':splat', match[1] || '');
      const media = resolved.match(/^https:\/\/cdn\.jsdelivr\.net\/gh\/mhoydich\/pointcast@[^/]+\/(media\/[^?#]+)/);
      return media ? present(media[1]) : true;
    });
  const failures = [];
  for (const entry of entries) {
    const page = entry.slice(2);
    if (!page.startsWith('public/') || !page.endsWith('.html') || !existsSync(path.join(root, page))) continue;
    for (const target of missing(readFileSync(path.join(root, page), 'utf8'), page, available)) failures.push(`${page} -> ${target}`);
  }
  assert.deepEqual(failures, [], `Missing local files:\n${failures.join('\n')}`);
});
