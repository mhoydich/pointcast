/**
 * GET /api/x-desk/inbox?after=<post id> — who wrote to the account, locked so only the desk that answers can
 * read it. Reads X at most once a minute and stops at a daily limit, so calling it more often costs nothing.
 */
import * as desk from '../../_lib/x-desk.mjs';
import { inbox, isId } from '../../_lib/x-desk-inbox.mjs';

export async function onRequestGet({ request, env, waitUntil }) {
  try {
    const after = new URL(request.url).searchParams.get('after');
    const work = inbox(env, desk.io, isId(after) ? after : '0');
    // Finish writing down what was read, and paid for, even if the caller hangs up.
    waitUntil?.(work.catch(() => {}));
    return desk.json(await work);
  } catch {
    return desk.json({ ok: false, reason: 'error', count: 0, locked: null }, 500);
  }
}
