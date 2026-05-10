export async function sha256Hex(value: string): Promise<string> {
  const bytes = new TextEncoder().encode(value);
  const hash = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(hash))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export function weakEtag(token: string): string {
  const safe = token.replace(/[^a-zA-Z0-9._-]/g, '-');
  return `W/"${safe}"`;
}

export function matchesIfNoneMatch(request: Request, etag: string): boolean {
  const raw = request.headers.get('if-none-match');
  if (!raw) return false;
  const tags = raw.split(',').map((tag) => tag.trim()).filter(Boolean);
  if (tags.includes('*')) return true;
  const strong = etag.replace(/^W\//, '');
  return tags.some((tag) => tag === etag || tag === strong || tag.replace(/^W\//, '') === strong);
}

export function toLastModified(date: Date | null | undefined): string | null {
  if (!date) return null;
  const ms = date.getTime();
  if (!Number.isFinite(ms)) return null;
  return new Date(ms).toUTCString();
}

