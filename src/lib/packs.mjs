/**
 * Packs: many small pictures in a few files.
 *
 * Cloudflare Pages takes at most 20,000 files in one deployment, and a folder of 779 thumbnails is 779 of them. A pack
 * holds a whole folder in a handful of files. The pictures keep their addresses: public/_redirects sends the old address
 * to /api/pack/{set}/{file}/pic, and that function (functions/api/pack/[set]/[[path]].ts) takes the picture out and returns it.
 * Everything stays on pointcast.xyz.
 *
 * `from` is the folder's address on the site. The originals live at the same path under media/. `shards` is how many files
 * the pack is cut into; about 250 KB each keeps a single picture quick to fetch.
 *
 * To add one, see docs/PACKS.md.
 */
export const PACKS = {
  'collected-gallery': { from: '/nouns-money/collected/gallery/', shards: 32 },
  'nouns-100-portraits': { from: '/nouns-money/nouns-100/portraits/', shards: 8 },
};

export const TYPES = { webp: 'image/webp', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', avif: 'image/avif', svg: 'image/svg+xml' };
const MAGIC = 'PCPACK1\n';

/** A plain relative file name of a kind we pack, such as a.webp or backgrounds/a.png. */
export function packable(name) {
  return /^[A-Za-z0-9_-][A-Za-z0-9_.-]*(?:\/[A-Za-z0-9_-][A-Za-z0-9_.-]*)*$/.test(name) && !name.includes('..') && typeOf(name) !== undefined;
}
export const typeOf = (name) => TYPES[name.split('.').pop().toLowerCase()];

/** Which shard holds a file: FNV-1a of its name, so no list has to be read first. */
export function shardOf(name, shards) {
  let hash = 0x811c9dc5;
  for (let i = 0; i < name.length; i += 1) hash = Math.imul(hash ^ name.charCodeAt(i), 0x01000193) >>> 0;
  return hash % shards;
}
export const shardPath = (set, shard) => `/_pack/${set}/${String(shard).padStart(2, '0')}.bin`;
export const packUrl = (set, name) => `/api/pack/${set}/${name}/pic`;
export const redirectRule = (set) => `${PACKS[set].from}* ${packUrl(set, ':splat')} 302`;

/** The file in a pack address, or '' when the address isn't one of this set's. */
export function nameFrom(set, pathname) {
  const start = `/api/pack/${set}/`, end = '/pic';
  if (!pathname.startsWith(start) || !pathname.endsWith(end) || pathname.length <= start.length + end.length) return '';
  try { return decodeURIComponent(pathname.slice(start.length, -end.length)); } catch { return ''; }
}

/** One shard: a marker, the length of the list, the list ({ name: [offset, length, tag] }), then the pictures end to end. */
export function writeShard(files) {
  const list = {};
  let offset = 0;
  for (const { name, bytes, tag } of files) { list[name] = [offset, bytes.length, tag]; offset += bytes.length; }
  const text = new TextEncoder();
  const magic = text.encode(MAGIC), head = text.encode(JSON.stringify(list));
  const out = new Uint8Array(magic.length + 4 + head.length + offset);
  out.set(magic, 0);
  new DataView(out.buffer).setUint32(magic.length, head.length, true);
  out.set(head, magic.length + 4);
  let at = magic.length + 4 + head.length;
  for (const { bytes } of files) { out.set(bytes, at); at += bytes.length; }
  return out;
}

/** The list inside a shard and where its pictures start, or null when this is not a shard. */
export function openShard(buffer) {
  const text = new TextDecoder();
  if (buffer.length < MAGIC.length + 4 || text.decode(buffer.subarray(0, MAGIC.length)) !== MAGIC) return null;
  const size = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength).getUint32(MAGIC.length, true);
  const start = MAGIC.length + 4 + size;
  if (start > buffer.length) return null;
  try { return { list: JSON.parse(text.decode(buffer.subarray(MAGIC.length + 4, start))), start }; } catch { return null; }
}

/** One picture out of a shard, or null. */
export function readShard(buffer, name) {
  const shard = openShard(buffer);
  if (!shard || !Object.hasOwn(shard.list, name)) return null;
  const [offset, length, tag] = shard.list[name];
  const bytes = buffer.subarray(shard.start + offset, shard.start + offset + length);
  return bytes.length === length ? { bytes, tag, type: typeOf(name) } : null;
}
