// Tiny wrapper so render.mjs can load qrcode-generator (MIT) vendored at public/tapes/vendor/qrcode.js.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const src = readFileSync(fileURLToPath(new URL('../../public/tapes/vendor/qrcode.js', import.meta.url)), 'utf8');
const m = { exports: {} };
new Function('module', 'exports', 'define', src)(m, m.exports, undefined);
export default m.exports.qrcode || m.exports || globalThis.qrcode;
