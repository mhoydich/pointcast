import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const portrait = readFileSync(new URL('./portrait.js', import.meta.url), 'utf8');
const gallery = '    const ROOMS = [';
const editions = {
  classic: {
    start: '// Daily Office Noun geometric desk companion',
    end: '// Five tactile desk instruments',
    drawing: [
      'const lift = state.reducedMotion ? 0 : Math.sin(state.officeNod * Math.PI) * 5;',
      'placeNounZero(ctx, W / 2, deskY - 2 - lift, Math.min(W * 0.28, H * 0.18, 160));',
    ],
    tagline: 'Noun 0 by Nouns DAO (CC0). Play five desk instruments by the pine window.',
  },
  spatial: {
    start: '// 3D Extruded Head Cube',
    end: '// 5 Hovering 3D Spatial Desk Nodes',
    drawing: [
      'const desk = project3D(0, 0.36, 0.25);',
      'const leftKey = project3D(-0.92, 0.36, 0.25);',
      'const rightKey = project3D(0.92, 0.36, 0.25);',
      'if (desk && leftKey && rightKey) {',
      '  // The five keys form one projected line. Clear its highest circle, its stroke and the portrait frame.',
      '  const clearance = 24 + 1 + 9 + 2;',
      '  const lift = state.reducedMotion ? 0 : Math.min(0, bob) * desk.s;',
      '  const bottom = Math.min(leftKey.y, rightKey.y) - clearance + lift;',
      '  placeNounZero(fx, desk.x, bottom, Math.min(W * 0.28, H * 0.18, 160));',
      '}',
    ],
    tagline: 'Noun 0 by Nouns DAO (CC0). Play the cedar desk and its five floating keys.',
  },
};

function position(text, marker) {
  const index = text.indexOf(marker);
  if (index < 0 || index !== text.lastIndexOf(marker)) throw new Error('Unexpected room source near ' + marker);
  return index;
}

export function installPortrait(html, edition) {
  const { start, end, drawing, tagline } = editions[edition];
  if (html.includes(portrait) && html.includes(drawing[0])) return html;
  const frameTail = edition === 'classic'
    ? '    }\n\n    function hexAlpha'
    : '      }\n    }\n\n    /* =========================================================================\n       8. UI WIRING';
  const tail = position(html, frameTail);
  html = html.slice(0, tail) + (edition === 'classic' ? '      ' : '        ') + 'paintNounZero();\n' + html.slice(tail);
  const galleryAt = position(html, gallery);
  const officeAt = position(html, "id: 'office-noun', num: '03'");
  const moneyAt = position(html, "id: 'nouns-money', num: '04'");
  const block = html.slice(officeAt, moneyAt);
  const glyph = 'glyph: `<img src="${nounZeroPortrait.toDataURL()}" alt="" width="64" height="64" style="image-rendering:pixelated">`';
  if (!/glyph: `<svg[^\n]+`/.test(block) || !/tagline: '[^\n]+'/.test(block)) throw new Error('Unexpected Office Noun card');
  const card = block.replace(/glyph: `<svg[^\n]+`/, glyph).replace(/tagline: '[^\n]+'/u, "tagline: '" + tagline + "'");

  // TB-02 wraps this canvas fallback in an extra conditional. Follow its existing indentation.
  const from = position(html, start);
  const to = position(html, end);
  if (!(galleryAt < officeAt && moneyAt < from && from < to)) throw new Error('Unexpected Office Noun drawing order');
  const firstLine = html.lastIndexOf('\n', from) + 1;
  const afterBlock = html.lastIndexOf('\n', to) + 1;
  const indent = html.slice(firstLine, from);
  return html.slice(0, galleryAt) + portrait + '\n' + html.slice(galleryAt, officeAt) +
    card + html.slice(moneyAt, firstLine) + drawing.map(line => indent + line).join('\n') + '\n' + html.slice(afterBlock);
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  const [source, output] = process.argv.slice(2);
  if (!source || !output || process.argv.length !== 4) throw new Error('Usage: node apply.mjs SOURCE_FIELD_DIR NEW_FIELD_DIR');
  if (existsSync(output)) throw new Error('Choose a new output directory');
  const classic = installPortrait(readFileSync(join(source, 'index.html'), 'utf8'), 'classic');
  const spatial = installPortrait(readFileSync(join(source, 'v2/index.html'), 'utf8'), 'spatial');
  mkdirSync(dirname(resolve(output)), { recursive: true });
  const stage = mkdtempSync(resolve(output) + '-');
  try {
    mkdirSync(join(stage, 'v2'));
    mkdirSync(join(stage, 'og'));
    writeFileSync(join(stage, 'index.html'), classic);
    writeFileSync(join(stage, 'v2/index.html'), spatial);
    copyFileSync(new URL('./office-noun.png', import.meta.url), join(stage, 'og/office-noun.png'));
    renameSync(stage, output);
  } finally {
    rmSync(stage, { recursive: true, force: true });
  }
}
