/**
 * /shop.schema.json — JSON Schema for /shop.json.
 *
 * Defines the shape of the commerce hub payload so agents and automation can
 * validate responses before consuming them.
 */
import type { APIRoute } from 'astro';

const schema = {
  $schema: 'https://json-schema.org/draft/2020-12/schema',
  $id: 'https://pointcast.xyz/shop.schema.json',
  title: 'PointCast Commerce Hub',
  description:
    'Machine-readable commerce hub for PointCast. Includes lanes, sources, products, and discovery routes. Checkout remains outbound-only.',
  type: 'object',
  required: [
    '$schema',
    'version',
    'generatedAt',
    'homepage',
    'pairingsJson',
    'pairingsSchema',
    'productsJson',
    'productsSchema',
    'productsJsonl',
    'blocksJsonl',
    'checkoutPolicy',
    'count',
    'sources',
    'lanes',
    'products',
  ],
  additionalProperties: false,
  properties: {
    $schema: {
      type: 'string',
      const: 'https://pointcast.xyz/shop.schema.json',
      description: 'JSON Schema reference; matches the route this schema is served at.',
    },
    version: { type: 'string' },
    name: { type: 'string' },
    description: { type: 'string' },
    generatedAt: { type: 'string', format: 'date-time' },
    homepage: { type: 'string', format: 'uri' },
    pairingsJson: { type: 'string', format: 'uri' },
    pairingsSchema: { type: 'string', format: 'uri' },
    productsJson: { type: 'string', format: 'uri' },
    productsSchema: { type: 'string', format: 'uri' },
    productsJsonl: { type: 'string', format: 'uri' },
    blocksJsonl: { type: 'string', format: 'uri' },
    checkoutPolicy: {
      type: 'object',
      required: ['mode', 'summary', 'payment', 'pii'],
      additionalProperties: false,
      properties: {
        mode: { type: 'string' },
        summary: { type: 'string' },
        payment: { type: 'string' },
        pii: { type: 'string' },
      },
    },
    guides: {
      type: 'array',
      items: {
        type: 'object',
        required: ['slug', 'title', 'url', 'topics', 'summary'],
        additionalProperties: false,
        properties: {
          slug: { type: 'string' },
          title: { type: 'string' },
          url: { type: 'string', format: 'uri' },
          topics: { type: 'array', items: { type: 'string' } },
          summary: { type: 'string' },
        },
      },
    },
    count: { type: 'integer', minimum: 0 },
    sources: {
      type: 'array',
      items: {
        type: 'object',
        required: ['slug', 'label', 'sourceKind', 'url', 'checkoutHost', 'count', 'status'],
        additionalProperties: true,
        properties: {
          slug: { type: 'string' },
          label: { type: 'string' },
          sourceKind: { type: 'string' },
          url: { type: 'string', format: 'uri' },
          checkoutHost: { type: ['string', 'null'] },
          count: { type: 'integer', minimum: 0 },
          status: { type: 'string' },
        },
      },
    },
    lanes: {
      type: 'array',
      items: {
        type: 'object',
        required: ['slug', 'label', 'url', 'count', 'sourceKind', 'status', 'description'],
        additionalProperties: true,
        properties: {
          slug: { type: 'string' },
          label: { type: 'string' },
          url: { type: 'string', format: 'uri' },
          count: { type: 'integer', minimum: 0 },
          sourceKind: { type: 'string' },
          status: { type: 'string' },
          description: { type: 'string' },
        },
      },
    },
    products: {
      type: 'array',
      items: {
        type: 'object',
        required: [
          'slug',
          'name',
          'brand',
          'description',
          'dek',
          'category',
          'availability',
          'priceUsd',
          'currency',
          'productPage',
          'checkoutUrl',
          'checkoutHost',
          'sourceKind',
          'sourceLabel',
          'laneSlug',
          'laneLabel',
          'laneUrl',
          'image',
          'pairsWithMood',
          'pairingsUrls',
          'vibeProfile',
          'addedAt',
          'source',
        ],
        additionalProperties: true,
        properties: {
          slug: { type: 'string' },
          name: { type: 'string' },
          brand: { type: 'string' },
          description: { type: 'string' },
          dek: { type: ['string', 'null'] },
          category: { type: ['string', 'null'] },
          availability: { type: 'string' },
          priceUsd: { type: ['number', 'null'] },
          currency: { type: 'string' },
          productPage: { type: 'string', format: 'uri' },
          checkoutUrl: { type: 'string', format: 'uri' },
          checkoutHost: { type: 'string' },
          sourceKind: { type: 'string' },
          sourceLabel: { type: 'string' },
          laneSlug: { type: 'string' },
          laneLabel: { type: 'string' },
          laneUrl: { type: 'string', format: 'uri' },
          image: { type: 'array', items: { type: 'string' } },
          pairsWithMood: { type: 'array', items: { type: 'string' } },
          pairingsUrls: { type: 'array', items: { type: 'string', format: 'uri' } },
          vibeProfile: { type: ['string', 'null'] },
          addedAt: { type: 'string', format: 'date-time' },
          source: { type: ['string', 'null'] },
        },
      },
    },
  },
};

export const GET: APIRoute = async () => {
  return new Response(JSON.stringify(schema, null, 2), {
    status: 200,
    headers: {
      'Content-Type': 'application/schema+json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
      'Access-Control-Allow-Origin': '*',
    },
  });
};

