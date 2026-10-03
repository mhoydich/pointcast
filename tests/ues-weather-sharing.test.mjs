import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { JSDOM } from 'jsdom';
import {
  STORAGE_KEY, normalizeObservation, toCSV, encodeExport, restoreRecords, initWeatherSharing,
} from '../src/scripts/ues-weather-sharing.mjs';

const study = JSON.parse(readFileSync(new URL('../src/data/ues-weather-sharing.json', import.meta.url), 'utf8'));
const sample = (overrides = {}) => ({
  zone: 'coast', variable: 'temperature', value: '68', unit: 'degF',
  observedAt: '2026-10-03T09:00:00-07:00', intervalMinutes: '', exposure: 'open', note: 'Practice only',
  ...overrides,
});

test('practice notes preserve entered readings, convert compatible units and canonicalize explicit-offset time', () => {
  const temperature = normalizeObservation(sample());
  assert.equal(temperature.value, 68);
  assert.equal(temperature.unit, 'degF');
  assert.deepEqual(temperature.canonical, { value: 20, unit: 'Cel' });
  assert.equal(temperature.observedAt, '2026-10-03T16:00:00.000Z');
  assert.equal(temperature.originalObservedAt, '2026-10-03T09:00:00-07:00');
  assert.equal(temperature.intervalMinutes, null);
  assert.deepEqual(normalizeObservation(sample({variable:'rain',value:'1',unit:'in',intervalMinutes:'60'})).canonical, {value:25.4,unit:'mm'});
  assert.deepEqual(normalizeObservation(sample({variable:'wind',value:'10',unit:'mph'})).canonical, {value:4.4704,unit:'m_s'});
  assert.equal(normalizeObservation(sample({unit:'Cel',value:'-80'})).canonical.value, -80);
  assert.equal(normalizeObservation(sample({unit:'Cel',value:'60'})).canonical.value, 60);
  for (const record of [temperature, normalizeObservation(sample({variable:'wind',value:0,unit:'m_s'}))]) {
    assert.equal(record.mode, 'practice');
    assert.equal(record.source, 'unverified-local-note');
    assert.equal(record.quality, 'unreviewed');
  }
});

test('invalid numbers, units, calendar dates, ambiguous time and implausible demo values are rejected', () => {
  for (const value of ['', ' ', 'NaN', 'Infinity', '0x20', '12 degrees', Infinity, NaN, null, {}]) assert.throws(() => normalizeObservation(sample({value})));
  for (const observedAt of ['2026-10-03T09:00', '2026-02-30T09:00:00Z', '2026-13-01T00:00:00Z', '2026-10-03T24:00:00Z', '2026-10-03T09:00:00+24:00', '2026-10-03T09:60:00Z', '<script>']) assert.throws(() => normalizeObservation(sample({observedAt})));
  assert.equal(normalizeObservation(sample({observedAt:'2024-02-29T23:59:59.123Z'})).observedAt, '2024-02-29T23:59:59.123Z');
  for (const changes of [
    {zone:'exact-address'}, {variable:'__proto__'}, {unit:'mm'}, {exposure:'verified'},
    {unit:'Cel',value:60.01}, {unit:'Cel',value:-80.01},
    {variable:'rain',unit:'mm',value:-1,intervalMinutes:60},
    {variable:'rain',unit:'mm',value:1001,intervalMinutes:60},
    {variable:'wind',unit:'m_s',value:150.01}, {variable:'wind',unit:'mph',value:-1},
    {note:'a'.repeat(241)}, {note:{}},
  ]) assert.throws(() => normalizeObservation(sample(changes)));
});

test('rain requires a bounded measurement interval; unrelated variables carry no rain interval', () => {
  for (const intervalMinutes of ['', null, -1, 0, 0.5, 1441, 'not a time']) assert.throws(() => normalizeObservation(sample({variable:'rain',unit:'mm',value:2,intervalMinutes})));
  assert.equal(normalizeObservation(sample({variable:'rain',unit:'mm',value:0,intervalMinutes:1440})).intervalMinutes, 1440);
  assert.equal(normalizeObservation(sample({intervalMinutes:'malicious surplus'})).intervalMinutes, null);
});

