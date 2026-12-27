import { readFile, writeFile } from 'node:fs/promises';
import { Resvg, initWasm } from '@resvg/resvg-wasm';
await initWasm(await readFile('node_modules/@resvg/resvg-wasm/index_bg.wasm'));
export const png = (svg, width) => { const r = new Resvg(svg, { fitTo: { mode: 'width', value: width }, font: { loadSystemFonts: false } }); return Buffer.from(r.render().asPng()); };
export const save = async (name, svg, width) => writeFile(name, png(svg, width));
