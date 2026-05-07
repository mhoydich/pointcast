/**
 * /sitemap-products.xml — crawl + agent sitemap for every public product page.
 *
 * Keeps commerce discovery outbound-only: this sitemap lists PointCast product
 * detail pages (and /products), not checkout URLs. Checkout stays at the
 * canonical source storefront.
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
  const base = 'https://pointcast.xyz';
  const products = (await getCollection('products', ({ data }) => isPublicProduct(data)))
    .sort((a, b) => b.data.addedAt.getTime() - a.data.addedAt.getTime());

  const now = new Date().toISOString();
  const urls: { loc: string; lastmod: string; priority: string }[] = [
    { loc: `${base}/shop`, lastmod: now, priority: '0.8' },
    { loc: `${base}/products`, lastmod: now, priority: '0.8' },
  ];

  for (const p of products) {
    urls.push({
      loc: `${base}/products/${p.data.slug}`,
      lastmod: p.data.addedAt.toISOString(),
      priority: '0.7',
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
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=300, s-maxage=3600',
    },
  });
};

