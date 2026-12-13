import { BRANDS, CHANGES, PADDLES, PADDLE_REGISTER_URL, REGISTER_STATS, publicPaddle } from '../lib/paddle-register';

const body = {
  name: 'The Paddle Register',
  status: 'sourced reference — one permanent record per paddle line; the labs measure, the register keeps the record',
  url: PADDLE_REGISTER_URL,
  license: 'CC0',
  stats: REGISTER_STATS,
  how: {
    perPaddle: `${PADDLE_REGISTER_URL}/{id}.json`,
    calendar: 'https://pointcast.xyz/paddle-calendar.json',
    compare: 'https://pointcast.xyz/paddles/compare?ids={id},{id}',
    legal: 'https://pointcast.xyz/paddles/legal',
    watch: `${PADDLE_REGISTER_URL}/watch.json`,
    changesRss: 'https://pointcast.xyz/paddles/changes.xml',
    note: 'Swingweight and twistweight values are each lab\'s own measurement and link to their source. Certification is shown only where a source states it.',
  },
  brands: BRANDS.map((b) => ({ brand: b.brand, url: `${PADDLE_REGISTER_URL}/brand/${b.slug}`, paddles: b.paddles.map((p) => p.id) })),
  paddles: PADDLES.map(publicPaddle),
  changes: CHANGES,
  fieldReports: 'https://pointcast.xyz/api/paddles/wear?all=1',
};

export const GET = () => new Response(JSON.stringify(body, null, 2), { headers: { 'Content-Type': 'application/json; charset=utf-8', 'Access-Control-Allow-Origin': '*' } });
