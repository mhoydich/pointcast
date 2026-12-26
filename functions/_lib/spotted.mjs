// "spotted" (officenoun.xyz/spotted/): the rules. Somebody prints a sheet and puts it up. It has a number.
// Somebody else walks past, scans it and says where, in a few words. No Cloudflare, no database, no network in here.
import { badWords, clean, pretends } from './desks.mjs';

export const KINDS = ['poster', 'tabs', 'cards'];
export const PLACE_MAX = 40;
export const NAME_MAX = 24;
export const SHEETS_A_DAY = 12;
export const SHEETS_A_DAY_ALL = 2000;
export const SPOTS_A_DAY = 8;
export const SPOTS_A_DAY_ALL = 3000;
export const LATEST = 60;
export const MAX_BODY = 1024;
export const HIDDEN_URL = 'https://officenoun.xyz/spotted/hidden.json';

const no = (why) => ({ ok: false, why });
export const parseSheet = (v) => { const s = String(v ?? ''); return /^[1-9]\d{0,8}$/.test(s) ? Number(s) : null; };

/** Where somebody saw one, in their own words: { ok, place, name } or { ok: false, why }. */
export function readSpot(body) {
  if (typeof body?.place !== 'string') return no('place');
  const place = clean(body.place);
  // a town's plenty. three digits in a row is a street number, a zip code, a phone number or a point on a map
  if (/\p{N}{3}/u.test(place) || /\p{N}\s*[°.,]\s*\p{N}{2}/u.test(place)) return no('exact');
  if (!place || [...place].length > PLACE_MAX || !/\p{L}/u.test(place)) return no('place');
  if (body.name != null && typeof body.name !== 'string') return no('name');
  const name = clean(body.name ?? '');
  if ([...name].length > NAME_MAX) return no('name');
  if (badWords(place) || badWords(name) || (name && pretends(name))) return no('words');
  return { ok: true, place, name };
}
