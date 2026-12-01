/** Rainy Sunday protocol v1. Pure mappings: no clocks, network or random state. */
export const ENGINE_VERSION = 'sunday-audio.v1';
export const SCORE_SCHEMA = 'tone-bloom.score.v1';
export const SLUGS = Object.freeze(['window', 'seam', 'cup', 'clock']);
export const LIMITS = Object.freeze({ maxVoices: 12, masterGain: 0.2, maxEvents: 256, maxScoreMs: 120000, maxHoldMs: 30000 });
export const CUP_STAGES = Object.freeze([
  Object.freeze({ atMs: 0, midi: 48, label: 'A warm fundamental' }),
  Object.freeze({ atMs: 1000, midi: 55, label: 'A quiet fifth' }),
  Object.freeze({ atMs: 3000, midi: 62, label: 'A suspended second' }),
  Object.freeze({ atMs: 6000, midi: 67, label: 'An upper fifth' }),
  Object.freeze({ atMs: 10000, midi: 72, label: 'An octave of light' }),
]);
export const CLOCK_NOTES = Object.freeze([60, 67, 64, 72, 69, 64, 62, 69, 65, 74, 67, 62]);
export const SEAM_NOTES = Object.freeze([48, 55, 60, 62, 64, 67, 69, 72, 76]);
const finite = (value, fallback = 0) => Number.isFinite(value) ? value : fallback;
const clamp = (value, low, high) => Math.min(high, Math.max(low, finite(value, low)));
const round = (value, places = 3) => Number(value.toFixed(places));
const mod = (a, b) => ((a % b) + b) % b;

export function windowNote(x, y) {
  const column = Math.min(4, Math.floor(clamp(x, 0, 1) * 5));
  const row = Math.min(2, Math.floor(clamp(y, 0, 1) * 3));
  return { midi: [60, 62, 64, 67, 69][column] + (2 - row) * 12,
    velocity: round(0.38 + (1 - clamp(y, 0, 1)) * 0.4),
    brightness: round(1 - clamp(y, 0, 1)) };
}

export function seamCrossings(fromX, toX, elapsedMs = 100) {
  const a = clamp(fromX, 0, 1), b = clamp(toX, 0, 1);
  if (a === b) return [];
  const direction = b > a ? 1 : -1;
  const velocity = round(clamp(0.28 + Math.abs(b - a) / Math.max(16, finite(elapsedMs, 100)) * 160, 0.28, 0.85));
  const crossings = SEAM_NOTES.map((midi, thread) => ({ thread, x: (thread + 1) / 10,
    midi: midi + (direction < 0 ? -12 : 0), velocity }))
    .filter(({ x }) => direction > 0 ? x > a && x <= b : x < a && x >= b)
    .sort((l, r) => direction * (l.x - r.x));
  return crossings.map((note, index) => ({ ...note, offsetMs: index * 45 }));
}

/** Angles in degrees, zero at 12 o'clock. Each move follows the shortest arc. */
export function clockCrossings(fromAngle, toAngle) {
  if (!Number.isFinite(fromAngle) || !Number.isFinite(toAngle)) return [];
  const a = mod(fromAngle, 360), b = mod(toAngle, 360);
  let delta = mod(b - a + 180, 360) - 180;
  if (delta === -180 && toAngle - fromAngle > 0) delta = 180;
  if (delta === 0) return [];
  const direction = Math.sign(delta), end = a + delta, notes = [];
  if (direction > 0) {
    for (let boundary = (Math.floor(a / 30) + 1) * 30; boundary <= end + 1e-7; boundary += 30) {
      const step = mod(Math.round(boundary / 30), 12);
      notes.push({ step, angle: step * 30, midi: CLOCK_NOTES[step], velocity: 0.62, offsetMs: notes.length * 60 });
    }
  } else {
    for (let boundary = (Math.ceil(a / 30) - 1) * 30; boundary >= end - 1e-7; boundary -= 30) {
      const step = mod(Math.round(boundary / 30), 12);
      notes.push({ step, angle: step * 30, midi: CLOCK_NOTES[step] - 12, velocity: 0.55, offsetMs: notes.length * 60 });
    }
  }
  return notes;
}

