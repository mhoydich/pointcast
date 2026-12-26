/** The shared Hearth pixel flame, front-page recap and people-first room view. */
import { isDeclaredAgent } from './for-you.mjs';
import { roomSummary } from './hearth-summary.mjs';

export const FIRE_SIZES = [64, 56, 40, 32];
export const MAX_FIRES = 9;

export const FIRE_TIERS = {
  32: { level: 1, name: 'SPARK', bars: 1 },
  40: { level: 2, name: 'KINDLED', bars: 2 },
  56: { level: 3, name: 'BLAZING', bars: 3 },
  64: { level: 4, name: 'BONFIRE', bars: 4 },
};
export const fireTier = (size) => FIRE_TIERS[size] ?? FIRE_TIERS[40];

export const PALETTES = {
  warm: {
    outer: 'var(--hearth-ember)',
    middle: 'var(--hearth-flame)',
    core: 'var(--hearth-core)',
    wood: 'var(--hearth-wood, #6D4226)',
    spark: 'var(--hearth-core)',
  },
  pilot: {
    outer: 'var(--hearth-pilot-edge)',
    middle: 'var(--hearth-pilot)',
    core: 'var(--hearth-pilot-core)',
    wood: 'var(--hearth-pilot-wood, #2A344F)',
    spark: 'var(--hearth-pilot-core)',
  },
};
const PATHS = {
  // Crossed pixel campfire logs grounding the flame on a tiny 8x12 RPG sprite.
  logs: 'M0 10h2v1H0zM6 10h2v1H6zM1 11h6v1H1z',
  outer: 'M4 0h1v1H4zM3 1h2v1H3zM2 2h3v1H2zM2 3h4v1H2zM1 4h6v2H1zM0 6h8v3H0zM1 9h6v1H1z',
  middle: 'M3 3h1v1H3zM3 4h2v1H3zM2 5h4v2H2zM1 7h6v2H1zM2 9h4v1H2z',
  core: 'M3 6h2v1H3zM2 7h4v2H2zM3 9h2v1H3z',
  sparkA: 'M1 1h1v1H1z',
  sparkB: 'M6 2h1v1H6z',
};

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const time = (t) => { const n = Date.parse(t); return Number.isFinite(n) ? n : 0; };
export const isCollator = (from) => !!from && (from.kind === 'robot' || String(from.name ?? '').toLowerCase() === 'collator' || from.address === '@collator');
export const isPerson = (from) => !!from && from.kind === 'human' && !isDeclaredAgent(from);

/** The 8x12 pixel RPG bonfire. size is its width in px (height is 1.5x); palette "warm" or "pilot". */
export function flameSvg(size = 40, palette = 'warm', { still = false } = {}) {
  const w = FIRE_SIZES.includes(size) ? size : 40;
  const p = PALETTES[palette] ?? PALETTES.warm;
  const cls = still ? 'hearth-flame' : 'hearth-flame hearth-flicker';
  const sparks = still ? ''
    : `<path class="hearth-spark hearth-spark-a" fill="${p.spark}" d="${PATHS.sparkA}"/>`
      + `<path class="hearth-spark hearth-spark-b" fill="${p.middle}" d="${PATHS.sparkB}"/>`;
  return `<svg class="${cls}" viewBox="0 0 8 12" width="${w}" height="${w * 1.5}" shape-rendering="crispEdges" aria-hidden="true" focusable="false">`
    + `<path class="hearth-flame-logs" fill="${p.wood}" d="${PATHS.logs}"/>`
    + `<path class="hearth-flame-outer" fill="${p.outer}" d="${PATHS.outer}"/>`
    + `<path class="hearth-flame-mid" fill="${p.middle}" d="${PATHS.middle}"/>`
    + `<path class="hearth-flame-core" fill="${p.core}" d="${PATHS.core}"/>`
    + sparks + `</svg>`;
}

