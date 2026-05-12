/**
 * /sitemap-commerce.xml — crawl + agent sitemap for commerce surfaces.
 *
 * Includes:
 * - /shop + /products (hub + catalog)
 * - every /products/{slug} detail page
 * - /pairings + every /pairings/{mood} cross-index page
 *
 * Checkout stays outbound; this sitemap is discovery-only.
 */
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

export const GET: APIRoute = async () => {
  const [blocks, products] = await Promise.all([
    getCollection('blocks', ({ data }) => !data.draft),
    getCollection('products', ({ data }) => isPublicProduct(data)),
  ]);

  const base = 'https://pointcast.xyz';

  const newestProductMs = products.reduce((max, product) => Math.max(max, product.data.addedAt.getTime()), 0);
  const newestProductIso = newestProductMs ? new Date(newestProductMs).toISOString() : new Date().toISOString();

  const moodLastmodMs = new Map<string, number>();
  blocks.forEach((block) => {
    const mood = block.data.mood;
    if (!mood) return;
    const t = block.data.timestamp.getTime();
    moodLastmodMs.set(mood, Math.max(moodLastmodMs.get(mood) ?? 0, t));
  });
  products.forEach((product) => {
    const t = product.data.addedAt.getTime();
    (product.data.pairsWithMood ?? []).forEach((mood) => {
      moodLastmodMs.set(mood, Math.max(moodLastmodMs.get(mood) ?? 0, t));
    });
  });

  const moods = Array.from(moodLastmodMs.keys()).sort();

  const urls: { loc: string; lastmod: string; changefreq: string; priority: string }[] = [
    { loc: `${base}/shop`, lastmod: newestProductIso, changefreq: 'daily', priority: '0.85' },
    { loc: `${base}/products`, lastmod: newestProductIso, changefreq: 'daily', priority: '0.85' },
    { loc: `${base}/pairings`, lastmod: newestProductIso, changefreq: 'daily', priority: '0.75' },
  ];

  products
    .sort((a, b) => b.data.addedAt.getTime() - a.data.addedAt.getTime())
    .forEach((product) => {
      urls.push({
        loc: `${base}/products/${product.data.slug}`,
        lastmod: product.data.addedAt.toISOString(),
        changefreq: 'weekly',
        priority: '0.8',
      });
    });

  moods.forEach((mood) => {
    const t = moodLastmodMs.get(mood) ?? Date.now();
    urls.push({
      loc: `${base}/pairings/${mood}`,
      lastmod: new Date(t).toISOString(),
      changefreq: 'weekly',
      priority: '0.65',
    });
  });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url>
    <loc>${xmlEscape(u.loc)}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`).join('\n')}
</urlset>`;

  return new Response(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=300, s-maxage=3600',
    },
  });
};

