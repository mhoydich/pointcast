import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const directory = new URL('../public/sketches/shareables/stamp/', import.meta.url);
const pageUrl = 'https://pointcast.xyz/sketches/shareables/stamp/';
const previewUrl = new URL('preview.png', pageUrl).href;
const html = readFileSync(new URL('index.html', directory), 'utf8');
const png = readFileSync(new URL('preview.png', directory));

function tags(markup, tag) {
  const pattern = new RegExp(`<${tag}(?=\\s|/?>)(?:[^"'<>]|"[^"]*"|'[^']*')*>`, 'gi');
  return [...markup.matchAll(pattern)].map(([startTag]) => {
    const attributes = new Map();
    for (const [, name, double, single, bare] of startTag.slice(tag.length + 1).matchAll(
      /([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g,
    )) {
      attributes.set(name.toLowerCase(), double ?? single ?? bare ?? '');
    }
    return attributes;
  });
}

const uncommented = html.replace(/<!--[\s\S]*?-->/g, '');
const markup = uncommented.replace(/<script\b[^>]*>[\s\S]*?<\/script\s*>/gi, '');
const pointsToPreview = (url) => !!url && new URL(url, pageUrl).href === previewUrl;

test('the stamp preview is a 1200 × 630 PNG within the shareable byte budget', () => {
  assert.deepEqual(png.subarray(0, 8), Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  assert.equal(png.toString('ascii', 12, 16), 'IHDR');
  assert.equal(png.readUInt32BE(8), 13);
  assert.equal(png.readUInt32BE(16), 1200);
  assert.equal(png.readUInt32BE(20), 630);
  const bytes = Buffer.byteLength(html) + png.length;
  assert.ok(bytes <= 60_000, `HTML and preview total ${bytes} bytes`);
});

test('the native stamp preview and download work without script markup', () => {
  assert.ok(tags(markup, 'img').some((image) => pointsToPreview(image.get('src'))), 'missing native preview image');
  assert.ok(tags(markup, 'a').some((link) => link.has('download') && pointsToPreview(link.get('href'))),
    'missing native PNG download');
});

test('the stamp names its Open Graph preview and dimensions', () => {
  const meta = new Map(tags(markup, 'meta').map((tag) => [tag.get('property'), tag.get('content')]));
  assert.equal(meta.get('og:image'), previewUrl);
  assert.equal(meta.get('og:image:width'), '1200');
  assert.equal(meta.get('og:image:height'), '630');
});

test('the shareable contains an open license header and has no external scripts', () => {
  const head = html.split(/<body\b/i, 1)[0];
  const headerComments = [...head.matchAll(/<!--[\s\S]*?-->/g)].map(([comment]) => comment).join('\n');
  assert.match(headerComments, /\bCC0-1\.0\b/i);
  assert.ok(tags(uncommented, 'script').every((script) => !script.has('src')));
});
