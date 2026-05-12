import { createHash } from 'node:crypto';

type CatalogProduct = {
  slug: string;
  name: string;
  url: string;
  addedAt: Date;
  availability: string;
  priceUsd?: number;
  currency: string;
};

export type CatalogSummary = {
  catalogAsOf: string | null;
  catalogFingerprint: string;
  latestProduct: {
    slug: string;
    name: string;
    addedAt: string;
    checkoutUrl: string;
  } | null;
  etag: string;
};

export function summarizeCatalog(products: CatalogProduct[]): CatalogSummary {
  if (products.length === 0) {
    const emptyFingerprint = 'empty';
    return {
      catalogAsOf: null,
      catalogFingerprint: emptyFingerprint,
      latestProduct: null,
      etag: `W/"pc-commerce-${emptyFingerprint}"`,
    };
  }

  const asOf = products
    .map((p) => p.addedAt.getTime())
    .reduce((max, t) => Math.max(max, t), 0);
  const catalogAsOf = new Date(asOf).toISOString();

  const fingerprintSource = products
    .slice()
    .sort((a, b) => a.slug.localeCompare(b.slug))
    .map((p) => [
      p.slug,
      p.addedAt.toISOString(),
      p.url,
      p.availability,
      p.priceUsd === undefined ? '' : String(p.priceUsd),
      p.currency,
    ].join('|'))
    .join('\n');

  const catalogFingerprint = createHash('sha256')
    .update(fingerprintSource)
    .digest('hex')
    .slice(0, 12);

  const latest = products
    .slice()
    .sort((a, b) => b.addedAt.getTime() - a.addedAt.getTime())[0];

  return {
    catalogAsOf,
    catalogFingerprint,
    latestProduct: latest ? {
      slug: latest.slug,
      name: latest.name,
      addedAt: latest.addedAt.toISOString(),
      checkoutUrl: latest.url,
    } : null,
    etag: `W/"pc-commerce-${catalogFingerprint}"`,
  };
}

