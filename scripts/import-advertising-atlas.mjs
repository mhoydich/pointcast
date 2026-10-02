import {readFileSync,writeFileSync,existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
const files=process.argv.slice(2);if(!files.length||files.length>2)throw Error('Supply early and optional late research JSON paths.');
const bundles=files.map((file,i)=>({file,prefix:i?'late':'early',raw:JSON.parse(readFileSync(file,'utf8')),hash:createHash('sha256').update(readFileSync(file)).digest('hex')}));
const original=JSON.parse(readFileSync('src/data/advertising-atlas/atlas.json','utf8'));
const merged={...original,sources:[],decades:[],profiles:[],all_time:[],futures:[],provenance:[]};
const profileMap=new Map();
for(const {file,prefix,raw,hash}of bundles){
 if(!raw.metadata||!Array.isArray(raw.sources)||!Array.isArray(raw.decades)||!Array.isArray(raw.profiles))throw Error(`${prefix}: missing required schema sections`);
 const sourceMap=new Map(raw.sources.map(s=>[s.id,`${prefix}-${s.id}`]));
 const rewrite=value=>{if(Array.isArray(value))return value.map(rewrite);if(value&&typeof value==='object')return Object.fromEntries(Object.entries(value).map(([k,v])=>[k,k==='source_ids'?v.map(id=>{if(!sourceMap.has(id))throw Error(`${prefix}: unresolved ${id}`);return sourceMap.get(id)}):rewrite(v)]));return value;};
 merged.sources.push(...raw.sources.map(s=>({...s,id:sourceMap.get(s.id)})));
 const canonicalized=rewrite(raw.decades);for(const d of canonicalized)for(const a of d.agencies)if(a.id==='leo-burnett'){a.research_original_id=a.id;a.id='burnett';}merged.decades.push(...canonicalized.map(d=>({...d,decade:Number(d.decade),label:d.label||`${d.decade}s`})));
 for(const p of rewrite(raw.profiles)){if(profileMap.has(p.id)){const prev=profileMap.get(p.id);profileMap.set(p.id,{...prev,...p,founding:prev.founding||p.founding,identity_notes:[prev.identity_notes,p.identity_notes].filter(Boolean),growth_story:[prev.growth_story,p.growth_story].filter(Boolean),case_studies:[...(prev.case_studies||[]),...(p.case_studies||[])],source_ids:[...new Set([...(prev.source_ids||[]),...(p.source_ids||[])])]});}else profileMap.set(p.id,p);}
 const alltime=raw.all_time||raw.all_time_candidates||raw.all_time_selections||raw.all_time_lens||[];if(Array.isArray(alltime))merged.all_time.push(...rewrite(alltime));
 const future=raw.futures||raw.future_scenarios||raw.scenarios||[];if(Array.isArray(future))merged.futures.push(...rewrite(future));
 merged.provenance.push({scope:raw.metadata.scope,library_file_id:prefix==='early'?'libfile_cd031ba926a48191b0001e2fe3c241ba':'libfile_0376492a92a88191be166f1f69bc3752',library_version:prefix==='early'?1:0,input_file:file.split('/').pop(),sha256:hash,metadata:raw.metadata});
}
const accessPath='src/data/advertising-atlas/source-access-report.json';
if(existsSync(accessPath)){const checks=JSON.parse(readFileSync(accessPath,'utf8'));for(const s of merged.sources){const check=checks.find(c=>c.url===s.url);if(check)s.access_check={http_status:check.status,checked_at:check.checked_at,status:check.status===200?'reachable':'access_not_confirmed',note:check.status===200?'Link responded; this is not an independent audit of every claim.':'Automated access was not confirmed. The citation is retained; its content may require browser, archive or institutional access.'};}}
const doughboy=merged.sources.find(s=>s.url==='https://www.generalmills.co.uk/news/stories/the-doughboy-is-50');if(doughboy){doughboy.original_url=doughboy.url;doughboy.url='https://www.generalmills.com/news-and-stories/stories/the-doughboys-legacy';doughboy.title='Sixty Years of Giggles: Celebrating the Doughboy’s Sweet Legacy';doughboy.publisher='General Mills';doughboy.access_check={http_status:200,checked_at:'2026-10-02',status:'reachable',note:'Replacement publisher history opened and read during local editorial validation.'};doughboy.editorial_note='Original supplied anniversary URL returned 404; replacement publisher history verifies the 1965 debut and Leo Burnett attribution.';}
if(files.length===2){
 merged.sources.push({id:'editor-webby-rga',title:'R/GA · Most Iconic Companies in Internet History',url:'https://www.webbyawards.com/webby30/most-iconic-companies-r-ga/',publisher:'The Webby Awards',type:'award_history',accessed:'2026-10-02',access_check:{http_status:200,checked_at:'2026-10-02',status:'reachable'}});
 merged.sources.push({id:'editor-dad-fuelband',title:'Nike+ FuelBand · D&AD 2013 awards record',url:'https://www.dandad.org/work/d-ad-awards-archive/nike-fuelband',publisher:'D&AD',type:'award_archive',accessed:'2026-10-02',access_check:{http_status:200,checked_at:'2026-10-02',status:'reachable'}});
 for(const d of merged.decades)for(const a of d.agencies)if(a.id==='rga'){a.source_ids.push('editor-webby-rga');for(const c of a.clients_campaigns||[]){c.source_ids.push('editor-webby-rga');if(c.campaign.includes('FuelBand')){c.source_ids.push('editor-dad-fuelband');c.note+=(c.note?' ':'')+'D&AD recognition is dated 2013; the original MMA source was not accessible during the link check.';}}}
 const rga=profileMap.get('rga');if(rga){rga.source_ids.push('editor-webby-rga','editor-dad-fuelband');for(const c of rga.case_studies){c.source_ids.push('editor-webby-rga');if(c.title.includes('FuelBand')){c.source_ids.push('editor-dad-fuelband');c.outcome='D&AD documents the digital/product experience in its 2013 awards archive. The original supplied MMA citation was not accessible during local validation; The Webby Awards corroborates the R/GA agency context. This is recognition and product history, not a causal business result.';c.outcome_caveat+=' Launch year 2012 is researcher-supplied; award year 2013 is separately documented.';}}}
}

merged.profiles=[...profileMap.values()].map(p=>({...p,selection_ids:p.agency_ids|| (p.id==='chiat-day'?['chiat-day','tbwa-chiat-day']: [p.id])}));if(files.length===1)merged.decades.push(...original.decades.filter(d=>d.decade>=1970).map(d=>({...d,agencies:[],status:'research pending'})));merged.decades.sort((a,b)=>a.decade-b.decade);
if(merged.decades.length!==13||new Set(merged.decades.map(d=>d.decade)).size!==13)throw Error('Exactly thirteen unique decades required');
for(const d of merged.decades){if(d.agencies.length!==10&&!/pending/.test(d.status))throw Error(`${d.label}: expected ten selections`);}
merged.all_time_methodology=bundles.find(b=>b.raw.all_time_methodology)?.raw.all_time_methodology||'';const allSources=new Set(merged.sources.map(s=>s.id));if(allSources.size!==merged.sources.length)throw Error('Duplicate source ids');
if(files.length===2){
 merged.all_time_candidates=merged.all_time;
 const selections=merged.decades.flatMap(d=>d.agencies);
 const editorial=[
 ['jwt','J. Walter Thompson','The full-service model, international client service and research form a foundational organizational story.'],
 ['ayer','N. W. Ayer & Son','Commission practice and national advertiser relationships make this a foundational agency; its later work illustrates the power and ethical consequences of enduring brand ideas.'],
 ['fcb','Lord & Thomas → Foote, Cone & Belding','Reason-why selling and systematic campaign development connect to a later agency lineage. This is a historical lineage lens, not a claim that each successor is the same organization.'],
 ['ddb','Doyle Dane Bernbach / DDB','The creative revolution makes the relationship between copy, art direction and audience intelligence central to the agency story.'],
 ['bbdo','Batten, Barton, Durstine & Osborn / BBDO','A lasting agency institution joins an early merger story to mass-market brand work across later media eras.'],
 ['ogilvy','Ogilvy agency lineage','Brand-building continuity, coordinated international service and adaptation to digital production connect several distinct eras.'],
 ['dentsu','Dentsu agency lineage','Japanese advertising and news distribution offer a different institutional starting point from the US full-service story.'],
 ['hakuhodo','Hakuhodo','The consumer-life research tradition and creative craft provide a second Japanese lens rather than reducing the region to one company.'],
 ['wieden-kennedy','Wieden+Kennedy','Independent creative direction and durable brand platforms travel across sports, social and integrated campaigns.'],
 ['publicis','Publicis agency lineage','French agency internationalization and continuing creative relevance belong in the historical frame; the agency and the later holding company remain distinct.']
 ];
 merged.all_time=editorial.map(([id,name,reason])=>({id,name,reason,status:'editorial_synthesis',lens:'Creative influence · organizational scale · innovation; no common numerical score',source_ids:[...new Set([...(profileMap.get(id)?.source_ids||[]),...selections.filter(a=>a.id===id).flatMap(a=>a.source_ids),...(id==='fcb'?profileMap.get('lord-thomas-fcb')?.source_ids||[]:[])])]}));
 merged.all_time_methodology='Ten cross-era editorial selections synthesized from both research bundles. Early institutional influence, creative change, agency organization and later adaptation are considered separately. This is not an audited worldwide ranking. The ten privilege long institutional histories and leave significant regional, independent and specialist agencies outside the display; the full directory and researchers’ later-period nominations remain part of the JSON record.';
}
merged.metadata.status=files.length===2?'Research imported; editorial selections with visible evidence gaps.':'Early research imported; later decades pending.';
merged.metadata.caveats=[...new Set([...original.metadata.caveats,...bundles.flatMap(b=>b.raw.metadata.caveats||[])])];
writeFileSync('src/data/advertising-atlas/atlas.json',JSON.stringify(merged,null,2)+'\n');
for(const {file,prefix}of bundles)writeFileSync(`src/data/advertising-atlas/research-${prefix}.json`,readFileSync(file));
console.log(JSON.stringify({decades:merged.decades.length,selections:merged.decades.flatMap(d=>d.agencies).length,profiles:merged.profiles.length,sources:merged.sources.length,all_time:merged.all_time.length,futures:merged.futures.length}));
