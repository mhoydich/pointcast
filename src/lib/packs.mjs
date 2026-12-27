/**
 * Packs: many small files in a few, so the site stays far below Cloudflare's limit of 20,000 files in one deployment.
 *
 * Nothing changes where files live or what their addresses are. scripts/pack-dist.mjs runs on the finished build, right
 * before the upload, and moves the sets below into /_pack. If it can't, the build goes up as it is and still works.
 *
 *   Pictures: a line in _redirects sends the old address to /api/pack/{set}/{version}/{file}/pic, and that function
 *             (functions/api/pack/[set]/[[path]].ts) hands the picture back.
 *   Data (`only: 'json'`): a small function beside the pages answers at the same address, with no redirect. Requests for
 *             .json already run a function, so this adds none.
 *
 * `shards` is how many files a set is cut into: about 250 KB each for small files, more for big ones. How to add a set:
 * docs/PACKS.md.
 */
export const PACKS = {
  'collected-gallery': { from: '/nouns-money/collected/gallery/', shards: 32 },
  'nouns-100-portraits': { from: '/nouns-money/nouns-100/portraits/', shards: 8 },
  'notes-almanac': { from: '/currency-builder/almanac/notes/', shards: 8 },
  'notes-barter': { from: '/currency-builder/barter/notes/', shards: 24 },
  'notes-commons': { from: '/currency-builder/commons/notes/', shards: 8 },
  'security-almanac': { from: '/currency-builder/security/almanac/', shards: 16 },
  'security-barter': { from: '/currency-builder/security/barter/', shards: 32 },
  'security-commons': { from: '/currency-builder/security/commons/', shards: 12 },
  'front-door-wide': { from: '/hi/pic/', shards: 14 },
  'front-door-small': { from: '/hi/s/', shards: 14 },
  'offduty-paintings': { from: '/offduty/pic/', shards: 14 },
  'swaps-stickers': { from: '/swaps/s/', shards: 5 },
  'knockknock-visitors': { from: '/knockknock/v/', shards: 2 },
  'painted-small': { from: '/painted/s/', shards: 1 },
  'art-v2-pictures': { from: '/images/art-v2/v2/', shards: 16 },
  'art-v2-originals': { from: '/images/art-v2/source/', shards: 14 },
  'pass-nouns': { from: '/images/nouns-money/pass/', shards: 2 },
  'mash-100-thumbs': { from: '/chain/posters/mash-100/thumb/', shards: 4 },
  'poster-thumbs': { from: '/chain/posters/thumb/', shards: 4 },
  'prayer-altars': { from: '/images/prayer-altars/', shards: 10 },
  'blocks-json': { from: '/b/', only: 'json', shards: 12 },
  'federation-json': { from: '/federation/at/', only: 'json', shards: 12 },
  'mood-json': { from: '/mood/', only: 'json', shards: 4 },
  'pairings-json': { from: '/pairings/', only: 'json', shards: 4 },
  'paddles-json': { from: '/paddles/', only: 'json', shards: 4 },
};

export const PICTURES = { webp: 'image/webp', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', avif: 'image/avif', svg: 'image/svg+xml' };
const TYPES = { ...PICTURES, json: 'application/json' };
const MAGIC = 'PCPACK1\n';

export const typeOf = (name) => TYPES[name.split('.').pop().toLowerCase()];
/** A plain relative file name of a kind we pack, such as a.webp or backgrounds/a.png. */
export function packable(name) {
  return /^[A-Za-z0-9_-][A-Za-z0-9_.-]*(?:\/[A-Za-z0-9_-][A-Za-z0-9_.-]*)*$/.test(name) && !name.includes('..') && typeOf(name) !== undefined;
}

/** Which shard holds a file: FNV-1a of its name, so no list has to be read first. */
export function shardOf(name, shards) {
  let hash = 0x811c9dc5;
  for (let i = 0; i < name.length; i += 1) hash = Math.imul(hash ^ name.charCodeAt(i), 0x01000193) >>> 0;
  return hash % shards;
}
export const shardPath = (set, shard) => `/_pack/${set}/${String(shard).padStart(2, '0')}.bin`;

/**
 * The address a packed picture is served from. The file is in the path, because Cloudflare fills in :splat only there: in
 * a query the live site sends the word ":splat" itself, although wrangler's local server fills it in. It ends in /pic,
 * because public/_routes.json keeps anything ending in .webp, .svg or .jpg away from Functions. The version changes when
 * the set does, so a browser can keep the picture for good.
 */
export const packUrl = (set, version, name) => `/api/pack/${set}/${version}/${name}/pic`;
export const redirectRule = (set, version) => `${PACKS[set].from}* ${packUrl(set, version, ':splat')} 302`;

/** The file in a pack address, or '' when the address isn't one of this set's. */
export function nameFrom(set, pathname) {
  const start = `/api/pack/${set}/`, end = '/pic';
  if (!pathname.startsWith(start) || !pathname.endsWith(end)) return '';
  const [, name = ''] = pathname.slice(start.length, -end.length).match(/^[0-9a-f]{10}\/(.+)$/) ?? [];
  try { return decodeURIComponent(name); } catch { return ''; }
}

/** One shard: a marker, the length of the list, the list ({ name: [offset, length, tag] }), then the files end to end. */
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

/** One file out of a shard, or null when it isn't there or the shard is damaged. */
export function readShard(buffer, name) {
  const text = new TextDecoder();
  if (buffer.length < MAGIC.length + 4 || text.decode(buffer.subarray(0, MAGIC.length)) !== MAGIC) return null;
  const size = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength).getUint32(MAGIC.length, true);
  const start = MAGIC.length + 4 + size;
  if (start > buffer.length) return null;
  let list;
  try { list = JSON.parse(text.decode(buffer.subarray(MAGIC.length + 4, start))); } catch { return null; }
  if (!Object.hasOwn(list, name)) return null;
  const [offset, length, tag] = list[name];
  const bytes = buffer.subarray(start + offset, start + offset + length);
  return bytes.length === length ? { bytes, tag, type: typeOf(name) } : null;
}
