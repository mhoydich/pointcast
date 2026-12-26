/** GET /api/x-desk/status — public: connected, paused, counts and the last 20 results. */
import * as desk from '../../_lib/x-desk.mjs';

export async function onRequestGet({ env }) {
  try {
    return desk.json(await desk.status(env, desk.io));
  } catch {
    return desk.json({ error: 'unavailable' }, 500);
  }
}
