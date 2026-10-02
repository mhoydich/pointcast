/**
 * pointcast-drum — standalone Cloudflare Worker hosting the DrumRoom
 * Durable Object. The Pages project (pointcast) binds to this worker
 * via wrangler.toml [[durable_objects.bindings]] script_name.
 *
 * Why a separate worker: Cloudflare Pages can't host DurableObject
 * classes inside functions/. The class needs to live in a Worker that
 * Pages binds to externally.
 *
 * Deploy from this directory:
 *   wrangler deploy
 *
 * After it's live, in the parent pointcast/wrangler.toml uncomment:
 *
 *   [[durable_objects.bindings]]
 *   name = "DRUM_ROOM"
 *   class_name = "DrumRoom"
 *   script_name = "pointcast-drum"  // ← this worker's name
 *
 * Push to main → Pages picks up the binding → /api/drum/room (which
 * lives in the Pages project's functions/api/drum/room.ts) starts
 * proxying WebSocket upgrades to this DO. v7/v8 (which try the WS
 * transport on load) flip from polling to live broadcast at
 * ~30–60ms p50.
 *
 * No client-side change required — the existing /api/drum/room
 * proxy in the Pages project does all the work.
 *
 * Room attestation (pointcast-chain): see README "Room attestation".
 * POST …/attest signs a drum_session claim when every listed player
 * was heard live in this room during the session window.
 */

import { bytesToHex, importAttestor, parseClaim, roomDigest, type Attestor } from './attest';

interface Env {
  DRUM_ROOM: DurableObjectNamespace;
  /** Hex 32-byte Ed25519 seed. Set with `wrangler secret put DRUM_ATTESTOR_SK`. */
  DRUM_ATTESTOR_SK?: string;
  /** Room name this DO attests for (must match the claim's `room`). Default "drum-hall". */
  DRUM_ATTEST_ROOM?: string;
}

interface DrumEvent {
  type: string;
  cellKey?: string;
  seatKey?: string;
  inst?: string;
  voice?: string;
  cat?: string;
  family?: string;
  pitch?: number;
  decay?: number;
  seed?: number;
  auto?: boolean;
  sessionId: string;
  pid?: string;
  t: number;
}

const RING_SIZE = 50;

// Attestation presence tracking (in memory; lost if the DO is evicted).
const MIN_HITS = 8;
const WINDOW_SLACK_MS = 5_000;
const HIT_HISTORY_MS = 60 * 60 * 1000; // keep an hour of hits per address
const MAX_HITS_PER_ADDR = 4_000;
const MAX_TRACKED_ADDRS = 5_000;
const ADDR_RE = /^(tz[1-4]|KT1|pca1)[1-9A-HJ-NP-Za-km-z]{33,36}$/;

export class DrumRoom {
  state: DurableObjectState;
  env: Env;
  sockets: Set<WebSocket> = new Set();
  ring: DrumEvent[] = [];
  /** Address a socket declared (v0: unauthenticated claim). */
  socketAddr: Map<WebSocket, string> = new Map();
  /** Hit timestamps (ms) per declared address, ascending. */
  hits: Map<string, number[]> = new Map();
  attestor?: Promise<Attestor>;

  constructor(state: DurableObjectState, env: Env) {
    this.state = state;
    this.env = env;
  }

  async fetch(req: Request): Promise<Response> {
    const url = new URL(req.url);

    if (req.headers.get('Upgrade') === 'websocket') {
      const pair = new WebSocketPair();
      const [client, server] = Object.values(pair) as [WebSocket, WebSocket];
      this.acceptSocket(server);
      return new Response(null, { status: 101, webSocket: client });
    }

    if (url.pathname.endsWith('/stats')) {
      return Response.json({
        connected: this.sockets.size,
        ringSize: this.ring.length,
        latest: this.ring[this.ring.length - 1] ?? null,
        trackedAddrs: this.hits.size,
      });
    }

    if (url.pathname.endsWith('/attest')) {
      if (req.method === 'GET') {
        // Lets a chain operator read the attestor pubkey to register via set_drum_attestors.
        const a = await this.getAttestor();
        if (!a) return Response.json({ error: 'attestor not configured' }, { status: 503 });
        return Response.json({ attestor: a.publicKeyHex, room: this.attestRoom(), min_hits: MIN_HITS });
      }
      if (req.method === 'POST') return this.attest(req);
      return new Response('method not allowed', { status: 405 });
    }

    return new Response('drum-room', { status: 200 });
  }

  attestRoom(): string {
    return this.env.DRUM_ATTEST_ROOM || 'drum-hall';
  }

  getAttestor(): Promise<Attestor | undefined> {
    const sk = this.env.DRUM_ATTESTOR_SK;
    if (!sk) return Promise.resolve(undefined);
    if (!this.attestor) this.attestor = importAttestor(sk);
    return this.attestor;
  }

