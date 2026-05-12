import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { isPublicProduct } from '../lib/commerce';

type SitemapUrl = {
  loc: string;
  changefreq: string;
  priority: string;
  lastmod: string;
};

function dayString(value: Date): string {
  return value.toISOString().slice(0, 10);
}

const STATIC_URLS: Array<Omit<SitemapUrl, 'lastmod'>> = [
  { loc: 'https://pointcast.xyz/', changefreq: 'daily', priority: '1.0' },
  { loc: 'https://pointcast.xyz/agent-native-publishing', changefreq: 'weekly', priority: '0.95' },
  { loc: 'https://pointcast.xyz/agent-value', changefreq: 'weekly', priority: '0.9' },
  { loc: 'https://pointcast.xyz/agent-value.json', changefreq: 'weekly', priority: '0.9' },
  { loc: 'https://pointcast.xyz/cartography', changefreq: 'weekly', priority: '0.9' },
  { loc: 'https://pointcast.xyz/cartography.json', changefreq: 'weekly', priority: '0.9' },
  { loc: 'https://pointcast.xyz/cartography/pilot', changefreq: 'weekly', priority: '0.88' },
  { loc: 'https://pointcast.xyz/cartography/pilot.json', changefreq: 'weekly', priority: '0.88' },
  { loc: 'https://pointcast.xyz/cartography/sprint', changefreq: 'daily', priority: '0.88' },
  { loc: 'https://pointcast.xyz/cartography/sprint.json', changefreq: 'daily', priority: '0.88' },
  { loc: 'https://pointcast.xyz/cartography/demo', changefreq: 'weekly', priority: '0.85' },
  { loc: 'https://pointcast.xyz/cartography/demo.json', changefreq: 'weekly', priority: '0.85' },
  { loc: 'https://pointcast.xyz/investment-thesis', changefreq: 'weekly', priority: '0.85' },
  { loc: 'https://pointcast.xyz/investment-thesis.json', changefreq: 'weekly', priority: '0.85' },
  { loc: 'https://pointcast.xyz/nouns-nation/roadmap', changefreq: 'weekly', priority: '0.85' },
  { loc: 'https://pointcast.xyz/nouns-nation/roadmap.json', changefreq: 'weekly', priority: '0.85' },
  { loc: 'https://pointcast.xyz/for-agents', changefreq: 'weekly', priority: '0.9' },
  { loc: 'https://pointcast.xyz/agents.json', changefreq: 'daily', priority: '0.9' },
  { loc: 'https://pointcast.xyz/shop', changefreq: 'daily', priority: '0.85' },
  { loc: 'https://pointcast.xyz/shop.json', changefreq: 'daily', priority: '0.85' },
  { loc: 'https://pointcast.xyz/products', changefreq: 'daily', priority: '0.85' },
  { loc: 'https://pointcast.xyz/products.json', changefreq: 'daily', priority: '0.85' },
  { loc: 'https://pointcast.xyz/api/products.jsonl', changefreq: 'daily', priority: '0.8' },
  { loc: 'https://pointcast.xyz/api/blocks.jsonl', changefreq: 'daily', priority: '0.8' },
  { loc: 'https://pointcast.xyz/pairings', changefreq: 'daily', priority: '0.75' },
  { loc: 'https://pointcast.xyz/pairings.json', changefreq: 'daily', priority: '0.75' },
  { loc: 'https://pointcast.xyz/posts/ai-shopify-seo-geo-llm-best-practices-2026', changefreq: 'weekly', priority: '0.82' },
  { loc: 'https://pointcast.xyz/.well-known/agents.json', changefreq: 'daily', priority: '0.8' },
  { loc: 'https://pointcast.xyz/.well-known/ai.json', changefreq: 'daily', priority: '0.8' },
  { loc: 'https://pointcast.xyz/llms.txt', changefreq: 'daily', priority: '0.9' },
  { loc: 'https://pointcast.xyz/llms-full.txt', changefreq: 'daily', priority: '0.9' },
  { loc: 'https://pointcast.xyz/manifesto', changefreq: 'weekly', priority: '0.9' },
  { loc: 'https://pointcast.xyz/glossary', changefreq: 'weekly', priority: '0.8' },
  { loc: 'https://pointcast.xyz/blocks.json', changefreq: 'daily', priority: '0.9' },
  { loc: 'https://pointcast.xyz/feed.json', changefreq: 'daily', priority: '0.8' },
  { loc: 'https://pointcast.xyz/feed.xml', changefreq: 'daily', priority: '0.8' },
  { loc: 'https://pointcast.xyz/archive', changefreq: 'daily', priority: '0.8' },
  { loc: 'https://pointcast.xyz/archive.json', changefreq: 'daily', priority: '0.8' },
  { loc: 'https://pointcast.xyz/local', changefreq: 'weekly', priority: '0.7' },
  { loc: 'https://pointcast.xyz/local.json', changefreq: 'weekly', priority: '0.7' },
  { loc: 'https://pointcast.xyz/nature', changefreq: 'weekly', priority: '0.7' },
  { loc: 'https://pointcast.xyz/nature.json', changefreq: 'weekly', priority: '0.7' },
  { loc: 'https://pointcast.xyz/garden-yield', changefreq: 'weekly', priority: '0.7' },
  { loc: 'https://pointcast.xyz/garden-yield.json', changefreq: 'weekly', priority: '0.7' },
  { loc: 'https://pointcast.xyz/houseplants', changefreq: 'weekly', priority: '0.7' },
  { loc: 'https://pointcast.xyz/houseplants.json', changefreq: 'weekly', priority: '0.7' },
  { loc: 'https://pointcast.xyz/meditate', changefreq: 'weekly', priority: '0.7' },
  { loc: 'https://pointcast.xyz/meditate.json', changefreq: 'weekly', priority: '0.7' },
  { loc: 'https://pointcast.xyz/play', changefreq: 'daily', priority: '0.8' },
  { loc: 'https://pointcast.xyz/play.json', changefreq: 'daily', priority: '0.8' },
  { loc: 'https://pointcast.xyz/passport', changefreq: 'weekly', priority: '0.7' },
  { loc: 'https://pointcast.xyz/quests', changefreq: 'weekly', priority: '0.7' },
  { loc: 'https://pointcast.xyz/walk', changefreq: 'daily', priority: '0.7' },
  { loc: 'https://pointcast.xyz/room-weather', changefreq: 'weekly', priority: '0.7' },
  { loc: 'https://pointcast.xyz/radio', changefreq: 'weekly', priority: '0.7' },
  { loc: 'https://pointcast.xyz/routes', changefreq: 'weekly', priority: '0.7' },
  { loc: 'https://pointcast.xyz/builders', changefreq: 'weekly', priority: '0.7' },
  { loc: 'https://pointcast.xyz/civic', changefreq: 'weekly', priority: '0.7' },
  { loc: 'https://pointcast.xyz/pet', changefreq: 'weekly', priority: '0.7' },
  { loc: 'https://pointcast.xyz/pets', changefreq: 'weekly', priority: '0.7' },
  { loc: 'https://pointcast.xyz/pets.json', changefreq: 'weekly', priority: '0.7' },
  { loc: 'https://pointcast.xyz/poll/site-pet-name', changefreq: 'weekly', priority: '0.68' },
  { loc: 'https://pointcast.xyz/zen-cats', changefreq: 'daily', priority: '0.7' },
  { loc: 'https://pointcast.xyz/zen-cats.json', changefreq: 'daily', priority: '0.7' },
  { loc: 'https://pointcast.xyz/BLOCKS.md', changefreq: 'weekly', priority: '0.7' },
];

