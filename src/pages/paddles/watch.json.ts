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
      price: '0.01 USDC for a nonempty answer when sales are enabled',
      network: 'eip155:42793',
      paymentGuide: 'https://pointcast.xyz/x402',
      instructions: 'Send the example body without a payment header to check availability. HTTP 402 quotes a purchase, HTTP 200 can report an empty window for free, and watch_sales_paused means sales are closed. For a purchase, follow the returned Etherlink profile. Omit Idempotency-Key so Watch derives it. To recover the same result, resend the identical body and Payment-Signature header.',
    },
  },
}, { headers: { 'Access-Control-Allow-Origin': '*' } });
