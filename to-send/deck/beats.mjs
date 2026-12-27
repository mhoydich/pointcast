import { DECK, IDS } from '/home/claude/pointcast/functions/_lib/for-film/deck.mjs';
const beats=(s)=>s.split(/\s+/).filter(w=>w!=='|').reduce((n,w)=>n+Number(/:([\d.]+)/.exec(w)?.[1]??1),0);
for(const id of IDS){const t=DECK[id].tune; if(!t) continue; const a=beats(t.n),b=beats(t.c); if(Math.abs(a-b)>.011) console.log(id,a,b,'|',t.c);}
