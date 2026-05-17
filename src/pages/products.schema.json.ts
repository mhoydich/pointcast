/**
 * /products.schema.json — JSON Schema for /products.json.
 *
 * Defines the shape of the product catalog payload so agents and automation can
 * validate responses before consuming them.
 */
import type { APIRoute } from 'astro';

const schema = {
  $schema: 'https://json-schema.org/draft/2020-12/schema',
  $id: 'https://pointcast.xyz/products.schema.json',
  title: 'PointCast Products Catalog',
  description:
    'Machine-readable product catalog surfaced via PointCast for commerce discovery and agent routing. Checkout remains outbound-only at canonical shop URLs.',
  type: 'object',
  required: [
    '$schema',
    'version',
    'generatedAt',
    'count',
    'homepage',
    'shop',
    'checkoutPolicy',
    'sources',
    'products',
  ],
  additionalProperties: true,
  properties: {
    $schema: {
      type: 'string',
      const: 'https://pointcast.xyz/products.schema.json',
      description: 'JSON Schema reference; matches the route this schema is served at.',
    },
    version: { type: 'string' },
    name: { type: 'string' },
    description: { type: 'string' },
    generatedAt: { type: 'string', format: 'date-time' },
    count: { type: 'integer', minimum: 0 },
    homepage: { type: 'string', format: 'uri' },
    shop: { type: 'string', format: 'uri' },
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
          'url',
          'canonical',
          'checkoutHost',
          'sourceKind',
          'sourceLabel',
          'laneSlug',
          'laneLabel',
          'laneUrl',
          'image',
          'priceUsd',
          'currency',
          'availability',
          'category',
          'effects',
          'ingredients',
          'pairsWithMood',
          'pairingsUrls',
          'addedAt',
          'author',
          'source',
          'schemaOrg',
        ],
        additionalProperties: true,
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

