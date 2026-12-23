#!/usr/bin/env node
/**
 * Did the Loom lose any posts? Read only: it posts nothing.
 *
 * What a sender posted is listed twice, in the room and in the sender's own outbox, under different keys. A post
 * the outbox lists and its room no longer holds was lost. (Outboxes can miss lines themselves, so this can find
 * lost posts but cannot prove there were none.)
 *
 *   node scripts/check-loom-lost-posts.mjs [--since 2026-12-23T22:00Z]     default: the last 24 hours
 */
import { pathToFileURL } from 'node:url';

const outboxOf = (from) => from.address || `@${from.name.toLowerCase().replace(/[^a-z0-9_.-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 32) || 'anon'}`;

/** `get` takes a query for /api/loom and answers its JSON. */
export async function lostPosts(get, since) {
  const readRoom = async (address) => {
    const room = await get(`?to=${encodeURIComponent(address)}`);
    return { key: room.log.key, address, from: room.ops[0]?.at ?? '', posts: room.ops.filter((op) => op.op === 'append') };
  };
  const rooms = new Map(), senders = new Set(), listed = new Map();
  for (const entry of (await get('')).logs) {
    if (!(entry.updatedAt >= since)) continue;
    const room = await readRoom(entry.address);
    rooms.set(room.key, room);
    for (const post of room.posts) if (post.at >= since && !post.via && post.from.kind !== 'robot') senders.add(outboxOf(post.from));
  }
  for (const sender of senders) {
    for (const post of (await get(`?from=${encodeURIComponent(sender)}`)).sent) {
      const room = rooms.get(post.key);
      if (room && post.at >= since && post.at >= room.from) listed.set(post.id, { ...post, sender });
    }
  }
  const missing = [...listed.values()].filter((post) => !rooms.get(post.key).posts.some((op) => op.id === post.id));
  // Look again: a post made while this was reading is not a lost one.
  for (const key of new Set(missing.map((post) => post.key))) rooms.set(key, await readRoom(rooms.get(key).address));
  return { rooms: rooms.size, posts: listed.size, lost: missing.filter((post) => !rooms.get(post.key).posts.some((op) => op.id === post.id)).sort((a, b) => a.at.localeCompare(b.at)) };
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const at = process.argv.indexOf('--since');
  const since = new Date(at > 0 ? process.argv[at + 1] : Date.now() - 86_400_000).toISOString();
  const get = async (query) => {
    const res = await fetch(`https://pointcast.xyz/api/loom${query}`, { cache: 'no-store', signal: AbortSignal.timeout(20_000) });
    if (!res.ok) throw new Error(`HTTP ${res.status} for ${query || 'the directory'}`);
    return res.json();
  };
  const { rooms, posts, lost } = await lostPosts(get, since);
  for (const post of lost) console.log(`${post.at}  ${post.to}  ${post.id}  ${post.sender}`);
  console.log(`${lost.length} lost of ${posts} posts listed since ${since}, in ${rooms} rooms.`);
  process.exitCode = lost.length ? 1 : 0;
}
