/**
 * /sitemap-commerce.xml — crawl-parity sitemap for commerce surfaces.
 *
 * Lists:
 * - /shop + JSON mirrors
 * - /products + per-product pages
 * - /pairings + per-mood pairing pages
 *
 * Mirrors the same public visibility rule as the commerce hub:
 * draft products or out-of-stock PointCast merch stay hidden.
 */
import { getCollection } from 'astro:content';
import type { APIRoute } from 'astro';
import { isPublicProduct } from '../lib/commerce';

type SitemapRow = { loc: string; lastmod: string; changefreq: string; priority: string };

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

function maxDate(dates: Date[], fallback: Date): Date {
  return dates.reduce((max, d) => (d.getTime() > max.getTime() ? d : max), fallback);
}

export const GET: APIRoute = async () => {
  const [blocks, products] = await Promise.all([
    getCollection('blocks', ({ data }) => !data.draft),
    getCollection('products', ({ data }) => isPublicProduct(data)),
  ]);

  const base = 'https://pointcast.xyz';
  const today = new Date();

  const urls: SitemapRow[] = [
    { loc: `${base}/shop`, lastmod: isoDate(today), changefreq: 'daily', priority: '0.85' },
    { loc: `${base}/shop.json`, lastmod: isoDate(today), changefreq: 'daily', priority: '0.85' },
    { loc: `${base}/products`, lastmod: isoDate(today), changefreq: 'daily', priority: '0.85' },
    { loc: `${base}/products.json`, lastmod: isoDate(today), changefreq: 'daily', priority: '0.85' },
    { loc: `${base}/api/products.jsonl`, lastmod: isoDate(today), changefreq: 'daily', priority: '0.8' },
    { loc: `${base}/pairings`, lastmod: isoDate(today), changefreq: 'daily', priority: '0.75' },
  ];

  products
    .sort((a, b) => b.data.addedAt.getTime() - a.data.addedAt.getTime())
    .forEach((p) => {
      urls.push({
        loc: `${base}/products/${p.data.slug}`,
        lastmod: isoDate(p.data.addedAt),
        changefreq: 'weekly',
        priority: '0.7',
      });
    });

  const moods = new Set<string>();
  blocks.forEach((b) => { if (b.data.mood) moods.add(b.data.mood); });
  products.forEach((p) => (p.data.pairsWithMood ?? []).forEach((m) => moods.add(m)));

  const moodToLastmod = new Map<string, string>();
  Array.from(moods).forEach((mood) => {
    const dates: Date[] = [];
    blocks.forEach((b) => { if (b.data.mood === mood) dates.push(b.data.timestamp); });
    products.forEach((p) => { if ((p.data.pairsWithMood ?? []).includes(mood)) dates.push(p.data.addedAt); });
    moodToLastmod.set(mood, isoDate(maxDate(dates, today)));
  });

  Array.from(moods)
    .sort()
    .forEach((mood) => {
      urls.push({
        loc: `${base}/pairings/${mood}`,
        lastmod: moodToLastmod.get(mood) ?? isoDate(today),
        changefreq: 'weekly',
        priority: '0.62',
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

