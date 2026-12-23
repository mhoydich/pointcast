// Draws public/street/street.svg, the eight buildings of "On the same street", from scripts/street/art.mjs.
// Run: node scripts/street/build.mjs        write the file
//      node scripts/street/build.mjs --check  fail if it is out of date
import { readFileSync, writeFileSync } from 'node:fs';
import { sprite } from './art.mjs';

const file = new URL('../../public/street/street.svg', import.meta.url);
if (process.argv.includes('--check')) {
  if (readFileSync(file, 'utf8') !== sprite()) { console.error('public/street/street.svg is out of date: run node scripts/street/build.mjs'); process.exit(1); }
  console.log('street.svg matches its drawing');
} else { writeFileSync(file, sprite()); console.log(`street.svg, ${sprite().length} bytes`); }
