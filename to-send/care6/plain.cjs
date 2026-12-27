// ordinary searches the whole front door would answer with a number: node plain.cjs care.js,hear.js
const fs=require('fs'),vm=require('vm');const load=a=>{const b=vm.createContext({window:{},atob});b.window.window=b.window;for(const f of a.split(','))vm.runInContext(fs.readFileSync(f,'utf8'),b);return b.window.HEAR||b.window.CARE};
const T=new Set;const add=(f,k=0)=>{for(const l of fs.readFileSync(f,'utf8').split('\n')){const c=l.split('\t');if(c.length>1&&c[k])T.add(c[k].trim())}};
const {execSync}=require('child_process');for(const d of execSync('ls -d ../find*/ ../asked*/').toString().trim().split('\n'))for(const f of ['edits.txt'])if(fs.existsSync(d+f))add(d+f);
for(const f of process.argv.slice(2)){const F=load(f);const H=[];for(const t of T){const r=F(t);if(r)H.push((r.now?'911':r.after?'quiet':'now')+' | '+t)}console.log(f.split('/').pop(),T.size,'searches,',H.length,'with a number');if(f===process.argv.at(-1))console.log(H.slice(0,60).join('\n'))}
