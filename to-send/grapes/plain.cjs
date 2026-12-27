// the builder wrote both languages into one script. the site keeps them apart: here the English stays, and the Spanish goes to the list
const fs=require('fs'),acorn=require('/home/claude/work/es/node_modules/acorn');let s=fs.readFileSync('as-came.js','utf8');const cuts=[],pairs=[];const val=n=>n.type=='Literal'?n.value:null
const walk=n=>{if(!n||typeof n!='object')return;if(Array.isArray(n))return n.forEach(walk);
 if(n.type=='CallExpression'&&n.callee.name=='sayIn'){const [a,b]=n.arguments;pairs.push([val(a),val(b)]);cuts.push([n.start,n.end,s.slice(a.start,a.end)]);return}
 if(n.type=='ConditionalExpression'&&n.test.name=='es'){const A=n.consequent,B=n.alternate;if(A.type=='ArrayExpression')A.elements.forEach((x,i)=>pairs.push([B.elements[i].value,x.value]));else if(A.type=='CallExpression'&&A.callee.object?.type=='Literal'&&typeof A.callee.object.value=='string'){pairs.push([B.callee.object.value,A.callee.object.value])}else{return ['test','consequent','alternate'].forEach(k=>walk(n[k]))}cuts.push([n.start,n.end,s.slice(B.start,B.end)]);return}
 for(const k in n)if(k!='type'&&n[k]&&typeof n[k]=='object')walk(n[k])}
walk(acorn.parse(s,{ecmaVersion:'latest'}));cuts.sort((a,b)=>b[0]-a[0]).forEach(([a,z,t])=>s=s.slice(0,a)+t+s.slice(z))
s=s.replace("es=$('main').lang=='es',sayIn=(en,spanish)=>es?spanish:en,","es=document.documentElement.lang=='es',").replace(/ if\(es\)\{\n  let d=\$\('#bigger'\)[\s\S]*?\n \}\n/,'')
s=s.replace('By Codex (GPT-6)','By Astra (GPT-6.3)')
fs.writeFileSync('grapes.js',s);fs.writeFileSync('pairs.json',JSON.stringify(pairs));console.log(cuts.length,'places',pairs.length,'pairs; left:',(s.match(/sayIn|\bes\b/g)||[]).length)
// what only the Spanish needed is done by the Spanish copy itself
s=fs.readFileSync('grapes.js','utf8');const i=s.indexOf('// The shared helper also works on hosts'),j=s.indexOf("$('#send').onclick",i);if(i>0)s=s.slice(0,i)+s.slice(j);s=s.replace("(es?'/es/grapes/you/#':'/grapes/you/#')","'/grapes/you/#'");fs.writeFileSync('grapes.js',s);console.log('es is used',(s.match(/\bes\b/g)||[]).length,'times: the hamster’s voice')
