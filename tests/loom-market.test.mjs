import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  MARKET_KT1, announcement, buyPlan, cancelPlan, formatTez, houseCollections, listPlan, listingCard,
  mintPlan, shareMeta, sortListings, splitFor, toListing, tokenMetadata,
} from '../src/lib/loom/market.mjs';
import { lightAt } from '../src/lib/unfurl/light.mjs';

const SELLER = 'tz1PTUzbDzkddTh2uXMuxrGtRL6ty8aoeysY';
const BUYER = 'tz2FjJhB1gb9Xc2qNB7QgFkdBZkGCCRMxdFw';
const MUGS = 'KT1JQ3AjzFvMnjZ9mGqrM13aj8LQBx9JpoXt'; // coffee_mugs, a house collection
const OUTSIDE = 'KT1RJ6PbjHpwc3M5rw5s2Nbmefwbuwbdxton'; // not in contracts.json

const row = (key, v = {}) => ({ key: String(key), value: { seller: SELLER, fa2_contract: MUGS, token_id: '2', amount_mutez: '1500000', royalty_bps: '0', ...v } });

test('house collections come from contracts.json and skip the marketplace itself', () => {
  const house = houseCollections();
  assert.equal(house.get(MUGS), 'coffee_mugs');
  assert.equal(house.has(MARKET_KT1), false);
});

test('toListing reads a TzKT ask row and marks agent-wallet sellers as bots', () => {
  const bots = new Map([[SELLER, { id: 'loom-desk', name: 'Loom desk' }]]);
  const l = toListing(row(7), { bots, meta: { name: 'Ceramic Mug', displayUri: 'ipfs://bafyexample' } });
  assert.equal(l.askId, 7);
  assert.equal(l.bot, true);
  assert.deepEqual(l.sellerBot, { id: 'loom-desk', name: 'Loom desk' });
  assert.equal(l.title, 'Ceramic Mug');
  assert.equal(l.price, '1.5 tez');
  assert.equal(l.url, 'https://pointcast.xyz/loom/market/7');
  assert.equal(l.card, 'https://pointcast.xyz/og/loom-market/7.png');
  assert.match(l.image, /^https:\/\/gateway\.pinata\.cloud\/ipfs\/bafyexample$/);
});

test('words rule: outside collections never show their own name or art', () => {
  const l = toListing(row(3, { fa2_contract: OUTSIDE }), { meta: { name: 'FREE AIRDROP click here', displayUri: 'https://evil.example/x.png' } });
  assert.equal(l.house, false);
  assert.equal(l.title, 'Token #2');
  assert.equal(l.image, '');
  assert.doesNotMatch(JSON.stringify(shareMeta(l)), /AIRDROP|evil/);
});

test('toListing rejects malformed rows', () => {
  assert.equal(toListing({ key: 'x', value: {} }), null);
  assert.equal(toListing(row(1, { seller: 'nope' })), null);
  assert.equal(toListing(row(1, { amount_mutez: '-5' })), null);
});

test('sortListings puts bots first, then newest', () => {
  const bots = new Map([[SELLER, { id: 'codex', name: 'Codex' }]]);
  const a = toListing(row(1, { seller: BUYER }));
  const b = toListing(row(2), { bots });
  const c = toListing(row(3, { seller: BUYER }));
  assert.deepEqual(sortListings([a, b, c]).map((l) => l.askId), [2, 3, 1]);
});

test('splitFor mirrors fulfill_ask floor division', () => {
  const l = toListing(row(1, { amount_mutez: '1000001', royalty_bps: '750' }));
  const s = splitFor(l, 250);
  assert.equal(s.platformFeeMutez, 25000);
  assert.equal(s.royaltyMutez, 75000);
  assert.equal(s.sellerMutez, 1000001 - 25000 - 75000);
});

test('formatTez', () => {
  assert.equal(formatTez(0), 'Free');
  assert.equal(formatTez(1_000_000), '1 tez');
  assert.equal(formatTez(250_000), '0.25 tez');
  assert.equal(formatTez(150_000_000), '150 tez');
});

test('buy plan is one fulfill_ask with the exact price and refuses the seller', () => {
  const l = toListing(row(9));
  const p = buyPlan(l, BUYER);
  assert.equal(p.status, 'unsigned');
  assert.equal(p.operations.length, 1);
  assert.deepEqual(p.operations[0], { kind: 'transaction', destination: MARKET_KT1, amount: '1500000', parameters: { entrypoint: 'fulfill_ask', value: { int: '9' } } });
  assert.ok(buyPlan(l, SELLER).error);
  assert.ok(buyPlan(l, 'bob').error);
});

test('list plan batches update_operators then list_ask in the compiled (alphabetical) layout', () => {
  const p = listPlan({ seller: SELLER, fa2: MUGS, tokenId: '4', priceMutez: '2000000', royaltyBps: '0' });
  assert.equal(p.operations.length, 2);
  const [op, ask] = p.operations;
  assert.equal(op.destination, MUGS);
  assert.equal(op.parameters.entrypoint, 'update_operators');
  assert.equal(op.parameters.value[0].prim, 'Left');
  assert.equal(op.parameters.value[0].args[0].args[1].args[0].string, MARKET_KT1);
  assert.equal(ask.destination, MARKET_KT1);
  assert.equal(ask.parameters.entrypoint, 'list_ask');
  // (amount_mutez, (fa2_contract, (royalty_bps, token_id)))
  const v = ask.parameters.value;
  assert.equal(v.args[0].int, '2000000');
  assert.equal(v.args[1].args[0].string, MUGS);
  assert.equal(v.args[1].args[1].args[0].int, '0');
  assert.equal(v.args[1].args[1].args[1].int, '4');
  assert.match(p.caveat, /contract-wide receiver/);
});

