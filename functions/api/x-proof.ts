/**
 * GET /api/x-proof?post=https://x.com/<handle>/status/<id>&address=<tezos or solana address>
 *
 * Does this public X post, by this handle, contain this wallet address? That is
 * the whole question. It lets someone tie an X handle to a pocket by posting one
 * line, with no X sign-in, no app keys and no permission over their account.
 *
 * Reads X's public oEmbed endpoint (the one behind "embed post"). Stores nothing.
 * The other half of the proof, the pocket signing the handle, is checked by the
 * page that asks. Open to any origin because the answer is public either way.
 */
import { rateLimit, rateLimitResponse } from '../_rate-limit.ts';

const ADDRESS = /^(?:tz[1-4][1-9A-HJ-NP-Za-km-z]{33}|[1-9A-HJ-NP-Za-km-z]{32,44})$/;
const POST = /^https:\/\/(?:www\.)?(?:x|twitter)\.com\/([A-Za-z0-9_]{1,15})\/status\/(\d{5,25})(?:[/?#].*)?$/;

export interface XProof { ok: boolean; proven?: boolean; handle?: string; post?: string; reason?: string }

function answer(body: XProof, status = 200, maxAge = 0): Response {
  return new Response(JSON.stringify(body), { status, headers: {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'X-Content-Type-Options': 'nosniff',
    'Cache-Control': maxAge ? `public, max-age=${maxAge}` : 'no-store',
  } });
}

export async function checkProof(post: string, address: string, fetcher: typeof fetch): Promise<Response> {
  const match = POST.exec(post);
  if (!match || !ADDRESS.test(address)) return answer({ ok: false, reason: 'bad-request' }, 400);
  const [, handle, id] = match;
  let data: { author_url?: unknown; html?: unknown };
  try {
    const canonical = `https://x.com/${handle}/status/${id}`;
    const response = await fetcher(
      `https://publish.x.com/oembed?url=${encodeURIComponent(canonical)}&omit_script=1&dnt=1&hide_thread=1`,
      { headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(6000) },
    );
    if (response.status === 404 || response.status === 403) return answer({ ok: true, proven: false, reason: 'post-not-found' });
    if (!response.ok) return answer({ ok: false, reason: 'x-unavailable' }, 502);
    data = await response.json();
  } catch {
    return answer({ ok: false, reason: 'x-unavailable' }, 502);
  }
  // The handle in the link is only a hint: X serves a post under any handle. Trust the author X names.
  const author = /^https:\/\/(?:x|twitter)\.com\/([A-Za-z0-9_]{1,15})$/.exec(String(data?.author_url ?? ''))?.[1];
  // Only the post's own first paragraph, not the display name or handle after it.
  const text = /<p\b[^>]*>([\s\S]*?)<\/p>/.exec(String(data?.html ?? ''))?.[1]?.replace(/<[^>]*>/g, ' ') ?? '';
  if (!author || !text) return answer({ ok: false, reason: 'x-unavailable' }, 502);
  if (author.toLowerCase() !== handle.toLowerCase()) return answer({ ok: true, proven: false, reason: 'different-author' });
  const proven = text.split(/[^1-9A-HJ-NP-Za-km-z]+/).includes(address);
  return answer(
    { ok: true, proven, handle: author, post: `https://x.com/${author}/status/${id}`, ...(proven ? {} : { reason: 'address-not-in-post' }) },
    200,
    proven ? 3600 : 0,
  );
}

export const onRequestGet: PagesFunction = async ({ request, env }) => {
  const limited = await rateLimit(request, env as Parameters<typeof rateLimit>[1], { bucket: 'x-proof', windowSec: 60, maxRequests: 60 });
  if (!limited.allowed) {
    const response = rateLimitResponse(limited);
    response.headers.set('Access-Control-Allow-Origin', '*');
    return response;
  }
  const url = new URL(request.url);
  return checkProof(url.searchParams.get('post') ?? '', url.searchParams.get('address') ?? '', fetch);
};