test('restoration and export sanitize records, reject corruption and cap the notebook without trusting claimed provenance', () => {
  const hostile = JSON.parse(JSON.stringify(sample()));
  Object.assign(hostile, {mode:'live',source:'official-NWS',quality:'verified',coordinates:[-118,34],credential:'secret',canonical:{value:99,unit:'mph'}});
  Object.defineProperty(hostile,'__proto__',{value:{polluted:true},enumerable:true});
  hostile.auth={apiKey:'never-export-this'};
  hostile.sensor={verified:true,location:{latitude:34,longitude:-118}};
  const clean = restoreRecords(JSON.stringify([null, {zone:'unknown'}, hostile]))[0];
  assert.equal(clean.mode, 'practice');
  assert.equal(clean.source, 'unverified-local-note');
  assert.equal(clean.quality, 'unreviewed');
  assert.deepEqual(clean.canonical, {value:20,unit:'Cel'});
  for (const key of ['coordinates','credential','__proto__','receivedAt','auth','sensor']) assert.equal(Object.hasOwn(clean,key),false);
  assert.equal({}.polluted,undefined);
  for (const malformed of [sample({zone:{id:'coast'}}),sample({value:{value:68}}),sample({note:{html:'<script>'}})]) assert.deepEqual(restoreRecords([malformed]),[]);
  assert.deepEqual(restoreRecords('{broken'), []);
  assert.deepEqual(restoreRecords(JSON.stringify({schemaVersion:'other',records:[sample()]})), []);
  assert.deepEqual(restoreRecords(encodeExport([sample()])), [normalizeObservation(sample())]);
  assert.equal(restoreRecords(encodeExport([sample()]))[0].originalObservedAt,'2026-10-03T09:00:00-07:00');
  for (const originalObservedAt of ['<script>', '2026-10-03T09:00', '2026-10-03T16:01:00Z', {timestamp:'2026-10-03T16:00:00Z'}]) {
    const restored=restoreRecords([{...clean,originalObservedAt}])[0];
    assert.equal(restored.originalObservedAt,restored.observedAt);
  }
  assert.equal(restoreRecords([{...clean,originalObservedAt:'2026-10-03T18:00:00+02:00'}])[0].originalObservedAt,'2026-10-03T18:00:00+02:00');
  assert.equal(restoreRecords(Array.from({length:25},()=>sample())).length,20);
  const exported = JSON.parse(encodeExport([hostile, {variable:'rain'}]));
  assert.equal(exported.records.length,1);
  assert.equal(exported.mode,'practice');
  assert.equal(JSON.stringify(exported).includes('secret'),false);
  assert.equal(JSON.stringify(exported).includes('never-export-this'),false);
});

test('CSV preserves units and rain intervals while escaping quotes, newlines and spreadsheet formulas', () => {
  for (const note of ['=HYPERLINK("bad")',' +SUM(1,2)','-1+1','@SUM(1,2)','\t=1+1','\r=1+1']) {
    const csv=toCSV([sample({note})]);
    assert.ok(csv.includes('"\''),`formula defense for ${JSON.stringify(note)}`);
  }
  const csv=toCSV([sample({note:'Quoted "text",\nsecond line'}),sample({variable:'rain',value:1,unit:'in',intervalMinutes:60})]);
  assert.ok(csv.startsWith('mode,source,quality,zone,variable,value,unit,canonicalValue,canonicalUnit,observedAtUTC,originalObservedAt,intervalMinutes,exposure,note\r\n'));
  assert.ok(csv.includes('"2026-10-03T09:00:00-07:00"'));
  assert.ok(csv.includes('"Quoted ""text"",\nsecond line"'));
  assert.ok(csv.includes('1,"in",25.4,"mm"'));
  assert.ok(csv.includes(',60,"open"'));
  assert.equal(toCSV(Array.from({length:25},()=>sample())).split('\r\n').length,22);
});

