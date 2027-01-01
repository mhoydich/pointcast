import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const renderer = readFileSync(new URL('./tb02-lighting.js', import.meta.url), 'utf8').trimEnd();
const currentRoom = '    function currentRoom() { return ROOMS[state.roomIdx]; }';
const ambient = '        gl.drawArrays(gl.TRIANGLES, 0, 6);';
const draw = '        render3DWorld(room, dt, t, energy, audio.bands);';
const officeDrawing = '        // Floating 3D Cedar Desk Plane';
const moneyRoom = "      } else if (room.id === 'nouns-money') {";
const moneyDrawing = '        // 3D Rotating Holographic Foil Banknote Monolith';
const nextRoom = "      } else if (room.id === 'subway') {";

function fallback(body, nod) {
  const indent = body.split('\n').map(line => line ? '  ' + line : line).join('\n');
  return `        if (!renderLitDeskOrNote(room, t, energy, ${nod})) {\n${indent}        }\n        if (state.reducedMotion) return;\n`;
}

export function applyLighting(html) {
  if (html.includes(renderer) && html.includes('if (!renderLitDeskOrNote(room, t, energy, state.officeNod))') &&
      html.includes('if (!renderLitDeskOrNote(room, t, energy, 0))')) return html;
  if (html.includes('renderLitDeskOrNote(')) throw new Error('A different TB-02 renderer is already present');

  const anchors = [ambient, currentRoom, officeDrawing, moneyRoom, moneyDrawing, nextRoom, draw].map(anchor => {
    const pos = html.indexOf(anchor);
    if (pos === -1 || html.lastIndexOf(anchor) !== pos) throw new Error('Missing or duplicate V2 anchor: ' + anchor.trim());
    return pos;
  });
  if (anchors.some((pos, i) => i > 0 && pos <= anchors[i - 1])) throw new Error('Unexpected V2 room order');
  const [pass, helper, office, money, note, subway, frame] = anchors;
  const calmAtmosphere = `        if (deskNoteIsStill()) {
          const room = currentRoom();
          gl.uniform1f(this.u.uTime, 0);
          gl.uniform1f(this.u.uEnergy, 0);
          gl.uniform3f(this.u.uBands, 0, 0, 0);
          gl.uniform2f(this.u.uCam, 0, 0);
          gl.uniform1f(this.u.uPulse, 0);
          gl.uniform3fv(this.u.uColA, room.cA);
          gl.uniform3fv(this.u.uColB, room.cB);
          gl.uniform3fv(this.u.uColC, room.cC);
        }
`;
  const calmSculpture = `        const stillDeskNote = deskNoteIsStill();
        if (stillDeskNote) {
          state.camX = state.camY = state.officeNod = 0;
        }
        render3DWorld(room, dt, t, stillDeskNote ? 0 : energy, audio.bands);`;
  return html.slice(0, pass) + calmAtmosphere + html.slice(pass, helper) +
    renderer + '\n\n' + html.slice(helper, office) + fallback(html.slice(office, money), 'state.officeNod') +
    html.slice(money, note) + fallback(html.slice(note, subway), '0') +
    html.slice(subway, frame) + calmSculpture + html.slice(frame + draw.length);
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  const [source, destination] = process.argv.slice(2);
  if (!source || !destination || process.argv.length !== 4) throw new Error('Usage: node apply-tb02.mjs input.html new-output.html');
  const patched = applyLighting(readFileSync(source, 'utf8'));
  writeFileSync(destination, patched, { flag: 'wx' });
}
