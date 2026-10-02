import data from '../data/advertising-atlas/atlas.json';
export const atlas = data as any;
export const ROOT = '/advertising-atlas/';
export const textOf = (value: any): string => value == null ? '' : typeof value === 'string' || typeof value === 'number' ? String(value) : Array.isArray(value) ? value.map(textOf).filter(Boolean).join(' · ') : Object.entries(value).filter(([k]) => !['source_ids','id','url'].includes(k)).map(([k,v]) => `${k.replaceAll('_',' ')}: ${textOf(v)}`).join(' · ');
export const sourcesFor = (ids: string[] = []) => ids.map(id => atlas.sources.find((s: any) => s.id === id)).filter(Boolean);
export const directory = atlas.decades.flatMap((d: any) => d.agencies.map((a: any) => ({...a, decade: d.decade, decadeLabel: d.label})));
export const agencies = [...new Map(directory.map((a: any) => [a.id, a])).values()] as any[];
export const profiles = agencies.map(a => ({...a, ...atlas.profiles.find((p: any) => p.id === a.id || p.selection_ids?.includes(a.id)), id:a.id, name:a.name, appearances:directory.filter((v: any) => v.id === a.id)}));
export const cases = profiles.flatMap((p: any) => (p.case_studies || []).map((c: any) => ({...c, agency_id:p.id, agency_name:p.name})));
export const campaigns = directory.flatMap((a: any) => (a.clients_campaigns || []).map((c: any) => ({...c, agency_id:a.id, agency_name:a.name, decade:a.decade})));
export const stats = {decades:atlas.decades.length,selections:directory.length,agencies:agencies.length,sources:atlas.sources.length};
export const jsonEdition = () => ({...atlas, schema_version:'1.0.0', canonical:'https://pointcast.xyz/advertising-atlas/', counts:stats, routes:{overview:ROOT,directory:ROOT+'directory/',case_studies:ROOT+'case-studies/',all_time:ROOT+'all-time/',futures:ROOT+'futures/',methodology:ROOT+'methodology/'}, agentAccess:{method:'GET',authentication:'none',sideEffects:'none',writeApi:false}});

export const fieldLabel = (key: string) => ({observed_foundation:'Observed starting conditions',scenario:'Possible organization',pointcast_opportunity:'A practical PointCast opportunity',minimum_human_ops:'Human review and operations',watch_signals:'Signals to watch',failure_modes:'Ways it could fail',strategic_reading:'Strategic reading',creative_mechanism:'Creative approach',outcome_caveat:'Outcome limitations',evidence_limit:'Evidence limits',transferable_lesson:'What another agency can learn'}[key] || key.replaceAll('_',' '));
