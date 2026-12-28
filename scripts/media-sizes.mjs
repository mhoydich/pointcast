// Writes down the exact size of every film and sound in public/, so the middleware can send them in slices.
//
// An iPhone only plays a film it can take in slices. Pages answers every request with the whole file, and
// adds Content-Length only after a Function returns, so the size has to be known beforehand.
// `npm run build` runs this first. Nobody needs to run it by hand after adding a film.
import { readdirSync, statSync, writeFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const SIZES_FILE = fileURLToPath(new URL('../src/lib/server/media-sizes.json', import.meta.url));

export function mediaSizes(folder = fileURLToPath(new URL('../public', import.meta.url))) {
  return Object.fromEntries(readdirSync(folder, { recursive: true }).map((name) => name.replaceAll('\\', '/'))
    .filter((name) => /\.(mp4|mp3|m4a)$/.test(name)).sort()
    .map((name) => [`/${name}`, statSync(`${folder}/${name}`).size]));
}

export const written = (sizes) => `${JSON.stringify(sizes, null, 0).replaceAll(',"/', ',\n"/').replace('{', '{\n').replace(/}$/, '\n}')}\n`;

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const sizes = mediaSizes();
  writeFileSync(SIZES_FILE, written(sizes));
  console.log(`media-sizes: ${Object.keys(sizes).length} films and sounds`);
}
