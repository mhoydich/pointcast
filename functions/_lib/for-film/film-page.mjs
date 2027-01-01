/**
 * Each of the little painted films has an address of its own: pointcast.xyz/films/birthday, in Spanish /films/birthday-es, and the ones
 * that come in more languages /films/happy-new-year-ja. Texted as a link, a phone can play it right in the message; the film itself is one tap further.
 * What there is comes from film-list.mjs, which the wall's builder writes. The page asks nothing, keeps nothing, and sends nothing until somebody picks who gets it.
 */
import { esc } from '../desks.mjs';
import { FILMS, NAMES } from './film-list.mjs';

const SITE = 'https://pointcast.xyz';
const BY = new Map(FILMS.map(([id, en, enDoes, es, esDoes, tall, langs]) => [id, { id, en, enDoes, es, esDoes, tall: Boolean(tall), langs }]));
const T = {
  en: { more: 'a little painted film to text somebody', about: 'a painted film with sound, a few seconds long. send the film itself, free.', send: 'send it', save: 'save it', wait: 'one second', again: 'tap once more', fail: 'that didn’t load. try again.', all: 'all of them', also: 'or one of these', langs: 'the words in another language', by: 'painted, animated and given its sounds by antigravity, an ai. lettering by claude, another one.', row: 'a few of them in a row', home: '/films/' },
  es: { more: 'un corto pintado para mandar por mensaje', about: 'un corto pintado, con sonido, de unos segundos. se manda el video mismo, gratis.', send: 'mandarlo', save: 'guardarlo', wait: 'un segundo', again: 'toca otra vez', fail: 'no cargó. inténtalo otra vez.', all: 'verlos todos', also: 'o uno de estos', langs: 'las palabras en otro idioma', by: 'lo pintó, lo animó y le puso sonido antigravity, una ia. las letras son de claude, otra.', row: 'varios seguidos', home: '/es/films/' },
};
/** happy-new-year-zh-hans -> the film, and the language its words are in */
export function filmAt(slug) {
  if (BY.has(slug)) return { film: BY.get(slug), lang: 'en' };
  for (const lang of Object.keys(NAMES).sort((a, b) => b.length - a.length)) {
    const film = slug.endsWith(`-${lang}`) && BY.get(slug.slice(0, -lang.length - 1));
    if (film && film.langs.includes(lang)) return { film, lang };
  }
  return null;
}
export const pathOf = (id, lang = 'en') => `/films/${id}${lang === 'en' ? '' : `-${lang}`}`;
/** every address there is, for the site map */
export const filmPaths = () => FILMS.flatMap(([id, , , , , , langs]) => langs.filter((l) => l !== 'all').map((l) => pathOf(id, l)));
/** six others: the ones hanging next to it, so a birthday stands beside a late birthday */
const near = (id) => { const at = FILMS.findIndex((f) => f[0] === id), n = FILMS.length; return [1, -1, 2, -2, 3, -3].map((k) => BY.get(FILMS[(at + k + n) % n][0])); };

