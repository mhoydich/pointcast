/**
 * /hired: Get Hired. Type a name, get a whole CC0 Noun with an office job, a
 * pfp to keep and a badge to share. A function so each shared link unfurls with
 * that person's own badge, and so the page adds no static HTML file.
 * The rules, jobs and drawing live in public/hired/core.mjs. Nothing is stored
 * unless a visitor signs the staff book, which is a public post to Loom #new-hires.
 */
import art from '../../public/nouns-money/workshop/assets/image-data.json';
import { cleanName, esc, hire, hirePath } from '../../public/hired/core.mjs';
import { PAGE } from './page';

const SITE = 'https://pointcast.xyz';

export const onRequestGet: PagesFunction = ({ request }) => {
  const q = new URL(request.url).searchParams;
  const named = cleanName(q.get('n'));
  const h = named ? hire(art, named, { head: q.get('h') ?? '', roll: q.get('v') ?? 0 }) : null;
  const path = h ? hirePath(h) : '/hired';
  const title = h ? `${h.name} got hired: ${h.job}` : 'Get Hired: your own Noun and an office job';
  const words = h
    ? `First task: ${h.task}. Type your name and get your own whole CC0 Noun, free, no wallet.`
    : 'Type your name. Get your own whole CC0 Noun, a job at the office, and a kind first task for today. Free, no wallet, yours to keep.';
  const image = `${SITE}/og${path.replace('/hired', '/hired.png')}`;
  const html = PAGE.replaceAll('%TITLE%', () => esc(title)).replaceAll('%WORDS%', () => esc(words))
    .replaceAll('%URL%', () => esc(SITE + path)).replaceAll('%IMAGE%', () => esc(image));
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=300' } });
};
