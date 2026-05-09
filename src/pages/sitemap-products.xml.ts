/**
 * /sitemap-products.xml — crawl-parity sitemap for /products + per-product pages.
 *
 * Astro's sitemap-index.xml is broad (everything). This one is narrow:
 * just the commerce product surface so a crawler/agent can pull one URL
 * and enumerate the full product graph.
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { isPublicProduct } from '../lib/commerce';

const BASE = 'https://pointcast.xyz';

function xmlEscape(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function priorityForAvailability(availability: string): string {
  if (availability === 'in-stock') return '0.85';
  if (availability === 'preorder') return '0.72';
  if (availability === 'out-of-stock') return '0.62';
  if (availability === 'discontinued') return '0.4';
  return '0.6';
}

export const GET: APIRoute = async () => {
  const products = (await getCollection('products', ({ data }) => isPublicProduct(data)))
    .sort((a, b) => b.data.addedAt.getTime() - a.data.addedAt.getTime());

  const urls: { loc: string; lastmod: string; changefreq: string; priority: string }[] = [
    {
      loc: `${BASE}/products`,
      lastmod: (products[0]?.data.addedAt ?? new Date()).toISOString(),
      changefreq: 'daily',
      priority: '0.9',
    },
  ];

  for (const product of products) {
    urls.push({
      loc: `${BASE}/products/${product.data.slug}`,
      lastmod: product.data.addedAt.toISOString(),
      changefreq: 'weekly',
      priority: priorityForAvailability(product.data.availability),
    });
  }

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
    headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=600' },
  });
};

