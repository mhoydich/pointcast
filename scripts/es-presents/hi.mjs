// The Spanish front page of the presents: public/es/hi/index.html, made from the Spanish that /hi/ already holds.
//
//   node scripts/es-presents/hi.mjs
//
// Run it after changing public/hi/index.html or adding a Spanish page. tests/es-hi.test.mjs says when it's out of date.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const PUBLIC = new URL('../../public/', import.meta.url);
const HOME = 'https://pointcast.xyz';
const TITLE = 'regalitos por mensaje · PointCast';
const LINE = 'flores, fuegos artificiales, un cuento para dormir con su nombre. cosas pequeñas para mandarle a alguien, gratis y sin registrarte.';
const PICTURE = 'La palabra «hi» escrita sobre el mar de noche con una bengala. El punto de la i sigue encendido.';

/** The page itself, from the English one. `hasSpanish('/hug/')` says whether /es/hug/ exists. */
export function spanishFront(hi, hasSpanish) {
  const start = hi.indexOf('<main'), end = hi.indexOf('<template');
  let head = hi.slice(0, start), body = hi.slice(start, end);
  const tail = hi.slice(end);
  const set = (key, value) => { head = head.replace(new RegExp(`(<meta (?:name|property)="${key}" content=")[^"]*`), (_, open) => open + value); };
  head = head.replace('<html lang="en"', '<html lang="es"').replace(/<title>[^<]*/, () => `<title>${TITLE}`);
  for (const key of ['description', 'og:description']) set(key, LINE);
  set('og:title', TITLE); set('og:image:alt', PICTURE); set('og:url', `${HOME}/es/hi/`);
  head = head.replace(/<link rel="alternate" hreflang[^>]*>\n?/g, '')
    .replace(/<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${HOME}/es/hi/">\n<link rel="alternate" hreflang="en" href="${HOME}/hi/">\n<link rel="alternate" hreflang="es" href="${HOME}/es/hi/">\n<link rel="alternate" hreflang="x-default" href="${HOME}/hi/">`);
  // Spanish only. The "another one" button keeps both: the script counts on two spans in it.
  const [before, mix, after] = body.split(/(<button id="mix">[\s\S]*?<\/button>)/);
  const spanish = (html) => html.replace(/<(span|div) lang="en">[\s\S]*?<\/\1>\s*/g, '');
  body = spanish(before) + mix + spanish(after);
  body = body.replace('<main id="top">', '<main id="top" class="es">')
    .replace(/(<a href=")(\/[^"#]+\/)(")/g, (all, open, path, close) => hasSpanish(path) ? `${open}/es${path}${close}` : all)
    .replace(/(<div id="ways">)([\s\S]*?)(<\/div>)/, (_, open, buttons, close) => {
      const words = ['cumpleaños', 'gracias', 'un abrazo', 'suerte', 'bravo', 'jugar'];
      let i = 0;
      return open + buttons.replace(/>[^<]+<\/button>/g, () => `>${words[i++]}</button>`) + close;
    });
  return head + body + tail;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const page = spanishFront(readFileSync(new URL('hi/index.html', PUBLIC), 'utf8'), (path) => existsSync(new URL(`es${path}index.html`, PUBLIC)));
  mkdirSync(new URL('es/hi/', PUBLIC), { recursive: true });
  writeFileSync(new URL('es/hi/index.html', PUBLIC), page);
  console.log('public/es/hi/index.html', page.length, 'characters');
}
