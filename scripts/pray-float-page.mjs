// node scripts/pray-float-page.mjs  writes public/pray/float/index.html from its words.js, in the same frame as the seven shrines.
import { writeFileSync } from 'node:fs'; import { resolve } from 'node:path'; import { pathToFileURL } from 'node:url';
import { page } from './pray-seven-pages.mjs';
const dir = resolve(import.meta.dirname, '../public/pray/float'), URL_ = 'https://pointcast.xyz/pray/float/';
// The bar at the top changes from pale to dark when the sky gets light. The words at the bottom don't, because the sea is always darker than they are.
const style = ':root{--top:#f4eee2;--high:8,12,16}.bar{color:var(--top);transition:color .35s;text-shadow:0 0 14px rgba(var(--high),.55),0 0 34px rgba(var(--high),.4)}.over{background:linear-gradient(to bottom,rgba(var(--high),.18),rgba(var(--high),.09) 44%,rgba(var(--high),0))}';
// Somebody opening a gift shouldn't read about sand first, however slow the phone.
export const float = (words, after = `<script>if (/^#breath=(\\d\\.\\d-)?\\d{1,4}-\\d{8}(?:-f[0-9a-f]{4})?$/.test(location.hash)) document.getElementById('line').textContent = ${JSON.stringify(words.lines.from)}; else if (location.hash === '#fire') document.getElementById('line').textContent = ${JSON.stringify(words.lines.tend)}</script>`) => page('float', words, { url: URL_, card: URL_ + 'media/share.jpg', series: 'Pray', back: 'Back to Pray', kind: 'room', frame: '../seven/', look: ['#f4eee2', '10,9,9'], alt: words.card, style, dir, after });
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) { writeFileSync(dir + '/index.html', float((await import(pathToFileURL(dir + '/words.js'))).default)); console.log('built float'); }
