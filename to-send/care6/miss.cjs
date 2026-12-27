const fs=require('fs'),vm=require('vm');const b=vm.createContext({window:{}});b.window.window=b.window;vm.runInContext(fs.readFileSync(process.env.CARE||'/home/claude/pointcast/public/hi/care.js','utf8'),b);
const cls=r=>!r?'none':r.now?'911':r.after?'quiet':'now',want=process.argv[2].split(','),lang=process.argv[3]?.split(',');const o={};
for(const f of ['gen7.tsv','gen8.tsv'])for(const l of fs.readFileSync(__dirname+'/'+f,'utf8').split('\n')){const [k,g,t]=l.split('\t');if(!t||!want.includes(k)||lang&&!lang.includes(g))continue;const got=cls(b.window.CARE(t));if(k=='none'?got!='none':got=='none'||process.argv[4]&&got!=k)(o[k+' '+g]??=[]).push(t+(got=='none'?'':' ['+got+']'))}
for(const k in o)console.log(k+': '+o[k].join(' | '))