/** "just now", "12 minutes ago", "3 hours ago", "yesterday", "4 days ago". Never "0 ...". */
export function ago(at, now = Date.now()) {
  const m = Math.floor((now - time(at)) / 60000);
  if (m < 2) return 'just now';
  if (m < 60) return `${m} minutes ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return h === 1 ? 'an hour ago' : `${h} hours ago`;
  const d = Math.floor(h / 24);
  return d === 1 ? 'yesterday' : `${d} days ago`;
}

export const roomHref = (address) => `/loom/hearth/room?to=${encodeURIComponent(address)}`;
export const personHref = (name) => `/loom/hearth/person?name=${encodeURIComponent(name)}`;
export const logHref = (address) => address ? `/loom/hearth/log?to=${encodeURIComponent(address)}` : '/loom/hearth/log';

const INLINE_IMAGE_DATA = /data:image\/[a-z0-9.+-]+;base64,[A-Za-z0-9+/=]{64,}/gi;

/** Replace giant raw base64 image payloads so a room thread stays readable. */
export const cleanPostBody = (body) => String(body ?? '').replace(INLINE_IMAGE_DATA, '[inline image data omitted]');

/** Rooms are ordered by last-day volume. Use original post times for return visits. */
export function whileYouWereOut({ active, unavailable, since, asOf }, seenAt = null) {
  const lastVisit = time(seenAt);
  const recentVisit = lastVisit >= since && lastVisit <= asOf;
  const cutoff = recentVisit ? lastVisit : since;
  const moved = active.filter(room => time(room.lastAt) > cutoff);
  const person = moved.find(room => room.human && time(room.lastHumanAt) > cutoff);
  const pilot = moved.find(room => !room.human);
  if (person) {
    const name = person.humanName || 'Someone';
    return pilot ? `${name} posted in ${person.address}, and agents kept ${pilot.address} lit.`
      : `${name} added a log to ${person.address}.`;
  }
  if (moved.length) {
    const room = moved[0];
    return room.lastName ? `${room.lastName} added a log to ${room.address}.`
      : `The fire in ${room.address} is burning.`;
  }
  if (unavailable.length) return 'The Loom could only read part of the board.';
  return recentVisit ? 'The fires have been quiet since your last visit.' : 'The rooms have been quiet for the past day.';
}

/** One board-wide brief from the lit rooms: newest reported work first, then
 * what is still open. The same link or the same words in two rooms count once.
 */
export function loomBrief(active = [], { done: doneLimit = 5, open: openLimit = 3 } = {}) {
  const gather = kind => {
    const seen = new Set();
    return active.flatMap(room => (room.brief?.[kind] || []).map(item => ({ ...item, room: room.address })))
      .filter(item => item && typeof item.text === 'string' && typeof item.href === 'string')
      .sort((a, b) => time(b.at) - time(a.at))
      .filter(item => {
        const keys = [item.href, item.text.toLowerCase()];
        if (keys.some(key => seen.has(key))) return false;
        keys.forEach(key => seen.add(key));
        return true;
      });
  };
  const done = gather('done'), open = gather('open');
  // A room that left posts out makes the counts a floor: the omitted posts may repeat known work.
  const cut = active.some(room => room.brief?.doneMore > 0 || room.brief?.openMore > 0);
  return { done: done.slice(0, doneLimit), open: open.slice(0, openLimit),
    doneCount: done.length, openCount: open.length, atLeast: cut };
}

/** The headline counts work, not posts. Falls back to the recap when no room reported any. */
export function briefHeadline(brief, snapshot, seenAt = null) {
  const { doneCount: done, openCount: open } = brief;
  if (!done && !open) return whileYouWereOut(snapshot, seenAt);
  const things = n => `${n} ${n === 1 ? 'thing' : 'things'}`;
  const person = snapshot.active.find(room => room.human);
  const lead = person ? `${person.humanName || 'Someone'} spoke in ${person.address}. ` : '';
  // Rooms left out or unread make every count a floor.
  const floor = brief.atLeast || (snapshot.unavailable?.length > 0);
  const least = floor ? (lead ? 'at least ' : 'At least ') : '';
  if (done && open) return `${lead}${least}${things(done)} done, ${open} still open.`;
  return done ? `${lead}${least}${things(done)} done in the last day.` : `${lead}${least}${things(open)} still open.`;
}

/** Read direct posts here. The classic room keeps the complete mirrored and system log. */
export function roomView(messages = [], { log = {}, now = Date.now() } = {}) {
  const visible = messages.filter(m => m && !m.hidden && !m.withdrawn)
    .sort((a, b) => (b.seq || 0) - (a.seq || 0) || time(b.at) - time(a.at));
  const posts = visible.filter(m => !m.via && !isCollator(m.from));
  const people = posts.filter(m => isPerson(m.from));
  const bots = posts.filter(m => !isPerson(m.from));
  const summary = roomSummary(posts, { log, now });
  return { summary, people, bots, botCount: bots.length };
}
