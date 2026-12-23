/**
 * /day: the PointCast side of the day machine at officenoun.xyz/day.
 *   /day                     goes to the machine
 *   /day/2026-12-22-48213    one shared result: link previews get its own picture, people land on the machine
 *   /day/feed.xml            results as RSS, pictures included
 */
import { HOME, ROOM, readKey } from '../_lib/office-day/core.js';
import { feed, sharePage } from '../_lib/office-day/pages.mjs';
import { jsonSoft } from '../_lib/og-render';

const toMachine = () => new Response(null, { status: 302, headers: { Location: HOME, 'Cache-Control': 'public, max-age=300' } });

export const onRequestGet: PagesFunction<unknown, 'path'> = async ({ request, params }) => {
  const parts = ([] as string[]).concat(params.path ?? []).filter(Boolean);
  if (parts.length !== 1) return toMachine();
  if (parts[0] === 'feed.xml') {
    const room = await jsonSoft<{ messages?: unknown[] }>(`${new URL(request.url).origin}/api/loom?to=${encodeURIComponent(ROOM)}`, 4000);
    return new Response(feed(room?.messages ?? [], new Date()), { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8', 'Cache-Control': 'public, max-age=300', 'Access-Control-Allow-Origin': '*' } });
  }
  const hit = readKey(parts[0]);
  if (!hit) return toMachine();
  return new Response(sharePage(hit.p, hit.d), { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } });
};
export const onRequestHead = onRequestGet;
