// POST /api/discord/interactions: where Discord sends the office's slash commands and button presses.
// The application's public key comes from env.DISCORD_PUBLIC_KEY, or else functions/_lib/discord-key.mjs.
// With neither, everything is refused.
// env.VISITS holds the clock-in counts; without it /clock-in still answers, without numbers.
// /first-day uses AUTH_DB only when somebody asks to count their answers.
// env.AUTH_DB holds the paper chain, for /glue; without it /glue says the glue's run out.
import { handle } from '../../_lib/discord-machine.mjs';
import * as chain from '../../_lib/paper-chain-store.mjs';

// Count selected options, never page views or unique people. D1 runs this batch atomically.
// Two taps on a button share a random receipt, unconnected to any account or answer.
export async function addAnswers(db, keys, receipt, now = Date.now()) {
  const add = () => db.batch([
    db.prepare('DELETE FROM discord_first_day_receipts WHERE expires <= ?').bind(now),
    db.prepare(`INSERT INTO discord_first_day (answer, total)
      SELECT value, 1 FROM json_each(?1) WHERE NOT EXISTS
        (SELECT 1 FROM discord_first_day_receipts WHERE receipt = ?2)
      ON CONFLICT(answer) DO UPDATE SET total = total + 1`).bind(JSON.stringify(keys), receipt),
    db.prepare('INSERT OR IGNORE INTO discord_first_day_receipts (receipt, expires) VALUES (?, ?)').bind(receipt, now + 86400000),
  ]);
  let result;
  try {
    result = await add();
  } catch (error) {
    if (!/no such table: (?:main\.)?discord_first_day/i.test(String(error?.message))) throw error;
    await db.prepare('CREATE TABLE IF NOT EXISTS discord_first_day (answer TEXT PRIMARY KEY, total INTEGER NOT NULL) WITHOUT ROWID').run();
    await db.prepare('CREATE TABLE IF NOT EXISTS discord_first_day_receipts (receipt TEXT PRIMARY KEY, expires INTEGER NOT NULL) WITHOUT ROWID').run();
    await db.prepare('CREATE INDEX IF NOT EXISTS first_day_expiry ON discord_first_day_receipts (expires)').run();
    result = await add();
  }
  return result.length === 3 && result.every((r) => r.success === true);
}

export const onRequest = ({ request, env, waitUntil }) => {
  const db = env?.AUTH_DB;
  const glue = db && (async (who, strip) => { await chain.ensureSchema(db); return chain.glue(db, who, strip); });
  const tally = db && ((keys, receipt) => addAnswers(db, keys, receipt));
  return handle(request, env, { ...(glue ? { glue } : {}), ...(tally ? { tally } : {}), ...(waitUntil ? { keep: (p) => waitUntil(p) } : {}) });
};
