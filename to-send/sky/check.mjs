import vm from 'node:vm'; import {readFileSync} from 'node:fs';
const w={}; vm.runInNewContext(readFileSync('sky.js','utf8'),{window:w,Intl,Date,Math}); const S=w.SKY; console.log(S.stars.length,S.stars.slice(0,4),S.places.length,S.here());
const by=n=>S.stars.find(s=>s.name===n), la=S.places[0];
const t=new Date(Date.UTC(2026,11,27,5)); // 9 pm in los angeles, dec 26
for(const n of ['Sirius','Betelgeuse','Polaris','Aldebaran','Capella','Vega','Alnilam']){const s=by(n);const a=S.altaz(s.ra,s.dec,t,la.lat,la.lon);console.log(n,s.con,s.ra.toFixed(2),s.dec.toFixed(2),a.alt.toFixed(1),a.az.toFixed(1),S.way(a.az),S.height(a.alt))}
const sn=S.sun(t); console.log('sun',sn, 'noon LA', S.altaz(...Object.values(S.sun(new Date(Date.UTC(2026,11,26,20)))),new Date(Date.UTC(2026,11,26,20)),la.lat,la.lon)); console.log('dark',S.dark(t,la.lat,la.lon));
const dn=S.places.find(p=>p.name==='sydney'); for(const n of ['Acrux','Polaris','Vega']){const s=by(n);console.log(n,'sydney',S.next(s.ra,s.dec,dn.lat,dn.lon,new Date(2026,11,26,12)))}
