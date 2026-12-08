// Extract the official Noun art (0-99) from the Nouns Money 2027 note SVGs
// into small standalone files for the pass maker:
//   public/images/nouns-money/nordic-100/*.svg  ->  public/images/nouns-money/pass/noun-000.svg ... noun-099.svg
// The art body is copied byte for byte; only a standalone <svg> wrapper is added.
// Run: node scripts/build-nouns-pass-art.mjs
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const SRC = 'public/images/nouns-money/nordic-100';
const OUT = 'public/images/nouns-money/pass';
mkdirSync(OUT, { recursive: true });

const files = readdirSync(SRC).filter((f) => /^Nouns-Money-2027-Noun-\d{3}-NM27-\d{6}\.svg$/.test(f)).sort();
if (files.length !== 100) throw new Error(`expected 100 note SVGs, found ${files.length}`);

for (const f of files) {
  const id = Number(f.match(/Noun-(\d{3})/)[1]);
  const s = readFileSync(join(SRC, f), 'utf8');
  const m = s.match(/<svg x="[^"]*" y="[^"]*" width="[^"]*" height="[^"]*" viewBox="0 0 320 320"[^>]*aria-label="Official Noun (\d+)">([\s\S]*?)<\/svg>/);
  if (!m || Number(m[1]) !== id) throw new Error(`no Noun ${id} art in ${f}`);
  const out = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="320" viewBox="0 0 320 320" shape-rendering="crispEdges" aria-label="Official Noun ${id}">${m[2]}</svg>\n`;
  writeFileSync(join(OUT, `noun-${String(id).padStart(3, '0')}.svg`), out);
}
console.log(`wrote ${files.length} Noun art files to ${OUT}`);
