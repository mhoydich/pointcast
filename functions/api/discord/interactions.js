// POST /api/discord/interactions: where Discord sends the office's slash commands and button presses.
// The application's public key comes from env.DISCORD_PUBLIC_KEY, or else functions/_lib/discord-key.mjs.
// With neither, everything is refused.
// env.VISITS holds the clock-in counts; without it /clock-in still answers, without numbers.
import { handle } from '../../_lib/discord-machine.mjs';

export const onRequest = ({ request, env }) => handle(request, env);
