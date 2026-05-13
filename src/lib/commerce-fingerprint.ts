import { createHash } from 'node:crypto';

type FingerprintProduct = {
  slug: string;
  url: string;
  addedAt: Date;
  availability?: string;
  priceUsd?: number | null;
  currency?: string;
  pairsWithMood?: string[] | null;
};

export function commerceProductsFingerprint(products: FingerprintProduct[]): string {
  const lines = products
    .map((p) => [
      p.slug,
      p.addedAt.toISOString().slice(0, 10),
      p.availability ?? '',
      p.priceUsd ?? '',
      p.currency ?? '',
      p.url,
      (p.pairsWithMood ?? []).slice().sort().join('|'),
    ].join('\t'))
    .sort()
    .join('\n');

  return createHash('sha256').update(lines).digest('hex').slice(0, 16);
}

export function commerceLatestAddedAt(products: FingerprintProduct[]): string | null {
  if (!products.length) return null;
  const newest = products.reduce((max, p) => (p.addedAt.getTime() > max.getTime() ? p.addedAt : max), products[0].addedAt);
  return newest.toISOString();
}

