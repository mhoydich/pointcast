import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { isPublicProduct } from '../lib/commerce';

function xmlEscape(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function isoDate(value: Date): string {
  return value.toISOString().slice(0, 10);
}

export const GET: APIRoute = async () => {
  const products = (await getCollection('products', ({ data }) => isPublicProduct(data)))
    .sort((a, b) => b.data.addedAt.getTime() - a.data.addedAt.getTime());

  const today = isoDate(new Date());
  const newestProduct = products[0]?.data.addedAt;
  const newestProductDate = newestProduct ? isoDate(newestProduct) : today;

  const moodSlugs = Array.from(
    new Set(products.flatMap((product) => product.data.pairsWithMood ?? [])),
  ).sort();

  const urls: Array<{ loc: string; lastmod: string; changefreq: string; priority: string }> = [
    { loc: 'https://pointcast.xyz/shop', lastmod: today, changefreq: 'daily', priority: '0.85' },
    { loc: 'https://pointcast.xyz/products', lastmod: today, changefreq: 'daily', priority: '0.85' },
    { loc: 'https://pointcast.xyz/pairings', lastmod: today, changefreq: 'daily', priority: '0.75' },
    { loc: 'https://pointcast.xyz/shop.json', lastmod: newestProductDate, changefreq: 'daily', priority: '0.85' },
    { loc: 'https://pointcast.xyz/products.json', lastmod: newestProductDate, changefreq: 'daily', priority: '0.85' },
    { loc: 'https://pointcast.xyz/api/products.jsonl', lastmod: newestProductDate, changefreq: 'daily', priority: '0.80' },
  ];

  for (const product of products) {
    urls.push({
      loc: `https://pointcast.xyz/products/${product.data.slug}`,
      lastmod: isoDate(product.data.addedAt),
      changefreq: 'weekly',
      priority: '0.72',
    });
  }

  for (const mood of moodSlugs) {
    urls.push({
      loc: `https://pointcast.xyz/pairings/${mood}`,
      lastmod: today,
      changefreq: 'weekly',
      priority: '0.66',
    });
  }

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(({ loc, lastmod, changefreq, priority }) => `  <url>
    <loc>${xmlEscape(loc)}</loc>
    <lastmod>${xmlEscape(lastmod)}</lastmod>
    <changefreq>${xmlEscape(changefreq)}</changefreq>
    <priority>${xmlEscape(priority)}</priority>
  </url>`)
  .join('\n')}
</urlset>`;

  return new Response(body, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=300, s-maxage=3600',
    },
  });
};

