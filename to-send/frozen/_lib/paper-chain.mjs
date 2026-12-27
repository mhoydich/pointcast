// "the paper chain" (officenoun.xyz/paper-chain/): the rules. No Cloudflare, no database, no network.
// Every strip carries the fingerprint of the one before it. It's a blockchain with no coin.
import { badWords, clean, pretends } from './desks.mjs';

export const NAME_MAX = 24;
export const LINE_MAX = 70;
export const STRIPS_A_DAY = 5;
export const STRIPS_A_DAY_ALL = 3000;
export const PAGE = 300;
export const MAX_BODY = 1024;
export const HIDDEN_URL = 'https://officenoun.xyz/paper-chain/hidden.json';

/** What the first strip is glued to: the last post in the office's thread about blockchains (x.com/officenoun/status/2136163678621712429). */
export const GLUED_TO = "and today. bitcoin’s on block 981,454, and it turns 18 on january 3. we still don’t know who the parent is.\n\none more thing. every picture in this thread has the fingerprint of the post before it, a real one. change a word and it stops matching. so this is one too.";
/** Strip 0. It's written here, so it can't go missing. */
export const FIRST = { n: 0, at: 1798136100, name: 'the office', line: 'somebody asked about blockchains, so here’s one.' };

const hex = (bytes) => [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, '0')).join('');
export const sha256 = async (text) => hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)));

/** What a fingerprint is worked out from: the one before, then the number, the second it went on, who, and what. A line each. */
export const recipe = (s) => [s.prev, s.n, s.at, s.name, s.line].join('\n');
export const fingerprint = (s) => sha256(recipe(s));

let first;
export async function firstStrip() {
  if (!first) { const prev = await sha256(GLUED_TO); first = { ...FIRST, prev, print: await fingerprint({ ...FIRST, prev }) }; }
  return first;
}

/** What somebody wants on their strip: { ok, name, line } or { ok: false, why }. */
export function readStrip(body) {
  const no = (why) => ({ ok: false, why });
  if (typeof body?.name !== 'string') return no('name');
  const name = clean(body.name);
  if (!name || [...name].length > NAME_MAX || !/[\p{L}\p{N}]/u.test(name)) return no('name');
  if (typeof body.line !== 'string') return no('line');
  const line = clean(body.line);
  if (!line || [...line].length > LINE_MAX || !/[\p{L}\p{N}\p{Extended_Pictographic}]/u.test(line)) return no('line');
  if (badWords(name) || badWords(line) || pretends(name) || /^the office$/i.test(name)) return no('words');
  return { ok: true, name, line };
}
