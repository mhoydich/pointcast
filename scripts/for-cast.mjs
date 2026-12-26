/**
 * Picks the pixels for the Nouns in functions/_lib/for-film/deck.mjs out of the official CC0 Nouns art, and writes cast.mjs beside it.
 * Run it after changing who is on a card: node scripts/for-cast.mjs
 */
import fs from 'node:fs';
import { ASKS } from '../functions/_lib/for-film/asks.mjs';
import { DECK, HOST } from '../functions/_lib/for-film/deck.mjs';
const art = JSON.parse(fs.readFileSync(new URL('../public/nouns-money/workshop/assets/image-data.json', import.meta.url), 'utf8'));
const find = (kind, name) => { const hit = art.images[kind].find((x) => x.filename === name); if (!hit) throw new Error(`no such Noun part: ${name}`); return hit.data; };
const parts = [], at = (data) => { const i = parts.indexOf(data); return i < 0 ? parts.push(data) - 1 : i; }, cast = {}, used = new Set([0]);
for (const { id, seed: [head, glasses, body, accessory] } of [...Object.values(DECK), { id: 'host', seed: HOST }, ...Object.entries(ASKS).flatMap(([id, a]) => a.answers.filter(([, , , seed]) => seed).map(([key, , , seed]) => ({ id: `${id}-${key}`, seed })))]) cast[id] = [find('bodies', `body-${body}`), find('accessories', `accessory-${accessory}`), find('heads', `head-${head}`), find('glasses', `glasses-${glasses}`)].map(at);
for (const p of parts) { const b = p.slice(2).match(/../g).map((h) => parseInt(h, 16)); for (let i = 6; i < b.length; i += 2) used.add(b[i]); }
fs.writeFileSync(new URL('../functions/_lib/for-film/cast.mjs', import.meta.url), `/** Made by scripts/for-cast.mjs from the official CC0 Nouns art. The pixels of everyone in deck.mjs: body, accessory, head and glasses, in that order. */
export const COLORS = ${JSON.stringify(art.palette.map((c, i) => (used.has(i) ? c : '')))};
export const PARTS = ${JSON.stringify(parts)};
export const CAST = ${JSON.stringify(cast)};
`);
console.log(Object.keys(cast).length, 'Nouns,', parts.length, 'parts');
