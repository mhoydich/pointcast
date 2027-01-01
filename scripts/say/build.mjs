/* Makes pointcast.xyz/say/ and pointcast.xyz/es/say/ from en.txt and es.txt: node scripts/say/build.mjs
 * One page for each moment, with the words in the page itself, so they're there without a script, for a screen reader, a search engine or an assistant.
 * The pictures for the links are made by scripts/say/pictures.py. */
import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { ALSO, GROUPS, NAME, WORDS, HELP } from './pages.mjs';

const root = new URL('../../', import.meta.url), read = (p) => readFileSync(new URL(p, root), 'utf8'), site = 'https://pointcast.xyz';
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const SLOT = /\[(name|nombre|your name|tu nombre)\]/;

export function parse(text) {
  const pages = {}; let p;
  text.split('\n').forEach((line, i) => {
    let m;
    if (!line.trim()) return;
    if ((m = line.match(/^# ([a-z-]+)$/))) { if (pages[m[1]]) throw new Error(`${m[1]} is there twice`); p = pages[m[1]] = { slug: m[1], parts: [{ head: '', lines: [] }], not: [] }; }
    else if ((m = line.match(/^## (.+)$/))) p.parts.push({ head: m[1], lines: [] });
    else if ((m = line.match(/^- (.+)$/))) p.parts.at(-1).lines.push(m[1]);
    else if ((m = line.match(/^not: (.+?) \| (.+)$/))) p.not.push([m[1], m[2]]);
    else if ((m = line.match(/^(title|first): (.+)$/))) p[m[1]] = m[2];
    else if ((m = line.match(/^(find|send): (.+)$/))) p[m[1]] = m[2].split(m[1] === 'find' ? / \| / : /, /);
    else if (line === 'help:') p.help = true;
    else throw new Error(`line ${i + 1}: ${line}`);
  });
  return pages;
}

// [name] waits for a name, [your name] waits for yours, and anything else in brackets is an example to change
const words = (s) => esc(s).split(/(\[[^\]]+\])/).map((x) => (x[0] !== '[' ? x : SLOT.test(x) ? `<b class="${/your|tu/.test(x) ? 'me' : 'who'}">${x}</b>` : `<span class="mine">${x.slice(1, -1)}</span>`)).join('');
const plain = (s) => s.replace(/\[([^\]]+)\]/g, (x, y) => (SLOT.test(x) ? x : y));
const list = (lines) => `<ul class="lines">\n${lines.map((l) => `<li><p>${words(l)}</p></li>`).join('\n')}\n</ul>`;

const door = read('public/hi/index.html'), notice = (door.match(/<template id="(?:calls|aid|gone|danger)">[\s\S]*?<\/template>/g) ?? []).join('\n');
const gift = (id, lang) => {
  const m = door.match(new RegExp(`<a href="/${id}/"><i class="t"><img[^>]*></i><div lang="en"><b>(.*?)</b><span>(.*?)</span></div><div lang="es"><b>(.*?)</b><span>(.*?)</span></div></a>`));
  if (!m) throw new Error(`the front door has no ${id}`);
  return `<li><a href="${lang === 'es' && existsSync(new URL(`public/es/${id}/`, root)) ? '/es' : ''}/${id}/"><img src="/hi/s/${id}.jpg" width="330" height="330" alt="" loading="lazy" decoding="async"><b>${lang === 'es' ? m[3] : m[1]}</b><span>${lang === 'es' ? m[4] : m[2]}</span></a></li>`;
};

const base = (lang) => (lang === 'es' ? '/es/say/' : '/say/');
function shell({ lang, path, title, desc, alt, ld, body, cls }) {
  const other = lang === 'es' ? 'en' : 'es', url = site + base(lang) + path, W = WORDS[lang];
  return `<!doctype html>
<html lang="${lang}">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" media="(prefers-color-scheme:light)" content="#e9f0f2">
<meta name="theme-color" media="(prefers-color-scheme:dark)" content="#0f1d23">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="en" href="${site}${base('en')}${path}">
<link rel="alternate" hreflang="es" href="${site}${base('es')}${path}">
<link rel="alternate" hreflang="x-default" href="${site}${base('en')}${path}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="PointCast">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:locale" content="${lang === 'es' ? 'es_MX' : 'en_US'}">
<meta property="og:image" content="${url}card.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(alt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${url}card.jpg">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/weightless/jost.css">
<link rel="stylesheet" href="/say/say.css">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
<body class="${cls}" data-copy="${esc(W.copy)}" data-copied="${esc(W.copied)}" data-send="${esc(W.send)}" data-unnamed="${esc(W.unnamed)}" data-byhand="${esc(W.byhand)}">
<header><a id="home" href="${path ? base(lang) : lang === 'es' ? '/es/hi/' : '/hi/'}">${path ? W.say : 'pointcast'}</a><a id="other" href="${base(other)}${path}" lang="${other}" hreflang="${other}">${W.other}</a></header>
<main>
${body}
</main>
<footer><p>${W.foot}</p><p><a href="${lang === 'es' ? '/es/hi/' : '/hi/'}">${lang === 'es' ? 'regalos para mandar por mensaje' : 'things to send'}</a> · <a href="/">pointcast</a></p></footer>
<p id="told" role="status" aria-atomic="true"></p>
<script src="/say/say.js"></script>
</html>
`;
}
const short = (s, n = 155) => (s.length <= n ? s : `${s.slice(0, s.lastIndexOf(' ', n - 1)).replace(/[,;:.¿¡«“]+$/, '')}…`);
const quote = (s, lang) => (lang === 'es' ? `«${s.replace(/[.]$/, '')}»` : `“${s}”`);

export function build() {
  const text = { en: parse(read('scripts/say/en.txt')), es: parse(read('scripts/say/es.txt')) }, order = GROUPS.flatMap((g) => g[2]), out = {}, put = (p, s) => { out[p] = s; };
  for (const lang of ['en', 'es']) {
    const P = text[lang], W = WORDS[lang], dir = lang === 'es' ? 'public/es/say/' : 'public/say/';
    for (const s of order) if (!P[s]) throw new Error(`${lang} has no ${s}`);
    for (const s of Object.keys(P)) if (!order.includes(s)) throw new Error(`${s} isn't in a group`);
    for (const [id, name, slugs] of GROUPS) for (const slug of slugs) {
      const p = P[slug], lines = p.parts.flatMap((x) => x.lines), called = lines.some((l) => /\[(name|nombre)\]/.test(l)), mine = lines.some((l) => /\[/.test(l.replace(/\[(name|nombre)\]/g, ''))), who = (NAME[slug] ?? NAME.any)[lang];
      const title = `${W.say} ${p.title}`, show = lines.filter((l) => !/\[/.test(l)).slice(0, 2), help = p.help ? `<section class="help">${HELP[slug][lang].replace(/@- ([\s\S]*?)@/, (_, l) => list([l]))}</section>` : '';
      if (p.help && !HELP[slug]) throw new Error(`${slug} needs its numbers`);
      const near = slugs.filter((x) => x !== slug);
      put(`${dir}${slug}/index.html`, shell({ lang, path: `${slug}/`, title, desc: short(show.map((l) => quote(l, lang)).join(' ') + (lang === 'es' ? ' y otras ideas para mandar tal como están.' : ' and more you can send just as they are.')), alt: lang === 'es' ? `${title}. debajo, unos mensajes sin enviar: ${show.map((l) => quote(l, lang)).join(' ')}` : `${title}. under it, a few unsent messages: ${show.map((l) => quote(l, lang)).join(' ')}`, cls: `page ${id}`,
        ld: { '@context': 'https://schema.org', '@type': 'WebPage', name: title, url: site + base(lang) + slug + '/', inLanguage: lang, isPartOf: { '@type': 'CollectionPage', name: W.title, url: site + base(lang) }, mainEntity: { '@type': 'Question', name: `${title}?`, acceptedAnswer: { '@type': 'Answer', text: `${p.first} ${lines.map((l) => quote(plain(l), lang)).join(' ')}` } } },
        body: `<h1>${esc(p.title)}</h1>
<p class="first">${esc(p.first)}</p>
${help}${called ? `<label class="name" hidden>${esc(who)}<input id="name" autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="40" dir="auto"></label>\n` : ''}<p class="tip" hidden>${esc(W.tip)}${mine ? ` ${esc(W.mine)}` : ''}</p>
${p.parts.map((x) => (x.head ? `<h2>${words(x.head)}</h2>\n` : '') + list(x.lines)).join('\n')}
<section class="not"><h2>${esc(W.not)}</h2>
${p.not.map(([q, why]) => `<p><del>${esc(q)}</del></p><p class="why">${esc(why)}</p>`).join('\n')}</section>
<section class="gifts"><h2>${esc(W.gifts)}</h2><ul>
${p.send.map((g) => gift(g, lang)).join('\n')}
</ul></section>
<nav class="near"><h2>${esc(W.near)}</h2><ul>
${near.map((x) => `<li><a href="${base(lang)}${x}/">${esc(P[x].title)}</a></li>`).join('\n')}
<li><a class="all" href="${base(lang)}">${esc(W.all)}</a></li>
</ul></nav>` }));
    }
    put(`${dir}index.html`, shell({ lang, path: '', title: `${W.title}?`, desc: W.desc, alt: lang === 'es' ? 'un chat. a la izquierda: hola. esta mañana se murió bizcocho. a la derecha, tres puntos que no se deciden.' : 'a chat. on the left: hey. biscuit died this morning. on the right, three dots that can’t make up their mind.', cls: 'index',
      ld: { '@context': 'https://schema.org', '@type': 'CollectionPage', name: `${W.title}?`, url: site + base(lang), inLanguage: lang, description: W.desc, mainEntity: { '@type': 'ItemList', itemListElement: order.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: `${W.say} ${P[s].title}`, url: site + base(lang) + s + '/' })) } },
      body: `<div class="chat" aria-hidden="true"><p>${lang === 'es' ? 'hola. esta mañana se murió bizcocho.' : 'hey. biscuit died this morning.'}</p><p class="dots"><i></i><i></i><i></i></p></div>
<h1>${esc(W.title)}</h1>
<p class="first">${esc(W.lead)}</p>
<label class="find" hidden>${esc(W.find)}<input id="q" type="search" autocomplete="off" autocapitalize="none" spellcheck="false" enterkeyhint="search" maxlength="140" dir="auto"></label>
<div id="notice" tabindex="-1" role="status" aria-atomic="true"></div>
<p id="none" hidden>${esc(W.none)}</p>
<ul id="found" hidden></ul>
<div id="moments">
${GROUPS.map(([id, name, slugs]) => `<section class="${id}"><h2>${esc(name[lang])}</h2><ul>
${slugs.map((s) => `<li data-find="${esc([s.replace(/-/g, ' '), ...P[s].find, ALSO[s].replace(/\+/g, ' ')].join(' | '))}"><a href="${base(lang)}${s}/">${esc(P[s].title)}</a></li>`).join('\n')}
</ul></section>`).join('\n')}
</div>
${notice}` }));
    put(lang === 'es' ? 'public/es/say/all.txt' : 'public/say/all.txt', `${W.title}? ${site}${base(lang)}\n${W.desc}\n${lang === 'es' ? '[nombre] es para el nombre. lo demás entre corchetes es un ejemplo para cambiar.' : '[name] is for the name. anything else in brackets is an example to change.'}\n\n` + order.map((s) => { const p = P[s]; return `${W.say} ${p.title}\n${site}${base(lang)}${s}/\n${p.first}\n${p.help ? `${HELP[s][lang].replace(/@- ([\s\S]*?)@/, '- $1').replace(/<\/(?:p|h2)>/g, '\n').replace(/<[^>]+>/g, '').trim()}\n` : ''}${p.parts.map((x) => (x.head ? `${x.head}:\n` : '') + x.lines.map((l) => `- ${l}`).join('\n')).join('\n')}\n${p.not.map(([q, why]) => `${W.not}: ${q} (${why})`).join('\n')}\n`; }).join('\n'));
  }
  return { out, text, order };
}
if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split('/').slice(-3).join('/'))) {
  const { out } = build(); let n = 0;
  for (const [p, s] of Object.entries(out)) { const u = new URL(p, root); mkdirSync(new URL('./', u), { recursive: true }); writeFileSync(u, s); n += s.length; }
  console.log(Object.keys(out).length, 'files', Math.round(n / 1024), 'KB');
}
