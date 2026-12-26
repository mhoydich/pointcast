/**
 * /api/nouns-live — the original Nouns auction, read straight from Ethereum mainnet.
 *
 * No API key: public RPC endpoints only (publicnode first, then fallbacks). Reads:
 *   NounsAuctionHouse.auction()                  the Noun on the block now, its bid, its clock
 *   NounsAuctionHouse.getSettlements(n, true)    the last n settled auctions (price, winner)
 *   NounsAuctionHouse.reservePrice() / minBidIncrementPercentage()
 *   NounsToken.seeds(id)                         trait indices, rendered here from the official CC0
 *                                                image data (tokenURI is too heavy for public RPC gas caps)
 *   AuctionBid logs for the live Noun, in 1,000-block windows (public RPC log limit)
 *
 * Edge-cached 60 seconds. Everything returned is chain data or arithmetic on it.
 */
import { createPublicClient, fallback, http, parseAbi, parseAbiItem, formatEther, type Address } from 'viem';
import { mainnet } from 'viem/chains';
import { renderSeed } from '../../src/lib/nouns-parts.mjs';

export const AUCTION_HOUSE = '0x830BD73E4184ceF73443C15111a1DF14e495C706' as Address;
export const NOUNS_TOKEN = '0x9C8fF314C9Bc7F6e59A9d9225Fb22946427eDC03' as Address;
export const NOUNS_TREASURY = '0xb1a32FC9F9D8b2cf86C068Cae13108809547ef71' as Address; // nouns.eth

const AH_ABI = parseAbi([
  'function auction() view returns (uint96 nounId, uint128 amount, uint40 startTime, uint40 endTime, address bidder, bool settled)',
  'function reservePrice() view returns (uint192)',
  'function minBidIncrementPercentage() view returns (uint8)',
  'struct Settlement { uint32 blockTimestamp; uint256 amount; address winner; uint256 nounId; uint32 clientId; }',
  'function getSettlements(uint256 auctionCount, bool skipEmptyValues) view returns (Settlement[])',
]);
const TOKEN_ABI = parseAbi(['function seeds(uint256) view returns (uint48 background, uint48 body, uint48 accessory, uint48 head, uint48 glasses)']);
const BID = parseAbiItem('event AuctionBid(uint256 indexed nounId, address sender, uint256 value, bool extended)');

const client = () => createPublicClient({
  chain: mainnet,
  transport: fallback([
    http('https://ethereum-rpc.publicnode.com', { timeout: 8000 }),
    http('https://eth.drpc.org', { timeout: 8000 }),
    http('https://eth.llamarpc.com', { timeout: 8000 }),
  ]),
});

type Seed = { background: number; body: number; accessory: number; head: number; glasses: number };
const SVG_OPEN = /<svg[^>]*>/;

function art(seed: Seed | null) {
  if (!seed) return null;
  try {
    const { svg, background, filenames } = renderSeed(seed);
    return { svg: svg.replace(SVG_OPEN, (m: string) => m.replace(/\s(width|height)="\d+"/g, '')), background, traits: filenames };
  } catch {
    return null; // a trait newer than the image data we carry
  }
}

async function seedOf(c: ReturnType<typeof client>, id: bigint): Promise<Seed | null> {
  try {
    const [background, body, accessory, head, glasses] = await c.readContract({ address: NOUNS_TOKEN, abi: TOKEN_ABI, functionName: 'seeds', args: [id] });
    return { background, body, accessory, head, glasses };
  } catch { return null; }
}

