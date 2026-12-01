import { ORACLE_ENDPOINT } from '../../lib/paddle-oracle';
import { PADDLE_REGISTER_URL } from '../../lib/paddle-register';
import { PADDLE_WATCH_EVENTS, PADDLE_WATCH_METHOD, PADDLE_WATCH_MODELS } from '../../lib/paddle-watch';

const url = `${PADDLE_REGISTER_URL}/watch`;
const example = { watch: 'rpm-jade', since: '2026-11-29' };

// Static public data is also available to readers who never use a wallet.
export const GET = () => Response.json({
  name: 'Paddle Watch',
  version: 1,
  url,
  about: PADDLE_WATCH_METHOD,
  dateBasis: 'published is the register entry date. since is exclusive and uses YYYY-MM-DD.',
  models: PADDLE_WATCH_MODELS,
  events: PADDLE_WATCH_EVENTS,
  oracle: {
    preview: {
      method: 'GET',
      url: `${ORACLE_ENDPOINT}?${new URLSearchParams({ preview: '1', ...example })}`,
      cost: 'free',
    },
    answer: {
      method: 'POST',
      url: ORACLE_ENDPOINT,
      exampleBody: example,
      price: '0.01 USDC for a nonempty answer',
      network: 'eip155:42793',
      paymentGuide: 'https://pointcast.xyz/x402',
      instructions: 'Preview first. To buy, use the Etherlink payment profile from the 402 response and send a stable Idempotency-Key with the signed request.',
    },
  },
}, { headers: { 'Access-Control-Allow-Origin': '*' } });
