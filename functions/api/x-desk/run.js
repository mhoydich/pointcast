/**
 * GET or POST /api/x-desk/run — sends at most one approved reply from the public
 * queue. No password: it can only send what was merged to the queue, once.
 */
import * as desk from '../../_lib/x-desk.mjs';

export async function onRequestGet({ env, waitUntil }) {
  try {
    const work = desk.run(env, desk.io);
    // Finish writing down what happened even if the caller hangs up.
    waitUntil?.(work.catch(() => {}));
    return desk.json(await work);
  } catch {
    return desk.json({ ok: false, sent: false, reason: 'error', result: null }, 500);
  }
}

export const onRequestPost = onRequestGet;
