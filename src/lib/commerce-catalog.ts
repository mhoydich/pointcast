import { createHash } from 'node:crypto';

type CatalogProduct = {
  slug: string;
  url: string;
  addedAt: Date;
  availability: string;
  currency: string;
  priceUsd?: number;
};

type CatalogMeta = {
  asOf: string | null;
  fingerprint: string;
  fingerprintShort: string;
  latest: { slug: string; addedAt: string } | null;
};

function fingerprintInput(products: CatalogProduct[]) {
  return products
    .map((product) => ({
      slug: product.slug,
      url: product.url,
      addedAt: product.addedAt.toISOString(),
      availability: product.availability,
      priceUsd: product.priceUsd ?? null,
      currency: product.currency,
    }))
    .sort((a, b) => a.slug.localeCompare(b.slug));
}

export function buildCatalogMeta(products: CatalogProduct[]): CatalogMeta {
  const normalized = fingerprintInput(products);
  const fingerprint = createHash('sha256').update(JSON.stringify(normalized)).digest('hex');
  const fingerprintShort = fingerprint.slice(0, 16);

  let latest: { slug: string; addedAt: string } | null = null;
  for (const product of products) {
    const addedAt = product.addedAt.toISOString().slice(0, 10);
    if (!latest || addedAt > latest.addedAt) latest = { slug: product.slug, addedAt };
  }

  const asOf = latest?.addedAt ?? null;
  return { asOf, fingerprint, fingerprintShort, latest };
}

export function buildCatalogEtag(meta: Pick<CatalogMeta, 'fingerprintShort'>, prefix: string) {
  return `W/\"${prefix}-${meta.fingerprintShort}\"`;
}

