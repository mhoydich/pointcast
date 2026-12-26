import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8')
test('The Bell Shrine is listed separately from the seven shared skies',()=>{
 const door=read('public/pray/index.html')
 const row='rel="noreferrer" href="./shrine/"'
 assert.ok(door.includes(row))
 assert.ok(door.indexOf(row)<door.indexOf('<section class="pacific">'))
 const url='https://pointcast.xyz/pray/shrine/'
 assert.ok(read('src/pages/sitemap-discovery.xml.ts').includes("'"+url+"'"))
 const page=read('public/pray/shrine/index.html')
 assert.ok(page.includes('rel="canonical" href="'+url+'"'))
 assert.ok(page.includes('href="../">All prayers</a>'))
})
test('The Bell Shrine has an isolated embed and a direct fallback',()=>{
 const isolated=read('functions/_middleware.ts').match(/const paperRooms = \[([^\]]*)\]/)?.[1]
 assert.ok(isolated?.includes("'/pray/shrine/'"))
 const page=read('public/pray/shrine/index.html')
 const dest='https://pointcast-vigil.mhoydich.chatgpt.site/shrine'
 assert.ok(page.includes('<meta name="referrer" content="no-referrer">'))
 assert.deepEqual([...page.matchAll(/<iframe[^>]+ src="([^"]+)"[^>]+referrerpolicy="no-referrer"/g)].map(m=>m[1]),[dest])
 assert.ok(page.includes('href="'+dest+'"'))
 assert.doesNotMatch(page,/<script|<form|[?&](name|who)=/)
})
