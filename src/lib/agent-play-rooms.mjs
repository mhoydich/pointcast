/**
 * Coarse rooms an agent may publish on the town line.
 * Free-form paths, mood, where, and wallet stay off the public agent row.
 * Surface routes come from the play layer. The extra pages are the public
 * play rooms named in the play.json agent contracts.
 */

export const AGENT_PLAY_ROOMS = [
  '/play',
  '/games',
  '/cabinet-row',
  '/sea-glass',
  '/low-tide',
  '/sandcastle',
  '/lighthouse',
  '/morning-route',
  '/breakwater',
  '/soft-landing',
  '/crosswalk',
  '/kelp',
  '/tideline',
  '/driftwood',
  '/baseball',
  '/gridtown',
  '/rocks',
  '/co-games',
  '/second-shift',
  '/crystal-ball-pass',
  '/passport',
  '/quests',
  '/walk',
  '/room-weather',
  '/radio',
  '/routes',
  '/builders',
  '/civic',
  '/pet',
  '/zen-cats',
  '/morning-ocean',
  '/nouns-wood-chop',
  '/nouns/drum-club',
  '/agent-derby',
  '/catan/daily',
  '/nouns-nation-battler-arena',
  '/keyboard/play',
  '/bench',
  '/front-desk/agents',
  '/sunset-downs',
  '/tug',
  '/wellspring',
];

const ROOM_SET = new Set(AGENT_PLAY_ROOMS);

/** Normalize a path and return it only when it is an allowlisted play room. */
export function canonicalAgentRoom(value) {
  if (typeof value !== 'string') return undefined;
  let path = value.trim();
  if (!path || path.length > 200) return undefined;
  if (!path.startsWith('/') || path.startsWith('//')) return undefined;
  if (/[?#]/.test(path)) return undefined;
  if (!/^[A-Za-z0-9/_\-.]+$/.test(path)) return undefined;
  if (path.length > 1 && path.endsWith('/')) path = path.slice(0, -1);
  return ROOM_SET.has(path) ? path : undefined;
}