  async attest(req: Request): Promise<Response> {
    const attestor = await this.getAttestor().catch(() => undefined);
    if (!attestor) return Response.json({ error: 'attestor not configured' }, { status: 503 });

    let claim;
    try {
      claim = parseClaim(await req.json());
    } catch (e) {
      return Response.json({ error: `bad request: ${(e as Error).message}` }, { status: 400 });
    }

    if (claim.room !== this.attestRoom()) {
      return Response.json({ error: `this server attests room "${this.attestRoom()}" only` }, { status: 403 });
    }
    const now = Date.now();
    const end = Number(claim.ended_at_ms);
    if (end > now + WINDOW_SLACK_MS) return Response.json({ error: 'session ends in the future' }, { status: 403 });
    if (end < now - HIT_HISTORY_MS + claim.duration * 1000) {
      return Response.json({ error: 'session is older than this room remembers' }, { status: 403 });
    }

    const from = end - claim.duration * 1000 - WINDOW_SLACK_MS;
    const to = end + WINDOW_SLACK_MS;
    const missing: string[] = [];
    for (const p of claim.players) {
      const ts = this.hits.get(p) ?? [];
      let n = 0;
      for (const t of ts) if (t >= from && t <= to) n++;
      if (n < MIN_HITS) missing.push(`${p} (${n}/${MIN_HITS} hits)`);
    }
    if (missing.length) {
      return Response.json({ error: 'not every player was heard in this room', missing }, { status: 403 });
    }

    const digest = roomDigest(claim);
    const sig = await attestor.sign(digest);
    return Response.json({ attestor: attestor.publicKeyHex, sig: bytesToHex(sig), room_digest: bytesToHex(digest) });
  }

  recordHit(addr: string, t: number) {
    let ts = this.hits.get(addr);
    if (!ts) {
      if (this.hits.size >= MAX_TRACKED_ADDRS) this.pruneHits(t);
      if (this.hits.size >= MAX_TRACKED_ADDRS) return;
      ts = [];
      this.hits.set(addr, ts);
    }
    ts.push(t);
    if (ts.length > MAX_HITS_PER_ADDR) ts.splice(0, ts.length - MAX_HITS_PER_ADDR);
  }

  pruneHits(now: number) {
    const cutoff = now - HIT_HISTORY_MS;
    for (const [addr, ts] of this.hits) {
      const i = ts.findIndex((t) => t >= cutoff);
      if (i === -1) this.hits.delete(addr);
      else if (i > 0) ts.splice(0, i);
    }
  }

  acceptSocket(server: WebSocket) {
    server.accept();
    this.sockets.add(server);

    // Catch up the new joiner with the last 10 events so the room
    // doesn't feel "dead" before someone taps.
    for (const ev of this.ring.slice(-10)) {
      try { server.send(JSON.stringify(ev)); } catch {}
    }

    server.addEventListener('message', (msg) => {
      let raw: unknown;
      try {
        raw = JSON.parse(typeof msg.data === 'string' ? msg.data : '');
      } catch { return; }
      if (!raw || typeof raw !== 'object') return;

      // Optional address declaration: {"type":"hello","addr":"tz1…"} or an `addr`
      // field on any event. Never rebroadcast. v0: unauthenticated.
      const { addr, ...rest } = raw as Partial<DrumEvent> & { addr?: unknown };
      if (typeof addr === 'string' && ADDR_RE.test(addr)) this.socketAddr.set(server, addr);
      if ((rest as Partial<DrumEvent>).type === 'hello') return;

      const ev = { ...(rest as Partial<DrumEvent>), t: Date.now() } as DrumEvent;
      const who = this.socketAddr.get(server);
      if (who && !ev.auto) this.recordHit(who, ev.t);

      // Server-side pid derivation so receivers can dedup their own events.
      if (ev.sessionId && !ev.pid) {
        (async () => {
          try {
            const buf = new TextEncoder().encode(ev.sessionId);
            const hash = await crypto.subtle.digest('SHA-256', buf);
            ev.pid = Array.from(new Uint8Array(hash))
              .map((b) => b.toString(16).padStart(2, '0'))
              .join('')
              .slice(0, 10);
          } catch {}
          this.commitAndBroadcast(ev, server);
        })();
        return;
      }
      this.commitAndBroadcast(ev, server);
    });

    const cleanup = () => {
      this.sockets.delete(server);
      this.socketAddr.delete(server);
    };
    server.addEventListener('close', cleanup);
    server.addEventListener('error', cleanup);
  }

  commitAndBroadcast(ev: DrumEvent, sender: WebSocket) {
    this.ring.push(ev);
    if (this.ring.length > RING_SIZE) {
      this.ring.splice(0, this.ring.length - RING_SIZE);
    }

    // Fan out to every other connected socket. Sender already heard their
    // own tap locally; no need to echo.
    const payload = JSON.stringify(ev);
    const dead: WebSocket[] = [];
    for (const s of this.sockets) {
      if (s === sender) continue;
      try {
        if (s.readyState === 1 /* OPEN */) s.send(payload);
        else dead.push(s);
      } catch { dead.push(s); }
    }
    for (const d of dead) {
      this.sockets.delete(d);
      this.socketAddr.delete(d);
    }
  }
}

// Worker entrypoint — every request gets routed to the singleton "main"
// DurableObject instance. The Pages project's /api/drum/room proxy
// forwards WS upgrades here, so this worker doesn't need to handle
// individual user routing — just hand off to the DO.
export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    if (!env.DRUM_ROOM) {
      return new Response('DRUM_ROOM binding missing', { status: 503 });
    }
    const id = env.DRUM_ROOM.idFromName('main');
    const stub = env.DRUM_ROOM.get(id);
    return await stub.fetch(req);
  },
};
