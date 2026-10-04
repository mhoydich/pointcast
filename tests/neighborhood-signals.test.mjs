import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { deduplicateSignals, signalState, sourceState, withinRadius, matchesFilters, makeShortlistExport, MAX_NOTE_LENGTH } from '../src/data/neighborhood-signals.mjs';
const root = fileURLToPath(new URL('../',import.meta.url));
const data=JSON.parse(fs.readFileSync(`${root}src/data/neighborhood-signals.json`,'utf8'));
const coffee=JSON.parse(fs.readFileSync(`${root}src/data/ues-coffee-atlas.json`,'utf8'));
const weather=JSON.parse(fs.readFileSync(`${root}src/data/weather-atlas.json`,'utf8'));
const page=fs.readFileSync(`${root}src/pages/neighborhood-signals.astro`,'utf8');

test('only exact event windows deduplicate and union evidence; incompatible dates and unknown events stay separate',()=>{
 const fixture={id:'notice',category:'civic',publicPlace:'Council',eventStart:'2026-10-06T17:55:00-07:00',eventEnd:null,changeKind:'schedule listing',status:'scheduled',evidenceRefs:['news']};
 const output=deduplicateSignals([fixture,{...fixture,id:'agenda',evidenceRefs:['agenda']},{...fixture,id:'wrong-date',eventStart:'2026-10-07T17:55:00-07:00',evidenceRefs:['other']},{...fixture,id:'unknown-a',eventStart:null},{...fixture,id:'unknown-b',eventStart:null}]);
 assert.equal(output.length,4); assert.deepEqual(output[0].evidenceRefs,['news','agenda']); assert.equal(output[1].id,'wrong-date'); assert.deepEqual(fixture.evidenceRefs,['news']);
});

test('expired civic and merchant notices become unconfirmed and past schedule cannot remain active',()=>{
 const roadwork={status:'scheduled',eventStart:'2026-09-28T15:00:00Z',expiresAt:'2026-09-28T23:00:00Z'};
 assert.equal(signalState(roadwork,'2026-10-04T00:00:00Z'),'status unconfirmed');
 const schedule=data.signals.find(s=>s.id==='council-oct-6');
 assert.equal(signalState(schedule,'2026-10-07T00:56:00Z'),'status unconfirmed');
 assert.equal(signalState(schedule,'2026-10-05T00:00:00Z'),'scheduled');
 assert.equal(signalState(data.signals.find(s=>s.category==='coffee'),'2026-10-12T00:00:00Z'),'status unconfirmed');
 assert.equal(sourceState(data.sources[0],'2026-10-06T00:00:00Z'),'stale');
});

test('missing or failed weather remains unknown with no all-clear; historical normals preserve own provenance',()=>{
 assert.equal(data.weather.currentWeatherStatus,'unknown'); assert.equal(data.weather.fetchStatus,'not attempted'); assert.equal(data.weather.runtimeAdapterStatus,'unverified');
 assert.equal(sourceState(data.sources.find(s=>s.id==='nws-runtime')),'unknown'); assert.equal(sourceState(data.sources.find(s=>s.id==='city-news-access')),'unknown');
 assert.equal(data.weather.normalHighF,weather.stations[0].high[9]); assert.equal(data.weather.normalLowF,weather.stations[0].low[9]); assert.equal(data.weather.normalPrecipIn,weather.stations[0].rain[9]);
 assert.deepEqual(data.weather.atlasOriginalCenter,weather.center); assert.match(data.weather.atlasOriginalDistanceMethod,/Haversine/); assert.equal(data.weather.referencePeriod,'1991–2020');
});

test('11 baseline places inherit dated address-distance facts without inventing opening, stock, or access status',()=>{
 const places=data.signals.filter(s=>s.category==='coffee'); assert.equal(places.length,11);
 for(const place of places){ const previous=coffee.records.find(r=>r.id===place.id); assert.ok(previous); assert.equal(place.distanceMiles,previous.distanceMiles); assert.equal(place.publicPlace,previous.address); assert.equal(place.changeKind,'baseline listing'); for(const key of ['operatingStatus','stockStatus','physicalAccessibility']) assert.match(place[key],/^unknown/); assert.equal(place.observedAt,'2026-10-03'); assert.equal(place.publishedAt,null); assert.equal(place.priorFact,null); }
 assert.equal(data.coverage.center.latitude,33.91992025096); assert.equal(data.coverage.center.longitude,-118.415864992665); assert.equal(data.coverage.partial,true);
});