export function filmPage(slug) {
  const found = filmAt(slug); if (!found) return null;
  const { film, lang } = found, ui = lang === 'es' ? 'es' : 'en', t = T[ui], words = film[ui], does = film[`${ui}Does`], file = `/films/${film.id}-${lang}.mp4`, still = `/films/${film.id}-${lang}.webp`, h = film.tall ? 1280 : 900, path = pathOf(film.id, lang);
  const other = lang === 'en' || lang === 'es' ? '' : ` (${NAMES[lang]})`, title = `${film.id === 'lunar-new-year' && ui === 'en' ? 'lunar new year: ' : ''}${words.replace(/\.$/, '')}${other} · ${t.more}`, about = `${does} ${t.about}`, name = `${film.id.replaceAll('-', ' ')}.mp4`;
  const meta = (key, value) => `<meta ${key.startsWith('og:') ? 'property' : 'name'}="${key}" content="${esc(value)}">`;
  const data = { '@context': 'https://schema.org', '@type': 'VideoObject', name: words, description: does, thumbnailUrl: SITE + still, contentUrl: SITE + file, uploadDate: '2026-12-27T10:00:00-08:00', duration: 'PT9S', inLanguage: lang };
  const langs = film.langs.filter((l) => l !== 'all' && l !== lang);
  return `<!doctype html>
<html lang="${ui}">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title>
${meta('description', about)}
${meta('theme-color', '#e7dfd0')}
${meta('referrer', 'no-referrer')}
<link rel="canonical" href="${SITE}${path}">
${film.langs.includes('es') && (lang === 'en' || lang === 'es') ? `<link rel="alternate" hreflang="en" href="${SITE}${pathOf(film.id)}"><link rel="alternate" hreflang="es" href="${SITE}${pathOf(film.id, 'es')}">` : ''}
${meta('og:type', 'video.other')}${meta('og:site_name', 'PointCast')}${meta('og:title', words)}${meta('og:description', does)}${meta('og:url', SITE + path)}
${meta('og:image', SITE + still)}${meta('og:image:width', '540')}${meta('og:image:height', film.tall ? '960' : '675')}${meta('og:image:alt', `${words} ${does}`)}
${meta('og:video', SITE + file)}${meta('og:video:secure_url', SITE + file)}${meta('og:video:type', 'video/mp4')}${meta('og:video:width', '720')}${meta('og:video:height', String(h))}
${meta('twitter:card', 'summary_large_image')}${meta('twitter:image', SITE + still)}
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/weightless/jost.css">
<style>
*{box-sizing:border-box}
html{background:#e7dfd0;color:#3d342a;-webkit-text-size-adjust:100%}
body{margin:0 auto;max-width:980px;padding:max(8px,env(safe-area-inset-top)) max(16px,env(safe-area-inset-right)) 40px max(16px,env(safe-area-inset-left));font:300 17px/1.45 Jost,Futura,"Century Gothic",system-ui,sans-serif}
a{color:inherit;text-underline-offset:3px}
:focus-visible{outline:2px solid #8a5a2b;outline-offset:3px}
header a{display:inline-block;line-height:46px;font-size:14px;letter-spacing:.035em;text-decoration:none}
main{text-align:center}
video{display:block;width:auto;height:auto;max-width:100%;max-height:min(72vh,860px);max-height:min(72svh,860px);aspect-ratio:${film.tall ? '9/16' : '4/5'};margin:4px auto 0;background:#1d1712;box-shadow:0 1px 2px #3d2c1a59,0 22px 34px -18px #3d2c1a99}
h1{margin:20px 0 2px;font-weight:400;font-size:clamp(25px,7vw,34px);line-height:1.12;text-wrap:balance}
p{margin:4px auto;max-width:32em;text-wrap:pretty}
.go{display:flex;justify-content:center;align-items:center;gap:8px 16px;flex-wrap:wrap;margin:16px 0 2px}
button,.go a{font:400 17px/1.2 Jost,system-ui,sans-serif;min-height:48px;padding:13px 24px;border-radius:30px;border:0;background:#3d342a;color:#fff8e8;cursor:pointer;text-decoration:none}
.go a{background:none;color:inherit;padding:13px 6px;text-decoration:underline}
#told{min-height:1.4em;font-size:15px}
nav{margin:6px auto 0;max-width:34em;font-size:15px}
nav a{display:inline-block;padding:9px 8px}
h2{margin:36px 0 14px;font-weight:400;font-size:19px}
ul{list-style:none;margin:0 auto;padding:0;max-width:560px;display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
li a{display:block;aspect-ratio:4/5;background:#cfc4b0;box-shadow:0 1px 2px #3d2c1a59,0 12px 16px -12px #3d2c1a80}
li img{display:block;width:100%;height:100%;object-fit:cover;object-position:50% 40%}
footer{margin-top:34px;font-size:15px;color:#5d5143;text-align:center}
</style>
<header><a href="${t.home}">← ${t.all}</a></header>
<main>
<video src="${file}" poster="${still}" width="720" height="${h}" controls playsinline preload="metadata" aria-label="${esc(`${words} ${does}`)}"></video>
<h1>${esc(words)}</h1><p>${esc(does)}</p>
<p class="go"><button id="send" type="button">${t.send}</button><a id="save" href="${file}" download="${esc(name)}">${t.save}</a></p>
<p id="told" role="status"></p>
${langs.length ? `<nav aria-label="${t.langs}">${langs.map((l) => `<a href="${pathOf(film.id, l)}" lang="${l}" hreflang="${l}">${NAMES[l]}</a>`).join('')}</nav>` : ''}
<h2>${t.also}</h2>
<ul>${near(film.id).map((f) => `<li><a href="${pathOf(f.id, ui)}" aria-label="${esc(f[ui])}"><img src="/films/${f.id}-${ui}.webp" width="540" height="${f.tall ? 960 : 675}" alt="" loading="lazy" decoding="async"></a></li>`).join('')}</ul>
</main>
<footer><p>${t.by}</p></footer>
<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>
<script>
// the film itself, handed to whichever app they pick. phones only open that list for a fresh tap, so if it took a while to arrive it asks for one more
(()=>{const b=document.getElementById('send'),told=document.getElementById('told'),says=${JSON.stringify({ send: t.send, wait: t.wait, again: t.again, fail: t.fail }).replace(/</g, '\\u003c')};let film
if(!(navigator.canShare&&navigator.share&&matchMedia('(pointer:coarse)').matches)){b.remove();document.getElementById('save').style.cssText='background:#3d342a;color:#fff8e8;padding:13px 24px;text-decoration:none';return}
const get=()=>film||(film=fetch('${file}').then(r=>{if(!r.ok)throw 0;return r.blob()}).then(x=>new File([x],${JSON.stringify(name)},{type:'video/mp4'})).catch(e=>{film=null;throw e}))
document.querySelector('video').addEventListener('play',()=>get().catch(()=>{}),{once:true})
b.onclick=async()=>{told.textContent='';b.textContent=says.wait;let f;try{f=await get()}catch{told.textContent=says.fail}b.textContent=says.send;if(!f)return
if(!navigator.canShare({files:[f]})){document.getElementById('save').click();return}
try{await navigator.share({files:[f]})}catch(e){if(e&&e.name==='NotAllowedError')told.textContent=says.again}}
})()
</script>
</html>
`;
}
