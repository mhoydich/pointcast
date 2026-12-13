import test from 'node:test';
import assert from 'node:assert/strict';
import { isRainySundayPath, rainySundayDirectoryRedirect } from '../src/lib/rainy-sunday-boundary.mjs';

test('Rainy Sunday matches only its exact manifest and exhibition namespace', () => {
  for (const path of ['/sunday', '/sunday/', '/sunday.json', '/sunday/window/', '/sunday/app.mjs', '/sunday/catalog.json']) {
    assert.equal(isRainySundayPath(path), true, path);
  }
  for (const path of ['/', '/sunday-other', '/sundayish/', '/sunday.json/extra', '/sunday.json.bak', '/b/sunday/', '/tone-bloom/', '', null, undefined]) {
    assert.equal(isRainySundayPath(path), false, String(path));
  }
});

test('only authored Sunday directories redirect, preserving query parameters', () => {
  for (const path of ['sunday', 'sunday/window', 'sunday/seam', 'sunday/cup', 'sunday/clock', 'sunday/research', 'sunday/catalog', 'sunday/studies', 'sunday/workbench']) {
    const result = rainySundayDirectoryRedirect('https://pointcast.xyz/' + path + '?score=one%20two');
    assert.equal(result.status, 308);
    assert.equal(result.headers.get('location'), 'https://pointcast.xyz/' + path + '/?score=one%20two');
  }
  for (const path of ['/sunday/', '/sunday/window/', '/sunday.json', '/sunday/score.json', '/sunday/sw.js', '/sunday/missing', '/sunday-other']) {
    assert.equal(rainySundayDirectoryRedirect('https://pointcast.xyz' + path), null, path);
  }
});
