/**
 * GET /api/x-desk/counts — views, likes and the rest for the posts listed in officenoun's data/counted.json.
 * Takes nothing from the request. Reads X at most once every five minutes and stops at a daily limit.
 */
import * as desk from '../../_lib/x-desk.mjs';
import { counts } from '../../_lib/x-desk-counts.mjs';

export async function onRequestGet({ env, waitUntil }) {
  try {
    const work = counts(env, desk.io);
    // Finish writing down what was read, and paid for, even if the caller hangs up.
    waitUntil?.(work.catch(() => {}));
    return desk.json(await work);
  } catch {
    return desk.json({ ok: false, reason: 'error', readAt: null, costTodayUsd: 0, posts: [] }, 500);
  }
}
