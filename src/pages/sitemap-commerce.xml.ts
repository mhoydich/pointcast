/**
 * /sitemap-commerce.xml — commerce crawl sitemap.
 *
 * Explicitly lists:
 * - /shop, /products, /pairings
 * - every /products/{slug} detail page
 * - every /pairings/{mood} page (moods derived from blocks + products)
 *
 * Keeps commerce discovery symmetric for crawlers and agents without
 * polluting /sitemap-blocks.xml (which is blocks-only by design).
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { isPublicProduct } from '../lib/commerce';

type UrlRow = { loc: string; lastmod: string; changefreq: string; priority: string };

function xmlEscape(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function lastmodFromDates(dates: Date[], fallback: Date): string {
  if (dates.length === 0) return fallback.toISOString();
  const max = dates.reduce((best, date) => (date.getTime() > best.getTime() ? date : best), dates[0]);
  return max.toISOString();
}

export const GET: APIRoute = async () => {
  const base = 'https://pointcast.xyz';
  const [blocks, products] = await Promise.all([
    getCollection('blocks', ({ data }) => !data.draft),
    getCollection('products', ({ data }) => isPublicProduct(data)),
  ]);

  const now = new Date();

  const productLastmods = products.map((p) => p.data.addedAt);
  const pairingMoodLastmod = new Map<string, Date>();

  blocks.forEach((b) => {
    if (!b.data.mood) return;
    const prev = pairingMoodLastmod.get(b.data.mood);
    if (!prev || b.data.timestamp.getTime() > prev.getTime()) pairingMoodLastmod.set(b.data.mood, b.data.timestamp);
  });

  products.forEach((p) => {
    const moods = p.data.pairsWithMood ?? [];
    moods.forEach((mood) => {
      const prev = pairingMoodLastmod.get(mood);
      if (!prev || p.data.addedAt.getTime() > prev.getTime()) pairingMoodLastmod.set(mood, p.data.addedAt);
    });
  });

  const moods = Array.from(pairingMoodLastmod.keys()).sort();

  const urls: UrlRow[] = [
    {
      loc: `${base}/shop`,
      lastmod: lastmodFromDates(productLastmods, now),
      changefreq: 'daily',
      priority: '0.85',
    },
    {
      loc: `${base}/products`,
      lastmod: lastmodFromDates(productLastmods, now),
      changefreq: 'daily',
      priority: '0.82',
    },
    {
      loc: `${base}/pairings`,
      lastmod: lastmodFromDates(Array.from(pairingMoodLastmod.values()), now),
      changefreq: 'daily',
      priority: '0.78',
    },
    ...products
      .sort((a, b) => b.data.addedAt.getTime() - a.data.addedAt.getTime())
      .map((p) => ({
        loc: `${base}/products/${p.data.slug}`,
        lastmod: p.data.addedAt.toISOString(),
        changefreq: 'weekly',
        priority: '0.72',
      })),
    ...moods.map((mood) => ({
      loc: `${base}/pairings/${mood}`,
      lastmod: (pairingMoodLastmod.get(mood) ?? now).toISOString(),
      changefreq: 'weekly',
      priority: '0.7',
    })),
  ];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url>
    <loc>${xmlEscape(u.loc)}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`).join('\n')}
</urlset>`;

  return new Response(body, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=300, s-maxage=3600',
    },
  });
};
