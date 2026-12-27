// kw.json + find.js -> kf.json. node finder/ff.cjs in out [dir]
const fs=require('fs'),vm=require('vm'),D=process.argv[4]||'/home/claude/work/finder/';const b=vm.createContext({window:{},atob,console});vm.runInContext(fs.readFileSync(D+'find.js','utf8').replace('window.FIND=','globalThis.FIND=window.FIND='),b);vm.runInContext(fs.readFileSync(D+'find-more.js','utf8'),b);
const R=JSON.parse(fs.readFileSync(process.argv[2]));for(const r of R)r[3]=b.window.FIND(r[0]);fs.writeFileSync(process.argv[3],JSON.stringify(R))
