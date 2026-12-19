// Browser helpers shared by /nouns-money/pass/ and /nouns-money/pass-it-on/:
// QR path for the back, one PNG (front above back) for sharing, and two-sided
// print sheets (Letter 3-up or 11x17 6-up, fronts with crop marks on page 1,
// identical backs on page 2, centred so either duplex flip lines up).
//
// Print needs, in the page: an empty <div id="np-pp"> and the print CSS that
// hides everything else while html has the class np-printing.
import QRCode from 'qrcode';
import { PASS_H, PASS_W } from '../lib/nouns-money-pass.mjs';

export async function qrFor(text: string) {
  const s = await QRCode.toString(text, { type: 'svg', margin: 0, errorCorrectionLevel: 'M' });
  return { size: Number(s.match(/viewBox="0 0 (\d+)/)![1]), path: s.match(/<path stroke="[^"]*" d="([^"]+)"/)![1] };
}

const load = (src: string) => new Promise<HTMLImageElement>((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });

export async function passPng(frontSvg: string, backSvg: string): Promise<Blob> {
  const gap = 40, pad = 40;
  const c = document.createElement('canvas');
  c.width = PASS_W + pad * 2; c.height = PASS_H * 2 + gap + pad * 2;
  const g = c.getContext('2d')!;
  g.fillStyle = '#f4f1ea'; g.fillRect(0, 0, c.width, c.height);
  const urls = [frontSvg, backSvg].map((s) => URL.createObjectURL(new Blob([s], { type: 'image/svg+xml' })));
  try {
    const [f, b] = await Promise.all(urls.map(load));
    g.drawImage(f, pad, pad, PASS_W, PASS_H);
    g.drawImage(b, pad, pad + PASS_H + gap, PASS_W, PASS_H);
  } finally { urls.forEach((u) => URL.revokeObjectURL(u)); }
  return new Promise((ok) => c.toBlob((b) => ok(b!), 'image/png'));
}

export function download(blob: Blob, name: string) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

const SHEETS = { letter: [215.9, 279.4, 1, 3], tabloid: [431.8, 279.4, 2, 3] } as const;
export type SheetKind = keyof typeof SHEETS;

export function printPass(kind: SheetKind, frontSvg: string, backSvg: string) {
  const [W, H, cols, rows] = SHEETS[kind];
  const bw = 150, bh = 75, gap = 8;
  const gw = cols * bw + (cols - 1) * gap, gh = rows * bh + (rows - 1) * gap;
  const x0 = (W - gw) / 2, y0 = (H - gh) / 2;
  const xs: number[] = [], ys: number[] = [];
  for (let c = 0; c < cols; c++) xs.push(x0 + c * (bw + gap), x0 + c * (bw + gap) + bw);
  for (let r = 0; r < rows; r++) ys.push(y0 + r * (bh + gap), y0 + r * (bh + gap) + bh);
  let marks = '';
  for (const x of xs) marks += `<line x1="${x}" y1="${y0 - 3}" x2="${x}" y2="${y0 - 9}"/><line x1="${x}" y1="${y0 + gh + 3}" x2="${x}" y2="${y0 + gh + 9}"/>`;
  for (const y of ys) marks += `<line x1="${x0 - 3}" y1="${y}" x2="${x0 - 9}" y2="${y}"/><line x1="${x0 + gw + 3}" y1="${y}" x2="${x0 + gw + 9}" y2="${y}"/>`;
  const cells = (inner: string) => Array.from({ length: cols * rows }, (_, k) => {
    const c = k % cols, r = Math.floor(k / cols);
    return `<div class="pp-cell" style="left:${x0 + c * (bw + gap)}mm;top:${y0 + r * (bh + gap)}mm">${inner}</div>`;
  }).join('');
  const sheet = (inner: string, withMarks: boolean) =>
    `<section class="pp-sheet" style="width:${W}mm;height:${H}mm">${cells(inner)}${withMarks ? `<svg class="pp-marks" viewBox="0 0 ${W} ${H}" style="width:${W}mm;height:${H}mm"><g stroke="#000" stroke-width="0.25">${marks}</g></svg>` : ''}</section>`;
  const pp = document.getElementById('np-pp')!;
  pp.innerHTML = `<style>@page{size:${kind === 'letter' ? 'letter portrait' : '17in 11in'};margin:0}</style>` + sheet(frontSvg, true) + sheet(backSvg, false);
  document.body.appendChild(pp);
  document.documentElement.classList.add('np-printing');
  addEventListener('afterprint', () => document.documentElement.classList.remove('np-printing'), { once: true });
  window.print();
}
