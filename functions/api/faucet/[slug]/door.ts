/**
 * /api/faucet/{slug}/door: the same faucet, for somebody with no account.
 *
 * POST { address }   one helping per address, ever, sent straight away.
 * GET  ?address=     where it's got to. Asking gives a waiting one another try.
 * GET                how many have gone today.
 *
 * Nothing in here touches the chain. It writes one `held` line under a guest
 * made from the address and hands it to deliverHeldFaucetDrips, which signs,
 * writes the transaction down, and only then sends, so a helping can't be paid
 * twice. Door lines are marked via = 'door' and have a daily count of their own,
 * so they never use up the signed-in one.
 *
 * To shut it: FAUCET_DOOR = closed. officenoun.xyz/special uses it for 0x addresses.
 */
import { getFaucet, losAngelesDate, type FaucetToken } from '../../../../src/lib/faucet';
import { rateLimit } from '../../../_rate-limit';
import {
  checkedDestination, createViemFaucetChain, deliverHeldFaucetDrips, ensureFaucetSchema, readSpigot, spigotConfigured,
  type FaucetChainFactory, type FaucetClaimEnv,
} from '../_claims';

/** Which faucets have a door, how much a helping is, and how many leave by it in a day. */
export const DOORS: Record<string, { amount: number; aDay: number }> = { hello: { amount: 250, aDay: 150 } };
/** Above this a send costs real money, so people wait in line until it drops. */
export const MAX_GAS_WEI = 1_000_000_000n;
export const PER_PERSON_A_DAY = 4;

type DoorEnv = FaucetClaimEnv & { FAUCET_DOOR?: string };
export type DoorOptions = { chainFactory?: FaucetChainFactory; gas?: () => Promise<bigint | null>; waitUntil?: (p: Promise<unknown>) => void };
type Line = { user_id: string; status: 'held' | 'submitting' | 'delivered'; tx_hash: string | null; amount: number };

const HEADERS = {
  'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff',
  'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET, POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400',
};
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: HEADERS });
const no = (why: string, status: number) => json({ ok: false, why }, status);
const guest = (to: string) => `door:${to}`;
const STATE = { held: 'line', submitting: 'sending', delivered: 'sent' } as const;
const say = (line: Line) => json({ ok: true, state: STATE[line.status], tx: line.status === 'held' ? null : line.tx_hash, amount: line.amount });

async function gasNow(env: DoorEnv): Promise<bigint | null> {
  try {
    const res = await fetch(env.FAUCET_ETH_RPC_URL?.trim() || 'https://cloudflare-eth.com', {
      method: 'POST', headers: { 'content-type': 'application/json' }, signal: AbortSignal.timeout(2500),
      body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'eth_gasPrice', params: [] }),
    });
    const { result } = await res.json() as { result?: unknown };
    return typeof result === 'string' && /^0x[0-9a-f]+$/i.test(result) ? BigInt(result) : null;
  } catch { return null; }
}

const find = (db: D1Database, faucet: FaucetToken, to: string) => db.prepare(
  "SELECT user_id, status, tx_hash, amount FROM faucet_claims WHERE user_id = ? AND faucet = ? AND via = 'door' ORDER BY created_at LIMIT 1",
).bind(guest(to), faucet.slug).first<Line>();

