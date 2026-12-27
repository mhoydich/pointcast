// the Spanish next to its English, for somebody who didn't write it. node read.cjs OUTDIR
const fs=require('fs'),back={},common={},CE=fs.readFileSync('batches/00.txt','utf8').split('\n');let pg=null,bat='';
for(const l of fs.readFileSync('all-es.txt','utf8').split('\n')){if(l.startsWith('@@')){bat=l.slice(2);pg=null;continue}if(l.startsWith('## ')){pg=l.slice(3).trim();back[pg]??={};continue}const m=l.match(/^(\d+)\|(.*)$/s);if(!m)continue;if(bat=='00'){const e=CE[+m[1]-1];if(e)common[e.slice(e.indexOf('|')+1).replace(/⏎/g,'\n').trim()]=m[2].replace(/⏎/g,'\n')}else if(pg)back[pg][m[1]]=m[2].replace(/⏎/g,'\n')}
const A=JSON.parse(fs.readFileSync('all.json','utf8')),out=process.argv[2];fs.mkdirSync(out,{recursive:true});const nl=s=>s.replace(/\r/g,'').replace(/\n/g,'⏎');let pages=[],n=0;
for(const g in A){const D={},L=[];for(const x of A[g]){const e=x.s.trim(),s=back[g]?.[x.i];if(s==null||e.length<3||D[e])continue;D[e]=1;L.push(x.i+'|'+nl(e)+'|'+nl(s.trim()));n++}pages.push([g,L])}
const B=[];let cur='';for(const [g,L] of pages){let h='## '+g+'\n';for(const l of L){if((cur+h+l).length>17600){B.push(cur);cur='## '+g+'\n';h=''}cur+=h+l+'\n';h=''}}B.push(cur);
B.push('## common\n'+Object.entries(common).filter(([e])=>e.length>2).map(([e,s],i)=>(i+1)+'|'+nl(e)+'|'+nl(s)).join('\n')+'\n');
B.forEach((b,i)=>fs.writeFileSync(out+'/r'+String(i).padStart(2,'0')+'.txt',b));console.log(n,B.length,B.map(b=>b.length).join(' '))