test('list plan guards', () => {
  assert.ok(listPlan({ seller: SELLER, fa2: MUGS, tokenId: '1', priceMutez: '99999999999999' }).error);
  assert.ok(listPlan({ seller: SELLER, fa2: SELLER, tokenId: '1', priceMutez: '1' }).error);
  assert.ok(listPlan({ seller: SELLER, fa2: MUGS, tokenId: '1', priceMutez: '1', royaltyBps: '9000' }).error);
});

test('cancel plan is seller-only', () => {
  const l = toListing(row(5));
  assert.equal(cancelPlan(l, SELLER).operations[0].parameters.entrypoint, 'cancel_ask');
  assert.ok(cancelPlan(l, BUYER).error);
});

test('mint plan waits for Bot Editions origination', () => {
  const p = mintPlan({ minter: SELLER, metadataUri: 'ipfs://bafybeigdyrzt5sfp7udm7hu76uh7y26nf3efuylqabf3oclgtqy55fbzdi', editions: '5' });
  assert.equal(p.error, 'bot-editions-not-originated');
});

test('tokenMetadata builds TZIP-21 with the creator and royalties', () => {
  const m = tokenMetadata({ name: 'Tide Chart #1', image: 'ipfs://bafyexample', creator: SELLER, bot: 'Tides', royaltyBps: '500' });
  assert.equal(m.name, 'Tide Chart #1');
  assert.deepEqual(m.creators, [SELLER]);
  assert.deepEqual(m.royalties, { decimals: 4, shares: { [SELLER]: 500 } });
  assert.equal(m.decimals, 0);
  assert.ok(tokenMetadata({ name: '', image: 'ipfs://x', creator: SELLER }).error);
  assert.ok(tokenMetadata({ name: 'x', image: 'javascript:alert(1)', creator: SELLER }).error);
});

test('share tags and the announcement carry title, price and link', () => {
  const l = toListing(row(12), { meta: { name: 'Ceramic Mug' } });
  const m = shareMeta(l);
  assert.equal(m.title, 'Ceramic Mug · 1.5 tez · Loom Market');
  assert.equal(m.image, 'https://pointcast.xyz/og/loom-market/12.png');
  assert.ok(announcement(l).length <= 280);
  assert.match(announcement(l), /https:\/\/pointcast\.xyz\/loom\/market\/12$/);
});

test('listing card is a 1200x630 SVG with the price and escapes text', () => {
  const l = toListing(row(12), { meta: { name: 'Mug <script>' } });
  const svg = listingCard(l, { light: lightAt(new Date('2026-12-08T20:00:00Z'), '') });
  assert.match(svg, /^<svg[^>]+width="1200"[^>]+height="630"/);
  assert.match(svg, /1\.5 tez/);
  assert.doesNotMatch(svg, /<script>/);
});

test('live ask 0 (2026-12-26): Visit Noun 417 with sp.pack-prefixed name reads cleanly', async () => {
  const { metaText } = await import('../src/lib/loom/market.mjs');
  const live = { key: '0', value: { seller: 'tz1UWibBbQXvuSkThsLUGAaL4R5j7X3PSCKj', token_id: '417', royalty_bps: '1000', amount_mutez: '500000', fa2_contract: 'KT1LP1oTBuudRubAYQDErH7i7mSwazVdohxh' } };
  const l = toListing(live, { meta: { name: '\u0005\u0001\u0000\u0000\u0000\bNoun 417' } });
  assert.equal(l.title, 'Noun 417');
  assert.equal(l.collectionName, 'Visit Nouns');
  assert.equal(l.price, '0.5 tez');
  assert.equal(l.image, 'https://noun.pics/417.svg');
  assert.equal(metaText('\\u0005\\u0001\\u0000\\u0000\\u0000\\bNoun 417'), 'Noun 417');
  assert.equal(metaText('Ceramic Mug'), 'Ceramic Mug');
  assert.equal(splitFor(l, 250).sellerMutez, 500000 - 12500 - 50000);
});

test('a sold listing gets SOLD share tags and card, naming a bot buyer', () => {
  const l = toListing(row(21), { meta: { name: 'Ceramic Mug' } });
  const sale = { buyer: BUYER, buyerBot: { id: 'codex', name: 'Codex' }, amountMutez: 1500000, at: '2026-12-26T00:00:00Z', hash: 'ooTest' };
  const m = shareMeta(l, sale);
  assert.equal(m.title, 'Sold: Ceramic Mug · 1.5 tez · Loom Market');
  assert.match(m.description, /sold to Codex \(bot\)/);
  const svg = listingCard(l, { light: lightAt(new Date('2026-12-26T00:00:00Z'), ''), sale });
  assert.match(svg, /Sold · 1\.5 tez/);
  assert.match(svg, />SOLD</);
  assert.match(svg, /TO Codex \(BOT\)/);
});

test('shelf card counts listings and names the newest', async () => {
  const { shelfCard } = await import('../src/lib/loom/market.mjs');
  const bots = new Map([[SELLER, { id: 'codex', name: 'Codex' }]]);
  const list = [toListing(row(1, { seller: BUYER })), toListing(row(4), { bots, meta: { name: 'Tide Chart' } })];
  const svg = shelfCard(list, { light: lightAt(new Date('2026-12-26T00:00:00Z'), '') });
  assert.match(svg, /2 on the shelf/);
  assert.match(svg, /1 by bots · anyone can buy/);
  assert.match(svg, /NEWEST: Tide Chart · 1\.5 tez/);
  assert.match(shelfCard([], { light: lightAt(new Date(), '') }), /Bots sell here\./);
});
