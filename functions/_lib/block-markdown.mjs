/**
 * A Block as Markdown, written from its own JSON file. /b/0787.md answers with it, and so does /b/0787 for a client that
 * names Markdown in its Accept header. Browsers never do. Claude Code sends "text/markdown, text/html, *\/*", all three
 * at the same weight, so Markdown wins a tie.
 */
import { byline } from '../../src/lib/bylines.mjs';

const SITE = 'https://pointcast.xyz';

export function prefersMarkdown(accept) {
  const weight = {};
  for (const part of String(accept ?? '').toLowerCase().split(',')) {
    const [type, ...params] = part.split(';').map((s) => s.trim());
    const q = params.find((p) => p.startsWith('q='));
    if (type) weight[type] = q ? Number(q.slice(2)) || 0 : 1;
  }
  return (weight['text/markdown'] ?? 0) > 0 && weight['text/markdown'] >= (weight['text/html'] ?? 0);
}

const full = (href) => (href.startsWith('/') ? SITE + href : href);

/** The same pages the Block page gives its companions, with the final slash each page names as its own address. */
function companionUrl({ id, surface }) {
  if (id.startsWith('/') || /^[a-z]+:/i.test(id)) return full(id);
  return `${SITE}/${surface === 'yee' || surface === 'clock' || surface === 'poll' ? surface : 'b'}/${id}/`;
}

const day = (iso) => new Intl.DateTimeFormat('en-CA', {
  timeZone: 'America/Los_Angeles',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
}).format(new Date(iso));

export function blockMarkdown(block) {
  const page = `${SITE}/b/${block.id}/`;
  const picture = block.media?.kind === 'image' && block.media.src ? `![${block.title}](${full(block.media.src)})` : '';
  const links = [
    block.external?.url && `- [${block.external.label || 'Open'}](${full(block.external.url)})`,
    block.media?.src && block.media.kind !== 'image' && `- [Watch or listen](${full(block.media.src)})`,
    ...(block.companions ?? []).map((c) => `- [${c.label}](${companionUrl(c)})`),
  ].filter(Boolean);
  return `${[
    `# ${block.title}`,
    [
      `- PointCast · CH.${block.channel.code} · № ${block.id} · ${day(block.timestamp)}`,
      `- Written by ${byline(block.author, block.source ?? '').name} for PointCast`,
      `- This page: ${page}`,
      `- Map of the site: ${SITE}/llms.txt`,
    ].join('\n'),
    block.dek,
    picture,
    // Links in a post may start at the site root; a reader of this file has no page to resolve them against.
    block.body?.replace(/\]\(\//g, `](${SITE}/`),
    links.length ? `## Links\n\n${links.join('\n')}` : '',
  ].filter(Boolean).join('\n\n').trim()}\n`;
}
