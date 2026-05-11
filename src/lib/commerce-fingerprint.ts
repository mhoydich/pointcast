import { createHash } from 'node:crypto';

type ProductDatum = {
  slug: string;
  name: string;
  brand: string;
  description: string;
  url: string;
  dek?: string | null;
  category?: string | null;
  availability?: string | null;
  priceUsd?: number | null;
  currency?: string | null;
  image?: string[] | null;
  effects?: string[] | null;
  ingredients?: string[] | null;
  pairsWithMood?: string[] | null;
  vibeProfile?: string | null;
  addedAt: Date;
  author?: string | null;
  source?: string | null;
};

export function computeCatalogLastModified(products: Array<{ data: { addedAt: Date } }>): Date {
  const latest = products.reduce((max, product) => Math.max(max, product.data.addedAt.getTime()), 0);
  return new Date(latest || 0);
}

function normalizeProductForHash(data: ProductDatum) {
  return {
    slug: data.slug,
    name: data.name,
    brand: data.brand,
    description: data.description,
    dek: data.dek ?? null,
    category: data.category ?? null,
    availability: data.availability ?? null,
    priceUsd: data.priceUsd ?? null,
    currency: data.currency ?? null,
    url: data.url,
    image: data.image ?? null,
    effects: data.effects ?? null,
    ingredients: data.ingredients ?? null,
    pairsWithMood: data.pairsWithMood ?? null,
    vibeProfile: data.vibeProfile ?? null,
    addedAt: data.addedAt.toISOString(),
    author: data.author ?? null,
    source: data.source ?? null,
  };
}

export function computeCatalogFingerprint(products: Array<{ data: ProductDatum }>, version: string): string {
  const canonical = products
    .slice()
    .sort((a, b) => a.data.slug.localeCompare(b.data.slug))
    .map((product) => normalizeProductForHash(product.data));

  const payload = JSON.stringify({ version, products: canonical });
  return createHash('sha256').update(payload).digest('hex');
}

export function etagFromFingerprint(fingerprint: string): string {
  return `"pc-${fingerprint}"`;
}