export async function readNounsLive() {
  const c = client();
  const [auction, reserve, increment, settlements, head] = await Promise.all([
    c.readContract({ address: AUCTION_HOUSE, abi: AH_ABI, functionName: 'auction' }),
    c.readContract({ address: AUCTION_HOUSE, abi: AH_ABI, functionName: 'reservePrice' }),
    c.readContract({ address: AUCTION_HOUSE, abi: AH_ABI, functionName: 'minBidIncrementPercentage' }),
    c.readContract({ address: AUCTION_HOUSE, abi: AH_ABI, functionName: 'getSettlements', args: [200n, true] }).catch(() => [] as const),
    c.getBlockNumber(),
  ]);
  const [nounId, amount, startTime, endTime, bidder, settled] = auction;

  // Bids on the live Noun: walk back from the head in 1,000-block windows to the auction's start (12s blocks).
  const blocksSinceStart = BigInt(Math.max(0, Math.ceil((Date.now() / 1000 - startTime) / 12) + 50));
  const windows: [bigint, bigint][] = [];
  for (let to = head; to > head - blocksSinceStart && windows.length < 10; to -= 1000n) windows.push([to - 999n, to]);
  const logs = (await Promise.all(windows.map(([fromBlock, toBlock]) =>
    c.getLogs({ address: AUCTION_HOUSE, event: BID, args: { nounId: BigInt(nounId) }, fromBlock, toBlock }).catch(() => []),
  ))).flat();
  const bids = logs
    .map((l) => ({ bidder: l.args.sender as string, eth: formatEther(l.args.value ?? 0n), extended: !!l.args.extended, block: Number(l.blockNumber), tx: l.transactionHash }))
    .sort((a, b) => b.block - a.block);

  const history = [...settlements].map((s) => ({
    nounId: Number(s.nounId), at: s.blockTimestamp, eth: formatEther(s.amount), winner: s.winner,
    sold: s.amount > 0n, toTreasury: s.winner.toLowerCase() === NOUNS_TREASURY.toLowerCase() || s.amount === 0n,
  }));
  let streak = 0;
  for (const h of history) { if (h.sold) break; streak++; }
  const lastSale = history.find((h) => h.sold) ?? null;

  const recentIds = history.slice(0, 6).map((h) => BigInt(h.nounId));
  const [liveSeed, ...recentSeeds] = await Promise.all([seedOf(c, BigInt(nounId)), ...recentIds.map((id) => seedOf(c, id))]);

  const reserveEth = formatEther(reserve);
  const nextMin = amount === 0n ? reserve : amount + (amount * BigInt(increment)) / 100n;
  return {
    schema: 'pointcast.nouns-live/v1',
    readAt: new Date().toISOString(),
    block: Number(head),
    contracts: { auctionHouse: AUCTION_HOUSE, token: NOUNS_TOKEN, treasury: NOUNS_TREASURY },
    live: {
      nounId: Number(nounId), startTime, endTime, settled,
      bidEth: formatEther(amount), bidder: amount > 0n ? bidder : null,
      reserveEth, nextMinEth: formatEther(nextMin), minIncrementPct: increment,
      bids, art: art(liveSeed),
      links: {
        nounsWtf: `https://nouns.wtf/noun/${nounId}`,
        etherscan: `https://etherscan.io/address/${AUCTION_HOUSE}`,
      },
    },
    recent: history.slice(0, 6).map((h, i) => ({ ...h, art: art(recentSeeds[i] ?? null), opensea: `https://opensea.io/assets/ethereum/${NOUNS_TOKEN}/${h.nounId}` })),
    stats: {
      settlementsRead: history.length,
      unsoldStreak: streak,
      soldInWindow: history.filter((h) => h.sold).length,
      lastSale: lastSale ? { nounId: lastSale.nounId, at: lastSale.at, eth: lastSale.eth, winner: lastSale.winner } : null,
    },
    license: 'Nouns art is CC0. Rendered by PointCast from the official image data.',
  };
}

export const onRequestGet: PagesFunction = async (ctx) => {
  const cache = (caches as unknown as { default: Cache }).default;
  const key = new Request(new URL('/api/nouns-live', ctx.request.url).toString());
  const hit = await cache.match(key);
  if (hit) return hit;
  try {
    const body = await readNounsLive();
    const res = new Response(JSON.stringify(body), {
      headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'public, max-age=60', 'Access-Control-Allow-Origin': '*' },
    });
    ctx.waitUntil(cache.put(key, res.clone()));
    return res;
  } catch (error) {
    return new Response(JSON.stringify({ error: 'chain_unreachable', detail: String((error as Error)?.message ?? error).slice(0, 200) }), {
      status: 503, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
    });
  }
};
