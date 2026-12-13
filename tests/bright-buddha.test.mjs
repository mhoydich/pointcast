import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8')
const page=read('public/pray/bright/index.html')
const url='https://pointcast.xyz/pray/bright/'
const game='https://pointcast-vigil.mhoydich.chatgpt.site/bright'

test('Bright Buddha is reachable from both directories and the discovery sitemap',()=>{
 const door=read('public/pray/index.html')
 assert.ok(door.includes('rel="noreferrer" href="./bright/"'))
 assert.ok(read('public/pray/rooms/index.html').includes('rel="noreferrer" href="../bright/"'))
 assert.ok(read('src/pages/sitemap-discovery.xml.ts').includes("'"+url+"'"))
 assert.ok(page.includes('rel="canonical" href="'+url+'"'))
 assert.ok(page.includes('property="og:image" content="'+game+'/temple.png"'))
 assert.ok(page.includes('href="../">All prayers</a>'))
})

test('Bright Buddha has an isolated frame with a direct play link',()=>{
 const isolated=read('functions/_middleware.ts').match(/const paperRooms = \[([^\]]*)\]/)?.[1]
 assert.ok(isolated?.includes("'/pray/bright/'"))
 assert.ok(page.includes('<meta name="referrer" content="no-referrer">'))
 assert.deepEqual([...page.matchAll(/<iframe[^>]+ src="([^"]+)"[^>]+referrerpolicy="no-referrer"/g)].map(m=>m[1]),[game])
 assert.ok(page.includes('href="'+game+'"'))
 assert.doesNotMatch(page,/<script|<form|[?&](name|who)=/)
})
