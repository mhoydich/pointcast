/** Text rules for the X desk: how long X thinks a reply is, and what counts as saying it twice. */

export const MAX_WEIGHTED = 280;
export const URL_WEIGHT = 23;
/** Trigram overlap (0..1) at or above this is "nearly the same". */
export const SIMILARITY_LIMIT = 0.85;

// Code points X counts as 1 (twitter-text config v3). Everything else counts as 2.
const LIGHT = [[0, 4351], [8192, 8205], [8208, 8223], [8242, 8247]];
const URL_RE = /https?:\/\/\S+|\b(?:[a-z0-9-]+\.)+(?:com|org|net|xyz|io|co|ai|app|dev|me|tv|gg|art|fun|page)\b(?:\/\S*)?/giu;
const EMOJI_RE = /\p{Extended_Pictographic}|\p{Regional_Indicator}|\u20e3/u;

function weighPlain(text) {
  let total = 0;
  for (const { segment } of new Intl.Segmenter('en', { granularity: 'grapheme' }).segment(text)) {
    if (EMOJI_RE.test(segment)) { total += 2; continue; }
    for (const char of segment) {
      const code = char.codePointAt(0);
      total += LIGHT.some(([low, high]) => code >= low && code <= high) ? 1 : 2;
    }
  }
  return total;
}

/** Errs on the high side: a bare domain counts as at least 23, or its own length. */
export function weightedLength(text) {
  const normal = String(text).normalize('NFC');
  let total = 0;
  let from = 0;
  for (const match of normal.matchAll(URL_RE)) {
    total += weighPlain(normal.slice(from, match.index));
    total += /^https?:/iu.test(match[0]) ? URL_WEIGHT : Math.max(URL_WEIGHT, weighPlain(match[0]));
    from = match.index + match[0].length;
  }
  return total + weighPlain(normal.slice(from));
}

// Deliberately wide: anything shaped like a domain. A missed link costs twenty times a plain reply.
const LINKISH_RE = /:\/\/|\bwww\.|[\p{L}\p{N}-]\.(?:\p{L}{2,}|xn--[a-z0-9-]+)(?![\p{L}\p{N}])/iu;

export function hasLink(text) {
  return LINKISH_RE.test(String(text).normalize('NFKC').replace(/\u3002/gu, '.'));
}

export function mentions(text) {
  return [...String(text).normalize('NFKC').matchAll(/(?<![a-z0-9_])@([a-z0-9_]{1,15})/giu)]
    .map((match) => match[1].toLowerCase());
}

/** What is left of a reply once handles, case and punctuation are gone. */
export function fingerprint(text) {
  const normal = String(text).normalize('NFKC').toLowerCase();
  const words = normal.replace(/(?<![a-z0-9_])@[a-z0-9_]{1,15}/gu, ' ')
    .replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  return words || normal.replace(/\s+/gu, '');
}

function trigrams(value) {
  const padded = `  ${value}  `;
  const set = new Set();
  for (let i = 0; i < padded.length - 2; i += 1) set.add(padded.slice(i, i + 3));
  return set;
}

export function nearlySame(a, b) {
  if (a === b) return true;
  const left = trigrams(a);
  const right = trigrams(b);
  let shared = 0;
  for (const gram of left) if (right.has(gram)) shared += 1;
  return (2 * shared) / (left.size + right.size) >= SIMILARITY_LIMIT;
}
