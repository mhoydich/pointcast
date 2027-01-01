import { resolve } from 'node:path';
import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { info, shows } from './mh-edition.mjs';
import { contractPause } from './contract-pause.mjs';

// Use the exact same modules as a browser visiting /towers/ without bundling
// or rewriting the public scripts. MH has already passed the pinned verifier.
const moduleAt = name => pathToFileURL(resolve('public/towers', name + '.js')).href;
const { collections, places, gap, ANYBODY } = await import(/* @vite-ignore */ moduleAt('places'));
const { readLight, addressOf } = await import(/* @vite-ignore */ moduleAt('read'));
const { NIGHT_SHIFT } = await import(/* @vite-ignore */ moduleAt('model'));
// Only copy the public contract addresses. The registry also has operator notes.
const registry = JSON.parse(await readFile(resolve('src/data/contracts.json'),'utf8'));
const references = ['profile_objects','visit_nouns','coffee_mugs','seal_soulbound','seal_soulbound_v2'].map(key=>({
  key, address:registry[key].mainnet, url:'https://tzkt.io/'+registry[key].mainnet,
  ...contractPause(registry[key].mainnet),
}));
const chronological = shows.slice().reverse();
export const harbor = {
  format: 'pointcast.towers/v1',
  url: 'https://pointcast.xyz/towers/',
  build: 'https://pointcast.xyz/towers/#build',
  stations: 'https://pointcast.xyz/api/stations',
  ring: {
    url: 'https://pointcast.xyz/towers/ring/',
    order: 'MH, then claimed stations by claim time and code, then keep-going and night-shift.',
    next: 'https://pointcast.xyz/api/ring/next?from={CODE}', prev: 'https://pointcast.xyz/api/ring/prev?from={CODE}',
    random: 'https://pointcast.xyz/api/ring/random', button: 'https://pointcast.xyz/api/ring/button/{CODE}',
    read: 'Add format=json to a ring link to read its destination. Buttons are 88 × 31 SVG drawn from the station light.',
    trust: 'A button shows that a station exists. It proves nothing about the page that displays it.',
  },
  mcp: { endpoint: '/api/mcp-v2', readOnly: true, tool: 'tower_visit', examples: ['station/MH', 'dream-street/759768', 'turf/1782', 'lot/4'] },
  example: { url:'https://pointcast.xyz/towers/#night-shift', signed:false, ...NIGHT_SHIFT },
  publicStreet: { url:ANYBODY, list:ANYBODY+'street.json', reference:'a followed by the reviewed Anybody Street house number. Check inclusion and credits against its public list.' },
  mh: readLight({ ...info, shows: chronological, posts: chronological.map(show => show.id) }),
  model: 'https://pointcast.xyz/towers/model.js',
  postcard: {
    address: '/towers/#light=1.BASE64URL',
    encoding: 'Canonical UTF-8 JSON array, unpadded base64url. Use encode and decode from the model.',
    fields: ['name', 'message', 'design', 'lamp', 'call', 'flag', 'plots', 'link', 'meet'],
    meet: 'UTC minutes since epoch. Zero means none. Duration is 30 minutes.',
    call: 'Five steps from 0 to 5. Rest, C, D, E, G, A.',
    trust: 'Unsigned link. Only a canonical signed bulletin in a verified station file sets a public light. A reset restores the standard light. No profile or token ownership is inferred.',
  },
  connect: { discovery: '/connect.json', scope: ['card'], use: 'Optional local name or public profile suggestion. No automatic copying, posting or wallet request.' },
  connections: {
    references, observations:'/status/#contracts', network:'Tezos mainnet', editions:'/metaverse/tezos/', browser:'/chain/mist/',
    model:'Profile Objects control a profile, seals record issuer attestations, and a station key signs broadcasts. The six architecture plates are proposals. Mist also browses a separate resettable devnet.',
    neighbor:'Use station/MH or pc://station/MH as the public link to visit another station.',
  },
  acquisition: 'Office Noun · December 2026. Historical purchase receipts only. No claim about current balances, property rights or reuse rights.',
  collections, gap, total: places.length, places: places.map(p => ({ ...p, address: addressOf(p), url: '/towers/#place=' + p.id })),
};
