import { SCHEMA_VERSION, STATION, statusAt } from '../waves/model.mjs';

export const EDITION = '#breath=5.0-4821-20261228-f88ec';
export const PERIOD = 10;
export const EVENT = 'float:surface';
export const ROOM = '/float';
export const WINDOW = 5000;
export function sea(packet, now = Date.now()) {
  const observation = packet?.observation;
  const current = statusAt(observation, now).state;
  const period = observation?.dominantPeriodS;
  const height = observation?.heightM;
  const usable = packet?.schemaVersion === SCHEMA_VERSION && packet?.station?.id === STATION.id &&
    typeof observation?.observedAt === 'string' && current === 'fresh' &&
    Number.isFinite(period) && period >= 3 && period <= 35 &&
    Number.isFinite(height) && height >= 0 && height <= 40;
  return usable ? { period, height, at: observation.observedAt, live: true }
    : { period: PERIOD, height: null, at: null, live: false };
}

// The observation supplies a tempo. The passage of each illustrated crest is a shared clock,
// never a prediction for the shore. All screens use the same UTC phase.
export function tide(period, ms) {
  const step = period * 1000;
  const beat = (Math.floor((ms + step / 2) / step) * step);
  const offset = ms - beat, until = offset <= 0 ? -offset : step - offset;
  return { beat, offset, until, height: Math.cos(2 * Math.PI * offset / step) };
}

export function result(period, ms) {
  const { beat, offset } = tide(period, ms);
  return { beat, offset, hit: Math.abs(offset) <= 650 };
}

export function jumps(data, self, seen, now) {
  // Only the room's own short-lived event. Never turn chat text, names or cursors into a cue.
  if (!Array.isArray(data?.signals)) return [];
  for (const [id, expiry] of seen) if (expiry <= now) seen.delete(id);
  const drops = [];
  for (const s of data.signals.slice(-80)) {
    if (!s || s.event !== EVENT || typeof s.id !== 'string' || !s.id || s.id.length > 80 ||
        typeof s.sid !== 'string' || s.sid === self || !Number.isSafeInteger(s.at) ||
        s.at < now - WINDOW || s.at > now + 1000 || seen.has(s.id) || seen.size >= 160) continue;
    seen.set(s.id, s.at + WINDOW + 1000);
    drops.push({ hit: s.hue === 42, side: s.x === 2500 ? -1 : 1 });
  }
  return drops;
}
