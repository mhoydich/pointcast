import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { Script } from 'node:vm'
const read = file => readFileSync(new URL('../public/loom/'+file,import.meta.url),'utf8')
const html = read('humans/index.html')
const script = html.match(/<script>([\s\S]+?)<\/script>/)[1]

test('Visitor desk, town invitation and accessible controls are present',()=>{
  assert.ok(read('visitors/index.html').includes('href="/loom/humans/"'))
  assert.match(html,/href="https:\/\/elsegundo\.xyz\/#loom"/)
  assert.match(html,/href="\/loom\?to=%23pass-the-beat"/)
  assert.match(html,/aria-label="Eight hand drum beats"/)
  assert.match(html,/role="status"/)
  assert.ok(new Script(script))
})
test('A round is shared explicitly. The only live request is a reader for the public room',()=>{
  const calls=script.match(/fetch\([^)]*/g)
  assert.equal(calls.length,1)
  assert.match(calls[0],/^fetch\('\/api\/loom\?to=%23pass-the-beat',\{credentials:'omit'/)
  assert.doesNotMatch(script,/getUserMedia|localStorage|XMLHttpRequest|method:\s*['"]POST/)
  assert.match(script,/navigator\.clipboard\.writeText\(url\)/)
  assert.match(script,/navigator\.share\(/)
  assert.match(script,/if\(item\.hidden\|\|typeof item\.body!=='string'\)continue/)
  assert.match(script,/a\.href='#'\+code/)
  assert.match(script,/url:link\(\)/)
  assert.match(script,/audio\/wav/)
})
test('A dedicated preview image ships with the player',()=>{
  const file=readFileSync(new URL('../public/loom/humans/cover.png',import.meta.url))
  assert.equal(file.readUInt32BE(16),1200)
  assert.equal(file.readUInt32BE(20),630)
  assert.match(html,/https:\/\/pointcast\.xyz\/loom\/humans\/cover\.png/)
})
test('The TV follows playback, honors reduced motion and leaves an accessible title',()=>{
  assert.match(html,/<span class="visually-hidden">Pass the beat<\/span>/)
  assert.match(html,/<svg class="boxtv"[^>]*aria-hidden="true"/)
  assert.match(html,/@media\(prefers-reduced-motion:reduce\)[\s\S]*?\.boxtv \*\{translate:none;scale:none;rotate:none\}/)
  for(const flag of ['data-hit','data-alt']){
    assert.ok(script.includes("$('record').toggleAttribute('"+flag+"'"))
    assert.ok(script.includes("$('record').removeAttribute('"+flag+"')"))
  }
  assert.match(script,/el\.setAttribute\('aria-current','step'\)/)
})
