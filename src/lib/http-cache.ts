import crypto from 'node:crypto';

export type CacheValidators = {
  etag: string;
  lastModified: string;
};

export function toUtcHttpDate(date: Date): string {
  return date.toUTCString();
}

export function stableLastModified(dates: Array<Date | null | undefined>): Date {
  let latest = 0;
  for (const date of dates) {
    const time = date?.getTime?.();
    if (typeof time === 'number' && Number.isFinite(time) && time > latest) latest = time;
  }
  return new Date(latest);
}

export function etagFromString(body: string): string {
  const digest = crypto.createHash('sha256').update(body).digest('base64url');
  return `"${digest}"`;
}

export function digestFromString(body: string): string {
  return crypto.createHash('sha256').update(body).digest('base64url');
}

function matchesIfNoneMatch(ifNoneMatch: string, etag: string): boolean {
  return ifNoneMatch
    .split(',')
    .map((part) => part.trim())
    .some((candidate) => candidate === '*' || candidate === etag);
}

export function requestWantsNotModified(
  request: Request,
  validators: CacheValidators,
): boolean {
  const ifNoneMatch = request.headers.get('if-none-match');
  if (ifNoneMatch && matchesIfNoneMatch(ifNoneMatch, validators.etag)) return true;

  const ifModifiedSince = request.headers.get('if-modified-since');
  if (!ifModifiedSince) return false;

  const since = Date.parse(ifModifiedSince);
  const last = Date.parse(validators.lastModified);
  if (!Number.isFinite(since) || !Number.isFinite(last)) return false;

  return last <= since;
}
