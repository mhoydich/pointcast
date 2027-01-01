// node scripts/pray-seven-pages.mjs  writes each shrine's index.html from its words.js, so the page reads as a page with no script at all.
import { readFileSync, writeFileSync } from 'node:fs'; import { join, resolve } from 'node:path'; import { pathToFileURL } from 'node:url';
const root = resolve(import.meta.dirname, '../public/pray/seven'), SITE = 'https://pointcast.xyz/pray/seven/';
export const LOOK = { wait: ['#f1e2cb', '9,8,7'], look: ['#fffaf0', '44,52,60'], 'let-go': ['#2a241d', '214,209,200'], mend: ['#f2e6d2', '18,12,8'], ask: ['#e6e6ee', '10,11,14'], write: ['#efe1d1', '11,9,8'], give: ['#e9edf6', '4,6,11'] };
const DEEP = { wait: .74, look: .74 }; // how much of the room's own dark sits behind the words
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const hex = (rgb) => '#' + rgb.split(',').map((n) => (+n).toString(16).padStart(2, '0')).join('');
// every script a room is made of, so the browser can fetch them all at once and not one after another
export const parts = (dir, files = ['scene.js', 'words.js']) => { const all = []; for (const f of files) { if (all.includes(f)) continue; all.push(f); for (const m of readFileSync(join(dir, f), 'utf8').matchAll(/^(?:import|export) .*?from '([^']+)';/gm)) files.push(m[1].startsWith('./') ? m[1].slice(2) : m[1]); } return all.sort((a, b) => b.startsWith('../') - a.startsWith('../')); };
// at: for a room outside the seven that stands in the same frame (scripts/pray-float-page.mjs)
export function page(id, w, at = {}) {
  const { url = SITE + id + '/', card = SITE + 'media/' + id + '.jpg', series = 'Seven shrines', back = 'Back to all seven shrines', kind = 'shrine', frame = '../', look = LOOK[id], deep = DEEP[id], alt = w.picture, style = '', dir = join(root, id), after = '' } = at;
  const [ink, shade] = look, a = w.about, light = id === 'let-go';
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="referrer" content="strict-origin">
<title>${esc(w.title)} · ${series} · PointCast</title>
<meta name="description" content="${esc(w.meta)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(w.title)}">
<meta property="og:description" content="${esc(w.meta)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${card}">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(alt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="${hex(shade)}">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%23${hex(shade).slice(1)}'/%3E%3Ccircle cx='16' cy='16' r='5' fill='%23${ink.slice(1)}'/%3E%3C/svg%3E">
<link rel="preload" href="${frame}media/ysabeau.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${frame}seven.css">
${parts(dir).map((f) => `<link rel="modulepreload" href="${f.startsWith('.') ? f : './' + f}">`).join('\n')}
<style>:root{--ink:${ink};--shade:${shade}${deep ? ';--deep:' + deep : ''}${light ? ';color-scheme:light' : ''}}${style}</style>
</head>
<body class="shrine">
<canvas id="view" tabindex="0" role="application" aria-label="${esc(w.picture)} Space, Enter or a tap is your hand, and the arrow keys move it." aria-describedby="line"></canvas>
<div class="over"></div><div class="under"></div>
<header class="bar"><a href="../" aria-label="${esc(w.title)}. ${back}">${esc(w.title)}</a><div><button type="button" id="sound">Sound is on</button><button type="button" id="more" aria-expanded="false" aria-controls="about">About</button></div></header>
<main class="words"><h1 class="sr">${esc(w.title)}</h1><p id="line" aria-live="polite">${esc(w.start)}</p>${after}<div id="acts" aria-live="polite"></div></main>
<aside id="about" class="about" aria-label="About this ${kind}" hidden>
<button type="button" class="shut">Close</button>
<h2>${esc(a.head)}</h2>
${a.text.map((p) => `<p>${esc(p)}</p>`).join('\n')}
<p class="real">${esc(a.real)}</p>
<small>${a.small ? esc(a.small) + '<br>' : ''}Read more: ${a.sources.map(([n, u]) => `<a href="${esc(u)}" rel="noreferrer">${esc(n)}</a>`).join('; ')}.</small>
</aside>
<noscript><style>#view,.under,.over,#sound,#more,.about .shut,.about::before{display:none}.bar{position:absolute}body.shrine{position:static;overflow:auto}.words{position:static;padding:96px 22px 10px}#line{display:none}.about{display:block!important;position:static;width:auto;max-width:640px;background:none;padding:0 22px 60px;overscroll-behavior:auto}</style></noscript>
<script type="module" onerror="const at = (i) => document.getElementById(i); document.body.classList.add('plain'); at('about').hidden = false; at('line').textContent = 'Part of this page didn’t arrive.'; at('acts').innerHTML = '<a href=&quot;&quot; onclick=&quot;location.reload(); return false&quot;>Try again</a>'">
import { open } from '${frame}seven.js';
import make from './scene.js';
import words from './words.js';
open('${id}', make, words);
</script>
</body>
</html>
`;
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  for (const id of Object.keys(LOOK)) writeFileSync(root + '/' + id + '/index.html', page(id, (await import(pathToFileURL(root + '/' + id + '/words.js'))).default));
  console.log('built', Object.keys(LOOK).join(' '));
}
