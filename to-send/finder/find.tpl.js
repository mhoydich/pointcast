/* What somebody types at the front door, and which of the presents they probably mean. pointcast.xyz/hi/
 * Every word here has a place, words that mean much the same share one, and each place knows which presents it points at: @NW@ words, @NP@ places, @NK@ presents.
 * It was taught by searches that GPT-6.3 Astra and Claude made up in eight languages, and it runs on the phone or computer it's opened on. What's typed goes nowhere.
 * Which words mean much the same was learned from ConceptNet Numberbatch 19.08, by Luminoso Technologies, Inc. (github.com/commonsense/conceptnet-numberbatch),
 * under the Creative Commons Attribution-ShareAlike 4.0 license (creativecommons.org/licenses/by-sa/4.0/). The words and numbers in this file and in find-more.js are adapted from it and carry the same license. */
window.FIND=(()=>{
const ids='@IDS@'.split(' '),K=ids.length,start=[@B@],size=[@N@],strength=[@ST@],scale=@SCALE@,W=new Map,raw=atob('@MAT@'),M=new Int8Array(raw.length*2);
for(let i=0;i<raw.length;i++){const c=raw.charCodeAt(i);M[2*i]=(c>>4)-8;M[2*i+1]=(c&15)-8}
const learn=s=>s.split('|').forEach((p,i)=>p.split(';').forEach((g,k)=>{for(const w of g.split(' '))if(w)W.set(w,i*4+k)}));
const strip=s=>s.toLowerCase().normalize('NFKD').replace(/\p{M}/gu,'').replace(/’/g,"'"),solid=/[\u3040-\u30ff\u3400-\u9fff\u0e00-\u0e7f]/;
function words(text){
 const out=[],t=String(text).slice(0,600),take=w=>{const c=W.get(w);if(c==null)return false;out.push(c);return true};
 for(const w of strip(t).match(/\p{L}+(?:'\p{L}+)*/gu)||[]){
  const k=w.replace(/'/g,'');if(take(k))continue;
  if(solid.test(k)){for(let i=0;i<k.length;){let n=Math.min(8,k.length-i);while(n&&!take(k.slice(i,i+n)))n--;i+=n||1}continue}
  for(let part of w.split("'")){if(take(part))continue;part=part.replace(/(.)\1{2,}/gu,'$1');if(take(part))continue;for(const n of [7,6,5])if(part.length>n&&take(part.slice(0,n)))break}
 }
 for(const c of t)if(c>'\u2000'&&!/\p{L}|\p{M}/u.test(c))take(c);
 return out.slice(0,40)
}
/* a number for every present, the bigger the likelier; null when it doesn't know a word of it */
const find=text=>{
 const w=words(text);if(!w.length)return null;
 const s=new Float32Array(K);let n=0;
 for(const c of w){const p=(c>>2)*K,k=strength[c&3]*scale;n+=size[c&3]**2;for(let j=0;j<K;j++)s[j]+=k*M[p+j]}
 const d=Math.sqrt(n)+.35,out={known:w.length};for(let j=0;j<K;j++)out[ids[j]]=s[j]/d+start[j];return out
};
find.learn=learn;find.knows=w=>W.has(w);learn('@WORDS@');return find
})();
