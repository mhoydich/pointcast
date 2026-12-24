/**
 * GET /api/x-desk/inbox?after=<post id> — who wrote to the account, locked so only the desk that answers can
 * read it. Reads X at most once a minute and stops at a daily limit, so calling it more often costs nothing.
 * With &names=1 it also hands over, locked the same way, the names of the people in data/names-wanted.json,
 * and with &looks=1 the posts asked for in data/looks.json.
 */
import * as desk from '../../_lib/x-desk.mjs';
import { inbox, isId } from '../../_lib/x-desk-inbox.mjs';

export async function onRequestGet({ request, env, waitUntil }) {
  try {
    const query = new URL(request.url).searchParams, after = query.get('after');
    const work = inbox(env, desk.io, isId(after) ? after : '0', query.get('names') === '1', query.get('looks') === '1');
    // Finish writing down what was read, and paid for, even if the caller hangs up.
    waitUntil?.(work.catch(() => {}));
    return desk.json(await work);
  } catch {
    return desk.json({ ok: false, reason: 'error', count: 0, locked: null }, 500);
  }
}
