// Writes pointcast.xyz/offduty/ and /es/offduty/ from paintings.mjs. node scripts/offduty/build.mjs, then python3 scripts/offduty/pictures.py for the link pictures
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { PAINTINGS as P, WORDS } from './paintings.mjs';
const OUT = new URL('../../public/', import.meta.url), S = 'https://pointcast.xyz';
for (const p of P) for (const l of ['en', 'es']) p.place[l] = p.place[l].replace(/(\d) ([ap])\.( ?)m\./, (m, d, x, s) => `${d}\u00a0${x}.${s && '\u00a0'}m.`); // the time stays in one piece
const e = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const spanish = { has: (job) => existsSync(new URL(`es/${job}/index.html`, OUT)) }, N = P.length, room = P.findIndex((p) => p.wide) + 1; // the first room ends with everybody in it
const head = (w, path, title, desc, card, alt) => `<!doctype html>
<html lang="${w.lang}">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${e(title)}</title>
<meta name="description" content="${e(desc)}">
<meta name="theme-color" content="#e7e1d6" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#1c1a18" media="(prefers-color-scheme: dark)">
<meta name="referrer" content="no-referrer">
<link rel="canonical" href="${S}${w.lang === 'en' ? '' : '/es'}/${path}">
<link rel="alternate" hreflang="${w.lang === 'en' ? 'es' : 'en'}" href="${S}${w.lang === 'en' ? '/es' : ''}/${path}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="PointCast">
<meta property="og:title" content="${e(title.split(' · ')[0])}">
<meta property="og:description" content="${e(desc)}">
<meta property="og:url" content="${S}${w.lang === 'en' ? '' : '/es'}/${path}">
<meta property="og:image" content="${S}/${card}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${e(alt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${S}/${card}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/weightless/jost.css">
<link rel="stylesheet" href="/hi/gift.css">
<link rel="stylesheet" href="/offduty/offduty.css">
`;
const size = (p) => (p.wide ? [1536, 1024, 960] : [1122, 1402, 640]);
const live = (p, w, big) => { const [x, y, s] = size(p); return `<img src="/offduty/pic/${p.id}${big ? '' : '-s'}.jpg" srcset="/offduty/pic/${p.id}-s.jpg ${s}w, /offduty/pic/${p.id}.jpg ${x}w" sizes="${big ? '(min-width:900px) 620px, 94vw' : '(min-width:900px) 420px, (min-width:620px) 46vw, 92vw'}" width="${x}" height="${y}" alt="${e(p.alt[w.lang.slice(0, 2)])}"${big ? '' : ' loading="lazy" decoding="async"'}><canvas data-live="${p.id}" aria-hidden="true"></canvas>`; };
let n = 0;
for (const w of Object.values(WORDS)) {
  const l = w.lang.slice(0, 2), at = l === 'en' ? '' : '/es', put = (path, html) => { const d = new URL(`${at.slice(1)}${at ? '/' : ''}${path}`, OUT); mkdirSync(d, { recursive: true }); writeFileSync(new URL('index.html', d), html); n++; };
  const wall = (ps) => ps.map((p) => `<li${p.wide ? ' class="wide"' : ''}><a href="${at}/offduty/${p.id}/"><span class="pic">${live(p, w)}</span><b>${e(p.name[l])}</b><i>${e(p.place[l])}</i><span class="line">${e(p.line[l])}</span></a></li>`).join('\n');
  put('offduty/', head(w, 'offduty/', w.head, w.desc, 'offduty/card.jpg', w.card) + `<body>
<header><a id="home" href="/hi/">pointcast</a></header>
<main id="gallery">
<h1>${e(w.title)}</h1>
<p class="lead">${e(w.lead)}</p>
<p class="how">${e(w.how)}</p>
<p class="how"><a href="#second">${e(w.down)}</a></p>
<ol>
${wall(P.slice(0, room))}
</ol>
<h2 id="second">${e(w.second)}</h2>
<p class="lead">${e(w.shift)}</p>
<ol>
${wall(P.slice(room))}
</ol>
<footer><p>${e(w.credit)}</p><p><a href="/hi/${at ? '#es' : ''}">${e(w.more)}</a></p></footer>
</main>
<script src="/hi/gift.js"></script>
<script src="/offduty/offduty.js"></script>
</html>
`);
  P.forEach((p, i) => {
    const prev = P[(i + N - 1) % N], next = P[(i + 1) % N], words = { name: p.name[l], place: p.place[l], no: w.no(i + 1), label: w.label, wall: p.wall, dim: p.dim, paint: p.paint, sound: p.sound };
    put(`offduty/${p.id}/`, head(w, `offduty/${p.id}/`, `${p.name[l]} · ${w.title}`, `${p.place[l]}${/\.$/.test(p.place[l]) ? '' : '.'} ${p.line[l]}`, `offduty/${p.id}/card.jpg`, p.alt[l]) + `<body data-name="${p.id}">
<header><a id="home" href="/hi/">pointcast</a><a id="all" href="${at}/offduty/">${e(w.title)}</a><button id="hear">${e(w.on)}</button></header>
<main id="one"${p.wide ? ' class="wide"' : ''}>
<div id="frame"><div id="turner"><div id="front">${live(p, w, true)}</div><div id="back" aria-hidden="true"><canvas></canvas></div></div></div>
<section>
<p id="bad" role="alert"></p>
<p id="say" role="status"></p>
<h1>${e(p.name[l])}</h1>
<p id="place">${e(p.place[l])}</p>
<p id="line" aria-live="polite">${e(p.line[l])}</p>
<div class="row"><button id="write" class="go">${e(w.write)}</button><button id="turn">${e(w.turn)}</button><button id="keep">${e(w.keep)}</button></div>
<p id="status" role="status"></p>
${p.job ? `<p id="job"><a href="${at && spanish.has(p.job) ? '/es' : ''}/${p.job}/">${e(w.work(p.name[l]))}</a></p>` : p.id === 'everybody' ? `<p id="job"><a href="${at}/newyear/">${e(l === 'en' ? 'the new year page' : 'la página de año nuevo')}</a></p>` : `<p id="job"><a href="${at}/ourstreet/">${e(w.street)}</a></p>`}
</section>
<nav><a rel="prev" href="${at}/offduty/${prev.id}/">${e(prev.name[l])}</a><a href="${at}/offduty/">${e(w.all)}</a><a rel="next" href="${at}/offduty/${next.id}/">${e(next.name[l])}</a></nav>
</main>
<dialog id="desk" aria-labelledby="deskTitle">
<button id="close" type="button">${e(w.back)}</button>
<h2 id="deskTitle">${e(w.write)}</h2>
<p>${e(w.opt)}</p>
<label>${e(w.to)}<input id="to" dir="auto" autocomplete="off"></label>
<label>${e(w.note)}<textarea id="note" rows="4" dir="auto"></textarea></label>
<label>${e(w.by)}<input id="by" dir="auto" autocomplete="off"></label>
<p id="oops" role="alert"></p>
<div class="row"><button id="send" class="go">${e(w.send)}</button><button id="film">${e(w.film)}</button></div>
<div id="sent" role="status"></div>
<input id="link" readonly hidden aria-label="${e(w.link)}">
</dialog>
<script type="application/json" id="words">${JSON.stringify(words).replace(/</g, '\\u003c')}</script>
<script src="/hi/gift.js"></script>
<script src="/offduty/offduty.js"></script>
</html>
`);
  });
}
console.log(n, 'pages');
