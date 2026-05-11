/**
 * /pairings.json — machine-readable mood cross-index.
 *
 * Lists every mood that appears on at least one block or product. Each
 * entry includes counts plus the product slugs that pair with that mood.
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { createHash } from 'node:crypto';
import { CHECKOUT_POLICY, COMMERCE_VERSION, isPublicProduct } from '../lib/commerce';
import { formatETag } from '../lib/commerce-fingerprint';
import { resolveMoodTemplate } from '../lib/moods-soundtracks';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Expose-Headers': 'ETag, Last-Modified, X-Total-Count, X-PointCast-Commerce-Version, X-PointCast-Pairings-Fingerprint, X-PointCast-Pairings-Last-Modified',
} as const;

export const OPTIONS: APIRoute = async () => {
  return new Response(null, {
    status: 204,
    headers: CORS_HEADERS,
  });
};

export const GET: APIRoute = async () => {
  const [blocks, products] = await Promise.all([
    getCollection('blocks', ({ data }) => !data.draft),
    getCollection('products', ({ data }) => isPublicProduct(data)),
  ]);

  const moodRows = new Map<string, { mood: string; blocks: number; products: number; productSlugs: Set<string> }>();

  blocks.forEach((b) => {
    if (!b.data.mood) return;
    const row = moodRows.get(b.data.mood) ?? { mood: b.data.mood, blocks: 0, products: 0, productSlugs: new Set() };
    row.blocks += 1;
    moodRows.set(b.data.mood, row);
  });

  products.forEach((p) => {
    (p.data.pairsWithMood ?? []).forEach((m) => {
      const row = moodRows.get(m) ?? { mood: m, blocks: 0, products: 0, productSlugs: new Set() };
      row.products += 1;
      row.productSlugs.add(p.data.slug);
      moodRows.set(m, row);
    });
  });

  const lastModifiedMillis = Math.max(
    blocks.length ? Math.max(...blocks.map((b) => b.data.timestamp.getTime())) : 0,
    products.length ? Math.max(...products.map((p) => p.data.addedAt.getTime())) : 0,
  );
  const lastModified = new Date(lastModifiedMillis || 0);

  const moods = Array.from(moodRows.values())
    .map((row) => {
      const template = resolveMoodTemplate(row.mood);
      return {
        slug: row.mood,
        label: template.label,
        dek: template.dek,
        register: template.register,
        accent: template.accent,
        wash: template.wash,
        ink: template.ink,
        blocks: row.blocks,
        products: row.products,
        productSlugs: Array.from(row.productSlugs).sort(),
        url: `https://pointcast.xyz/pairings/${row.mood}`,
      };
    })
    .sort((a, b) => (b.blocks + b.products) - (a.blocks + a.products));

  const fingerprintPayload = JSON.stringify({
    version: COMMERCE_VERSION,
    lastModified: lastModified.toISOString(),
    moods: moods.map(({ slug, blocks, products, productSlugs }) => ({ slug, blocks, products, productSlugs })),
  });
  const fingerprint = createHash('sha256').update(fingerprintPayload).digest('hex').slice(0, 24);
  const etag = formatETag(fingerprint);

  const payload = {
    $schema: 'https://pointcast.xyz/pairings.json',
    version: COMMERCE_VERSION,
    fingerprint,
    generatedAt: lastModified.toISOString(),
    lastModified: lastModified.toISOString(),
    checkoutPolicy: CHECKOUT_POLICY,
    homepage: 'https://pointcast.xyz/pairings',
    count: moods.length,
    moods,
    sources: {
      blocksJsonl: 'https://pointcast.xyz/api/blocks.jsonl',
      productsJsonl: 'https://pointcast.xyz/api/products.jsonl',
    },
  };

  return new Response(JSON.stringify(payload, null, 2), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
      ETag: etag,
      'Last-Modified': lastModified.toUTCString(),
      'X-Total-Count': String(moods.length),
      'X-PointCast-Commerce-Version': COMMERCE_VERSION,
      'X-PointCast-Pairings-Fingerprint': fingerprint,
      'X-PointCast-Pairings-Last-Modified': lastModified.toISOString(),
      ...CORS_HEADERS,
    },
  });
};

