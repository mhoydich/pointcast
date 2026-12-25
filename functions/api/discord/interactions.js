// POST /api/discord/interactions: where Discord sends the office's slash commands and button presses.
// The application's public key comes from env.DISCORD_PUBLIC_KEY, or else functions/_lib/discord-key.mjs.
// With neither, everything is refused.
// env.VISITS holds the clock-in counts; without it /clock-in still answers, without numbers.
// env.AUTH_DB holds the paper chain, for /glue; without it /glue says the glue's run out.
import { handle } from '../../_lib/discord-machine.mjs';
import * as chain from '../../_lib/paper-chain-store.mjs';

export const onRequest = ({ request, env, waitUntil }) => {
  const db = env?.AUTH_DB;
  const glue = db && (async (who, strip) => { await chain.ensureSchema(db); return chain.glue(db, who, strip); });
  return handle(request, env, { ...(glue ? { glue } : {}), ...(waitUntil ? { keep: (p) => waitUntil(p) } : {}) });
};
