const {EXTRACT}=require('./extract.js'),acorn=require('acorn'),fs=require('fs'),P='/home/claude/pointcast/public/'
let tot=0,ch=0;for(const n of process.argv.slice(2)){const r=EXTRACT(fs.readFileSync(P+n+'/index.html','utf8'),fs.readFileSync(P+n+'/'+n+'.js','utf8'),acorn.parse);tot+=r.length;const t=r.map(x=>x.s.length).reduce((a,b)=>a+b,0);ch+=t;console.log('#####',n,r.length,t);if(process.env.SHOW)for(const x of r)console.log(x.i,x.k,JSON.stringify(x.s).slice(0,150),x.k=='j'?'   ⟨'+x.c.slice(0,60)+'⟩':'')}
console.log(tot,ch)
