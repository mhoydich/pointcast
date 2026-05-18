/**
 * /shop.schema.json — JSON Schema for /shop.json.
 */
import type { APIRoute } from 'astro';
import { respondWithConditionalCache } from '../lib/http-cache';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Expose-Headers': 'ETag, Last-Modified',
} as const;

const LAST_MODIFIED = new Date('2026-05-17T00:00:00.000Z');

export const OPTIONS: APIRoute = async () => {
  return new Response(null, {
    status: 204,
    headers: CORS_HEADERS,
  });
};

export const GET: APIRoute = async ({ request }) => {
  const schema = {
    $schema: 'https://json-schema.org/draft/2020-12/schema',
    $id: 'https://pointcast.xyz/shop.schema.json',
    title: 'PointCast Commerce Hub',
    type: 'object',
    additionalProperties: true,
    required: ['version', 'name', 'description', 'generatedAt', 'homepage', 'checkoutPolicy', 'count', 'sources', 'lanes', 'products'],
    properties: {
      $schema: { type: 'string', format: 'uri' },
      version: { type: 'string' },
      name: { type: 'string' },
      description: { type: 'string' },
      generatedAt: { type: 'string', format: 'date-time' },
      homepage: { type: 'string', format: 'uri' },
      productsJson: { type: 'string', format: 'uri' },
      productsJsonl: { type: 'string', format: 'uri' },
      blocksJsonl: { type: 'string', format: 'uri' },
      checkoutPolicy: {
        type: 'object',
        additionalProperties: true,
        required: ['mode', 'summary', 'payment', 'pii'],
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
          additionalProperties: true,
          required: ['slug', 'title', 'url'],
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
          additionalProperties: true,
          required: ['slug', 'label', 'sourceKind', 'url', 'count', 'status'],
          properties: {
            slug: { type: 'string' },
            label: { type: 'string' },
            sourceKind: { type: 'string' },
            url: { type: 'string', format: 'uri' },
            checkoutHost: { anyOf: [{ type: 'string' }, { type: 'null' }] },
            count: { type: 'integer', minimum: 0 },
            status: { type: 'string' },
            note: { type: 'string' },
          },
        },
      },
      lanes: {
        type: 'array',
        items: {
          type: 'object',
          additionalProperties: true,
          required: ['slug', 'label', 'url', 'count', 'sourceKind', 'status', 'description'],
          properties: {
            slug: { type: 'string' },
            label: { type: 'string' },
            url: { type: 'string', format: 'uri' },
            count: { type: 'integer', minimum: 0 },
            source: { type: 'string', format: 'uri' },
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
          additionalProperties: true,
          required: ['slug', 'name', 'brand', 'description', 'availability', 'currency', 'productPage', 'checkoutUrl', 'sourceKind', 'laneSlug', 'addedAt'],
          properties: {
            slug: { type: 'string' },
            name: { type: 'string' },
            brand: { type: 'string' },
            description: { type: 'string' },
            dek: { anyOf: [{ type: 'string' }, { type: 'null' }] },
            category: { anyOf: [{ type: 'string' }, { type: 'null' }] },
            availability: { type: 'string' },
            priceUsd: { anyOf: [{ type: 'number' }, { type: 'null' }] },
            currency: { type: 'string' },
            productPage: { type: 'string', format: 'uri' },
            checkoutUrl: { type: 'string', format: 'uri' },
            checkoutHost: { type: 'string' },
            sourceKind: { type: 'string' },
            sourceLabel: { type: 'string' },
            laneSlug: { type: 'string' },
            laneLabel: { type: 'string' },
            laneUrl: { type: 'string', format: 'uri' },
            image: { type: 'array', items: { type: 'string', format: 'uri' } },
            pairsWithMood: { type: 'array', items: { type: 'string' } },
            pairingsUrls: { type: 'array', items: { type: 'string', format: 'uri' } },
            vibeProfile: { anyOf: [{ type: 'string' }, { type: 'null' }] },
            addedAt: { type: 'string', format: 'date-time' },
            updatedAt: { anyOf: [{ type: 'string', format: 'date-time' }, { type: 'null' }] },
            source: { anyOf: [{ type: 'string' }, { type: 'null' }] },
          },
        },
      },
    },
  };

  const body = JSON.stringify(schema, null, 2);
  return respondWithConditionalCache({
    request,
    body,
    contentType: 'application/schema+json; charset=utf-8',
    cacheControl: 'public, max-age=86400',
    lastModified: LAST_MODIFIED,
    headers: {
      ...CORS_HEADERS,
    },
  });
};

