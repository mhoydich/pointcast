import { createHash } from 'node:crypto';

type FingerprintProduct = {
  slug: string;
  name: string;
  brand: string;
  description: string;
  dek?: string | null;
  url: string;
  image?: string[] | null;
  priceUsd?: number | null;
  currency: string;
  availability: string;
  category?: string | null;
  effects?: string[] | null;
  ingredients?: string[] | null;
  pairsWithMood?: string[] | null;
  vibeProfile?: string | null;
  addedAt: Date;
  author?: string;
  source?: string | null;
};

type FingerprintInput<T> = { data: T };

export function commerceCatalogLastModified<T extends { addedAt: Date }>(items: Array<FingerprintInput<T>>): Date {
  let max = new Date(0);
  for (const item of items) {
    const candidate = item.data.addedAt;
    if (candidate instanceof Date && candidate.getTime() > max.getTime()) max = candidate;
  }
  return max;
}

export function commerceCatalogFingerprint(
  items: Array<FingerprintInput<FingerprintProduct>>,
  { version, salt = 'v1' }: { version: string; salt?: string },
): { fingerprint: string; lastModified: Date } {
  const normalized = items
    .map(({ data }) => ({
      slug: data.slug,
      name: data.name,
      brand: data.brand,
      description: data.description,
      dek: data.dek ?? null,
      url: data.url,
      image: data.image ?? null,
      priceUsd: data.priceUsd ?? null,
      currency: data.currency,
      availability: data.availability,
      category: data.category ?? null,
      effects: data.effects ?? null,
      ingredients: data.ingredients ?? null,
      pairsWithMood: data.pairsWithMood ?? null,
      vibeProfile: data.vibeProfile ?? null,
      addedAt: data.addedAt.toISOString(),
      author: data.author ?? null,
      source: data.source ?? null,
    }))
    .sort((a, b) => a.slug.localeCompare(b.slug));

  const lastModified = commerceCatalogLastModified(items);
  const payload = JSON.stringify({
    salt,
    version,
    products: normalized,
    lastModified: lastModified.toISOString(),
  });

  const fingerprint = createHash('sha256').update(payload).digest('hex').slice(0, 24);
  return { fingerprint, lastModified };
}

export function formatETag(fingerprint: string): string {
  return `"pc-commerce-${fingerprint}"`;
}

export function matchesIfNoneMatch(request: Request, etag: string): boolean {
  const header = request.headers.get('if-none-match');
  if (!header) return false;
  return header
    .split(',')
    .map((value) => value.trim())
    .filter(Boolean)
    .some((value) => value === '*' || value === etag);
}

