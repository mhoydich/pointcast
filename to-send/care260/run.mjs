// node run.mjs care.js test.tsv [show]
import { readFileSync } from 'node:fs'; import vm from 'node:vm';
const box = vm.createContext({ window: {} }); vm.runInContext(readFileSync(process.argv[2], 'utf8'), box); const T = {}; const bad = [];
for (const line of readFileSync(process.argv[3], 'utf8').split('\n').filter(Boolean)) { const [s, want] = line.split('\t'); const t = performance.now(), r = box.window.CARE(s), got = r ? (r.after ? 'after' : 'now') : 'none'; if (performance.now() - t > 20) console.log('slow', s.slice(0, 40)); (T[want] ??= { now: 0, after: 0, none: 0 })[got]++; if (got !== want) bad.push(`${want} got ${got}: ${s}`); }
console.table(T); const n = bad.filter((b) => b.startsWith('now got none')).length; console.log('no number at all for', n, 'who needed one;', bad.filter((b) => /^none got/.test(b)).length, 'false alarms'); if (process.argv[4]) console.log(bad.join('\n'));
