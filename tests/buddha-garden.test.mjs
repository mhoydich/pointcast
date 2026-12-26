import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
import test from 'node:test'
import { JSDOM } from 'jsdom'
import { createServer } from 'vite'
import { isNoindexPath, isRedirectPath } from '../src/lib/seo-rules.mjs'

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8')
const origin = 'https://pointcast.xyz'
const base = '/pray/garden/'
const player = 'https://pointcast-vigil.mhoydich.chatgpt.site/garden'
const rooms = ['', 'koi/', 'rain/', 'train/', 'moon/', 'flame/']
const game = slug => player + (slug ? '/' + slug.slice(0, -1) : '')

function open(slug, query = '') {
  const html = read('public' + base + slug + 'index.html')
  const dom = new JSDOM(html, {url: origin + base + slug + query})
  const doc = dom.window.document
  for (const script of doc.scripts) {
    assert.equal(script.src, origin + base + 'gift.js')
    runInNewContext(read('public' + base + 'gift.js'), {document: doc, location: doc.location, URL, URLSearchParams})
  }
  return doc
}

test('both prayer directories lead to the garden and the six entry pages link to one another', () => {
  for (const path of ['/pray/', '/pray/rooms/']) {
    const doc = new JSDOM(read('public' + path + 'index.html'), {url: origin + path}).window.document
    const entries = [...doc.links].filter(a => a.pathname.startsWith(base))
    assert.deepEqual(entries.map(a => a.href), [origin + base])
    assert.equal(entries[0].rel, 'noreferrer')
  }
  const sitemap = read('src/pages/sitemap-discovery.xml.ts')
  const guide = read('public/llms.txt')
  for (const slug of rooms) {
    const url = origin + base + slug
    const doc = open(slug, '?name=Ada')
    assert.equal(doc.querySelector('link[rel=canonical]').href, url)
    assert.equal(doc.querySelector('meta[property="og:image"]').content, player + '/card.jpg')
    assert.equal(doc.querySelector('meta[name=referrer]').content, 'no-referrer')
    assert.equal(sitemap.split("'" + url + "'").length, 2)
    assert.ok(!isNoindexPath(base + slug) && !isRedirectPath(base + slug))
    assert.ok(guide.includes('(' + url + ')'))
    assert.deepEqual([...doc.links].map(a => a.href), [
      ...rooms.filter(s => s !== slug).map(s => origin + base + s), game(slug), origin + '/pray/'
    ])
    assert.equal(doc.querySelectorAll('iframe').length, 1)
    const frame = doc.querySelector('iframe')
    assert.equal(frame.src, game(slug))
    assert.equal(frame.getAttribute('referrerpolicy'), 'no-referrer')
    assert.equal(frame.getAttribute('allow'), 'autoplay; fullscreen; web-share; clipboard-write')
    doc.defaultView.close()
  }
})

test('only the intended recipient accepts each gift, with one bounded value for each code', () => {
  const flower = '?gift=flower&wish=0&color=5'
  const light = '?gift=light'
  for (const [slug, query, expected] of [
    ['', flower + '&name=Ada#private', flower], ['flame/', light + '&id=other', light],
    ['', light], ['flame/', flower], ['rain/', light], ['', flower + '&wish=3'],
    ['flame/', light + '&gift=light'], ['', '?gift=flower&wish=1'],
    ['', '?gift=flower&wish=0&color=6'], ['', '?gift=flower&wish=2.5&color=4'],
  ]) {
    const doc = open(slug, query)
    const target = game(slug) + (expected || '')
    assert.equal(doc.querySelector('iframe').src, target)
    assert.equal(doc.getElementById('direct').href, target)
    doc.defaultView.close()
  }
})

test('garden aliases keep their query and canonical rooms bypass session and visit processing', async t => {
  const server = await createServer({configFile:false, appType:'custom', logLevel:'error',
    optimizeDeps:{noDiscovery:true, entries:[], include:[]}, server:{middlewareMode:true, hmr:false, ws:false}})
  t.after(() => server.close())
  const {onRequest} = await server.ssrLoadModule('/functions/_middleware.ts')
  for (const slug of rooms) for (const method of ['GET', 'HEAD']) {
    const room = base + slug
    const raw = room.slice(0, -1)
    const query = '?gift=light'
    const upstream = new Response('game')
    const request = path => onRequest({
      request:new Request(origin + path + query, {method, headers:{accept:'text/html'}}),
      next:async () => upstream, env:{}, waitUntil:() => assert.fail('unexpected background processing')
    })
    assert.equal(await request(room), upstream)
    for (const alias of [raw, raw + '.html', room + 'index', room + 'index.html']) {
      const response = await request(alias)
      assert.equal(response.status, 301, alias)
      assert.equal(response.headers.get('location'), origin + room + query)
    }
  }
})
