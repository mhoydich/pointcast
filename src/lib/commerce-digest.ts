import { createHash } from 'node:crypto';

export function commerceContentDigest(value: unknown): string {
  const json = JSON.stringify(value);
  const hex = createHash('sha256').update(json).digest('hex');
  return `sha256:${hex}`;
}

