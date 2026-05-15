import { createHash } from 'node:crypto';

export type CommerceCacheMeta = {
  contentDigest: string;
  lastModified: string;
  lastModifiedHttp: string;
  etag: string;
};

export function sha256Base64Url(value: string): string {
  return createHash('sha256').update(value).digest('base64url');
}

export function computeCommerceMeta(bodyWithoutDigest: string, lastModifiedIso: string): CommerceCacheMeta {
  const contentDigest = sha256Base64Url(bodyWithoutDigest);
  const lastModifiedHttp = new Date(lastModifiedIso).toUTCString();
  const etag = `"${contentDigest}"`;

  return {
    contentDigest,
    lastModified: lastModifiedIso,
    lastModifiedHttp,
    etag,
  };
}

export function latestIsoDate(values: Array<Date | null | undefined>, fallback: Date = new Date()): string {
  let latest = -1;
  for (const value of values) {
    if (!value) continue;
    const time = value.getTime();
    if (Number.isFinite(time) && time > latest) latest = time;
  }

  if (latest > 0) return new Date(latest).toISOString();
  return fallback.toISOString();
}

