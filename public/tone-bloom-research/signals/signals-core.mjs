// Original illustrative signals. These are composed samples, not observations.
export const STATIONS = Object.freeze({
  tide: {name:'The slow web', description:'A composed rise and fall, with a deliberate quiet interval.', values:[2,3,5,8,11,14,15,13,10,7,4,2,0,0,1,3,5,7,9,12,14,11,7,3]},
  burst: {name:'A sudden gathering', description:'A composed baseline interrupted by two bursts.', values:[2,2,3,2,2,3,2,4,15,12,8,4,2,2,2,3,4,5,13,9,5,3,2,2]},
  drift: {name:'A changing conversation', description:'A composed upward trend with local variation.', values:[1,2,1,3,2,4,3,5,4,6,5,7,6,8,7,9,8,11,9,12,10,14,12,15]}
});
export const SCALE = Object.freeze([0,2,4,7,9,12,14,16,19,21,24,26,28,31,33,36]);
export function mapValue(value, mode='melodic') {
  if (!Number.isInteger(value) || value < 0 || value > 15) throw new RangeError('Values must be integers from 0 to 15.');
  if (!['melodic','linear'].includes(mode)) throw new RangeError('Unknown mapping.');
  return {value, silent:value===0, frequency: mode==='linear' ? 160+value*32 : 130.81278265*2**(SCALE[value]/12), duration:.30, release:.28, attack:.015, waveform:mode==='linear'?'triangle':'sine', gain:.12};
}
export function makeScore(station='tide', mode='melodic', bpm=96) {
  if (!Object.hasOwn(STATIONS,station)) throw new RangeError('Unknown station.');
  if (!Number.isFinite(bpm) || bpm<48 || bpm>160) throw new RangeError('Tempo must be between 48 and 160.');
  return {schemaVersion:'tone-bloom-signal-score/1', edition:'https://pointcast.xyz/tone-bloom-research/signals/', sourceKind:'authored-offline-sample', observedAt:null, station, mapping:mode, bpm, units:'illustrative activity units; not measured', values:[...STATIONS[station].values], notes:STATIONS[station].values.map((v,i)=>({step:i+1,atSeconds:i*60/bpm,...mapValue(v,mode)}))};
}
export function summarize(values) {
  return {peak:Math.max(...values), mean:values.reduce((a,b)=>a+b,0)/values.length, quiet:values.filter(v=>v===0).length};
}
