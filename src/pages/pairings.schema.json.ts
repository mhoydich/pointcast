/**
 * /pairings.schema.json — JSON Schema for /pairings.json.
 *
 * Defines the shape of the mood pairing index so agents and automation can
 * validate payloads before consuming them.
 */
import type { APIRoute } from 'astro';

const schema = {
  $schema: 'https://json-schema.org/draft/2020-12/schema',
  $id: 'https://pointcast.xyz/pairings.schema.json',
  title: 'PointCast Pairings Index',
  description:
    'Machine-readable index of mood pairings on PointCast. Each mood row reports block/product counts and links to /pairings/{mood}.',
  type: 'object',
  required: [
    '$schema',
    'version',
    'generatedAt',
    'homepage',
    'pairingsJson',
    'productsJson',
    'productsJsonl',
    'blocksJsonl',
    'checkoutPolicy',
    'count',
    'moods',
  ],
  additionalProperties: false,
  properties: {
    $schema: {
      type: 'string',
      const: 'https://pointcast.xyz/pairings.schema.json',
      description: 'JSON Schema reference; matches the route this schema is served at.',
    },
    version: { type: 'string' },
    name: { type: 'string' },
    description: { type: 'string' },
    generatedAt: { type: 'string', format: 'date-time' },
    homepage: { type: 'string', format: 'uri' },
    pairingsJson: { type: 'string', format: 'uri' },
    productsJson: { type: 'string', format: 'uri' },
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
    count: { type: 'integer', minimum: 0 },
    moods: {
      type: 'array',
      items: {
        type: 'object',
        required: [
          'mood',
          'label',
          'dek',
          'register',
          'accent',
          'wash',
          'ink',
          'blocksCount',
          'productsCount',
          'total',
          'pairingUrl',
          'productSlugs',
        ],
        additionalProperties: false,
        properties: {
          mood: { type: 'string', minLength: 1 },
          label: { type: 'string', minLength: 1 },
          dek: { type: 'string' },
          register: { type: 'string' },
          accent: { type: 'string' },
          wash: { type: 'string' },
          ink: { type: 'string' },
          blocksCount: { type: 'integer', minimum: 0 },
          productsCount: { type: 'integer', minimum: 0 },
          total: { type: 'integer', minimum: 0 },
          pairingUrl: { type: 'string', format: 'uri' },
          productSlugs: { type: 'array', items: { type: 'string' } },
        },
      },
    },
  },
  examples: [
    {
      $schema: 'https://pointcast.xyz/pairings.schema.json',
      version: 'commerce-hub-v1-2026-05-06',
      generatedAt: '2026-05-17T06:00:00.000Z',
      homepage: 'https://pointcast.xyz/pairings',
      pairingsJson: 'https://pointcast.xyz/pairings.json',
      productsJson: 'https://pointcast.xyz/products.json',
      productsJsonl: 'https://pointcast.xyz/api/products.jsonl',
      blocksJsonl: 'https://pointcast.xyz/api/blocks.jsonl',
      checkoutPolicy: {
        mode: 'outbound-only',
        summary: 'PointCast does not sell, fulfill, process payment, or collect card/PII.',
        payment: 'external-checkout',
        pii: 'none-collected',
      },
      count: 1,
      moods: [
        {
          mood: 'good-feels',
          label: 'Good Feels',
          dek: 'Commerce as atmosphere.',
          register: 'sunlit, retail-aware, careful',
          accent: '#2f8f5f',
          wash: '#e6f5ee',
          ink: '#112b1d',
          blocksCount: 0,
          productsCount: 1,
          total: 1,
          pairingUrl: 'https://pointcast.xyz/pairings/good-feels',
          productSlugs: ['sample-product'],
        },
      ],
    },
  ],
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

