/**
 * Two dozen of the cards are also a video, a real file somebody can put in a text or a post: public/weightless/clips.
 * SHELVES is how pointcast.xyz/clips/ lays them out. BYTES is the exact size of each file, because an iPhone takes a video in pieces
 * and the pieces are cut by size (src/lib/server/film-slices.ts). tests/for-film.test.mjs checks both against the files.
 */
import { tidy } from './asks.mjs';
import { DECK, said } from './deck.mjs';

export const SHELVES = {
  ask: ['to get talking', ['cake', 'window', 'mugs', 'pineapple', 'hotdog', 'view', 'job', 'call']],
  how: ['how are you', ['how', 'toolong', 'ate', 'there']],
  great: ['do great', ['gotthis', 'stage', 'luck', 'unmute']],
  well: ['get well', ['getwell', 'soup', 'mend', 'dentist']],
  day: ['any day', ['birthday', 'thanks', 'miss', 'newyear']],
};
export const BYTES = { cake: 1997671, window: 1820837, mugs: 1858265, pineapple: 1915952, hotdog: 1957049, view: 1843659, job: 1850323, call: 1789451, how: 1829818, toolong: 1872526, ate: 1830798, there: 1835272, gotthis: 2242258, stage: 2015246, luck: 2053769, unmute: 2273213, getwell: 2184440, soup: 2174105, mend: 2223251, dentist: 2087656, birthday: 2529479, thanks: 2350382, miss: 2218881, newyear: 2594910 };
/** the video of a card, if it has one */
export function clipOf(id) {
  if (!Object.hasOwn(BYTES, id)) return null; const slug = DECK[id].slug || tidy(said(DECK[id]));
  return { slug, page: `/clips/${slug}`, file: `/weightless/clips/${slug}.mp4`, play: `/clips/play/${slug}`, still: `/weightless/clips/${slug}.jpg`, bytes: BYTES[id] };
}
export const clipIds = () => Object.values(SHELVES).flatMap(([, ids]) => ids).filter((id) => Object.hasOwn(BYTES, id));
export const clipNamed = (slug) => clipIds().find((id) => clipOf(id).slug === slug) || '';
/** What a phone needs to play it right in the message: the file itself, and a still of the same shape, because it puts bars beside a video that doesn't match its picture. */
export function playsInMessage(id, site) {
  const c = clipOf(id); if (!c) return null; const tags = (o) => Object.entries(o).map(([key, value]) => `<meta property="og:${key}" content="${value}">`).join('');
  return { still: tags({ image: site + c.still, 'image:width': 720, 'image:height': 900 }), video: tags({ video: site + c.file, 'video:secure_url': site + c.file, 'video:type': 'video/mp4', 'video:width': 720, 'video:height': 900 }) };
}
