import { createHash } from 'node:crypto';

type FingerprintableProduct = {
  slug: string;
  name: string;
  description: string;
  url: string;
  brand: string;
  availability: string;
  priceUsd?: number;
  currency: string;
  category?: string;
  pairsWithMood?: string[];
  vibeProfile?: string;
  addedAt: Date;
};

type ProductLike = { data: FingerprintableProduct };

type CatalogMeta = {
  fingerprint: string;
  lastModified: string;
  lastModifiedHttp: string;
  etag: string;
};

function toHttpDate(date: Date): string {
  return date.toUTCString();
}

function normalizeProduct(product: FingerprintableProduct) {
  return {
    slug: product.slug,
    name: product.name,
    description: product.description,
    url: product.url,
    brand: product.brand,
    availability: product.availability,
    priceUsd: product.priceUsd ?? null,
    currency: product.currency,
    category: product.category ?? null,
    pairsWithMood: product.pairsWithMood?.length ? [...product.pairsWithMood].sort() : [],
    vibeProfile: product.vibeProfile ?? null,
    addedAt: product.addedAt.toISOString(),
  };
}

export function computeCommerceCatalogMeta(products: ProductLike[]): CatalogMeta {
  const lastModifiedDate = products.reduce<Date | null>((acc, product) => {
    if (!acc) return product.data.addedAt;
    return product.data.addedAt.getTime() > acc.getTime() ? product.data.addedAt : acc;
  }, null) ?? new Date(0);

  const normalized = products
    .map((product) => normalizeProduct(product.data))
    .sort((a, b) => a.slug.localeCompare(b.slug));

  const raw = JSON.stringify(normalized);
  const digest = createHash('sha256').update(raw).digest('base64url');
  const fingerprint = `pc-commerce-${digest}`;

  return {
    fingerprint,
    lastModified: lastModifiedDate.toISOString(),
    lastModifiedHttp: toHttpDate(lastModifiedDate),
    etag: `"${fingerprint}"`,
  };
}

export function requestWantsNotModified(request: Request, etag: string, lastModifiedHttp: string): boolean {
  const ifNoneMatch = request.headers.get('if-none-match');
  if (ifNoneMatch) {
    const candidates = ifNoneMatch.split(',').map((tag) => tag.trim());
    if (candidates.includes('*') || candidates.includes(etag)) return true;
  }

  const ifModifiedSince = request.headers.get('if-modified-since');
  if (!ifModifiedSince) return false;

  const parsed = Date.parse(ifModifiedSince);
  if (Number.isNaN(parsed)) return false;

  return Date.parse(lastModifiedHttp) <= parsed;
}

