/**
 * /sitemap-commerce.xml — crawl/discovery sitemap for PointCast Commerce.
 *
 * Includes the hub surfaces (/shop, /products, /pairings), every public
 * product detail page, and pairing pages for moods that appear on at
 * least one public product.
 *
 * Notes:
 * - Keeps /api/* endpoints out of sitemaps (robots.txt disallows /api).
 * - Pairings are limited to product-backed moods so this sitemap stays
 *   commerce-focused (blocks-only moods live in /sitemap-blocks.xml).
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

type UrlEntry = { loc: string; lastmod: string; priority: string };

export const GET: APIRoute = async () => {
  const base = 'https://pointcast.xyz';
  const nowIso = new Date().toISOString();

  const [products, blocks] = await Promise.all([
    getCollection('products', ({ data }) => isPublicProduct(data)),
    getCollection('blocks', ({ data }) => !data.draft),
  ]);

  const urls: UrlEntry[] = [
    { loc: `${base}/shop`, lastmod: nowIso, priority: '0.9' },
    { loc: `${base}/shop.json`, lastmod: nowIso, priority: '0.7' },
    { loc: `${base}/products`, lastmod: nowIso, priority: '0.9' },
    { loc: `${base}/products.json`, lastmod: nowIso, priority: '0.7' },
    { loc: `${base}/pairings`, lastmod: nowIso, priority: '0.75' },
  ];

  for (const product of products) {
    urls.push({
      loc: `${base}/products/${product.data.slug}`,
      lastmod: product.data.addedAt.toISOString(),
      priority: '0.8',
    });
  }

  const moodLastmod = new Map<string, Date>();
  for (const product of products) {
    const moods = product.data.pairsWithMood ?? [];
    for (const mood of moods) {
      const existing = moodLastmod.get(mood);
      if (!existing || product.data.addedAt > existing) moodLastmod.set(mood, product.data.addedAt);
    }
  }
  for (const block of blocks) {
    const mood = block.data.mood;
    if (!mood || !moodLastmod.has(mood)) continue;
    const existing = moodLastmod.get(mood);
    if (!existing || block.data.timestamp > existing) moodLastmod.set(mood, block.data.timestamp);
  }

  Array.from(moodLastmod.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .forEach(([mood, lastmod]) => {
      urls.push({
        loc: `${base}/pairings/${encodeURIComponent(mood)}`,
        lastmod: lastmod.toISOString(),
        priority: '0.7',
      });
    });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url>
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
