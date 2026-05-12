import { createHash } from 'node:crypto';

type ProductData = {
  slug: string;
  name: string;
  url: string;
  addedAt: Date;
  availability: string;
  priceUsd?: number;
  currency: string;
  brand?: string;
};

type ProductEntry = { data: ProductData };

export type CatalogFreshness = {
  catalogAsOf: string | null;
  catalogFingerprint: string | null;
  latestProduct: {
    slug: string;
    name: string;
    brand?: string;
    addedAt: string;
    productPage: string;
    checkoutUrl: string;
  } | null;
};

function fingerprintInput(products: ProductEntry[]): string {
  const rows = products
    .map((p) => ({
      slug: p.data.slug,
      url: p.data.url,
      availability: p.data.availability,
      priceUsd: p.data.priceUsd ?? null,
      currency: p.data.currency,
      addedAt: p.data.addedAt.toISOString(),
    }))
    .sort((a, b) => a.slug.localeCompare(b.slug))
    .map((row) => JSON.stringify(row))
    .join('\n');

  return rows;
}

export function computeCatalogFreshness(products: ProductEntry[]): CatalogFreshness {
  if (products.length === 0) {
    return { catalogAsOf: null, catalogFingerprint: null, latestProduct: null };
  }

  let latest = products[0];
  for (const product of products) {
    if (product.data.addedAt.getTime() > latest.data.addedAt.getTime()) latest = product;
  }

  const catalogAsOf = latest.data.addedAt.toISOString();
  const catalogFingerprint = createHash('sha256').update(fingerprintInput(products)).digest('hex').slice(0, 16);

  return {
    catalogAsOf,
    catalogFingerprint,
    latestProduct: {
      slug: latest.data.slug,
      name: latest.data.name,
      brand: latest.data.brand,
      addedAt: latest.data.addedAt.toISOString(),
      productPage: `https://pointcast.xyz/products/${latest.data.slug}`,
      checkoutUrl: latest.data.url,
    },
  };
}