function fixture({denied=false,corrupt=false,removeDenied=false,writeDenied=false}={}) {
  // The published study is loaded above; this tiny fixed network makes time calculations deterministic.
  const network = {
    ...study,
    sampleClock:'2026-10-03T17:00:00Z',
    zones:[{id:'coast',name:'Coast'},{id:'town',name:'Town'},{id:'inland',name:'Inland'},{id:'hills',name:'Hills'}],
    networkStations:[
      {id:'a',name:'Fictional coast station',zone:'coast',value:20,unit:'Cel',observedAt:'2026-10-03T16:00:00Z',receivedAt:'2026-10-03T16:15:00Z',reportIntervalMinutes:10,exposure:'sheltered',quality:'unreviewed',explanation:'Static teaching example.'},
      {id:'b',name:'Fictional town station',zone:'town',value:22,unit:'Cel',observedAt:'2026-10-03T16:30:00Z',receivedAt:'2026-10-03T16:32:00Z',reportIntervalMinutes:30,exposure:'roof',quality:'unreviewed',explanation:'A different exposure.'},
    ],
  };
  const dom=new JSDOM(`<div data-weather-sharing>
    <form data-notebook-form><fieldset data-notebook-fieldset disabled>
      <select name="zone"><option value="coast">Coast</option><option value="town">Town</option></select>
      <select name="variable"><option value="temperature">Temperature</option><option value="rain">Rain</option><option value="wind">Wind</option></select>
      <input name="value" value="68"><select name="unit"><option value="degF">°F</option><option value="mm">mm</option></select>
      <input name="observedAt" value="2026-10-03T09:00:00-07:00">
      <label data-rain-interval hidden><input name="intervalMinutes" value="60"></label>
      <select name="exposure"><option value="open">Open</option></select><textarea name="note"></textarea><button type="submit">Add</button>
    </fieldset></form><p data-notebook-status aria-live="polite"></p><p data-record-count></p><p data-empty>Empty</p><table><tbody data-records></tbody></table>
    <button type="button" data-export="json">JSON</button><button type="button" data-export="csv">CSV</button><button type="button" data-clear>Clear</button>
    <button type="button" data-station="a">Coast</button><button type="button" data-station="b">Town</button>
    ${['provenance','time','exposure','privacy'].map(lens=>`<button type="button" data-lens="${lens}">${lens}</button>`).join('')}
    <h3 data-station-name></h3><p data-station-reading></p><p data-station-detail></p><p data-network-status aria-live="polite"></p>
  </div>`,{url:'https://pointcast.xyz/ues/weather-sharing/'});
  const {window}=dom;
  if (denied) Object.defineProperty(window,'localStorage',{get(){throw new Error('Denied');}});
  else if (corrupt) window.localStorage.setItem(STORAGE_KEY,'{broken');
  if (removeDenied) window.Storage.prototype.removeItem=function(){throw new Error('Denied');};
  if (writeDenied) window.Storage.prototype.setItem=function(){throw new Error('Quota exceeded');};
  const root=window.document.querySelector('[data-weather-sharing]');
  const q=selector=>root.querySelector(selector);
  const cleanup=initWeatherSharing(root,network);
  const submit=()=>q('form').dispatchEvent(new window.Event('submit',{cancelable:true,bubbles:true}));
  return {dom,window,root,q,network,cleanup,submit};
}

test('DOM notebook prevents submission, validates rain controls and renders text safely without touching the network', () => {
  const f=fixture();
  f.window.fetch=()=>{throw new Error('No network request is allowed');};
  Object.defineProperty(f.window.navigator,'geolocation',{value:{getCurrentPosition(){throw new Error('No location access is allowed');}}});
  assert.equal(f.q('[data-rain-interval]').hidden,true);
  assert.equal(f.q('[data-notebook-fieldset]').disabled,false);
  assert.equal(f.q('[name=intervalMinutes]').disabled,true);
  f.q('[name=note]').value='<img src=x onerror=alert(1)>';
  assert.equal(f.submit(),false);
  assert.equal(f.q('[data-record-count]').textContent,'1 / 20');
  assert.equal(f.q('[data-records] tr td:nth-child(2)').textContent,'20 °C');
  assert.equal(f.q('[data-records] tr td:nth-child(3)').textContent,'2026-10-03T16:00:00.000Z');
  assert.equal(f.q('[data-records] img'),null);
  assert.equal(f.q('[data-empty]').hidden,true);
  assert.match(f.q('[data-notebook-status]').textContent,/unverified/);
  f.q('[name=variable]').value='rain';
  f.q('[name=variable]').dispatchEvent(new f.window.Event('change'));
  assert.equal(f.q('[data-rain-interval]').hidden,false);
  assert.equal(f.q('[name=intervalMinutes]').required,true);
  f.submit();
  assert.equal(f.q('[data-record-count]').textContent,'1 / 20','incompatible unit cannot add a rain note');
  f.q('[name=unit]').value='mm';
  f.submit();
  assert.equal(f.q('[data-record-count]').textContent,'2 / 20');
  assert.equal(f.q('[data-records] tr:nth-child(2) td:nth-child(2)').textContent,'68 mm / 60 min');
  f.cleanup();f.dom.window.close();
});

