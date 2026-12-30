import type { CollectionEntry } from 'astro:content';
import { CHANNELS } from './channels';

export type SearchIndexRow = {
  kind: 'BLOCK' | 'POLL' | 'PRODUCT' | 'PROJECT';
  id: string;
  url: string;
  label: string;
  labelBg: string;
  labelFg: string;
  type: string;
  title: string;
  dek: string;
  timestamp: string;
  haystack: string;
};

/**
 * Builds the non-project search index rows (Blocks, Polls, Products) served from
 * /search-index.json so /search/ stays well under 1 MB of HTML.
 */
export function buildContentSearchRows({
  blocks,
  polls,
  products,
}: {
  blocks: CollectionEntry<'blocks'>[];
  polls: CollectionEntry<'polls'>[];
  products: CollectionEntry<'products'>[];
}): SearchIndexRow[] {
  const blockRows: SearchIndexRow[] = blocks.map((b) => {
    const ch = CHANNELS[b.data.channel];
    return {
      kind: 'BLOCK',
      id: b.data.id,
      url: `/b/${b.data.id}`,
      label: `CH.${ch.code}`,
      labelBg: ch.color50,
      labelFg: ch.color800,
      type: b.data.type,
      title: b.data.title,
      dek: b.data.dek ?? '',
      timestamp: b.data.timestamp.toISOString(),
      haystack: [
        b.data.id,
        b.data.title,
        b.data.dek ?? '',
        b.data.body ?? '',
        ch.code,
        ch.name,
        ch.slug,
        b.data.type,
        b.data.mood ?? '',
        b.data.author,
      ].join(' ').toLowerCase(),
    };
  });

  const pollRows: SearchIndexRow[] = polls.map((p) => {
    const zeitgeist = p.data.zeitgeist ? 'ZEITGEIST' : '';
    return {
      kind: 'POLL',
      id: p.data.slug,
      url: `/poll/${p.data.slug}`,
      label: 'POLL',
      labelBg: '#f5f0ff',
      labelFg: '#5F3DC4',
      type: (p.data.purpose || 'coordination').toUpperCase(),
      title: p.data.question,
      dek: p.data.dek ?? '',
      timestamp: p.data.openedAt.toISOString(),
      haystack: [
        p.data.slug,
        p.data.question,
        p.data.dek ?? '',
        p.data.purpose,
        zeitgeist,
        p.data.options.map((o) => `${o.label} ${o.hint ?? ''}`).join(' '),
      ].join(' ').toLowerCase(),
    };
  });

  const productRows: SearchIndexRow[] = products.map((pr) => ({
    kind: 'PRODUCT',
    id: pr.data.slug,
    url: `/products/${pr.data.slug}`,
    label: 'PROD',
    labelBg: '#e6f5ee',
    labelFg: '#0F6E56',
    type: (pr.data.category || 'product').toUpperCase(),
    title: pr.data.name,
    dek: pr.data.dek ?? pr.data.description.slice(0, 140),
    timestamp: pr.data.addedAt.toISOString(),
    haystack: [
      pr.data.slug,
      pr.data.name,
      pr.data.description,
      pr.data.dek ?? '',
      pr.data.category ?? '',
      pr.data.brand,
      (pr.data.effects ?? []).join(' '),
      (pr.data.ingredients ?? []).join(' '),
    ].join(' ').toLowerCase(),
  }));

  return [...blockRows, ...pollRows, ...productRows];
}
