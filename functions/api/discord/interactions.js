// POST /api/discord/interactions: where Discord sends the office's slash commands.
// The application's public key comes from env.DISCORD_PUBLIC_KEY, or else functions/_lib/discord-key.mjs.
// With neither, everything is refused.
import { handle } from '../../_lib/discord-machine.mjs';

export const onRequest = ({ request, env }) => handle(request, env);