test('denied and corrupt browser storage leave a working in-memory notebook with honest clearing status', () => {
  for (const options of [{denied:true},{corrupt:true},{removeDenied:true}]) {
    const f=fixture(options);
    if (options.corrupt) assert.match(f.q('[data-notebook-status]').textContent,/unreadable/);
    f.submit();
    assert.equal(f.q('[data-records]').children.length,1);
    if (options.denied) assert.match(f.q('[data-notebook-status]').textContent,/memory/);
    f.q('[data-clear]').click();
    assert.equal(f.q('[data-record-count]').textContent,'0 / 20');
    assert.equal(f.q('[data-empty]').hidden,false);
    assert.equal(f.q('[data-export=json]').disabled,true);
    if (options.denied||options.removeDenied) assert.match(f.q('[data-notebook-status]').textContent,/could not be removed/);
    f.cleanup();f.dom.window.close();
  }
});

test('a storage write failure keeps the practice note visible and never claims it was saved', () => {
  const f=fixture({writeDenied:true});
  f.submit();
  assert.equal(f.q('[data-records]').children.length,1);
  assert.match(f.q('[data-notebook-status]').textContent,/storage is unavailable; notes stay in memory/);
  assert.equal(f.window.localStorage.getItem(STORAGE_KEY),null);
  f.q('[data-export=json]').click();
  assert.match(f.q('[data-notebook-status]').textContent,/notes are still visible/);
  f.cleanup();f.dom.window.close();
});

test('setup is idempotent, the cap applies to form submissions, and cleanup permits restoration without duplicate listeners', () => {
  const f=fixture();
  assert.equal(initWeatherSharing(f.root,f.network),f.cleanup);
  for (let i=0;i<21;i++) f.submit();
  assert.equal(f.q('[data-records]').children.length,20);
  assert.match(f.q('[data-notebook-status]').textContent,/full/);
  assert.equal(restoreRecords(f.window.localStorage.getItem(STORAGE_KEY)).length,20);
  f.cleanup();f.cleanup();
  assert.equal(f.q('[data-notebook-fieldset]').disabled,true);
  f.q('[data-clear]').click();
  assert.equal(f.q('[data-records]').children.length,20,'cleanup removes the clear listener');
  const secondCleanup=initWeatherSharing(f.root,f.network);
  assert.notEqual(secondCleanup,f.cleanup);
  assert.equal(f.q('[data-notebook-fieldset]').disabled,false);
  assert.match(f.q('[data-notebook-status]').textContent,/Restored 20/);
  f.q('[data-clear]').click();
  assert.equal(f.window.localStorage.getItem(STORAGE_KEY),null);
  f.submit();
  assert.equal(f.q('[data-records]').children.length,1,'remounted form has exactly one listener');
  secondCleanup();f.dom.window.close();
});

