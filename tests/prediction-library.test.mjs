import test from 'node:test';
import assert from 'node:assert/strict';
import { getLibrarySnapshot, adaptContext, CONTEXT_IDS, BLS_NOTICE } from '../src/lib/prediction-library.mjs';
import { getSnapshot } from '../src/lib/business-feels.mjs';
const NOW=new Date('2026-10-03T22:00:00Z');

test('offline snapshot reuses canonical evidence without any provider request',()=>{
  const original=globalThis.fetch;
  globalThis.fetch=()=>{throw new Error('Unexpected network request');};
  try{
    const packet=getLibrarySnapshot(NOW);
    assert.equal(packet.networkEnabled,false);
    assert.equal(packet.releaseState,'private-prototype');
    assert.equal(packet.codeLicense,'pending-owner-approval');
    assert.deepEqual(packet.context.selection,[...CONTEXT_IDS]);
    assert.equal(packet.context.registry,'pointcast.business-feels/v1');
    assert.equal(packet.rules.length,10);
    assert.equal(packet.scenarios.length,6);
    assert.ok(packet.permissions.every(p=>p.networkEnabled===false));
    assert.equal(packet.fixture.provenance.externalDataUsed,false);
  }finally{globalThis.fetch=original;}
});

test('context keeps actual source dates, notices and upstream evidence identities',()=>{
  const bundle=getSnapshot(NOW),context=adaptContext(bundle,NOW);
  assert.equal(context.verifiedAt,bundle.verifiedAt);
  assert.deepEqual(context.provenance,bundle.provenance);
  assert.ok(context.disclosures.includes(BLS_NOTICE));
  assert.deepEqual(context.disclosures.slice(0,bundle.disclosures.length),bundle.disclosures);
  for(const record of context.series) assert.deepEqual(record,bundle.series.find(s=>s.id===record.id));
  assert.deepEqual(context.sourceHealth.map(s=>s.id),['fed','treasury','bls']);
  assert.notEqual(context.generatedAt,context.verifiedAt);
});

test('returned observations and fixtures cannot mutate owner data or future snapshots',()=>{
  const first=getLibrarySnapshot(NOW),second=getLibrarySnapshot(NOW);
  first.context.series[0].value=999;
  first.context.provenance.files[0].sha256='broken';
  first.fixture.sentiment.positive=1;
  assert.notEqual(second.context.series[0].value,999);
  assert.notEqual(second.context.provenance.files[0].sha256,'broken');
  assert.equal(second.fixture.sentiment.positive,24);
});

test('unsupported schema, missing provenance and future verification fail closed',()=>{
  for(const mutate of [b=>{b.schemaVersion='unknown';},b=>{delete b.provenance;},b=>{b.verifiedAt='2027-01-01T00:00:00Z';}]){
    const bundle=getSnapshot(NOW);mutate(bundle);
    const result=adaptContext(bundle,NOW);
    assert.equal(result.status,'unavailable');
    assert.equal(result.verifiedAt,null);
    assert.deepEqual(result.series,[]);
    assert.ok(result.lastError.message);
  }
});

test('missing or malformed canonical disclosures fail closed instead of dropping rights notices',()=>{
  for(const disclosures of [undefined,[], 'not-an-array',[''],['   '],[123]]){
    const bundle=getSnapshot(NOW);bundle.disclosures=disclosures;
    const result=adaptContext(bundle,NOW);
    assert.equal(result.status,'unavailable');
    assert.equal(result.verifiedAt,null);
    assert.deepEqual(result.series,[]);
    assert.match(result.lastError.message,/disclosures/);
    assert.ok(result.disclosures.includes(BLS_NOTICE));
  }
});

test('failed source state retains good values and successful timestamps without claiming freshness',()=>{
  const bundle=getSnapshot(NOW);
  const source=bundle.sourceHealth.find(s=>s.id==='bls');
  const success=source.lastSuccessAt;
  source.lastAttemptAt=NOW.toISOString();source.lastError={at:NOW.toISOString(),message:'Synthetic source failure'};
  const before=bundle.series.find(s=>s.id==='us-unemployment');
  const result=adaptContext(bundle,NOW);
  assert.equal(result.status,'stale');
  const retained=result.series.find(s=>s.id===before.id);
  assert.equal(retained.value,before.value);
  assert.equal(retained.observationDate,before.observationDate);
  assert.equal(retained.lastSuccessAt,before.lastSuccessAt);
  assert.deepEqual(retained.history,before.history);
  assert.equal(retained.status,'stale');
  assert.equal(result.sourceHealth.find(s=>s.id==='bls').lastSuccessAt,success);
  assert.equal(result.sourceHealth.find(s=>s.id==='bls').lastError.message,'Synthetic source failure');
});

test('later response generation leaves source dates intact and exposes age',()=>{
  const old=getLibrarySnapshot(NOW),later=getLibrarySnapshot(new Date('2027-01-03T22:00:00Z'));
  assert.equal(later.verifiedAt,old.verifiedAt);
  assert.equal(later.context.verifiedAt,old.context.verifiedAt);
  assert.equal(later.context.series[0].observationDate,old.context.series[0].observationDate);
  assert.ok(later.rules.every(r=>r.state.status==='stale'));
  assert.equal(later.context.status,'stale');
});
