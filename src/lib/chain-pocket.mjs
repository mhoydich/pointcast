// Build-time catalogue. Match the files shipped with the page to the recorded
// receipts offline. Checking the signatures on the devnet remains a separate step.
import { createHash } from 'node:crypto';
import { readFileSync, realpathSync, statSync } from 'node:fs';
import { join, sep } from 'node:path';
import { DEVNET } from '../data/chain-home.ts';

const base = '/chain/posters/';
const digest = bytes => createHash('sha256').update(bytes).digest('hex');
const hash = value => typeof value === 'string' && /^[a-f0-9]{64}$/.test(value);
const label = value => typeof value === 'string' && value.trim().length > 0;
const validId = value => typeof value === 'string' && /^[a-zA-Z0-9_-]{1,100}$/.test(value);

// A sunset belongs to the pass, even if a new edition goes to the front.
const palettes = new Map([
  ['sunny-side', 0], ['fine-print', 1], ['big-type', 2], ['painted-notes', 3],
  ['small-ads', 4], ['original', 5], ['pocket-prayers', 6],
]);

function check(ok, reason) {
  if (!ok) throw new Error('Chain pocket: ' + reason);
}

export function pocketEditions(directory = 'public/chain/posters') {
  const root = realpathSync(directory);
  function file(path) {
    const local = realpathSync(join(root, path));
    check(local.startsWith(root + sep) && statSync(local).isFile(), 'Invalid file ' + path);
    return local;
  }
  function jsonBytes(path) {
    check(typeof path === 'string' && /^(?:[a-zA-Z0-9_-]+\/)*[a-zA-Z0-9_-]+\.json$/.test(path),
      'Unsafe JSON path');
    return readFileSync(file(path));
  }

  const index = JSON.parse(jsonBytes('editions.json'));
  check(index.schema === 'pointcast.poster-editions/v1' && Array.isArray(index.editions) &&
    index.editions.length, 'Invalid poster index');
  const editions = new Set();
  const posters = new Set();

  return index.editions.map(({ id, title, manifest, receipt, count, block, sha256 }) => {
    check(validId(id) && !editions.has(id) && label(title), 'Invalid or duplicate edition ' + id);
    editions.add(id);
    const raw = jsonBytes(manifest);
    check(digest(raw) === sha256, 'Manifest digest mismatch for ' + id);
    const collection = JSON.parse(raw);
    check(collection.schema === 'pointcast.art-collection/v1' && Array.isArray(collection.items) &&
      count > 0 && collection.items.length === count, 'Invalid collection ' + id);

    const { format, devnet, stamp, file: recorded } = JSON.parse(jsonBytes(receipt));
    check(format === 'pointcast-notary-receipt/v1' && devnet?.chain_id === DEVNET.chainId &&
      devnet.genesis === DEVNET.genesis && devnet.api === DEVNET.url &&
      recorded?.sha256 === sha256 && recorded.bytes === raw.length &&
      Number.isSafeInteger(block) && block > 0 && stamp?.height === block &&
      hash(stamp.tx) && hash(stamp.block_hash) && hash(stamp.body_hash), 'Receipt mismatch for ' + id);

    // Some editions share the gallery root. Others keep art and thumbs next to
    // their own manifest. Use the filename from the manifest, never the URL field.
    const prefix = manifest.slice(0, manifest.lastIndexOf('/') + 1);
    const items = collection.items.map(item => {
      check(validId(item.id) && !posters.has(item.id) && label(item.title) &&
        item.path === 'art/' + item.id + '.png', 'Invalid or duplicate print in ' + id);
      posters.add(item.id);
      const art = prefix + item.path;
      const thumb = prefix + 'thumb/' + item.id + '.webp';
      const png = readFileSync(file(art));
      check(png.length > 0 && png.length === item.bytes && digest(png) === item.sha256,
        'Artwork mismatch for ' + art);
      check(statSync(file(thumb)).size > 0, 'Empty preview ' + thumb);
      const detail = item.alt || item.description;
      const alt = label(detail) ? detail : item.title + ' — ' + title;
      return { id: item.id, title: item.title, alt, thumb: base + thumb, art: base + art, sha256: item.sha256 };
    });
    return {
      id, title, block, sha256, palette: palettes.get(id) ?? parseInt(sha256.slice(0, 8), 16) % 7,
      tx: stamp.tx, manifest: base + manifest, receipt: base + receipt,
      href: base + '?edition=' + id + '#proof', items,
    };
  });
}
