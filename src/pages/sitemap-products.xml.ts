/**
 * /sitemap-products.xml — crawl-parity sitemap for every public product page.
 *
 * Mirrors /sitemap-blocks.xml: a single URL that lists all product-detail
 * surfaces for crawlers and agents that only care about commerce inventory.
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

function isoDay(date: Date): string {
  return date.toISOString().slice(0, 10);
}

type SitemapEntry = {
  loc: string;
  lastmod: string;
  changefreq: 'daily' | 'weekly';
  priority: string;
};

export const GET: APIRoute = async () => {
  const products = (await getCollection('products', ({ data }) => isPublicProduct(data)))
    .sort((a, b) => b.data.addedAt.getTime() - a.data.addedAt.getTime());

  const base = 'https://pointcast.xyz';
  const latestAddedAt = products[0]?.data.addedAt ?? new Date();
  const indexLastmod = isoDay(latestAddedAt);

  const urls: SitemapEntry[] = [
    { loc: `${base}/products`, lastmod: indexLastmod, changefreq: 'daily', priority: '0.85' },
    { loc: `${base}/products.json`, lastmod: indexLastmod, changefreq: 'daily', priority: '0.8' },
    { loc: `${base}/api/products.jsonl`, lastmod: indexLastmod, changefreq: 'daily', priority: '0.78' },
  ];

  for (const p of products) {
    const lastmod = isoDay(p.data.addedAt);
    urls.push({ loc: `${base}/products/${p.data.slug}`, lastmod, changefreq: 'weekly', priority: '0.65' });
    urls.push({ loc: `${base}/products/${p.data.slug}.json`, lastmod, changefreq: 'weekly', priority: '0.62' });
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url>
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

