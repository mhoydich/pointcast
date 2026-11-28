import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { Script } from 'node:vm';
import { applyLighting } from '../docs/loom/tone-bloom/apply-tb02.mjs';

const currentRoom = '    function currentRoom() { return ROOMS[state.roomIdx]; }';
const money = "      } else if (room.id === 'nouns-money') {";
const subway = "      } else if (room.id === 'subway') {";
const fixture = `<script>
    class SpatialWebGL {
      render(params) {
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }
    }
${currentRoom}
    function render3DWorld(room, dt, t, energy, bands) {
      if (room.id === 'bowls') { coverSculpture();
      } else if (room.id === 'office-noun') {
        // Floating 3D Cedar Desk Plane
        originalDesk();
${money}
        // 3D Rotating Holographic Foil Banknote Monolith
        originalNote();
${subway}
        otherRoom();
      }
    }
    function frame() {
        render3DWorld(room, dt, t, energy, audio.bands);
    }
</script>`;

test('TB-02 applies once, keeps the other sculpture and retains both canvas fallbacks', () => {
  const patched = applyLighting(fixture);
  assert.equal(applyLighting(patched), patched);
  assert.doesNotThrow(() => new Script(patched.match(/<script>([\s\S]*)<\/script>/)[1]));
  assert.ok(patched.includes("if (room.id === 'bowls') { coverSculpture();"));
  assert.ok(patched.includes('originalDesk()') && patched.includes('originalNote()'));
  assert.ok(patched.includes('if (!renderLitDeskOrNote(room, t, energy, state.officeNod))'));
  assert.ok(patched.includes(subway + '\n        otherRoom();'));
});

test('TB-02 rejects missing, repeated and reordered room anchors', () => {
  assert.throws(() => applyLighting(fixture.replace(money, '')), /anchor/);
  assert.throws(() => applyLighting(fixture + currentRoom), /anchor/);
  assert.throws(() => applyLighting(fixture.replace(money, '__SWAP__').replace(subway, money).replace('__SWAP__', subway)), /order/);
  assert.throws(() => applyLighting(fixture + 'renderLitDeskOrNote('), /already present/);
});

test('the sculpture texture is the verified whole 32-pixel Noun 0 image', () => {
  const renderer = readFileSync(new URL('../docs/loom/tone-bloom/tb02-lighting.js', import.meta.url), 'utf8');
  const image = Buffer.from(renderer.match(/data:image\/png;base64,([A-Za-z0-9+/=]+)/)[1], 'base64');
  assert.equal(image.readUInt32BE(16), 32);
  assert.equal(image.readUInt32BE(20), 32);
  assert.equal(createHash('sha256').update(image).digest('hex'), 'b47219a6115da483e34a9fd0b064c4300ebb34e1e7dcf49403ea55a0bb7d18eb');
});
