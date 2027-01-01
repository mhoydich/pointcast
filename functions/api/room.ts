/**
 * /api/room — per-URL cursor + chat room, backed by the same PresenceRoom DO
 * class as /api/presence but sharded by pathname so each URL is its own
 * multiplayer room. The DO instance name is `room:<normalized-path>`; the
 * global presence instance is `global` and stays untouched.
 *
 * WebSocket protocol (additions on top of the existing presence protocol):
 *   Client → DO
 *     { type:'identify', nounId:int, kind:'human'|'wallet', tag?:string }
 *     { type:'cursor',  x:int, y:int }   // viewport-normalized ×10000
 *     { type:'chat',    msg:string }     // <=120 chars
 *     { type:'ping' }                    // keepalive
 *
 *   DO → client (100 ms while active, 1 Hz when idle):
 *     { humans, agents, sessions,
 *       peers?:  Array<{sessionId, nounId, kind, tag, x, y, at}>,
 *       chat?:   Array<{id, who, nounId, msg, at, sid}>,
 *       you?:    PrivateSessionView }
 *
 *     peers excludes the viewer, so you don't see your own cursor coming
 *     back at you with network lag. chat includes everyone in the room.
 *
 * Deploy order on first ship:
 *   1. cd workers/presence && npx wrangler deploy   (new message handlers)
 *   2. npx wrangler pages deploy dist ...           (this function)
 */

interface Env {
  PRESENCE: DurableObjectNamespace;
}

/**
 * Silent Horizon, shared by /align/ and the Pray app, tells people what
 * joining sends: a rounded place, and an ID made for that visit. The place
 * arrives later, over the socket. Everything else on the request stops here,
 * because the room worker would read a country, a city and a network off it
 * and show the country to everyone there.
 */
const QUIET_ROOM = '/align/horizon';
const QUIET_PARAMS = ['url', 'sid', 'kind', 'listen'];

export const onRequest: PagesFunction<Env> = async (ctx) => {
  const reqUrl = new URL(ctx.request.url);
  const raw = reqUrl.searchParams.get('url') ?? '/';
  const roomPath = normalizeRoomPath(raw);
  const id = ctx.env.PRESENCE.idFromName(`room:${roomPath}`);
  const stub = ctx.env.PRESENCE.get(id);
  if (roomPath !== QUIET_ROOM) return stub.fetch(ctx.request);

  // Built from nothing, so no address, browser, referrer, cookie or `cf` comes along.
  const quiet = new URL(reqUrl.pathname, reqUrl.origin);
  for (const name of QUIET_PARAMS) {
    const value = reqUrl.searchParams.get(name);
    if (value !== null) quiet.searchParams.set(name, value);
  }
  const upgrade = ctx.request.headers.get('Upgrade');
  return stub.fetch(quiet.toString(), {
    method: ctx.request.method,
    headers: upgrade ? { Upgrade: upgrade } : {},
  });
};

/**
 * Normalize an arbitrary ?url= value into a stable DO key. Accepts both
 * full URLs and path-only strings. Drops query, fragment, trailing slash,
 * lowercases, caps length. `/` is preserved as the root-room key.
 */
function normalizeRoomPath(input: string): string {
  let path: string;
  try {
    const parsed = new URL(input, 'https://pointcast.xyz');
    path = parsed.pathname;
  } catch {
    path = input.startsWith('/') ? input : `/${input}`;
  }
  if (path.length > 1 && path.endsWith('/')) path = path.slice(0, -1);
  return path.toLowerCase().slice(0, 120) || '/';
}
