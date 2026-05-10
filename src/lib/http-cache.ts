import { createHash } from 'node:crypto';

export function sha256Base64url(body: string): string {
  return createHash('sha256').update(body).digest('base64url');
}

export function weakEtag(body: string): string {
  return `W/"${sha256Base64url(body)}"`;
}

export function matchesIfNoneMatch(ifNoneMatch: string | null, etag: string): boolean {
  if (!ifNoneMatch) return false;
  if (ifNoneMatch.trim() === '*') return true;
  return ifNoneMatch
    .split(',')
    .map((part) => part.trim())
    .includes(etag);
}

export function httpDate(date: Date): string {
  return date.toUTCString();
}
