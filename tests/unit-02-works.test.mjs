import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { recentNotes } from '../public/unit-02/build-log.mjs';

const snapshot = messages => ({ ok: true, log: { address: '#unit-02' }, messages });
const post = (id, extra = {}) => ({ id: 'm_' + id, body: 'Field note', ...extra });

test('the four newest visible notes retain their public Loom message IDs', () => {
  const messages = [
    post('old'), post('a'), post('b'), post('c'), post('d'),
    post('takedown', { hidden: true }), post('withdrawn', { withdrawnAt: '2026-11-27' }),
    post('not valid'), post('blank', { body: '  ' }),
  ];
  assert.deepEqual(recentNotes(snapshot(messages)).map(message => message.id), ['m_d','m_c','m_b','m_a']);
  assert.deepEqual(recentNotes(snapshot([post('late', { seq: 4 }), post('early', { seq: 3 })])).map(m => m.id), ['m_late', 'm_early']);
  assert.deepEqual(recentNotes(snapshot([])), []);
  assert.throws(() => recentNotes({ ok: true, log: { address: '#officenoun' }, messages }));
});

test('shipped model decompresses to a self-contained GLB and retains the named sections', () => {
  const bytes = gunzipSync(readFileSync(new URL('../public/unit-02/studio/station.glb.gz', import.meta.url)));
  assert.equal(bytes.toString('ascii', 0, 4), 'glTF');
  assert.equal(bytes.readUInt32LE(8), bytes.length);
  const scene = JSON.parse(bytes.toString('utf8', 20, 20 + bytes.readUInt32LE(12)));
  assert.equal(scene.asset.version, '2.0');
  assert.ok(scene.buffers.every(buffer => !buffer.uri));
  const roots = scene.scenes[scene.scene].nodes;
  function hasGeometry(index) {
    const node = scene.nodes[index];
    if (node.mesh !== undefined) {
      return scene.meshes[node.mesh].primitives.some(primitive =>
        scene.accessors[primitive.attributes.POSITION].count >= 3);
    }
    return (node.children ?? []).some(hasGeometry);
  }
  for (const name of [
    'Near shell', 'Far shell', 'Ends', 'Roof', 'Running gear',
    'Camp hull near', 'Camp hull far', 'Camp hull ends', 'Camp hull roof',
    'Camp dune ground', 'Camp dune roof', 'Camp field gear',
  ]) {
    const assembly = roots.find(index => scene.nodes[index].name === name);
    assert.notEqual(assembly, undefined, `Missing assembly: ${name}`);
    assert.ok(hasGeometry(assembly), `Empty assembly: ${name}`);
  }
});

test('the studio links its downloadable editable model archive', () => {
  const studio = new URL('../public/unit-02/studio/', import.meta.url);
  const html = readFileSync(new URL('index.html', studio), 'utf8');
  assert.match(html, /<a\b[^>]*href="\/unit-02\/studio\/model-source\.zip"/);
  const archive = readFileSync(new URL('model-source.zip', studio));
  assert.equal(archive.readUInt32LE(0), 0x04034b50);
  assert.ok(archive.includes(Buffer.from('Unit-02-Workshop.blend')));
});

test('company and studio assets resolve at both the directory and the slashless PointCast entry', () => {
  for (const route of ['unit-02', 'unit-02/studio']) {
    const html = readFileSync(new URL('../public/' + route + '/index.html', import.meta.url), 'utf8');
    const sources = Array.from(html.matchAll(/(?:src|href)="([^"]+)"/g), match => match[1]);
    for (const link of sources.filter(href => !href.startsWith('#'))) {
      const absolute = new URL(link, 'https://pointcast.xyz/' + route + '/').href;
      assert.equal(new URL(link, 'https://pointcast.xyz/' + route).href, absolute, link);
    }
  }
});
