import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { GET } from '../src/pages/winter-light.json.ts';

test('Winter Light serves JSON with a matching, published schema path', async () => {
  const response = GET();
  assert.equal(response.status, 200);
  assert.match(response.headers.get('Content-Type'), /^application\/json/);
  const data = await response.json();
  const schemaUrl = new URL(data.$schema);
  assert.equal(schemaUrl.origin, 'https://pointcast.xyz');
  assert.equal(schemaUrl.pathname, '/schemas/winter-light-v1.json');
  const schema = JSON.parse(await readFile(new URL('../public' + schemaUrl.pathname, import.meta.url), 'utf8'));
  assert.equal(schema.$id, data.$schema);
  assert.equal(schema.properties.$schema.const, data.$schema);
  assert.deepEqual(Object.keys(data).sort(), [...schema.required].sort());
  assert.deepEqual(data.columns, schema.properties.columns.const);
  assert.ok(data.table.length > 0);
  for (const row of data.table) {
    assert.deepEqual(Object.keys(row).sort(), [...schema.$defs.daylightRow.required].sort());
  }
});
