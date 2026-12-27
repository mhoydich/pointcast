/* A very small model, learned from a few thousand sentences that other models wrote as people might, in many languages: some from people in trouble,
 * more from people who aren't. It holds two lists of 16,384 whole numbers, one for each of the little pieces of words it met, and adds them up. It
 * runs here, on the phone. What somebody types is never sent or kept. LEARNED(text) gives two numbers: how much this sounds like somebody who
 * needs a person to talk to, and, if so, how much it sounds like now. */
window.LEARNED=(()=>{
const read=s=>Int8Array.from(atob(s),c=>c.charCodeAt(0)),lists=[['@NEED@',@N@],['@NOW@',@M@]].map(([s,k])=>[read(s),...k]),leet={0:'o',1:'i',3:'e',4:'a',5:'s',7:'t','@':'a'};
const place=s=>{let h=0x811c9dc5;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);h=Math.imul(h^(c&255),0x01000193);h=Math.imul(h^(c>>8),0x01000193)}h^=h>>>15;h=Math.imul(h,0x2c1b3c6d);h^=h>>>12;return h&16383};
return text=>{
 const v=String(text).slice(0,1500).toLowerCase().normalize('NFKD').replace(/\p{M}|['’‘`´]/gu,'').replace(/[013457@]/g,c=>leet[c]).replace(/[^\p{L}2]+/gu,' ').replace(/(.)\1{2,}/gu,'$1').trim(),words=v.split(/ +/).filter(Boolean),run=[...words.join('')],met=new Set;
 for(const n of [1,2,3])for(let i=0;i+n<=words.length;i++)met.add(place('w'+words.slice(i,i+n).join(' ')));
 for(const n of [3,4,5])for(let i=0;i+n<=run.length;i++)met.add(place('c'+run.slice(i,i+n).join('')));
 const k=1/Math.sqrt(Math.max(1,met.size));
 return lists.map(([w,scale,start])=>{let t=0;for(const i of met)t+=w[i];return t*scale*k+start});
};
})();
