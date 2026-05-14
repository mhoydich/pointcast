/**
 * /sitemap-products.xml — crawl-parity sitemap for commerce surfaces.
 *
 * Lists every public product page plus the pairing routes those products
 * participate in. Draft / out-of-stock PointCast merch stays hidden by
 * reusing `isPublicProduct`.
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { isPublicProduct } from '../lib/commerce';

type UrlEntry = { loc: string; lastmod: string; priority: string };

function maxIso(dates: Date[]): string {
  const max = dates.reduce((best, next) => (next.getTime() > best.getTime() ? next : best), dates[0] ?? new Date(0));
  return max.toISOString();
}

export const GET: APIRoute = async () => {
  const base = 'https://pointcast.xyz';
  const products = (await getCollection('products', ({ data }) => isPublicProduct(data)))
    .sort((a, b) => b.data.addedAt.getTime() - a.data.addedAt.getTime());

  const urls: UrlEntry[] = [];

  // Anchor /shop + /products to the freshest public product.
  const catalogLastMod = products.length ? maxIso(products.map((p) => p.data.addedAt)) : new Date().toISOString();
  urls.push({ loc: `${base}/shop`, lastmod: catalogLastMod, priority: '0.9' });
  urls.push({ loc: `${base}/products`, lastmod: catalogLastMod, priority: '0.9' });
  urls.push({ loc: `${base}/products.json`, lastmod: catalogLastMod, priority: '0.75' });
  urls.push({ loc: `${base}/api/products.jsonl`, lastmod: catalogLastMod, priority: '0.7' });
  urls.push({ loc: `${base}/pairings`, lastmod: catalogLastMod, priority: '0.7' });

  // Per-product pages.
  for (const product of products) {
    urls.push({
      loc: `${base}/products/${product.data.slug}`,
      lastmod: product.data.addedAt.toISOString(),
      priority: '0.85',
    });
  }

  // Pairing pages touched by any public product.
  const moodToLastMod = new Map<string, string>();
  for (const product of products) {
    const moods = product.data.pairsWithMood ?? [];
    for (const mood of moods) {
      const current = moodToLastMod.get(mood);
      const next = product.data.addedAt.toISOString();
      if (!current || next > current) moodToLastMod.set(mood, next);
    }
  }

  for (const [mood, lastmod] of Array.from(moodToLastMod.entries()).sort(([a], [b]) => a.localeCompare(b))) {
    urls.push({ loc: `${base}/pairings/${mood}`, lastmod, priority: '0.65' });
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <priority>${u.priority}</priority>
  </url>`).join('\n')}
</urlset>`;

  return new Response(xml, {
    status: 200,
    headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=600' },
  });
};

