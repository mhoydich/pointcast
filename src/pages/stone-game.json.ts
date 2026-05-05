import type { APIRoute } from 'astro';
import { RULES, STONE_DECK } from '../lib/stoneGame';

export const GET: APIRoute = async () => {
  const payload = {
    $schema: 'https://pointcast.xyz/stone-game.json',
    name: 'STONE ENERGIES — card game',
    description: 'A brutalist + midcentury-modern card game of 32 stones with four-axis energy profiles. Card art is rendered programmatically as SVG; this JSON also exposes the full ChatGPT/DALL-E image prompts so the same deck can be regenerated with AI imagery.',
    generatedAt: new Date().toISOString(),
    human: 'https://pointcast.xyz/stone-game',
    parent: 'https://pointcast.xyz/geology',
    rules: RULES,
    cards: STONE_DECK,
    imagePromptBatch: STONE_DECK.map((c) => ({
      id: c.id,
      number: c.number,
      filename: `${String(c.number).padStart(2, '0')}-${c.id}.png`,
      prompt: c.imagePrompt,
    })),
    related: {
      geology: 'https://pointcast.xyz/geology',
      stones: 'https://pointcast.xyz/stones',
      ues: 'https://pointcast.xyz/university-of-el-segundo',
    },
  };
  return new Response(JSON.stringify(payload, null, 2), {
    status: 200,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'public, max-age=300', 'Access-Control-Allow-Origin': '*' },
  });
};
