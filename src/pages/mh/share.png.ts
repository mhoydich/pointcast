import { Buffer } from 'node:buffer';
import sharp from 'sharp';
import { readFile } from 'node:fs/promises';

// Reuse the original wire drawing so the public Block and link previews match the station.
export const GET = async () => {
  const drawing = await readFile('public/sparrow-stations/mh.svg', 'utf8');
  const image = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <rect width="1200" height="630" fill="#f7f3e8"/>
    <path stroke="#123f43" stroke-width="3" d="M60 120H1140 M60 516H1140"/>
    <g fill="#123f43" font-family="Georgia,serif" font-weight="bold">
      <text x="60" y="90" font-style="italic" font-size="56" letter-spacing="-2">PointCast</text>
      <text x="44" y="394" font-size="227" letter-spacing="-18">MH</text>
    </g>
    ${drawing.replace('<svg ', '<svg x="485" y="145" width="655" height="338" ')}
    <g font-family="sans-serif" font-weight="bold" letter-spacing="3" font-size="23" fill="#ae391f">
      <text x="1140" y="89" text-anchor="end">PERSONAL BROADCAST</text>
      <text x="60" y="574">LEARN · BUILD · SHIP · BROADCAST</text>
      <text x="1140" y="574" text-anchor="end">POINTCAST.XYZ/MH</text>
    </g>
  </svg>`;
  const png = await sharp(Buffer.from(image)).png().toBuffer();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
