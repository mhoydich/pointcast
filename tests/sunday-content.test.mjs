import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync, existsSync, cpSync, mkdtempSync, mkdirSync, rmSync } from 'node:fs';
import path from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { inflateSync } from 'node:zlib';
import { JSDOM } from 'jsdom';
import { artwork, palettes } from '../scripts/sunday-art.mjs';
import { SundayAudio } from '../public/sunday/engine.mjs';
import { SLUGS, CUP_STAGES, CLOCK_NOTES, ENGINE_VERSION, SCORE_SCHEMA, LIMITS, demoScore, serializeScore, validateScore } from '../public/sunday/protocol.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const publicRoot = path.join(root, 'public');
const sunday = path.join(publicRoot, 'sunday');
const origin = 'https://pointcast.xyz';
const read = file => readFileSync(file, 'utf8');
const json = file => JSON.parse(read(file));
const load = rel => json(path.join(sunday, rel));
const catalog = load('catalog.json');
const atlas = load('collections.json');
const studies = atlas.collections.flatMap(collection => collection.studies);
const flagshipIds = ['RS-01', 'RS-11', 'RS-21', 'RS-31'];
const catalogNames = [
  'Window Music', 'The Porcelain Choir', 'Puddle Piano', 'The Roof Orchestra', 'A Bowl of Rain',
  'The Sleeping Garden', 'Sunday Typewriter', 'Pocket Thunder', 'The Umbrella Tree', 'Letters From the Rain',
  'The Rain Seam', 'Chalk River', 'Window Wiper', 'The Ceramic Brush', 'Velvet Violin',
  'The Singing Curtain', 'Sunday Rake', 'Reed Field', 'The Ink Canal', 'Paper Accordion',
  'The Warm Cup', 'The Candle Organ', 'Sleeping Dog', 'The Seed', 'The Light Under the Door',
  'The Rain Stone', 'Pocket Lighthouse', 'A Little Volcano', 'The Lantern', 'The Listening Shell',
  'The Sunday Clock', 'The Rain Dial', 'Pocket Gramophone', 'The Flower Wheel', 'A Small Planet',
  'The Windmill', 'The Porcelain Carousel', 'The Radio of Tomorrow', 'Sunday Kaleidoscope', 'The Lighthouse Lens',
];
function walk(dir, prefix = '') {
  return readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name)).flatMap(entry => {
    const rel = prefix + entry.name;
    return entry.isDirectory() ? walk(path.join(dir, entry.name), rel + '/') : [rel];
  });
}
const htmlFiles = walk(sunday).filter(file => file.endsWith('.html'));
const documents = new Map(htmlFiles.map(file => {
  const url = origin + '/sunday/' + file.replace(/index\.html$/, '');
  return [file, new JSDOM(read(path.join(sunday, file)), { url }).window.document];
}));
function localFile(url) {
  const pathname = decodeURIComponent(url.pathname);
  assert.ok(pathname.startsWith('/sunday/') || pathname === '/sunday.json', `Unexpected exhibition dependency: ${pathname}`);
  const resolved = path.resolve(publicRoot, '.' + pathname + (pathname.endsWith('/') ? 'index.html' : ''));
  assert.ok(resolved.startsWith(publicRoot + path.sep), `Escaped public tree: ${pathname}`);
  return resolved;
}
function assertLocalTarget(raw, base, context) {
  const url = new URL(raw, base);
  if (url.origin !== origin || !['http:', 'https:'].includes(url.protocol)) return;
  // The only preserved PointCast navigation target outside this additive exhibition.
  if (url.pathname === '/tone-bloom/') return;
  const file = localFile(url);
  assert.ok(existsSync(file) && statSync(file).isFile(), `${context}: missing ${url.pathname}`);
  if (url.hash) {
    const target = url.pathname.endsWith('/') ? file : (file.endsWith('.html') ? file : null);
    if (target) {
      const dom = new JSDOM(read(target)).window.document;
      assert.ok(dom.getElementById(decodeURIComponent(url.hash.slice(1))), `${context}: missing fragment ${url.hash}`);
    }
  }
}
function assertPalette(svgText, expected, label) {
  const svg = new JSDOM(svgText, { contentType: 'image/svg+xml' }).window.document;
  assert.equal(svg.documentElement.localName, 'svg', label);
  assert.equal(svg.documentElement.getAttribute('viewBox'), '0 0 700 560', label);
  const authored = new Set();
  for (const node of svg.querySelectorAll('*')) {
    for (const attr of ['fill', 'stroke', 'color', 'stop-color', 'flood-color', 'lighting-color']) {
      const value = node.getAttribute(attr);
      if (!value || value === 'none') continue;
      if (/^url\(#[^)]+\)$/.test(value)) {
        assert.ok(svg.getElementById(value.slice(5, -1)), `${label}: missing paint definition ${value}`);
      } else {
        assert.match(value, /^#[0-9a-f]{6}$/i, `${label}: non-palette paint ${value}`);
        authored.add(value.toLowerCase());
      }
    }
    assert.equal(node.hasAttribute('style'), false, `${label}: uninspected inline style`);
    for (const attr of ['opacity', 'fill-opacity', 'stroke-opacity', 'filter']) {
      assert.equal(node.hasAttribute(attr), false, `${label}: extra shade/filter through ${attr}`);
    }
  }
  assert.equal(svg.querySelectorAll('linearGradient,radialGradient,filter,image,foreignObject,script,style').length, 0, label);
  assert.deepEqual([...authored].sort(), [...expected].sort(), label);
  assert.equal(authored.size, 3, label);
}

test('public catalog preserves all forty brief titles and IDs, with only four playable routes', () => {
  assert.deepEqual(catalog.instruments.map(item => item.id), catalogNames.map((_, i) => `RS-${String(i + 1).padStart(2, '0')}`));
  assert.deepEqual(catalog.instruments.map(item => item.title), catalogNames);
  assert.deepEqual(catalog.flagshipIds, flagshipIds);
  assert.equal(catalog.instrumentCount, catalog.instruments.length);
  assert.deepEqual(catalog.instruments.filter(item => item.playable).map(item => item.id), flagshipIds);
  const source = json(path.join(root, 'src/data/rainy-sunday/catalog.json'));
  assert.deepEqual(catalog.instruments, source.instruments, 'Published catalog drifted from its authored data');
  assert.equal(read(path.join(publicRoot, 'sunday.json')), read(path.join(sunday, 'catalog.json')), 'Discovery alias must be byte-identical');
  for (const item of catalog.instruments) {
    assert.equal(item.status, item.playable ? 'playable' : 'concept');
    if (item.playable) assertLocalTarget(item.path, origin, item.id);
    else { assert.equal(item.path, null); assert.equal(item.slug, null); }
  }
  const page = documents.get('catalog/index.html');
  const rows = [...page.querySelectorAll('.catalog-list > li')];
  assert.equal(rows.length, 40);
  assert.deepEqual(rows.map(row => row.querySelector('.tag').textContent), catalog.instruments.map(item => item.id));
  assert.equal(rows.filter(row => row.querySelector('h3 a')).length, 4, 'Concepts must not masquerade as playable links');
});

test('ten-collection atlas distinguishes forty developed studies and seventy-six ideas from the 400 target', () => {
  assert.equal(atlas.collections.length, 10);
  assert.equal(new Set(atlas.collections.map(item => item.id)).size, 10);
  assert.ok(atlas.collections.every(collection => collection.studies.length === 4));
  assert.equal(studies.length, 40);
  const workbenchRoutes = {
    'RB-04': '/sunday/workbench/#circuit',
    'IK-01': '/sunday/workbench/#espresso',
    'DO-02': '/sunday/workbench/#meridian',
  };
  assert.deepEqual(studies.filter(study => study.playable).map(study => study.id).sort(), [...flagshipIds, ...Object.keys(workbenchRoutes)].sort());
  for (const [id, route] of Object.entries(workbenchRoutes)) {
    assert.equal(studies.find(study => study.id === id)?.path, route);
    assertLocalTarget(route, origin, id);
    assert.ok(documents.get('studies/index.html').querySelector(`article.study h3 a[href="${route}"]`), id);
  }
  assert.ok(documents.get('index.html').querySelector('a[href="/sunday/workbench/"]'));
  assert.equal(studies.filter(study => study.status === 'specified' && !study.playable).length, 33);
  const allIds = new Set([...catalog.instruments, ...studies].map(item => item.id));
  assert.equal(allIds.size, 76);
  assert.equal(atlas.scope.distinctIdeasIncludingRainyConcepts, allIds.size);
  assert.equal(atlas.scope.longTermInstrumentTarget - allIds.size, atlas.scope.unspecifiedTargetCount);
  assert.equal(atlas.scope.longTermInstrumentTarget, 400);
  assert.equal(atlas.scope.fullExpansionCatalogComplete, false);
  assert.deepEqual(atlas, json(path.join(root, 'src/data/rainy-sunday/collections.json')));
  const page = documents.get('studies/index.html');
  assert.equal(page.querySelectorAll('.collection').length, 10);
  assert.equal(page.querySelectorAll('article.study').length, 40);
  assert.equal(page.querySelectorAll('article.study h3 a').length, 7);
  for (const study of studies) {
    assert.ok(study.accessibleEquivalent && study.researchQuestion && study.prototypeTest, study.id);
    assert.equal(study.palette.length, 3, study.id);
    assert.equal(new Set(study.palette).size, 3, study.id);
  }
});

test('all nine crawled pages have one main heading, semantic landmarks, matching canonical and JSON discovery', () => {
  assert.deepEqual(htmlFiles.sort(), ['catalog/index.html','clock/index.html','cup/index.html','index.html','research/index.html','seam/index.html','studies/index.html','window/index.html','workbench/index.html']);
  const canonicalURLs = [];
  for (const [file, doc] of documents) {
    assert.equal(doc.documentElement.lang, 'en', file);
    assert.equal(doc.querySelectorAll('h1').length, 1, file);
    assert.ok(doc.querySelector('h1').textContent.trim(), file);
    assert.equal(doc.querySelectorAll('main').length, 1, file);
    assert.ok(doc.querySelector('header') && doc.querySelector('footer') && doc.querySelector('nav[aria-label]'), file);
    assert.equal(doc.querySelectorAll('link[rel="canonical"]').length, 1, file);
    const canonical = doc.querySelector('link[rel="canonical"]').href;
    assert.equal(canonical, origin + '/sunday/' + file.replace(/index\.html$/, ''), file);
    canonicalURLs.push(canonical);
    const scripts = [...doc.querySelectorAll('script[type="application/ld+json"]')];
    assert.equal(scripts.length, 1, file);
    const graph = JSON.parse(scripts[0].textContent)['@graph'];
    assert.ok(Array.isArray(graph), file);
    assert.equal(graph[0]['@id'], canonical, file);
    assert.equal(graph[0].url, canonical, file);
    assert.equal(graph[0].inLanguage, 'en', file);
    assert.equal(graph.at(-1)['@type'], 'BreadcrumbList', file);
    const alternate = doc.querySelector('link[rel="alternate"][type="application/json"]');
    assert.ok(alternate, file);
    const discovery = json(localFile(new URL(alternate.href)));
    assert.ok(discovery.schema && discovery.version, file);
    if (SLUGS.some(slug => file === `${slug}/index.html`)) {
      assert.equal(discovery.canonical, canonical, file);
      assert.equal(graph[0]['@type'], 'WebApplication', file);
    }
    const ids = [...doc.querySelectorAll('[id]')].map(node => node.id);
    assert.equal(new Set(ids).size, ids.length, `${file}: duplicate DOM IDs`);
    for (const element of doc.querySelectorAll('[aria-labelledby],[aria-describedby]')) {
      for (const attr of ['aria-labelledby', 'aria-describedby']) {
        for (const id of (element.getAttribute(attr) || '').split(/\s+/).filter(Boolean)) assert.ok(doc.getElementById(id), `${file}: missing ${attr} target ${id}`);
      }
    }
  }
  assert.equal(new Set(canonicalURLs).size, htmlFiles.length);
  const sitemap = new JSDOM(read(path.join(sunday, 'sitemap.xml')), { contentType: 'text/xml' }).window.document;
  assert.deepEqual([...sitemap.querySelectorAll('loc')].map(node => node.textContent).sort(), canonicalURLs.sort());
});

test('the published local file graph resolves navigation, fragments, artwork, scripts, metadata and definitions', () => {
  for (const [file, doc] of documents) {
    const base = origin + '/sunday/' + file.replace(/index\.html$/, '');
    for (const node of doc.querySelectorAll('[href],[src],[poster]')) {
      for (const attr of ['href', 'src', 'poster']) {
        const value = node.getAttribute(attr);
        if (value) assertLocalTarget(value, base, `${file} ${node.localName}[${attr}]`);
      }
    }
    for (const node of doc.querySelectorAll('meta[property="og:image"],meta[name="twitter:image"]')) {
      assertLocalTarget(node.content, base, `${file} social image`);
    }
  }
  for (const slug of SLUGS) {
    const definition = load(`definitions/${slug}.json`);
    for (const [key, value] of Object.entries(definition.resources)) assertLocalTarget(value, origin, `${slug} resource ${key}`);
  }
  for (const [key, value] of Object.entries(catalog.discovery)) assertLocalTarget(value, origin, `catalog discovery ${key}`);
  const assets = load('asset-manifest.json');
  assert.equal(new Set(assets.files).size, assets.files.length, 'No duplicate precache paths');
  for (const value of assets.files) {
    assert.ok(value.startsWith('/sunday/'), `Cache scope leaked: ${value}`);
    assertLocalTarget(value, origin, 'Offline cache');
  }
  for (const [file] of documents) assert.ok(assets.files.includes('/sunday/' + file.replace(/index\.html$/, '')), `${file} missing from offline cache`);
});

test('four playable paintings use exactly their definition palettes and identical inline/standalone artwork', () => {
  for (const slug of SLUGS) {
    const definition = load(`definitions/${slug}.json`);
    const standalone = read(path.join(sunday, `art/${slug}.svg`));
    assertPalette(standalone, definition.palette, slug);
    assert.deepEqual(definition.palette, palettes[slug]);
    const inline = documents.get(`${slug}/index.html`).querySelector('.instrument-surface > svg');
    assert.ok(inline, slug);
    const normalizedStandalone = new JSDOM(standalone, { contentType: 'image/svg+xml' }).window.document.documentElement;
    // Parse both as SVG: HTML and XML serializers format self-closing tags differently.
    const normalizedInline = new JSDOM(inline.outerHTML, { contentType: 'image/svg+xml' }).window.document.documentElement;
    assert.equal(normalizedInline.isEqualNode(normalizedStandalone), true, `${slug}: playable art drifted from discovery asset`);
    assertPalette(inline.outerHTML, definition.palette, `${slug} inline`);
  }
});

test('every published SVG is well-formed XML, including all standalone images and the social poster', () => {
  const files = walk(sunday).filter(file => file.endsWith('.svg'));
  assert.equal(files.length, 15);
  for (const file of files) {
    let document;
    try { document = new JSDOM(read(path.join(sunday, file)), { contentType:'image/svg+xml' }).window.document; }
    catch (error) { assert.fail(`${file} is not valid standalone SVG XML: ${error.message}`); }
    assert.equal(document.documentElement.localName, 'svg', file);
    assert.equal(document.documentElement.namespaceURI, 'http://www.w3.org/2000/svg', file);
    assert.equal(document.querySelectorAll('parsererror').length, 0, file);
  }
});

// Decode only the 8-bit, non-interlaced PNG layouts produced by the poster renderer.
// This checks rendered content rather than accepting a screenshot of an SVG parser error.
function decodePosterPNG(buffer) {
  assert.ok(buffer.subarray(0, 8).equals(Buffer.from([137,80,78,71,13,10,26,10])), 'Poster is not a PNG');
  let offset = 8, width, height, channels, sawEnd = false;
  const chunks = [];
  while (offset < buffer.length) {
    const length = buffer.readUInt32BE(offset), type = buffer.toString('ascii', offset + 4, offset + 8);
    assert.ok(offset + length + 12 <= buffer.length, 'Truncated PNG chunk');
    const bytes = buffer.subarray(offset + 8, offset + 8 + length);
    if (type === 'IHDR') {
      width = bytes.readUInt32BE(0); height = bytes.readUInt32BE(4);
      assert.equal(bytes[8], 8, 'Poster PNG must have 8-bit channels');
      assert.ok([2,6].includes(bytes[9]), 'Poster must be RGB or RGBA');
      channels = bytes[9] === 6 ? 4 : 3;
      assert.equal(bytes[12], 0, 'Poster PNG must be non-interlaced');
    }
    if (type === 'IDAT') chunks.push(bytes);
    if (type === 'IEND') { sawEnd = true; break; }
    offset += length + 12;
  }
  assert.ok(sawEnd && chunks.length, 'Poster PNG lacks image data or an end marker');
  assert.equal(width, 1200); assert.equal(height, 630);
  const encoded = inflateSync(Buffer.concat(chunks)), stride = width * channels;
  assert.equal(encoded.length, height * (stride + 1));
  const pixels = Buffer.alloc(height * stride);
  const paeth = (a,b,c) => { const p=a+b-c, da=Math.abs(p-a), db=Math.abs(p-b), dc=Math.abs(p-c); return da<=db && da<=dc ? a : db<=dc ? b : c; };
  for (let y=0; y<height; y++) {
    const filter = encoded[y * (stride + 1)];
    assert.ok(filter <= 4, 'Unknown PNG row filter');
    for (let x=0; x<stride; x++) {
      const at=y*stride+x, a=x>=channels?pixels[at-channels]:0, b=y?pixels[at-stride]:0, c=y && x>=channels?pixels[at-stride-channels]:0;
      const predictor = [0,a,b,Math.floor((a+b)/2),paeth(a,b,c)][filter];
      pixels[at] = (encoded[y*(stride+1)+1+x] + predictor) & 255;
    }
  }
  return { width, height, channels, pixels };
}
test('the share poster contains all four rendered paintings, not an SVG error screenshot', () => {
  const png = decodePosterPNG(readFileSync(path.join(sunday, 'poster.png')));
  for (const [index, slug] of SLUGS.entries()) {
    const expected = palettes[slug].map(hex => [1,3,5].map(start => parseInt(hex.slice(start,start+2),16)));
    const counts = expected.map(() => 0);
    for (let y=280; y<474; y++) for (let x=50+index*285; x<295+index*285; x++) {
      const at=(y*png.width+x)*png.channels;
      for (let ink=0; ink<expected.length; ink++) if (expected[ink].every((value,c) => Math.abs(value-png.pixels[at+c]) <= 2)) counts[ink]++;
    }
    for (const [ink,count] of counts.entries()) assert.ok(count>100, `${slug}: poster region is missing authored ink ${palettes[slug][ink]} (${count} pixels)`);
  }
});

test('all ten directional plates resolve their study and match both manifest and study palettes', () => {
  const manifest = load('study-art/manifest.json');
  assert.equal(manifest.plates.length, 10);
  assert.equal(new Set(manifest.plates.map(plate => plate.collectionId)).size, 10);
  const page = documents.get('studies/index.html');
  for (const plate of manifest.plates) {
    const collection = atlas.collections.find(item => item.id === plate.collectionId);
    assert.ok(collection, plate.collectionId);
    const study = collection.studies.find(item => item.id === plate.studyId);
    assert.ok(study, plate.studyId);
    assert.deepEqual(plate.palette, study.palette, plate.file);
    const source = read(path.join(sunday, 'study-art', plate.file));
    assertPalette(source, plate.palette, plate.file);
    const svg = new JSDOM(source, { contentType: 'image/svg+xml' }).window.document;
    assert.equal(svg.querySelector('title').textContent, plate.title, plate.file);
    assert.ok(svg.querySelector('desc').textContent.includes('not a playable instrument'), plate.file);
    assert.equal(plate.status, 'specified-visual-direction');
    assert.equal(page.getElementById(collection.id).querySelector('img.collection-plate').getAttribute('src'), '/sunday/study-art/' + plate.file);
  }
});

test('instrument definitions, source catalog, study metadata and runtime share synthesis, versions, palettes and bounds', () => {
  const schema = load('instrument.schema.json');
  const diagnostics = new SundayAudio().diagnostics();
  const expectedSynthesis = { window:'additive-bell', seam:'damped-string-pluck', cup:'staged-sine-harmony', clock:'soft-mallet' };
  assert.equal(schema.$id, origin + '/sunday/instrument.schema.json');
  assert.deepEqual(schema.properties.slug.enum, SLUGS);
  assert.deepEqual(schema.properties.id.enum, flagshipIds);
  for (const slug of SLUGS) {
    const definition = load(`definitions/${slug}.json`);
    const concept = catalog.instruments.find(item => item.id === definition.id);
    const study = studies.find(item => item.id === definition.id);
    assert.deepEqual(Object.keys(definition).sort(), [...schema.required].sort(), `${slug}: schema field mismatch`);
    assert.equal(definition.schema, schema.properties.schema.const);
    assert.equal(definition.version, schema.properties.version.const);
    assert.equal(definition.engine, ENGINE_VERSION);
    assert.equal(definition.engine, diagnostics.version);
    assert.equal(definition.slug, slug);
    assert.equal(definition.title, concept.title);
    assert.equal(definition.title, study.title);
    assert.equal(definition.primaryGesture, concept.primaryGesture);
    assert.equal(definition.primaryGesture, study.primaryGesture);
    assert.deepEqual(definition.palette, concept.palette);
    assert.deepEqual(definition.palette, study.palette);
    assert.equal(definition.synthesis.method, expectedSynthesis[slug], `${slug}: definition versus audio contract`);
    assert.equal(definition.synthesis.method, concept.synthesis, `${slug}: catalog versus implemented synthesis`);
    assert.equal(definition.synthesis.method, study.synthesis.method, `${slug}: study versus implemented synthesis`);
    assert.equal(definition.limits.maxSourceVoices, diagnostics.maxVoices);
    assert.equal(definition.limits.masterGain, diagnostics.masterGain);
    assert.equal(definition.limits.maxHoldMs, LIMITS.maxHoldMs);
    for (const [key, value] of Object.entries(definition.limits)) assert.equal(value, schema.properties.limits.properties[key].const, `${slug}: ${key}`);
  }
  assert.deepEqual(load('definitions/cup.json').mapping.stages, CUP_STAGES);
  assert.deepEqual(load('scores/cup.v1.json').events.map(({ atMs, midi }) => ({ atMs, midi })), CUP_STAGES.map(({ atMs, midi }) => ({ atMs, midi })));
  assert.deepEqual(load('scores/clock.v1.json').events.map(({ midi }) => midi), CLOCK_NOTES);
  const clockStudy = studies.find(study => study.id === 'RS-31');
  assert.doesNotMatch(clockStudy.synthesis.musicalRule, /\brests\b/i, 'The implemented clock has twelve sounded markers, not authored silent rest positions');
});

test('downloaded scores are canonical runtime exports and publish the same schema and engine version', () => {
  const schema = load('score.schema.json');
  assert.equal(schema.$id, origin + '/sunday/score.schema.json');
  assert.equal(schema.properties.schema.const, SCORE_SCHEMA);
  assert.equal(schema.properties.engine.const, ENGINE_VERSION);
  for (const slug of SLUGS) {
    const raw = read(path.join(sunday, `scores/${slug}.v1.json`));
    const score = JSON.parse(raw);
    assert.equal(raw, serializeScore(demoScore(slug)), `${slug}: downloaded score differs from locally played score`);
    assert.deepEqual(validateScore(score), score);
    assert.equal(score.version, schema.properties.version.const);
    assert.equal(score.instrument, slug);
  }
});

function snapshot(dir) {
  return Object.fromEntries(walk(dir).filter(file => !file.endsWith('.png')).map(file => [file, createHash('sha256').update(readFileSync(path.join(dir, file))).digest('hex')]));
}
test('a clean generator rerun is byte-identical, including discovery, scores and cache revision', () => {
  // Never mutate the active checkout: generation happens in a tiny, disposable fixture.
  const fixture = mkdtempSync(path.join(tmpdir(), 'sunday-content-proof-'));
  try {
    for (const dir of ['public/sunday', 'src/data/rainy-sunday']) {
      mkdirSync(path.dirname(path.join(fixture, dir)), { recursive:true });
      cpSync(path.join(root, dir), path.join(fixture, dir), { recursive:true });
    }
    cpSync(path.join(root, 'public/sunday.json'), path.join(fixture, 'public/sunday.json'));
    mkdirSync(path.join(fixture, 'scripts'), { recursive:true });
    for (const file of ['build-rainy-sunday.mjs', 'sunday-art.mjs']) cpSync(path.join(root, 'scripts', file), path.join(fixture, 'scripts', file));
    const before = snapshot(path.join(fixture, 'public/sunday'));
    const discoveryBefore = read(path.join(fixture, 'public/sunday.json'));
    const run = () => execFileSync(process.execPath, ['scripts/build-rainy-sunday.mjs'], { cwd:fixture, encoding:'utf8', timeout:30000 });
    run();
    const after = snapshot(path.join(fixture, 'public/sunday'));
    const stale = Object.keys({ ...before, ...after }).filter(file => before[file] !== after[file]);
    assert.deepEqual(stale, [], `Generated files are stale or nondeterministic: ${stale.join(', ')}`);
    assert.equal(read(path.join(fixture, 'public/sunday.json')), discoveryBefore, 'Discovery alias changed during regeneration');
    run();
    assert.deepEqual(snapshot(path.join(fixture, 'public/sunday')), after, 'Second generation changed bytes or cache revision');
  } finally {
    rmSync(fixture, { recursive:true, force:true });
  }
});

test('artwork is stable across last-bit differences in native trigonometry', () => {
  const kinds = Object.keys(palettes);
  const expected = kinds.map(artwork);
  const { sin, cos } = Math;
  try {
    for (const delta of [-Number.EPSILON, Number.EPSILON]) {
      Math.sin = x => sin(x) + delta;
      Math.cos = x => cos(x) + delta;
      assert.deepEqual(kinds.map(artwork), expected);
    }
  } finally {
    Math.sin = sin;
    Math.cos = cos;
  }
});