function normalizeEvent(event, index) {
  if (!event || typeof event !== 'object' || Array.isArray(event)) throw new TypeError(`Event ${index} must be an object.`);
  const { atMs, midi, velocity, durationMs } = event;
  if (!Number.isInteger(atMs) || atMs < 0 || atMs > LIMITS.maxScoreMs) throw new RangeError(`Event ${index} has an invalid time.`);
  if (!Number.isInteger(midi) || midi < 36 || midi > 96) throw new RangeError(`Event ${index} has an invalid pitch.`);
  if (!Number.isFinite(velocity) || velocity < 0 || velocity > 1) throw new RangeError(`Event ${index} has an invalid velocity.`);
  if (!Number.isInteger(durationMs) || durationMs < 50 || durationMs > 16000 || atMs + durationMs > LIMITS.maxScoreMs) throw new RangeError(`Event ${index} has an invalid duration.`);
  return { atMs, midi, velocity: round(velocity), durationMs };
}

export function createScore(instrument, events) {
  if (!SLUGS.includes(instrument)) throw new TypeError('Unknown Rainy Sunday instrument.');
  if (!Array.isArray(events) || events.length < 1 || events.length > LIMITS.maxEvents) throw new RangeError('A score needs 1–256 events.');
  const normalized = events.map(normalizeEvent).sort((a, b) => a.atMs - b.atMs || a.midi - b.midi || a.durationMs - b.durationMs || a.velocity - b.velocity);
  if (instrument !== 'cup' && normalized.some(event => event.durationMs > 6000)) throw new RangeError('This instrument supports notes up to 6 seconds.');
  // A score must also respect the runtime's maximum source count.
  const edges = normalized.flatMap(event => [
    { at: event.atMs, change: 1 }, { at: event.atMs + event.durationMs, change: -1 },
  ]).sort((a, b) => a.at - b.at || a.change - b.change);
  let active = 0;
  for (const edge of edges) { active += edge.change; if (active > LIMITS.maxVoices) throw new RangeError('Score exceeds 12 simultaneous notes.'); }
  return { schema: SCORE_SCHEMA, version: 1, engine: ENGINE_VERSION, instrument,
    durationMs: Math.max(...normalized.map(event => event.atMs + event.durationMs)), events: normalized };
}

/** Returns a canonical, bounded copy. Rejects foreign versions and unknown fields. */
export function validateScore(score) {
  if (!score || typeof score !== 'object' || Array.isArray(score)) throw new TypeError('Score must be an object.');
  const keys = ['schema', 'version', 'engine', 'instrument', 'durationMs', 'events'];
  if (Object.keys(score).some(key => !keys.includes(key))) throw new TypeError('Unknown score field.');
  if (score.schema !== SCORE_SCHEMA || score.version !== 1 || score.engine !== ENGINE_VERSION) throw new TypeError('Unsupported score version.');
  if (!Array.isArray(score.events) || score.events.some(event => !event || Object.keys(event).some(key => !['atMs', 'midi', 'velocity', 'durationMs'].includes(key)))) throw new TypeError('Unknown event field.');
  const canonical = createScore(score.instrument, score.events);
  if (score.durationMs !== canonical.durationMs) throw new RangeError('Score duration does not match its events.');
  return canonical;
}

export function serializeScore(score) { return JSON.stringify(validateScore(score), null, 2) + '\n'; }

export function demoScore(instrument) {
  let events;
  if (instrument === 'window') events = [72, 76, 79, 74, 81, 79, 76, 72].map((midi, i) => ({ atMs: i * 650, midi, velocity: i % 3 === 0 ? 0.7 : 0.48, durationMs: 2200 }));
  if (instrument === 'seam') events = [48, 55, 60, 64, 69, 76, 60, 57, 52, 48].map((midi, i) => ({ atMs: i * 320, midi, velocity: 0.4 + (i % 4) * 0.1, durationMs: 1700 }));
  if (instrument === 'cup') events = CUP_STAGES.map(({ atMs, midi }) => ({ atMs, midi, velocity: 0.68, durationMs: 14000 - atMs }));
  if (instrument === 'clock') events = CLOCK_NOTES.map((midi, i) => ({ atMs: [0, 450, 1050, 1400, 2050, 2500, 3300, 3650, 4250, 4700, 5350, 6100][i], midi, velocity: i % 3 === 0 ? 0.7 : 0.5, durationMs: 1200 }));
  return createScore(instrument, events);
}
