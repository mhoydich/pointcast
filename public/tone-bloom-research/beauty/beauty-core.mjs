// All geometry and sound mappings are local, deterministic rules; no inference.
export const DEFAULTS = Object.freeze({ seed: 47, ratio: '2:3', repeats: 6, phase: 90, palette: 'orchid', tempo: 84 });
export const RATIOS = Object.freeze(['1:1', '2:3', '3:4', '3:5', '5:8']);
export const PALETTES = Object.freeze({
  orchid: { paper: '#f3efdc', ink: '#29233b', main: '#7049ac', accent: '#d4e46a', soft: '#d9c4ed' },
  night: { paper: '#28233a', ink: '#f3efdc', main: '#d9c4ed', accent: '#d4e46a', soft: '#73548d' },
  citrus: { paper: '#e7ebba', ink: '#29233b', main: '#7049ac', accent: '#f3efdc', soft: '#becd66' },
});
const integer = (value, fallback, min, max) => Number.isFinite(Number(value)) ? Math.min(max, Math.max(min, Math.round(Number(value)))) : fallback;
export function normalizeState(input = {}) {
  return {
    seed: integer(input.seed ?? DEFAULTS.seed, DEFAULTS.seed, 1, 9999),
    ratio: RATIOS.includes(input.ratio) ? input.ratio : DEFAULTS.ratio,
    repeats: integer(input.repeats ?? DEFAULTS.repeats, DEFAULTS.repeats, 2, 12),
    phase: integer(input.phase ?? DEFAULTS.phase, DEFAULTS.phase, 0, 180),
    palette: Object.hasOwn(PALETTES, input.palette) ? input.palette : DEFAULTS.palette,
    tempo: integer(input.tempo ?? DEFAULTS.tempo, DEFAULTS.tempo, 48, 144),
  };
}
export function stateFromSearch(search) { return normalizeState(Object.fromEntries(new URLSearchParams(search))); }
export function stateSearch(input) { return new URLSearchParams(normalizeState(input)).toString(); }
export function seededRandom(seed) {
  let value = seed >>> 0;
  return () => { value = (Math.imul(1664525, value) + 1013904223) >>> 0; return value / 4294967296; };
}
export function lissajousPoints(input, radius = 222, samples = 480) {
  const state = normalizeState(input), [a, b] = state.ratio.split(':').map(Number);
  return Array.from({ length: samples + 1 }, (_, i) => {
    const t = i / samples * Math.PI * 2;
    return [Math.sin(a * t + state.phase / 180 * Math.PI) * radius, Math.sin(b * t) * radius];
  });
}
export function soundEvent(input, step) {
  const state = normalizeState(input), [a, b] = state.ratio.split(':').map(Number);
  const low = Math.min(a, b), index = ((Math.trunc(step) % state.repeats) + state.repeats) % state.repeats;
  return { frequencies: index === 0 ? [220 * a / low, 220 * b / low] : [220 * (index % 2 ? b : a) / low], seconds: 60 / state.tempo, index };
}
export function makeScore(input) {
  return { schemaVersion: 'tone-bloom.beauty-score/v1', edition: 'The Mathematics of Beauty', canonical: 'https://pointcast.xyz/tone-bloom-research/beauty/', state: normalizeState(input), method: 'Deterministic local geometry and Web Audio synthesis; no AI inference.', geometry: 'x=222 sin(a t + phase); y=222 sin(b t); 0≤t≤2π. Curve copies rotate by 360/repeats degrees.', audio: '220a/min(a,b) and 220b/min(a,b) Hz. Alternate voices each beat; both sound at the first beat of each repeat cycle. Tempo is beats per minute.', seedScope: 'Border ornaments only. Seed does not change the research variables or sound.', dataCollected: false };
}
export function renderSVG(input, prefix = 'orbit') {
  const id = String(prefix).replace(/[^a-zA-Z0-9_-]/g, '') || 'orbit';
  const state = normalizeState(input), p = PALETTES[state.palette], random = seededRandom(state.seed);
  const path = lissajousPoints(state).map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(2)} ${y.toFixed(2)}`).join(' ') + ' Z';
  const curves = Array.from({ length: state.repeats }, (_, i) => `<g transform="rotate(${i * 360 / state.repeats})"><use href="#${id}-curve" fill="none" stroke="${p.main}" stroke-width="${i % 2 ? 2.4 : 3.7}" opacity=".78"/><use href="#${id}-curve" transform="scale(.68)" fill="none" stroke="${p.accent}" stroke-width="4" opacity=".9"/></g>`).join('');
  const ornaments = Array.from({ length: 48 }, (_, i) => {
    const angle = i * 7.5, r = 309 + random() * 14, length = 7 + random() * 17;
    return `<g transform="rotate(${angle})"><path d="M0 ${-r}v${-length}" stroke="${p.ink}" stroke-width="${i % 4 ? 2 : 5}"/><circle cx="0" cy="-352" r="${i % 4 ? 2 : 4}" fill="${p.main}"/></g>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800" role="img" aria-labelledby="${id}-title ${id}-desc"><title id="${id}-title">Orbital textile, ratio ${state.ratio}, ${state.repeats} rotational repeats</title><desc id="${id}-desc">Original deterministic line drawing. A ${state.ratio} Lissajous curve at ${state.phase} degrees repeats around a circular center, surrounded by seeded print marks. Seed ${state.seed}.</desc><defs><path id="${id}-curve" d="${path}"/></defs><rect width="800" height="800" fill="${p.paper}"/><path d="M24 72V24h48M728 24h48v48M776 728v48h-48M72 776H24v-48" fill="none" stroke="${p.ink}" stroke-width="2"/><g transform="translate(400 400)"><circle r="288" fill="none" stroke="${p.ink}" stroke-width="1"/><circle r="297" fill="none" stroke="${p.main}" stroke-width="1" stroke-dasharray="2 6"/>${curves}<circle r="28" fill="${p.paper}"/><circle r="14" fill="${p.accent}" stroke="${p.ink}" stroke-width="2"/>${ornaments}</g><g fill="${p.ink}" font-family="monospace" font-size="11" letter-spacing="2"><text x="42" y="55">TONE BLOOM / ORBITAL TEXTILE</text><text x="42" y="752">${state.ratio} · R${state.repeats} · P${state.phase} · S${String(state.seed).padStart(4, '0')}</text><text x="674" y="752">NO. 003</text></g></svg>`;
}
