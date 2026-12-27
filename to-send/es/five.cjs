// the five pages that aren't like the others. node five.cjs -> five.json and a sheet
const {EXTRACT}=require('./extract.js'),acorn=require('acorn'),fs=require('fs'),P='/home/claude/pointcast/public/';const src=fs.readFileSync('all.cjs','utf8'),drop=eval(src.match(/const drop=([\s\S]*?)\nconst all=/)[1]);
const F={painted:'painted',midnights:'midnights',newyear:'midnight',everybody:'everybody',answers:'answers'},out={};let sheet='',n=0,c=0;
for(const g in F){const r=EXTRACT(fs.readFileSync(P+g+'/index.html','utf8'),fs.readFileSync(P+g+'/'+F[g]+'.js','utf8'),acorn.parse).filter(x=>!drop(x.s.trim())&&x.s!='pointcast');r.forEach((x,i)=>x.i=i+1);out[g]=r;const s=new Set;sheet+='## '+g+'\n';for(const x of r){if(s.has(x.s))continue;s.add(x.s);sheet+=x.i+'|'+(x.c||'').replace(/\s+/g,' ').slice(0,90)+'|'+x.s.replace(/\n/g,'⏎')+'\n';n++;c+=x.s.length}}
fs.writeFileSync('five.json',JSON.stringify(out));fs.writeFileSync('five.txt',sheet);console.log(n,c,sheet.length)
