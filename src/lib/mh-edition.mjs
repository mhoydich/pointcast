// A bad packet should fail the build before a headline appears on any surface.
// Load the exact reader shipped to browsers. Public modules are served verbatim.
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const asset = path => pathToFileURL(resolve('public', path));
const { parsePacket, readStation, continuity, bookmark, SOURCES } =
  await import(/* @vite-ignore */ asset('sparrow-stations/protocol.js').href);
const { MH } = await import(/* @vite-ignore */ asset('sparrow-stations/pins.js').href);
const bytes = await readFile(asset('chain/yard/verifier/pointcast_chain.wasm'));
const raw = new TextDecoder('utf-8', { fatal: true }).decode(await readFile(asset('mh/station.json')));
const station = await readStation(parsePacket(raw), bytes);
continuity(MH, station);
export const info = { ...bookmark(station), state_root: station.state_root, scope: 'pointcast-home-local',
  shows: station.shows.length, pinned_post: station.posts.at(-1), public_references_checked: false };
export const shows = station.shows.map((show, i) => ({
  ...show, id: station.posts[i], number: i + 1, sourceInfo: SOURCES[show.source],
  timestamp: new Date(show.created).toISOString(), url: '/mh/#post-' + station.posts[i],
})).reverse();
export const origin = 'https://pointcast.xyz';
export const feed = {
  total: shows.length, window: 24, updated_at: shows[0].timestamp, origin, station: info,
  signed_file: origin + '/mh/station.json',
  blocks: shows.slice(0, 24).map(show => ({
    id: show.id, title: show.title, dek: show.note, channel: info.code,
    timestamp: show.timestamp, url: show.url, source_url: show.sourceInfo.url, slot: show.slot,
    type: show.source === 'bulletin' ? 'NOTE' : show.source === 'town' ? 'LINK' : 'WATCH',
  })),
};

const xml = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
export function atom() {
  return `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="en">
  <id>${origin}/mh/</id>
  <title>PointCast MH</title>
  <author><name>PointCast MH</name></author>
  <updated>${feed.updated_at}</updated>
  <link href="${origin}/mh/feed.xml" rel="self" type="application/atom+xml"/>
  <link href="${origin}/mh/" rel="alternate" type="text/html"/>
  <link href="${origin}/mh/station.json" rel="related" type="application/json"/>
${feed.blocks.map(block => `  <entry>
    <id>${origin}${block.url}</id>
    <title>${xml(block.title)}</title>
    <updated>${block.timestamp}</updated>
    <link href="${origin}${block.url}"/>
    <content type="text">${xml(block.dek || block.title)}</content>
  </entry>`).join('\n')}
</feed>\n`;
}
