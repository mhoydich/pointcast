// Temporary: compares a packed build with the same build before packing. Not for merging.
import fs from 'node:fs'; import path from 'node:path'; import { createHash } from 'node:crypto';
const [before, after, origin] = process.argv.slice(2), sha = (b) => createHash('sha256').update(b).digest('hex');
const walk = (d, p = '', o = []) => { for (const e of fs.readdirSync(path.join(d, p), { withFileTypes: true })) { const q = p + '/' + e.name; e.isDirectory() ? walk(d, q, o) : o.push(q); } return o; };
const A = walk(before), B = new Set(walk(after)); const gone = A.filter((f) => !B.has(f)), css = gone.filter((f) => f.endsWith('.css')), packed = gone.filter((f) => !f.endsWith('.css'));
console.log('before', A.length, 'after', B.size, 'styles moved', css.length, 'packed', packed.length);
let missing = 0, changed = 0, grew = 0;
for (const f of B) if (f.endsWith('.html')) { const t = fs.readFileSync(after + f, 'utf8'); for (const m of t.matchAll(/\/_astro\/([^"'\s)\\<>]+?\.css)/g)) if (!B.has('/_astro/' + decodeURIComponent(m[1]))) { missing += 1; if (missing < 6) console.log('missing', f, m[1]); } const o = fs.readFileSync(before + f, 'utf8'); if (o !== t) { changed += 1; grew += t.length - o.length; } }
console.log('pages changed', changed, 'grew by', grew, 'references to a stylesheet that is gone:', missing);
if (origin) { let i = 0; const bad = {}; let good = 0;
  await Promise.all(Array.from({ length: 16 }, async () => { while (i < packed.length) { const f = packed[i++]; let s; try { const r = await fetch(origin + f), b = Buffer.from(await r.arrayBuffer()); s = r.status !== 200 ? 'status ' + r.status : sha(b) === sha(fs.readFileSync(before + f)) ? 'ok' : 'different'; } catch (e) { s = 'failed ' + e.message; } if (s === 'ok') good += 1; else (bad[s] ||= []).push(f); } }));
  console.log('served right', good, 'of', packed.length, JSON.stringify(Object.fromEntries(Object.entries(bad).map(([k, v]) => [k, [v.length, v.slice(0, 3)]]))));
  for (const u of ['/b/0771/', '/mood/a-door-not-a-funnel/', '/pairings/a-door-not-a-funnel/', '/paddles/franklin-c45/', '/federation/at/', '/b/9999.json', '/mood/nope.json']) { const r = await fetch(origin + u); console.log(u, r.status, r.headers.get('content-type')); } }
fs.writeFileSync('moved.json', JSON.stringify({ css, pages: [...B].filter((f) => f.endsWith('.html') && fs.readFileSync(before + f, 'utf8') !== fs.readFileSync(after + f, 'utf8')) }));
