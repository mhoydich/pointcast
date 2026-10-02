# pointcast-drum

Standalone Cloudflare Worker hosting the `DrumRoom` Durable Object.

## Why this exists

Cloudflare Pages can't host DurableObject classes directly inside `functions/`. The class needs to live in a Worker, and Pages binds to that Worker externally.

This Worker exists solely to define + host the `DrumRoom` DO. The Pages project (`pointcast`) proxies WebSocket upgrades to it via `functions/api/drum/room.ts`.

## Deploy

```bash
cd workers/pointcast-drum
wrangler deploy
```

You'll need to be logged in (`wrangler login`) and have Durable Objects enabled on your Cloudflare account (paid plan).

## After deploy — wire it to Pages

In the parent `wrangler.toml` (top-level `pointcast/wrangler.toml`), uncomment:

```toml
[[durable_objects.bindings]]
name = "DRUM_ROOM"
class_name = "DrumRoom"
script_name = "pointcast-drum"  # this Worker's name
```

Push to `main`. Pages picks up the binding on next deploy. `/api/drum/room` (which lives in the Pages project) starts proxying WebSocket upgrades to this Worker's DO.

## Verify

```bash
# Watch a sample DO instance's stats
curl https://pointcast-drum.<your-account>.workers.dev/stats
```

On `/drum-v7` and `/drum-v8`, the **STREAM** HUD card flips from amber `polling · 150ms` to green `WebSocket · ~30–60ms p50`.

## Architecture

```
Browser (v7/v8)
   │  ws://pointcast.xyz/api/drum/room
   ▼
Pages Function functions/api/drum/room.ts
   │  env.DRUM_ROOM.idFromName('main').fetch(req)
   ▼
Cloudflare Durable Object (this Worker)
   │  fan-out to all connected sockets
   ▼
Other browsers (v7/v8)
```

One global "main" room across all drum surfaces. Sharding (per surface, per geo) is a later optimization.

## Costs

DurableObjects are paid tier. At PointCast traffic, expect pennies/day. Per-request pricing applies; per-connection-second for WS keeps the math small.

## Source

The `DrumRoom` class definition mirrors `pointcast/functions/durable/drum-room.ts` in the parent project — identical implementation, just packaged as a deployable Worker. If you change one, change the other (or extract to a shared module).

## Room attestation (pointcast-chain)

The DO can vouch for drum sessions so pointcast-chain credits players under the
`cosign` or `room_only` policy. It signs `room_digest` (see `src/attest.ts`, a
byte-exact port of chain-core `SessionClaim::room_digest`, checked against the
chain's own test vector in `test/attest.test.ts`) with Ed25519 via WebCrypto.

- `GET  …/attest` → `{ attestor, room, min_hits }` — the pubkey to register on chain.
- `POST …/attest` with `{ chain_id, genesis, sender, nonce, room, players, beat_hash, duration, ended_at_ms }`
  (32-byte fields as hex; `nonce`/`ended_at_ms` as decimal strings; `players` sorted strictly ascending)
  → `{ attestor, sig, room_digest }`, or 403 with the players that weren't heard, 400 for a bad claim,
  503 if no key is configured.
- Signs only when **every** listed player sent ≥ 8 non-auto events from this room in
  `[ended_at_ms − duration − 5s, ended_at_ms + 5s]`, and `room` equals `DRUM_ATTEST_ROOM` (default `drum-hall`).
- Clients declare their address with `{"type":"hello","addr":"tz1…"}` (or an `addr` field on any event).
  The address is never rebroadcast.

Setup (not done yet — needs Mike's go):
1. `wrangler secret put DRUM_ATTESTOR_SK` with a fresh 32-byte hex seed kept in a password manager.
2. Register the pubkey from `GET …/attest` via genesis `drum_attestors_genesis` or `set_drum_attestors`.

Known gaps before `room_only` carries value:
- **Address declaration is unauthenticated in v0.** A client can claim any address. Gate `hello` behind a
  Kukai/Beacon sign-in (PointCast's existing Tezos login) before `room_only` matters.
- Presence lives in DO memory; an eviction forgets the last hour. Sessions should be attested promptly.
- No rate limit on `/attest` (signing is cheap, but add one before launch).
