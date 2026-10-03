import { getSnapshot } from './business-feels.mjs';
import landscape from '../data/prediction-landscape.json' with { type: 'json' };
import tracker from '../data/prediction-library-tracker.json' with { type: 'json' };
import { SCHEMA_VERSION, utcTimestamp, evidenceState, validateContext, validatePacket } from '../../packages/prediction-data-core/src/index.mjs';

export const CONTEXT_IDS = Object.freeze(['fed-target-upper','treasury-2y','treasury-10y','us-cpi-yoy','us-unemployment']);
export const BLS_NOTICE = 'BLS.gov cannot vouch for the data or analyses derived from these data after the data have been retrieved from BLS.gov.';
const HEALTH_IDS = ['fed','treasury','bls'];
const copy = value => structuredClone(value);
const nowIso = now => new Date(now).toISOString();

/** An offline projection of the canonical owner bundle, never a new provider client. */
export function adaptContext(bundle, now = new Date()) {
  const generatedAt = nowIso(now);
  try {
    if (bundle?.schemaVersion !== 'pointcast.business-feels/v1' || bundle.mode !== 'snapshot') throw new Error('Unsupported canonical snapshot schema or delivery mode');
    utcTimestamp(bundle.verifiedAt, now);
    utcTimestamp(bundle.generatedAt, now);
    if (!Array.isArray(bundle.provenance?.files) || !bundle.provenance.files.length) throw new Error('Canonical evidence provenance is missing');
    if (!Array.isArray(bundle.disclosures) || !bundle.disclosures.length || bundle.disclosures.some(value=>typeof value!=='string' || !value.trim())) throw new Error('Canonical source disclosures are missing or malformed');
    if (!Array.isArray(bundle.series) || !Array.isArray(bundle.sourceHealth)) throw new Error('Canonical records or source health are missing');
    const series = CONTEXT_IDS.map(id => {
      const record = bundle.series.find(s => s.id === id);
      if (!record || !HEALTH_IDS.includes(record.sourceId)) throw new Error('Fixed canonical series is missing or has an unexpected source');
      if (record.value !== null && !Number.isFinite(record.value)) throw new Error('Nonfinite economic observation');
      return copy(record);
    });
    const sourceHealth = HEALTH_IDS.map(id => {
      const health = bundle.sourceHealth.find(s => s.id === id);
      if (!health) throw new Error('Canonical source health is missing');
      return copy(health);
    });
    if (series.every(record=>record.value===null)) throw new Error('No usable fixed canonical observations');
    for (const health of sourceHealth) {
      if (!health.lastError) continue;
      if (health.status !== 'unavailable') health.status='stale';
      for (const record of series) if (record.sourceId===health.id && record.value!==null) record.status='stale';
    }
    const stale = series.some(s => ['stale','unavailable','setup-required'].includes(s.status)) || sourceHealth.some(s => ['stale','unavailable','setup-required'].includes(s.status) || s.lastError);
    const result = {
      registry:'pointcast.business-feels/v1',status:stale?'stale':'snapshot',verifiedAt:bundle.verifiedAt,generatedAt,
      series,sourceHealth,provenance:copy(bundle.provenance),selection:[...CONTEXT_IDS],lastError:null,
      disclosures:[...bundle.disclosures,BLS_NOTICE,'This is a fixed subset of the canonical Business Feels evidence, not a new source registry. Economic observations are neither sentiment nor contract probabilities. No upstream read occurs here.'],
    };
    validateContext(result,null,now);
    return result;
  } catch (error) {
    return {
      registry:'pointcast.business-feels/v1',status:'unavailable',verifiedAt:null,generatedAt,
      series:[],sourceHealth:[],provenance:{files:[]},selection:[...CONTEXT_IDS],
      lastError:{at:generatedAt,message:error instanceof Error?error.message:'Canonical evidence validation failed'},
      disclosures:[BLS_NOTICE,'Context failed closed. No replacement value or guessed observation is displayed.'],
    };
  }
}

/** Static dated research, credited snapshot context and original fictional exercises only. */
export function getLibrarySnapshot(now = new Date()) {
  const generatedAt=nowIso(now);
  utcTimestamp(generatedAt, now);
  const context=adaptContext(getSnapshot(now),now);
  const contextSources=context.sourceHealth.map(s=>({
    id:'context:'+s.id,title:s.title,url:s.sourceUrl,publisher:s.title,
    checked:context.verifiedAt.slice(0,10),canonicalRegistry:'pointcast.business-feels/v1',
  }));
  // Rights references remain usable even if the selected observations fail validation.
  const fallbackSources=contextSources.length?contextSources:[
    {id:'context:fed',title:'Federal Reserve reference context',url:'https://www.federalreserve.gov/monetarypolicy/openmarket.htm',publisher:'Federal Reserve',checked:'2026-10-03',canonicalRegistry:'pointcast.business-feels/v1'},
    {id:'context:treasury',title:'Treasury reference context',url:'https://home.treasury.gov/developer-notice-xml-changes',publisher:'US Treasury',checked:'2026-10-03',canonicalRegistry:'pointcast.business-feels/v1'},
    {id:'context:bls',title:'BLS reference context',url:'https://www.bls.gov/opub/copyright-information.htm',publisher:'BLS',checked:'2026-10-03',canonicalRegistry:'pointcast.business-feels/v1'},
  ];
  const packet={
    schemaVersion:SCHEMA_VERSION,generatedAt,verifiedAt:tracker.checkedAt,releaseState:'private-prototype',networkEnabled:false,codeLicense:'pending-owner-approval',
    sourceCatalog:[...landscape.sources.map(s=>({...copy(s),canonicalRegistry:'pointcast.prediction-study/v1'})),...fallbackSources,...copy(tracker.additionalReferences)],
    rules:tracker.rules.map(r=>({...copy(r),state:evidenceState(r,now)})),permissions:copy(tracker.permissions),context,fixture:copy(tracker.fixture),
    scenarios:landscape.scenarios.map((s,i)=>({id:'scenario-'+(i+1),...copy(s)})),
  };
  validatePacket(packet,now);
  return packet;
}