export async function handleDoor(request: Request, env: DoorEnv, slug: string, options: DoorOptions = {}): Promise<Response> {
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: HEADERS });
  if (!['GET', 'HEAD', 'POST'].includes(request.method)) return no('method', 405);
  const faucet = getFaucet(slug);
  const door = faucet && Object.hasOwn(DOORS, faucet.slug) ? DOORS[faucet.slug] : null;
  if (!faucet || !door) return no('none', 404);
  const db = env.AUTH_DB;
  if (!db || !spigotConfigured(env, faucet) || env.FAUCET_DOOR === 'closed') return no('closed', 503);
  await ensureFaucetSchema(db);
  const day = losAngelesDate();
  const chainFactory = options.chainFactory ?? createViemFaucetChain;

  /** Send what one guest is owed, if gas is cheap enough. If it can't go now the line just stays. */
  const send = async (to: string) => {
    const gas = await (options.gas ?? (() => gasNow(env)))();
    if (gas === null || gas > MAX_GAS_WEI) return;
    try { await deliverHeldFaucetDrips({ env, userId: guest(to), faucet, deliveredTo: to, chainFactory }); } catch (error) {
      console.error(JSON.stringify({ message: 'faucet-door-send', faucet: faucet.slug, error: error instanceof Error ? error.message : String(error) }));
    }
  };
  /** Whoever has waited longest, besides the person asking. */
  const next = async (not: string | null) => {
    const row = await db.prepare(`
      SELECT user_id FROM faucet_claims WHERE faucet = ? AND via = 'door' AND status = 'held' AND user_id <> ? AND created_at < ?
      ORDER BY created_at LIMIT 1
    `).bind(faucet.slug, not ? guest(not) : '', new Date(Date.now() - 20_000).toISOString()).first<{ user_id: string }>();
    if (row) await send(row.user_id.slice('door:'.length));
  };
  const later = (p: Promise<unknown>) => { const q = p.catch(() => {}); options.waitUntil?.(q); return q; };
  const show = async (to: string, line: Line) => {
    if (line.status === 'delivered') return say(line);
    await send(to);
    return say(await find(db, faucet, to) ?? line);
  };

  if (request.method !== 'POST') {
    const asked = new URL(request.url).searchParams.get('address');
    if (asked === null) {
      const n = await db.prepare(`
        SELECT SUM(CASE WHEN day = ? THEN 1 ELSE 0 END) AS today, SUM(CASE WHEN status = 'delivered' THEN 1 ELSE 0 END) AS sent
        FROM faucet_claims WHERE faucet = ? AND via = 'door'
      `).bind(day, faucet.slug).first<{ today: number | null; sent: number | null }>();
      return json({ ok: true, faucet: faucet.slug, amount: door.amount, today: Number(n?.today) || 0, left: Math.max(0, door.aDay - (Number(n?.today) || 0)), sent: Number(n?.sent) || 0 });
    }
    const to = await checkedDestination(asked.trim(), faucet);
    if (!to) return no('address', 400);
    const line = await find(db, faucet, to);
    if (!line) return json({ ok: true, state: 'none' });
    const res = await show(to, line);
    if (options.waitUntil) later(next(to));
    return res;
  }

  let address = '';
  try {
    const text = await request.text();
    if (text.length > 1000) return no('address', 413);
    const body = JSON.parse(text) as { address?: unknown } | null;
    if (typeof body?.address === 'string') address = body.address.trim();
  } catch { /* falls through to the address check */ }
  const to = await checkedDestination(address, faucet);
  if (!to || to === faucet.deployer.toLowerCase()) return no('address', 400);

  const had = await find(db, faucet, to);
  if (had) return await show(to, had);

  const limit = await rateLimit(request, env, { bucket: 'faucet-door', windowSec: 86_400, maxRequests: PER_PERSON_A_DAY });
  if (!limit.allowed) return no('slow', 429);
  const tank = await readSpigot(env, faucet, chainFactory);
  if (!tank) return no('closed', 503);
  if (tank.lowGas || tank.tokenBalance < door.amount) return no('dry', 503);

  const now = new Date().toISOString(), id = `fct_${crypto.randomUUID().replaceAll('-', '')}`;
  await db.prepare('INSERT OR IGNORE INTO users (id, payload, created_at) VALUES (?, ?, ?)')
    .bind(guest(to), JSON.stringify({ userId: guest(to), createdAt: now, identities: [] }), now).run();
  await db.prepare(`
    INSERT INTO faucet_claims (id, user_id, faucet, day, amount, status, created_at, via)
    SELECT ?, ?, ?, ?, ?, 'held', ?, 'door'
    WHERE (SELECT COUNT(*) FROM faucet_claims WHERE faucet = ? AND day = ? AND via = 'door') < ?
      AND NOT EXISTS (SELECT 1 FROM faucet_claims WHERE user_id = ? AND faucet = ?)
  `).bind(id, guest(to), faucet.slug, day, door.amount, now, faucet.slug, day, door.aDay, guest(to), faucet.slug).run();
  const line = await find(db, faucet, to);
  if (!line) return no('today', 503);
  const res = await show(to, line);
  if (options.waitUntil) later(next(to));
  return res;
}

export const onRequest: PagesFunction<DoorEnv> = async ({ request, env, params, waitUntil }) => {
  try {
    return await handleDoor(request, env, typeof params.slug === 'string' ? params.slug : '', { waitUntil });
  } catch (error) {
    console.error(JSON.stringify({ message: 'faucet-door', error: error instanceof Error ? error.message : String(error) }));
    return no('closed', 503);
  }
};
