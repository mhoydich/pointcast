/**
 * /products.schema.json — JSON Schema for /products.json.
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
    $id: 'https://pointcast.xyz/products.schema.json',
    title: 'PointCast Products Catalog',
    type: 'object',
    additionalProperties: true,
    required: ['version', 'name', 'description', 'generatedAt', 'count', 'homepage', 'shop', 'checkoutPolicy', 'sources', 'products'],
    properties: {
      $schema: { type: 'string', format: 'uri' },
      version: { type: 'string' },
      name: { type: 'string' },
      description: { type: 'string' },
      generatedAt: { type: 'string', format: 'date-time' },
      count: { type: 'integer', minimum: 0 },
      homepage: { type: 'string', format: 'uri' },
      shop: { type: 'string', format: 'uri' },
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
      guide: {
        type: 'object',
        additionalProperties: true,
        properties: {
          title: { type: 'string' },
          url: { type: 'string', format: 'uri' },
          summary: { type: 'string' },
        },
      },
      seller: {
        type: 'object',
        additionalProperties: true,
        properties: {
          name: { type: 'string' },
          url: { type: 'string', format: 'uri' },
        },
      },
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
          },
        },
      },
      products: {
        type: 'array',
        items: {
          type: 'object',
          additionalProperties: true,
          required: ['slug', 'name', 'brand', 'description', 'url', 'canonical', 'checkoutHost', 'sourceKind', 'laneSlug', 'currency', 'availability', 'addedAt'],
          properties: {
            slug: { type: 'string' },
            name: { type: 'string' },
            brand: { type: 'string' },
            description: { type: 'string' },
            dek: { anyOf: [{ type: 'string' }, { type: 'null' }] },
            url: { type: 'string', format: 'uri' },
            canonical: { type: 'string', format: 'uri' },
            checkoutHost: { type: 'string' },
            sourceKind: { type: 'string' },
            sourceLabel: { type: 'string' },
            laneSlug: { type: 'string' },
            laneLabel: { type: 'string' },
            laneUrl: { type: 'string', format: 'uri' },
            image: { type: 'array', items: { type: 'string', format: 'uri' } },
            priceUsd: { anyOf: [{ type: 'number' }, { type: 'null' }] },
            currency: { type: 'string' },
            availability: { type: 'string' },
            category: { anyOf: [{ type: 'string' }, { type: 'null' }] },
            effects: { type: 'array', items: { type: 'string' } },
            ingredients: { type: 'array', items: { type: 'string' } },
            pairsWithMood: { type: 'array', items: { type: 'string' } },
            pairingsUrls: { type: 'array', items: { type: 'string', format: 'uri' } },
            addedAt: { type: 'string', format: 'date-time' },
            updatedAt: { anyOf: [{ type: 'string', format: 'date-time' }, { type: 'null' }] },
            author: { type: 'string' },
            source: { anyOf: [{ type: 'string' }, { type: 'null' }] },
            schemaOrg: { type: 'object', additionalProperties: true },
          },
        },
      },
      note: { type: 'string' },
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

