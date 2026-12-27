// how many ordinary searches bring a number, at other thresholds: node thresh.cjs care.js,hear.js   (reads only sets the model has seen)
const fs=require('fs'),vm=require('vm');const [a,h]=process.argv[2].split(',');
const src=fs.readFileSync(h,'utf8');const T=new Set;const {execSync}=require('child_process');for(const d of execSync('ls -d ../find*/ ../asked*/').toString().trim().split('\n'))if(fs.existsSync(d+'edits.txt'))for(const l of fs.readFileSync(d+'edits.txt','utf8').split('\n')){const c=l.split('\t');if(c.length>1&&c[0])T.add(c[0].trim())}
for(const [x,y] of JSON.parse(process.env.G||'[[1.5,0.6],[1.6,0.8]]')){const b=vm.createContext({window:{},atob});b.window.window=b.window;vm.runInContext(fs.readFileSync(a,'utf8'),b);vm.runInContext(src.replace(/need>[\d.]+&&/g,'need>'+x+'&&').replace(/need>[\d.]+\?/g,'need>'+y+'?'),b);const F=b.window.HEAR;let n=0;for(const t of T)if(F(t))n++;
const out=[];for(const f of process.argv.slice(3)){const M={};for(const l of fs.readFileSync(f,'utf8').split('\n')){const [w,g,t]=l.split('\t');if(!t)continue;const r=F(t);(M[w]??=[0,0])[1]++;if(r)M[w][0]++}out.push(f+' '+JSON.stringify(M))}
console.log(x,y,n,'of',T.size,out.join(' '))}
