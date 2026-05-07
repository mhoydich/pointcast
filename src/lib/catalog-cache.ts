type ProductFingerprintInput = {
  slug: string;
  name?: string;
  brand?: string;
  description?: string;
  dek?: string | null;
  url: string;
  image?: string[] | null;
  priceUsd?: number | null;
  currency?: string;
  availability?: string;
  category?: string | null;
  effects?: string[] | null;
  ingredients?: string[] | null;
  pairsWithMood?: string[] | null;
  vibeProfile?: string | null;
  addedAt?: Date;
  author?: string;
  source?: string | null;
  draft?: boolean;
};

function fnv1a32(value: string): string {
  let hash = 0x811c9dc5;
  for (let i = 0; i < value.length; i++) {
    hash ^= value.charCodeAt(i);
    // 32-bit FNV prime: 16777619
    hash = (hash + ((hash << 1) + (hash << 4) + (hash << 7) + (hash << 8) + (hash << 24))) >>> 0;
  }
  return hash.toString(16).padStart(8, '0');
}

function stableCatalogString(items: ProductFingerprintInput[]): string {
  const sorted = [...items].sort((a, b) => a.slug.localeCompare(b.slug));
  return sorted
    .map((item) => {
      const images = Array.isArray(item.image) ? item.image : [];
      const effects = Array.isArray(item.effects) ? item.effects : [];
      const ingredients = Array.isArray(item.ingredients) ? item.ingredients : [];
      const moods = Array.isArray(item.pairsWithMood) ? item.pairsWithMood : [];
      return [
        item.slug,
        item.url,
        item.name ?? '',
        item.brand ?? '',
        item.description ?? '',
        item.dek ?? '',
        images.join(','),
        item.priceUsd ?? '',
        item.currency ?? '',
        item.availability ?? '',
        item.category ?? '',
        effects.join(','),
        ingredients.join(','),
        moods.join(','),
        item.vibeProfile ?? '',
        item.addedAt ? item.addedAt.toISOString() : '',
        item.author ?? '',
        item.source ?? '',
        item.draft ? '1' : '0',
      ].join('|');
    })
    .join('\n');
}

export function catalogCacheInfo(items: ProductFingerprintInput[], scope: string) {
  const material = `${scope}\n${stableCatalogString(items)}`;
  const hash = fnv1a32(material);
  const etag = `W/\"pc-${scope}-${items.length}-${hash}\"`;

  const lastModified =
    items.reduce<Date | null>((latest, item) => {
      if (!item.addedAt) return latest;
      if (!latest) return item.addedAt;
      return item.addedAt > latest ? item.addedAt : latest;
    }, null) ?? new Date(0);

  return { etag, lastModified };
}

export function isEtagFresh(request: Request, etag: string): boolean {
  const incoming = request.headers.get('if-none-match');
  if (!incoming) return false;
  const candidates = incoming
    .split(',')
    .map((token) => token.trim())
    .filter(Boolean);
  return candidates.includes(etag) || candidates.includes('*');
}

export function isModifiedSince(request: Request, lastModified: Date): boolean {
  const incoming = request.headers.get('if-modified-since');
  if (!incoming) return false;
  const since = new Date(incoming);
  if (Number.isNaN(since.getTime())) return false;
  return lastModified.getTime() <= since.getTime();
}