function xmlEscape(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderUrls(urls: SitemapUrl[]): string {
  return urls.map(({ loc, lastmod, changefreq, priority }) => `  <url>
    <loc>${xmlEscape(loc)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`).join('\n');
}

export const GET: APIRoute = async () => {
  const today = dayString(new Date());

  const products = (await getCollection('products', ({ data }) => isPublicProduct(data)))
    .sort((a, b) => b.data.addedAt.getTime() - a.data.addedAt.getTime());

  const moodLastmod = new Map<string, string>();
  for (const product of products) {
    const stamp = dayString(product.data.addedAt);
    for (const mood of product.data.pairsWithMood ?? []) {
      const existing = moodLastmod.get(mood);
      if (!existing || existing < stamp) moodLastmod.set(mood, stamp);
    }
  }

  const productUrls: SitemapUrl[] = products.flatMap((product) => {
    const lastmod = dayString(product.data.addedAt);
    const slug = product.data.slug;
    return [
      { loc: `https://pointcast.xyz/products/${slug}`, changefreq: 'daily', priority: '0.78', lastmod },
      { loc: `https://pointcast.xyz/products/${slug}.json`, changefreq: 'daily', priority: '0.72', lastmod },
    ];
  });

  const pairingUrls: SitemapUrl[] = Array.from(moodLastmod.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .flatMap(([mood, lastmod]) => ([
      { loc: `https://pointcast.xyz/pairings/${mood}`, changefreq: 'daily', priority: '0.68', lastmod },
      { loc: `https://pointcast.xyz/pairings/${mood}.json`, changefreq: 'daily', priority: '0.64', lastmod },
    ]));

  const seen = new Set<string>();
  const allUrls: SitemapUrl[] = [
    ...STATIC_URLS.map((u) => ({ ...u, lastmod: today })),
    ...productUrls,
    ...pairingUrls,
  ].filter((u) => {
    if (seen.has(u.loc)) return false;
    seen.add(u.loc);
    return true;
  });

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${renderUrls(allUrls)}
</urlset>`;

  return new Response(body, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=300, s-maxage=3600',
    },
  });
};
