/**
 * /api/nouns-wall — every Noun since the last sale, as one wall: the data behind /nouns/wall/.
 *
 * Reads NounsAuctionHouse.getSettlements(200, true) to find the most recent sale, then every
 * Noun after it (seeds via one Multicall3 batch) plus the live one. Portraits are drawn here from
 * each on-chain seed and the official CC0 image data. Public RPC, no key. Edge-cached 10 minutes.
 */
import { createPublicClient, fallback, http, parseAbi, formatEther } from 'viem';
import { mainnet } from 'viem/chains';
import { renderSeed } from '../../src/lib/nouns-parts.mjs';
import imageData from '../../public/images/nouns-money/source-100/sources/official-image-data.json';
import { AUCTION_HOUSE, NOUNS_TOKEN, NOUNS_TREASURY } from './nouns-live';

const AH_ABI = parseAbi([
  'function auction() view returns (uint96 nounId, uint128 amount, uint40 startTime, uint40 endTime, address bidder, bool settled)',
  'function reservePrice() view returns (uint192)',
  'struct Settlement { uint32 blockTimestamp; uint256 amount; address winner; uint256 nounId; uint32 clientId; }',
  'function getSettlements(uint256 auctionCount, bool skipEmptyValues) view returns (Settlement[])',
]);
const TOKEN_ABI = parseAbi(['function seeds(uint256) view returns (uint48 background, uint48 body, uint48 accessory, uint48 head, uint48 glasses)']);
const DESCRIPTOR = '0x33A9c445fb4FB21f2c030A6b2d3e2F12D017BFAC' as const;
const DESC_ABI = parseAbi([
  'function bodies(uint256) view returns (bytes)', 'function accessories(uint256) view returns (bytes)',
  'function heads(uint256) view returns (bytes)', 'function glasses(uint256) view returns (bytes)',
  'function palettes(uint8) view returns (bytes)',
]);
const BUNDLED = { bodies: imageData.images.bodies.length, accessories: imageData.images.accessories.length, heads: imageData.images.heads.length, glasses: imageData.images.glasses.length };

export async function readNounsWall() {
  const c = createPublicClient({
    chain: mainnet,
    batch: { multicall: true },
    transport: fallback([http('https://ethereum-rpc.publicnode.com', { timeout: 9000 }), http('https://eth.drpc.org', { timeout: 9000 })]),
  });
  const [auction, reserve, settlements] = await Promise.all([
    c.readContract({ address: AUCTION_HOUSE, abi: AH_ABI, functionName: 'auction' }),
    c.readContract({ address: AUCTION_HOUSE, abi: AH_ABI, functionName: 'reservePrice' }),
    c.readContract({ address: AUCTION_HOUSE, abi: AH_ABI, functionName: 'getSettlements', args: [200n, true] }),
  ]);
  const [liveId, liveBid, , endTime] = auction;
  const rows = [...settlements].reverse(); // oldest first
  const lastSaleIdx = rows.map((s) => s.amount > 0n).lastIndexOf(true);
  const from = rows.slice(Math.max(0, lastSaleIdx)); // the last sale, then every Noun after it
  const ids = [...from.map((s) => s.nounId), BigInt(liveId)];
  const seeds = await c.multicall({ contracts: ids.map((id) => ({ address: NOUNS_TOKEN, abi: TOKEN_ABI, functionName: 'seeds', args: [id] })), allowFailure: true });
  // Traits added to Nouns after the bundled image data: read just those parts from the descriptor.
  const need: { kind: keyof typeof BUNDLED; index: number }[] = [];
  for (const r of seeds) {
    if (r.status !== 'success') continue;
    const [, body, accessory, head, glasses] = r.result as readonly number[];
    for (const [kind, index] of [['bodies', body], ['accessories', accessory], ['heads', head], ['glasses', glasses]] as const) {
      if (index >= BUNDLED[kind] && !need.some((n) => n.kind === kind && n.index === index)) need.push({ kind, index });
    }
  }
  const extra: Record<string, Record<number, { data: string }>> & { palette?: string[] } = { bodies: {}, accessories: {}, heads: {}, glasses: {} };
  if (need.length) {
    const [palette, ...parts] = await Promise.all([
      c.readContract({ address: DESCRIPTOR, abi: DESC_ABI, functionName: 'palettes', args: [0] }).catch(() => null),
      ...need.map((n) => c.readContract({ address: DESCRIPTOR, abi: DESC_ABI, functionName: n.kind, args: [BigInt(n.index)] }).catch(() => null)),
    ]);
    if (palette) {
      const hex = (palette as string).slice(2);
      extra.palette = Array.from({ length: hex.length / 6 }, (_, i) => hex.slice(i * 6, i * 6 + 6)).map((h, i) => (i === 0 ? '' : h));
    }
    need.forEach((n, i) => { if (parts[i]) extra[n.kind][n.index] = { data: parts[i] as string }; });
  }
  const draw = (i: number) => {
    const r = seeds[i];
    if (r.status !== 'success') return null;
    const [background, body, accessory, head, glasses] = r.result as readonly number[];
    try { return renderSeed({ background, body, accessory, head, glasses }, { extra: (extra.palette ? extra : null) as never }).svg.replace(/<svg[^>]*>/, (m: string) => m.replace(/\s(width|height)="\d+"/g, '')); } catch { return null; }
  };
  type Tile = { nounId: number; at: number; sold: boolean; eth: string; winner: string; svg: string | null; live?: boolean };
  const tiles: Tile[] = from.map((s, i) => ({ nounId: Number(s.nounId), at: s.blockTimestamp, sold: s.amount > 0n, eth: formatEther(s.amount), winner: s.winner, svg: draw(i) }));
  tiles.push({ nounId: Number(liveId), at: endTime, sold: false, eth: formatEther(liveBid), winner: '', svg: draw(ids.length - 1), live: true });
  return {
    schema: 'pointcast.nouns-wall/v1',
    readAt: new Date().toISOString(),
    reserveEth: formatEther(reserve),
    treasury: NOUNS_TREASURY,
    unsold: tiles.filter((t) => !t.sold && !t.live).length,
    tiles,
    license: 'Nouns art is CC0. Rendered by PointCast from the official image data.',
  };
}

export const onRequestGet: PagesFunction = async (ctx) => {
  const cache = (caches as unknown as { default: Cache }).default;
  const key = new Request(new URL('/api/nouns-wall', ctx.request.url).toString());
  const hit = await cache.match(key);
  if (hit) return hit;
  try {
    const res = new Response(JSON.stringify(await readNounsWall()), {
      headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'public, max-age=600', 'Access-Control-Allow-Origin': '*' },
    });
    ctx.waitUntil(cache.put(key, res.clone()));
    return res;
  } catch (error) {
    return new Response(JSON.stringify({ error: 'chain_unreachable', detail: String((error as Error)?.message ?? error).slice(0, 200) }), {
      status: 503, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
    });
  }
};
