/**
 * Small Shortwave pieces: a post's picture and test chain stamp, its own link,
 * and where you left off. Built from DOM nodes and textContent only.
 */
import { pictureUrl } from '../lib/shortwave.ts';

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

export const POST_ID = /^\d{13}-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
export const postPath = (id: string) => `/shortwave/?p=${id}`;

/** The time, linking to the post's own page. A full load, so the page always starts clean. */
export function permalink(id: string, time: Node): HTMLAnchorElement {
  const a = document.createElement('a');
  a.href = postPath(id); a.title = 'This post'; a.setAttribute('data-astro-reload', '');
  a.append(time);
  return a;
}

export function copyLinkButton(id: string): HTMLButtonElement {
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'sw-link sw-copy'; b.textContent = 'copy link';
  b.addEventListener('click', async () => {
    const url = new URL(postPath(id), location.origin).toString();
    try { await navigator.clipboard.writeText(url); b.textContent = 'copied'; } catch { b.textContent = url; }
  });
  return b;
}

const SEEN = 'pc:shortwave:seen:v1';
/** The newest post this browser saw last time, or ''. */
export function lastSeen(): string {
  try { const id = localStorage.getItem(SEEN) || ''; return POST_ID.test(id) ? id : ''; } catch { return ''; }
}
export function rememberSeen(id: string): void {
  // Ids run backwards in time: a smaller one is newer. Never move the mark back.
  try { const was = lastSeen(); if (POST_ID.test(id) && (!was || id < was)) localStorage.setItem(SEEN, id); } catch { /* private mode */ }
}

/**
 * Where the "new since you were here" lines go. `ids` are the feed's top-level
 * post ids in order ('' for anything that is not a post). `was` is last visit's
 * newest and `top` this visit's newest on arrival; posts that land later are not
 * counted. `replies` counts new ones tucked under new posts (above) and under
 * older ones (below), which the lines cannot sit around.
 */
export function sinceMarks(ids: string[], was: string, top: string, more: boolean, replies = { above: 0, below: 0 }): { start: number; end: number; label: string; endText: string } | null {
  if (!was || !top || top >= was) return null;
  const fresh = ids.map((id, i) => (isNewSince(id, was, top) ? i : -1)).filter((i) => i >= 0);
  const under = `${replies.below} new ${replies.below === 1 ? 'reply' : 'replies'}`;
  if (!fresh.length) return replies.below ? { start: 0, end: -1, label: `${under} under older posts since you were here`, endText: '' } : null;
  const seen = ids.findIndex((id) => id && id >= was);
  // The end is only marked once we know we reached it.
  const end = seen >= 0 ? seen : more ? -1 : ids.length;
  return {
    start: fresh[0], end,
    label: `${fresh.length + replies.above + replies.below}${end < 0 ? '+' : ''} new since you were here`,
    endText: replies.below ? `that’s every new post. ${under} under older posts.` : 'that’s everything.',
  };
}
/** Ids run backwards in time: newer than `was`, and already there on arrival. */
export const isNewSince = (id: string, was: string, top: string) => Boolean(id && was && top && id >= top && id < was);

/**
 * Puts each reply under its thread's first post, oldest first. A reply whose
 * first post is not in the list keeps its own place. One level, never deeper.
 */
export function groupThreads<T extends { key: string; root?: string; at: string }>(items: T[]): { item: T; replies: T[] }[] {
  const roots = new Map(items.filter((i) => !i.root).map((i) => [i.key, [] as T[]]));
  const top: T[] = [];
  for (const i of items) {
    const under = i.root ? roots.get(`bar:${i.root}`) : undefined;
    if (under) under.push(i); else top.push(i);
  }
  return top.map((item) => ({ item, replies: (roots.get(item.key) || []).sort((a, b) => a.at.localeCompare(b.at)) }));
}
