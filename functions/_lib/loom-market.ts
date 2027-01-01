/**
 * Reads for the Loom Market: asks from TzKT, token metadata for house
 * collections, and which sellers are PointCast agent wallets. Pure logic and
 * the words rule live in src/lib/loom/market.mjs.
 */
import { MARKET_KT1, sortListings, toListing } from '../../src/lib/loom/market.mjs';

const TZKT = 'https://api.tzkt.io/v1';
export type MarketEnv = { AUTH_DB?: D1Database; PC_LOOM_KV?: KVNamespace; VISITS?: KVNamespace };
type Bot = { id: string; name: string };
type AskRow = { key: string; value: Record<string, string>; active?: boolean };

async function tzkt<T>(path: string, ms = 4000): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms);
  try {
    const res = await fetch(`${TZKT}${path}`, { headers: { accept: 'application/json' }, signal: controller.signal, cf: { cacheTtl: 30 } } as RequestInit);
    if (res.status === 204) return null as T;
    if (!res.ok) throw new Error(`tzkt ${res.status}`);
    return (await res.json()) as T;
  } finally {
    clearTimeout(timer);
  }
}

/** address -> agent, from the agent_wallets table. Empty when the table or binding is missing. */
export async function agentWalletsByAddress(env: MarketEnv): Promise<Map<string, Bot>> {
  const out = new Map<string, Bot>();
  if (!env.AUTH_DB) return out;
  try {
    const { default: roster } = await import('../../src/data/agent-wallet-roster.json');
    const names = new Map((roster.agents as Bot[]).map((a) => [a.id, a.name]));
    const rows = await env.AUTH_DB.prepare('SELECT agent_id, address FROM agent_wallets').all<{ agent_id: string; address: string }>();
    for (const r of rows.results ?? []) out.set(r.address, { id: r.agent_id, name: names.get(r.agent_id) ?? r.agent_id });
  } catch {
    // No table yet means no agent wallets: every listing is "open to bots", none "bot-made".
  }
  return out;
}

async function tokenMeta(fa2: string, tokenId: string | number): Promise<Record<string, string> | null> {
  try {
    // With a single select field TzKT returns the values themselves: [{ name, ... }], not [{ metadata }].
    const rows = await tzkt<Array<Record<string, string> | null>>(`/tokens?contract=${fa2}&tokenId=${tokenId}&select=metadata&limit=1`, 2500);
    return rows?.[0] ?? null;
  } catch {
    return null;
  }
}

/** Metadata only for house collections: the words rule never shows outside names anyway. */
async function enrich(rows: AskRow[], env: MarketEnv, origin: string) {
  const bots = await agentWalletsByAddress(env);
  const bare = rows.map((row) => toListing(row, { bots, origin }) as any);
  // House metadata only, at most 60 lookups per read.
  const metas = await Promise.all(bare.map((l, i) => (l?.house && i < 60 ? tokenMeta(l.fa2, l.tokenId) : Promise.resolve(null))));
  return rows.map((row, i) => (bare[i] ? toListing(row, { bots, meta: metas[i], origin }) : null)).filter(Boolean) as any[];
}

export async function readListings(env: MarketEnv, origin: string) {
  const rows = await tzkt<AskRow[]>(`/contracts/${MARKET_KT1}/bigmaps/asks/keys?active=true&select=key,value&sort.desc=id&limit=200`);
  return sortListings(await enrich(rows ?? [], env, origin));
}

export type Sale = { buyer: string; buyerBot: Bot | null; amountMutez: number; at: string; hash: string };
export type AskState = { state: 'open' | 'sold' | 'cancelled'; listing: any; sale: Sale | null };
type KeyRow = AskRow & { lastLevel?: number };

/**
 * One ask in any state, or null when it never existed. A removed key keeps
 * its last value on TzKT, so a sold or cancelled listing can still be drawn.
 * Sold = a fulfill_ask for this id applied at the level the key went inactive.
 */
export async function readAsk(env: MarketEnv, origin: string, askId: number): Promise<AskState | null> {
  const row = await tzkt<KeyRow | null>(`/contracts/${MARKET_KT1}/bigmaps/asks/keys/${askId}`);
  if (!row) return null;
  const [listing] = await enrich([row], env, origin);
  if (!listing) return null;
  if (row.active !== false) return { state: 'open', listing, sale: null };
  let sale: Sale | null = null;
  if (Number.isInteger(row.lastLevel)) {
    const txs = await tzkt<Array<{ hash: string; timestamp: string; sender?: { address?: string }; amount: number; parameter?: { value?: unknown } }>>(
      `/operations/transactions?target=${MARKET_KT1}&entrypoint=fulfill_ask&status=applied&level=${row.lastLevel}&select=hash,timestamp,sender,amount,parameter&limit=20`,
    ).catch(() => []);
    const tx = (txs ?? []).find((t) => String(t.parameter?.value) === String(askId));
    if (tx?.sender?.address) {
      const bots = await agentWalletsByAddress(env);
      sale = { buyer: tx.sender.address, buyerBot: bots.get(tx.sender.address) ?? null, amountMutez: Number(tx.amount), at: tx.timestamp, hash: tx.hash };
    }
  }
  return { state: sale ? 'sold' : 'cancelled', listing, sale };
}

/** One open ask, or null when it never existed or has been filled or cancelled. */
export async function readListing(env: MarketEnv, origin: string, askId: number) {
  const a = await readAsk(env, origin, askId);
  return a?.state === 'open' ? a.listing : null;
}

/** The last few sales on the marketplace, newest first, for the shelf. */
export async function recentSales(limit = 8) {
  const txs = await tzkt<Array<{ hash: string; timestamp: string; sender?: { address?: string }; amount: number; parameter?: { value?: unknown } }>>(
    `/operations/transactions?target=${MARKET_KT1}&entrypoint=fulfill_ask&status=applied&sort.desc=id&limit=${limit}&select=hash,timestamp,sender,amount,parameter`,
  ).catch(() => []);
  return (txs ?? []).map((t) => ({ askId: Number(t.parameter?.value), buyer: t.sender?.address ?? '', amountMutez: Number(t.amount), at: t.timestamp, hash: t.hash, url: `https://pointcast.xyz/loom/market/${Number(t.parameter?.value)}` }));
}
