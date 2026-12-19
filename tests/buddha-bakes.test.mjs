import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {isStandaloneStaticRoom} from '../src/lib/standalone-static-rooms.mjs'

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8')
const page = read('public/pray/bakes/index.html')
const url = 'https://pointcast.xyz/pray/bakes/'
const room = 'https://pointcast-vigil.mhoydich.chatgpt.site/bakes'

test('Buddha Bakes is reachable from both directories and discovery feeds', () => {
  for (const path of ['', 'rooms/']) {
    const html = read('public/pray/' + path + 'index.html')
    const links = [...html.matchAll(/<a\b[^>]*href="([^"]*bakes[^"]*)"[^>]*>/g)]
    assert.equal(links.length, 1)
    assert.match(links[0][0], /rel="noreferrer"/)
    assert.equal(new URL(links[0][1], 'https://pointcast.xyz/pray/' + path).href, url)
  }
  assert.equal(read('src/pages/sitemap-discovery.xml.ts').split("'" + url + "'").length, 2)
  assert.ok(read('public/llms.txt').includes('(' + url + ')'))
  assert.ok(page.includes('rel="canonical" href="' + url + '"'))
  assert.ok(page.includes('property="og:image" content="' + room + '/card.jpg"'))
})

test('Buddha Bakes permits sound in a single isolated frame with a direct fallback', () => {
  const isolated = read('functions/_middleware.ts').match(/const paperRooms = \[([^\]]*)\]/)?.[1]
  assert.ok(isolated?.includes("'/pray/bakes/'"))
  assert.ok(isStandaloneStaticRoom('/pray/bakes/'))
  assert.ok(page.includes('<meta name="referrer" content="no-referrer">'))
  assert.deepEqual([...page.matchAll(/<iframe[^>]+ src="([^"]+)"/g)].map(m => m[1]), [room])
  assert.match(page, /<iframe[^>]*referrerpolicy="no-referrer"[^>]*allow="autoplay; fullscreen"/)
  assert.ok(page.includes('href="' + room + '"'))
  assert.ok(page.includes('href="../">All prayers</a>'))
  assert.doesNotMatch(page, /<script|<form|[?&](name|who)=/)
})
