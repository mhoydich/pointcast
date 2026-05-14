/**
 * /sitemap-products.xml — crawl-parity sitemap for every public product page.
 * Separate from Astro's auto-generated sitemap-index so crawlers + agents
 * that want "every product" can hit one clean URL.
 */
import { getCollection } from 'astro:content';
import type { APIRoute } from 'astro';
import { isPublicProduct } from '../lib/commerce';

export const GET: APIRoute = async () => {
  const products = await getCollection('products', ({ data }) => isPublicProduct(data));
  const base = 'https://pointcast.xyz';

  const urls: { loc: string; lastmod: string; priority: string }[] = [];
  for (const product of products) {
    urls.push({
      loc: `${base}/products/${product.data.slug}`,
      lastmod: product.data.addedAt.toISOString(),
      priority: product.data.availability === 'in-stock' ? '0.8' : '0.6',
    });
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
