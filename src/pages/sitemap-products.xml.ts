/**
 * /sitemap-products.xml — crawl-parity sitemap for /products + per-product pages.
 *
 * Separate from Astro's auto-generated sitemap-index so commerce-focused
 * crawlers (and agents) can fetch one URL for every product detail page.
 */
import { getCollection } from 'astro:content';
import type { APIRoute } from 'astro';
import { isPublicProduct } from '../lib/commerce';

function xmlEscape(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export const GET: APIRoute = async () => {
  const products = (await getCollection('products', ({ data }) => isPublicProduct(data)))
    .sort((a, b) => b.data.addedAt.getTime() - a.data.addedAt.getTime());

  const base = 'https://pointcast.xyz';
  const latest = products[0]?.data.addedAt.toISOString() ?? new Date().toISOString();

  const urls: { loc: string; lastmod: string; priority: string }[] = [
    { loc: `${base}/shop`, lastmod: latest, priority: '0.8' },
    { loc: `${base}/products`, lastmod: latest, priority: '0.85' },
  ];

  for (const p of products) {
    urls.push({
      loc: `${base}/products/${p.data.slug}`,
      lastmod: p.data.addedAt.toISOString(),
      priority: '0.75',
    });
  }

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
    headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=600' },
  });
};

