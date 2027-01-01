// Pickup: what it says at the end, and what's in a link. No screen in here, so Node can check it.
import { PLACES, TOOLS } from './places.js';

/** Things you can add when you set it up yourself. */
export const FLAGS = {
  w: { name: 'Wind', put: (p) => { p.wind = { x: 0.32, y: 0.12 }; } },
  d: { name: 'Somebody’s dog', put: (p) => { p.dog = true; } },
  o: { name: 'The neighbors’ balls', put: (p) => { p.orange = Math.max(4, Math.round(p.n / 4)); } },
  k: { name: 'Lights off', put: (p) => { p.dark = 9; p.look = { ...p.look, ground: '#37465f', court: '#23466e', kitchen: '#2c5684', lines: '#dfe6f2', sky: '#0e1830', sun: '#8fa8dc', dark: true, wood: false }; } },
  s: { name: 'A drain', put: (p) => { p.drain = { x: 3.4, y: Math.round(p.l * 0.25), r: 17 }; } },
};
const LETTER = { hands: 'h', tube: 't', roller: 'r', mower: 'm', blower: 'b' };

export function ending({ steps, par, best, dare, theirs = 0, lost = 0 }) {
  if (dare) return steps < dare ? 'You beat them. Send it back.' : steps === dare ? 'A tie. Neither of you gets to talk about it.' : `${steps - dare} more than they took. The basket’s still there.`;
  if (best && steps < best) return `Nobody here knew it could be done in ${steps}. Please send it to somebody.`;
  if (best && steps === best) return 'That’s the shortest way we know. He’s taken his glasses off.';
  if (par && steps < par) return best ? `You beat the pickle. We know a way to do it in ${best}.` : 'You beat the pickle. He wants to see the map.';
  if (theirs > 1) return `The neighbors would like a word about ${theirs} of those.`;
  if (lost) return lost > 1 ? 'The third floor has some of your balls.' : 'The third floor has your ball.';
  if (!par) return 'You got them all.';
  if (steps === par) return 'A tie. He’s calling it his.';
  const r = steps / par;
  if (r < 1.08) return 'So close he’s put his glasses back on.';
  if (r < 1.25) return 'He says that’s about right for a first basket.';
  if (r < 1.6) return 'He took the long way once too. In 1987.';
  return 'You got them all, and your steps in.';
}

export function shareText({ place, day, steps, par, number }) {
  const [y, m, d] = day.split('-').map(Number);
  const date = new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
  const head = place.day ? `Pickup, ${date}` : place.mine ? `Pickup, ${place.n} balls` : `Pickup: ${place.name.replace(/^The /, 'the ')}`;
  const tag = place.day ? `${number}-${steps}` : place.mine ? `${place.code}-${steps}` : `${place.id}-${steps}`;
  return `${head}\n${steps} steps.${par ? ` The pickle took ${par}.` : ''}\nhttps://pointcast.xyz/pickup/#${tag}`;
}

/** my.whole.60.wd.trm.12345 */
export function writeSetup({ place, n, more, tools, seed }) {
  return `#my.${place}.${n}.${more.join('') || '-'}.${tools.map((t) => LETTER[t]).join('')}.${seed}`;
}
function setupPlace(id, n, flags, letters, seed, code) {
  const base = PLACES.find((p) => p.id === id);
  const tools = Object.keys(LETTER).filter((t) => letters.includes(LETTER[t]));
  if (!base || !tools.some((t) => t === 'tube' || t === 'hands')) return null;
  const p = { ...base, half: false, n: Math.max(5, Math.min(150, n)), tools, seed, orange: 0, wind: null, drain: null, dog: false, dark: base.dark, mine: true, code };
  for (const f of flags) FLAGS[f]?.put(p);
  if (!tools.includes('tube')) p.things = p.things.map((t) => ({ ...t, under: false }));
  if (tools.includes('tube')) p.tools = ['tube', ...tools.filter((t) => t !== 'tube')];
  return p;
}
export function readLink(hash) {
  const h = String(hash || '').replace(/^#/, '');
  let m = /^(\d{5})(?:-(\d{1,4}))?$/.exec(h);
  if (m) return { kind: 'day', day: Number(m[1]), steps: m[2] ? Number(m[2]) : null };
  m = /^([a-z]+)(?:-(\d{1,4}))?$/.exec(h);
  if (m && PLACES.some((p) => p.id === m[1])) return { kind: 'place', id: m[1], steps: m[2] ? Number(m[2]) : null };
  m = /^(my\.([a-z]+)\.(\d{1,3})\.([wdoks]+|-)\.([htrmb]+)\.(\d{1,7}))(?:-(\d{1,4}))?$/.exec(h);
  if (m) { const p = setupPlace(m[2], Number(m[3]), m[4] === '-' ? '' : m[4], m[5], Number(m[6]), m[1]); if (p) return { kind: 'setup', id: m[1], place: p, steps: m[7] ? Number(m[7]) : null }; }
  return null;
}
export { TOOLS };
