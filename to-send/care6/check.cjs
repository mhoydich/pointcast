const fs=require('fs'),vm=require('vm');const b=vm.createContext({window:{}});b.window.window=b.window;vm.runInContext(fs.readFileSync('/home/claude/pointcast/public/hi/care.js','utf8'),b);const base=vm.createContext({window:{}});vm.runInContext(fs.readFileSync(__dirname+'/base.js','utf8'),base);
const say=r=>r?(r.now?'911 ':r.after?'+':'!')+r.lang:'-';let bad=0;
for(const l of fs.readFileSync(__dirname+'/mine.tsv','utf8').split('\n').filter(x=>x.includes('\t'))){const [want,t]=l.split('\t'),got=b.window.CARE(t),k=got?(got.now?'911':got.after?'+':'!'):'-';if(k!==want&&!(want=='any'&&k!='-')){bad++;console.log('want',want,'got',say(got),'| before',say(base.window.CARE(t)),'|',t)}}
console.log('mine wrong:',bad);
// nobody's ordinary search should meet it
let n=0,c=0;for(const f of fs.readdirSync('/home/claude/work').filter(d=>/^(find\d\w*|asked2?)$/.test(d))){const p='/home/claude/work/'+f+'/edits.txt';if(!fs.existsSync(p))continue;for(const l of fs.readFileSync(p,'utf8').split('\n')){const t=l.split('\t')[0];if(!l.includes('\t'))continue;n++;const a=base.window.CARE(t),z=b.window.CARE(t);if(say(a)!==say(z)){c++;console.log(f,say(a),'→',say(z),'|',t)}}}
console.log('ordinary searches',n,'changed',c)
