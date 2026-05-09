/**
 * /sitemap-commerce.xml — crawl-parity sitemap for PointCast commerce routes.
 *
 * Includes:
 * - every public product detail page (/products/{slug})
 * - every pairing mood page that has at least one product (/pairings/{mood})
 *
 * Checkout remains outbound-only; this is purely a discovery map.
 */
import { getCollection } from 'astro:content';
import type { APIRoute } from 'astro';
import { isPublicProduct } from '../lib/commerce';

type Url = { loc: string; lastmod: string; priority: string };

export const GET: APIRoute = async () => {
  const base = 'https://pointcast.xyz';

  const [blocks, products] = await Promise.all([
    getCollection('blocks', ({ data }) => !data.draft),
    getCollection('products', ({ data }) => isPublicProduct(data)),
  ]);

  const urls: Url[] = [];

  for (const p of products) {
    urls.push({
      loc: `${base}/products/${p.data.slug}`,
      lastmod: p.data.addedAt.toISOString(),
      priority: '0.8',
    });
  }

  const moodToLastmod = new Map<string, Date>();
  const noteLastmod = (mood: string, date: Date) => {
    const existing = moodToLastmod.get(mood);
    if (!existing || date > existing) moodToLastmod.set(mood, date);
  };

  for (const p of products) {
    const moods = p.data.pairsWithMood ?? [];
    for (const mood of moods) noteLastmod(mood, p.data.addedAt);
  }
  for (const b of blocks) {
    if (!b.data.mood) continue;
    noteLastmod(b.data.mood, b.data.timestamp);
  }

  for (const [mood, lastmod] of Array.from(moodToLastmod.entries()).sort((a, b) => a[0].localeCompare(b[0]))) {
    // Commerce sitemap only includes moods with at least one product pairing.
    if (!products.some((p) => (p.data.pairsWithMood ?? []).includes(mood))) continue;
    urls.push({
      loc: `${base}/pairings/${mood}`,
      lastmod: lastmod.toISOString(),
      priority: '0.65',
    });
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url>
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
