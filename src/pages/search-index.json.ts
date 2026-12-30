/**
 * /search-index.json — static search rows for Blocks, Polls, and Products.
 * Loaded by /search/ so the HTML page stays well under 1 MB while full-body
 * client-side search continues to work across every item.
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { isPublicProduct } from '../lib/commerce';
import { buildContentSearchRows } from '../lib/search-content-rows';

export const GET: APIRoute = async () => {
  const [blocks, polls, products] = await Promise.all([
    getCollection('blocks', ({ data }) => !data.draft),
    getCollection('polls', ({ data }) => !data.draft),
    getCollection('products', ({ data }) => isPublicProduct(data)),
  ]);
  blocks.sort((a, b) => b.data.timestamp.getTime() - a.data.timestamp.getTime());
  polls.sort((a, b) => b.data.openedAt.getTime() - a.data.openedAt.getTime());
  products.sort((a, b) => b.data.addedAt.getTime() - a.data.addedAt.getTime());

  const rows = buildContentSearchRows({ blocks, polls, products });
  return new Response(JSON.stringify(rows), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=300, s-maxage=3600',
    },
  });
};
