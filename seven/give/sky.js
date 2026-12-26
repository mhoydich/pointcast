// sky.js: where the stars are, for somebody standing somewhere, now. Good to about a third of a degree, which is less than a finger.
import { ra, dec, COUNT } from './stars.js';
import { ZONES } from './zones.js';
const TAU = Math.PI * 2, D = Math.PI / 180, mod = (a, n) => ((a % n) + n) % n;
const days = (ms) => ms / 864e5 + 2440587.5 - 2451545; // days since noon, January 1, 2000
// Local sidereal time in radians: which way the sky is turned.
export const turn = (ms, lon) => mod((280.46061837 + 360.98564736629 * days(ms) + lon) * D, TAU);
// alt: height above the horizon. az: compass direction, 0 north, a quarter turn is east. Radians.
export function altaz(r, d, lat, lst) {
  const H = lst - r, p = lat * D, s = Math.sin(d) * Math.sin(p) + Math.cos(d) * Math.cos(p) * Math.cos(H);
  return { alt: Math.asin(Math.max(-1, Math.min(1, s))), az: mod(Math.atan2(-Math.cos(d) * Math.sin(H), Math.sin(d) * Math.cos(p) - Math.cos(d) * Math.sin(p) * Math.cos(H)), TAU) };
}
const equator = (lon, lat, n) => { const e = (23.4393 - 3.563e-7 * n) * D; return { ra: mod(Math.atan2(Math.sin(lon) * Math.cos(e) - Math.tan(lat) * Math.sin(e), Math.cos(lon)), TAU), dec: Math.asin(Math.sin(lat) * Math.cos(e) + Math.cos(lat) * Math.sin(e) * Math.sin(lon)) }; };
export function sun(ms) { const n = days(ms), g = (357.528 + .9856003 * n) * D, l = (280.46 + .9856474 * n + 1.915 * Math.sin(g) + .02 * Math.sin(2 * g)) * D; return { ...equator(l, 0, n), lon: l }; }
export function moon(ms) {
  const n = days(ms), L = 218.316 + 13.176396 * n, M = (134.963 + 13.064993 * n) * D, F = (93.272 + 13.22935 * n) * D, E = (297.85 + 12.190749 * n) * D, m = (357.529 + .98560028 * n) * D;
  const lon = (L + 6.289 * Math.sin(M) + 1.274 * Math.sin(2 * E - M) + .658 * Math.sin(2 * E) + .214 * Math.sin(2 * M) - .186 * Math.sin(m) - .114 * Math.sin(2 * F) + .059 * Math.sin(2 * E - 2 * M) + .057 * Math.sin(2 * E - m - M) + .053 * Math.sin(2 * E + M) + .046 * Math.sin(2 * E - m)) * D;
  const lat = (5.128 * Math.sin(F) + .281 * Math.sin(M + F) + .278 * Math.sin(M - F) + .173 * Math.sin(2 * E - F)) * D, s = sun(ms).lon;
  return { ...equator(lon, lat, n), lit: (1 - Math.cos(lon - s) * Math.cos(lat)) / 2, waxing: mod(lon - s, TAU) < Math.PI };
}
// A guess at where you are from your clock's time zone. Never leaves the page.
export function place(zone) {
  try { zone ||= Intl.DateTimeFormat().resolvedOptions().timeZone; } catch { /* no zone */ }
  const old = { 'US/Pacific': 'America/Los_Angeles', 'US/Eastern': 'America/New_York', 'US/Central': 'America/Chicago', 'US/Mountain': 'America/Denver', 'Asia/Calcutta': 'Asia/Kolkata', 'Asia/Saigon': 'Asia/Ho_Chi_Minh', 'Europe/Kiev': 'Europe/Kyiv', 'Europe/Amsterdam': 'Europe/Brussels', 'Europe/Oslo': 'Europe/Berlin', 'Europe/Stockholm': 'Europe/Berlin', 'Europe/Copenhagen': 'Europe/Berlin', 'Atlantic/Reykjavik': 'Africa/Abidjan' }[zone] || zone;
  const row = ZONES.split('\n').find((l) => l.startsWith(old + ' '));
  if (row) { const [, a, b] = row.split(' '); return { lat: +a, lon: +b, exact: false }; }
  return { lat: 38, lon: -new Date().getTimezoneOffset() / 4, exact: false };
}
const middle = (stars) => { let x = 0, y = 0, z = 0; for (const i of stars) { x += Math.cos(dec[i]) * Math.cos(ra[i]); y += Math.cos(dec[i]) * Math.sin(ra[i]); z += Math.sin(dec[i]); } return { ra: mod(Math.atan2(y, x), TAU), dec: Math.atan2(z, Math.hypot(x, y)) }; };
const DARK = -8 * D, UP = 12 * D; // properly dark, and clear of the rooftops
// When could they go outside and see it? -> {now, at, alt, az} | {never} | {season, at}
export function when(stars, here, from = Date.now()) {
  const c = middle(stars), look = (ms) => { const l = turn(ms, here.lon), s = sun(ms); return { ...altaz(c.ra, c.dec, here.lat, l), dark: altaz(s.ra, s.dec, here.lat, l).alt < DARK }; };
  const best = 90 - Math.abs(here.lat - c.dec / D), way = c.dec / D < here.lat ? Math.PI : 0;
  if (best < 1) return { never: true }; if (best < 13) return { low: true, az: way };
  for (let k = 0; k <= 144; k++) { const at = from + k * 6e5, v = look(at); if (v.dark && v.alt > UP) return { now: k === 0, at, alt: v.alt, az: v.az }; }
  for (let d = 5; d < 366; d += 5) for (let k = 0; k < 144; k += 3) { const at = from + d * 864e5 + k * 6e5, h = new Date(at).getHours(), v = look(at); if (h >= 19 && h <= 23 && v.dark && v.alt > 20 * D) return { season: true, at, alt: v.alt, az: v.az }; }
  return { never: true };
}
const WINDS = ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west'], FISTS = ['', 'one fist', 'two fists', 'three fists', 'four fists', 'five fists', 'six fists', 'seven fists'];
export const wind = (az) => WINDS[Math.round(az / TAU * 8) % 8];
// "in the south-east, about three fists up"
export const spot = (v) => (v.alt > 75 * D ? 'almost straight overhead' : 'in the ' + wind(v.az) + ', about ' + FISTS[Math.max(1, Math.min(7, Math.round(v.alt / D / 10)))] + ' up');
export function tell(v, from = Date.now()) {
  if (v.never) return 'It never comes up where you are. It’s still yours.';
  if (v.low) return 'It only just clears the horizon where you are. You’d need a flat view ' + wind(v.az) + '.';
  if (v.now) return 'It’s up right now, ' + spot(v) + '.';
  const at = new Date(Math.round(v.at / 6e5) * 6e5);
  if (v.season) return 'It’s only up in the daytime just now. Look for it on ' + at.toLocaleDateString('en-US', { month: 'long' }) + ' evenings, ' + spot(v) + '.';
  const h = at.getHours(), t = (h % 12 || 12) + (at.getMinutes() ? ':' + String(at.getMinutes()).padStart(2, '0') : '');
  return 'Look at about ' + t + (h >= 12 ? ' tonight: ' : ' in the morning: ') + spot(v) + '.';
}
// The link: #s=12.7.430&n=the%20crooked%20kite. Star numbers in the order they were picked, then the name.
export const LIMIT = 24;
export const tidy = (n) => String(n || '').normalize('NFC').replace(/[\u0000-\u001f\u007f\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff]/g, '').replace(/\s+/g, ' ').trim().slice(0, 40);
export const pack = (stars, name) => '#s=' + stars.map((i) => i.toString(36)).join('.') + (tidy(name) ? '&n=' + encodeURIComponent(tidy(name)) : '');
export function unpack(hash) {
  const q = new URLSearchParams(String(hash).replace(/^#/, '')), s = q.get('s'); if (!s) return null;
  const parts = s.split('.'), stars = parts.map((x) => (/^[0-9a-z]{1,3}$/.test(x) ? parseInt(x, 36) : NaN));
  if (stars.length < 2 || stars.length > LIMIT || stars.some((i) => !(i >= 0 && i < COUNT))) return { bad: true };
  return { stars, name: tidy(q.get('n')) };
}