test('radius boundary is inclusive and category/name filters cannot exceed the bounded sample',()=>{
 assert.equal(withinRadius(25,25),true); assert.equal(withinRadius(25.0001,25),false); assert.equal(withinRadius(NaN,25),false); assert.equal(withinRadius(-1,25),false);
 const places=data.signals.filter(s=>matchesFilters(s,{category:'coffee',radius:1,query:'el segundo'})); assert.equal(places.length,2); assert.equal(matchesFilters(data.signals[0],{category:'coffee'}),false);
 assert.equal(new Date('2026-10-06T17:55:00-07:00').toISOString(),'2026-10-07T00:55:00.000Z'); assert.equal(data.edition.timeZone,'America/Los_Angeles');
});

test('private export allowlists IDs, bounds notes and preserves source dates, model, unknowns and exclusions',()=>{
 const payload=makeShortlistExport({edition:data.edition,signals:data.signals,sources:data.sources,selectedIds:[data.signals[2].id,'<img onerror=alert(1)>'],note:'x'.repeat(MAX_NOTE_LENGTH+50),exportedAt:'2026-10-12T00:00:00Z'});
 assert.equal(payload.signals.length,1); assert.equal(payload.note.length,MAX_NOTE_LENGTH); assert.equal(payload.signals[0].observedAt,'2026-10-03'); assert.equal(payload.signals[0].displayStatusAtExport,'status unconfirmed'); assert.match(payload.modelVersion,/1.0.0/); assert.ok(payload.exclusions.length); assert.deepEqual(payload.edition,data.edition); assert.equal(payload.sources.length,2); for(const id of payload.signals[0].evidenceRefs)assert.ok(payload.sources.find(source=>source.id===id)); assert.ok(payload.sources.every(source=>source.licenseStatus && source.attribution)); assert.ok(payload.sources.every(source=>source.sourceStatusAtExport==='stale')); assert.ok(!payload.sources.find(source=>source.id==='nws-runtime')); assert.match(payload.freshnessSemantics,/expiry/);
});

test('each claim has a complete source contract and a narrow source rights statement',()=>{
 const required=['id','publisher','canonicalUrl','evidenceClass','geographicScope','publishedAt','observedAt','referencePeriod','expiresAt','contentSha256','licenseStatus','licenseUrl','attribution','accessStatus','sourceStatus','fetchStatus','verificationLevel']; const ids=new Set(data.sources.map(s=>s.id)); assert.equal(ids.size,data.sources.length);
 for(const source of data.sources){ for(const key of required)assert.ok(Object.hasOwn(source,key),`${source.id}: ${key}`); assert.match(source.canonicalUrl,/^https:\/\//); if(source.contentSha256)assert.match(source.contentSha256,/^[a-f0-9]{64}$/); assert.ok(source.licenseStatus); assert.equal(source.sourceStatusAsOf,source.observedAt); assert.match(source.sourceStatusMeaning,/snapshot/); assert.ok(['current','stale','disputed','unknown'].includes(source.sourceStatus)); assert.ok(['success','failure','not attempted'].includes(source.fetchStatus)); }
 for(const signal of data.signals) for(const id of signal.evidenceRefs)assert.ok(ids.has(id),`${signal.id}: ${id}`);
});

test('page has native keyboard filters, semantic text list and explicit memory-only actions without remote writes',()=>{
 assert.match(page,/<noscript>/); assert.match(page,/<ol class="radius-list">/); assert.match(page,/type="button"/); assert.match(page,/aria-pressed="false"/); assert.match(page,/role="status" aria-live="polite"/); assert.match(page,/maxlength="1500"/); assert.match(page,/prefers-reduced-motion/); assert.match(page,/textContent/); assert.match(page,/replaceChildren/); assert.match(page,/data-orientation-id=\{s.id\}/); assert.match(page,/orientationEntries.forEach/); assert.match(page,/toggleAttribute\('hidden'/); assert.match(page,/new Blob/);
 for(const forbidden of ['fetch(', 'XMLHttpRequest', 'navigator.geolocation', 'localStorage', 'sessionStorage', 'innerHTML', 'sendBeacon', 'setInterval', 'api.weather.gov', 'wallet', 'checkout'])assert.equal(page.includes(forbidden),false,forbidden);
 assert.equal(data.refreshPolicy.automaticNetworkRequests,false); assert.equal(data.refreshPolicy.installedSchedule,false);
});
