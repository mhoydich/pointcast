import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const load=f=>readFileSync(new URL('../'+f,import.meta.url),'utf8')
const front=load('public/pray/index.html')
const isolated=load('functions/_middleware.ts').match(/const paperRooms = \[([^\]]*)\]/)?.[1]
const map=load('src/pages/sitemap-discovery.xml.ts')
const rooms=['vigil','tide','dawn','rain','bloom','drift','aurora']
for(const [i,id] of rooms.entries())test('Pacific Prayers · '+id,()=>{
 const root='https://pointcast.xyz/pray/'+id+'/'
 const dest='https://pointcast-vigil.mhoydich.chatgpt.site/'+(id==='vigil'?'':id)
 const doc=load('public/pray/'+id+'/index.html')
 assert.ok(front.includes('rel="noreferrer" href="./'+id+'/"'))
 assert.ok(isolated.includes("'/pray/"+id+"/'"))
 assert.ok(map.includes("'"+root+"'"))
 assert.ok(doc.includes('rel="canonical" href="'+root+'"'))
 assert.ok(doc.includes('<meta name="referrer" content="no-referrer">'))
 assert.deepEqual([...doc.matchAll(/<iframe[^>]* src="([^"]+)"/g)].map(x=>x[1]),[dest])
 assert.ok(doc.includes('href="'+dest+'"'))
 assert.ok(doc.includes('href="../'+rooms[(i+1)%7]+'/"'))
 assert.doesNotMatch(doc,/<script|<form|[?&](name|who)=/)
})
