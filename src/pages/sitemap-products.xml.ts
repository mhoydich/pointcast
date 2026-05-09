/**
 * /sitemap-products.xml — crawl-parity sitemap for commerce surfaces.
 *
 * Focus: /products, per-product pages, /pairings, and per-mood pairings.
 * (Blocks get their own dedicated /sitemap-blocks.xml.)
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
  const base = 'https://pointcast.xyz';
  const products = await getCollection('products', ({ data }) => isPublicProduct(data));

  const newestProductAt = products.reduce<Date | null>((acc, p) => {
    if (!acc) return p.data.addedAt;
    return p.data.addedAt.getTime() > acc.getTime() ? p.data.addedAt : acc;
  }, null) ?? new Date();

  const moodLastmod = new Map<string, Date>();
  for (const p of products) {
    const moods = p.data.pairsWithMood ?? [];
    for (const mood of moods) {
      const prior = moodLastmod.get(mood);
      if (!prior || p.data.addedAt.getTime() > prior.getTime()) moodLastmod.set(mood, p.data.addedAt);
    }
  }
  const newestPairingAt = Array.from(moodLastmod.values()).reduce<Date | null>((acc, date) => {
    if (!acc) return date;
    return date.getTime() > acc.getTime() ? date : acc;
  }, null) ?? newestProductAt;

  const urls: { loc: string; lastmod: string; priority: string }[] = [
    { loc: `${base}/shop`, lastmod: newestProductAt.toISOString(), priority: '0.75' },
    { loc: `${base}/products`, lastmod: newestProductAt.toISOString(), priority: '0.85' },
    { loc: `${base}/pairings`, lastmod: newestPairingAt.toISOString(), priority: '0.7' },
  ];

  for (const p of products) {
    urls.push({
      loc: `${base}/products/${p.data.slug}`,
      lastmod: p.data.addedAt.toISOString(),
      priority: '0.7',
    });
  }

  const moodSlugs = Array.from(moodLastmod.keys()).sort();
  for (const mood of moodSlugs) {
    urls.push({
      loc: `${base}/pairings/${mood}`,
      lastmod: (moodLastmod.get(mood) ?? newestPairingAt).toISOString(),
      priority: '0.6',
    });
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url>
    <loc>${xmlEscape(u.loc)}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <priority>${u.priority}</priority>
  </url>`).join('\n')}
</urlset>`;

  return new Response(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=600',
    },
  });
};

