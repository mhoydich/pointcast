/**
 * The two extras a Shortwave post may carry: a picture and a test chain stamp.
 * Built from DOM nodes and textContent only, and checked again on the way out.
 */
import { pictureUrl } from '../lib/shortwave';

/** The whole picture, never cropped; pressing it opens the full file. */
export function pictureNode(image: unknown, alt: unknown): HTMLAnchorElement | null {
  const url = pictureUrl(image);
  if (!url) return null;
  const a = document.createElement('a');
  a.className = 'cast-shot'; a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer nofollow ugc';
  const img = document.createElement('img');
  img.alt = String(alt || ''); img.title = img.alt; img.loading = 'lazy'; img.decoding = 'async'; img.referrerPolicy = 'no-referrer';
  img.src = url;
  a.append(img);
  return a;
}

/** "block 22,473", opening that transaction's block in the Block Yard. A stamp from another chain is not linked. */
export function stampNode(chain: unknown, yard: string, net: string): HTMLElement | null {
  const c = chain as { net?: unknown; block?: unknown; tx?: unknown } | null | undefined;
  if (!c || c.net !== net || !Number.isSafeInteger(c.block) || (c.block as number) < 1 || typeof c.tx !== 'string' || !/^[0-9a-f]{64}$/.test(c.tx)) return null;
  const a = document.createElement('a');
  a.href = `${yard}&tx=${c.tx}`; a.target = '_blank'; a.rel = 'noopener';
  a.title = `PointCast test chain (${net}): no value, may reset. Reported by the poster, not checked.`;
  a.textContent = `block ${(c.block as number).toLocaleString('en-US')}`;
  return a;
}
