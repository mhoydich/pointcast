// The Ring Road: MH, every claimed station in claim order, then the two house streets.
// Read-only. With storage down the ring still closes through MH and the house streets.
import { GUEST, HOUSE, UNLIT, stop, visit } from '../../public/towers/button.js';
import { countStations, ringAt, ringNeighbor } from './stations-store.mjs';
import { towerVisit } from './tower-visit.ts';

type Env = { AUTH_DB?: D1Database, ASSETS?: { fetch: (request: Request) => Promise<Response> } };
const FIRST = 'keep-going', LAST = 'night-shift';

async function hosted<T>(env: Env, read: (db: D1Database) => Promise<T>): Promise<T | null> {
  if (!env.AUTH_DB) return null;
  try { return await read(env.AUTH_DB); } catch { return null; }
}

export async function ringStep(env: Env, from: string | null, forward: boolean): Promise<string> {
  const at = stop(from ?? '');
  if (!at) return 'MH';
  if (forward) {
    if (at === FIRST) return LAST;
    if (at === LAST) return 'MH';
    const next = await hosted(env, db => ringNeighbor(db, at === 'MH' ? null : at, true));
    return next === undefined ? 'MH' : next ?? FIRST;
  }
  if (at === 'MH') return LAST;
  if (at === LAST) return FIRST;
  const prev = await hosted(env, db => ringNeighbor(db, at === FIRST ? null : at, false));
  return prev ?? 'MH';
}

export async function ringRandom(env: Env, from: string | null, roll = Math.random()): Promise<string> {
  const fixed = ['MH', FIRST, LAST];
  const n = (await hosted(env, countStations)) ?? 0;
  const pick = Math.min(n + 2, Math.floor(roll * (n + 3)));
  const to = pick < 3 ? fixed[pick] : (await hosted(env, db => ringAt(db, pick - 3))) ?? 'MH';
  return to === stop(from ?? '') ? ringStep(env, to, true) : to;
}

// What to draw for one stop. null means there is no such light.
export async function ringLight(env: Env, id: string) {
  if (id.toLowerCase() === 'ring-road') return GUEST;
  const at = stop(id);
  if (!at) return null;
  if (Object.hasOwn(HOUSE, at)) return HOUSE[at as keyof typeof HOUSE];
  const light = await towerVisit({ address: 'station/' + at }, env).catch(() => null) as { lamp?: string, flag?: string } | null;
  return light ? { label: at, lamp: light.lamp, flag: light.flag } : null;
}

export { UNLIT, visit };