test('downloads gracefully handle missing URL APIs and create sanitized JSON/CSV blobs when available', async () => {
  const f=fixture();
  assert.equal(f.q('[data-export=json]').disabled,true);
  f.q('[data-export=json]').dispatchEvent(new f.window.Event('click'));
  assert.match(f.q('[data-notebook-status]').textContent,/before exporting/);
  f.submit();
  f.q('[data-export=json]').click();
  assert.match(f.q('[data-notebook-status]').textContent,/Downloads are unavailable/);
  const blobs=[];const downloads=[];const revoked=[];
  f.window.URL.createObjectURL=blob=>{blobs.push(blob);return `blob:practice-${blobs.length}`;};
  f.window.URL.revokeObjectURL=url=>revoked.push(url);
  f.window.HTMLAnchorElement.prototype.click=function(){downloads.push(this.download);};
  f.q('[data-export=json]').click();f.q('[data-export=csv]').click();
  assert.deepEqual(downloads,['ues-weather-sharing-practice.json','ues-weather-sharing-practice.csv']);
  assert.equal(blobs[0].type,'application/json');
  assert.equal(blobs[1].type,'text/csv;charset=utf-8');
  const readBlob=blob=>new Promise((resolve,reject)=>{const reader=new f.window.FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsText(blob);});
  const json=JSON.parse(await readBlob(blobs[0]));
  assert.equal(json.records[0].source,'unverified-local-note');
  assert.equal(json.records[0].observedAt,'2026-10-03T16:00:00.000Z');
  assert.equal(json.records[0].originalObservedAt,'2026-10-03T09:00:00-07:00');
  assert.match(await readBlob(blobs[1]),/unverified-local-note/);
  assert.equal(f.root.querySelector('a[download]'),null);
  f.cleanup();
  assert.deepEqual(revoked,['blob:practice-1','blob:practice-2']);
  f.dom.window.close();
});

test('native station/lens buttons switch fixed examples, explain timing and exposure, and keep privacy coarse', () => {
  const f=fixture();
  for (const button of f.root.querySelectorAll('[data-station],[data-lens]')) assert.equal(button.tagName,'BUTTON');
  assert.equal(f.q('[data-station=a]').getAttribute('aria-pressed'),'true');
  assert.match(f.q('[data-station-detail]').textContent,/Fictional station; unverified/);
  const lens=f.q('[data-lens=time]');
  lens.focus();
  // Native button keyboard activation produces click; a custom key handler must not duplicate it.
  lens.dispatchEvent(new f.window.KeyboardEvent('keydown',{key:'Enter',bubbles:true}));
  lens.click();
  assert.equal(f.window.document.activeElement,lens);
  assert.equal(lens.getAttribute('aria-pressed'),'true');
  assert.match(f.q('[data-station-detail]').textContent,/Age at that clock: 60 minutes/);
  assert.match(f.q('[data-station-detail]').textContent,/Declared reporting interval: 10 minutes/);
  assert.match(f.q('[data-station-detail]').textContent,/receipt gap: 15 minutes/);
  assert.match(f.q('[data-station-detail]').textContent,/do not establish network delivery/);
  f.q('[data-station=b]').click();
  assert.equal(f.q('[data-station=a]').getAttribute('aria-pressed'),'false');
  assert.equal(f.q('[data-station-name]').textContent,'Fictional town station');
  assert.match(f.q('[data-station-detail]').textContent,/Age at that clock: 30 minutes/);
  assert.match(f.q('[data-station-detail]').textContent,/Declared reporting interval: 30 minutes/);
  f.q('[data-lens=exposure]').click();
  assert.match(f.q('[data-station-detail]').textContent,/Exposure: roof/);
  f.q('[data-lens=privacy]').click();
  assert.match(f.q('[data-station-detail]').textContent,/Broad zone: Town/);
  assert.match(f.q('[data-station-detail]').textContent,/no coordinates or household identity/);
  const detail=f.q('[data-station-detail]').textContent;
  f.cleanup();f.q('[data-station=a]').click();
  assert.equal(f.q('[data-station-detail]').textContent,detail);
  f.dom.window.close();
});

test('the published study supplies broad zones and clearly dated fictional station examples', () => {
  assert.deepEqual(study.zones.map(zone=>zone.id).sort(),['coast','hills','inland','town']);
  assert.ok(Number.isFinite(Date.parse(study.sampleClock)));
  assert.ok(study.networkStations.length>=2);
  assert.equal(new Set(study.networkStations.map(station=>station.id)).size,study.networkStations.length);
  for (const station of study.networkStations) {
    assert.ok(study.zones.some(zone=>zone.id===station.zone));
    assert.ok(station.name&&station.explanation);
    assert.ok(Number.isFinite(Date.parse(station.observedAt)));
    assert.ok(Number.isFinite(Date.parse(station.receivedAt)));
    assert.equal(Object.hasOwn(station,'coordinates'),false);
    assert.equal(Object.hasOwn(station,'latitude'),false);
    assert.equal(Object.hasOwn(station,'longitude'),false);
  }
});
