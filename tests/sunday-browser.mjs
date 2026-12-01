#!/usr/bin/env node
/** Dependency-free Chromium/CDP verification. Run after generating public/sunday. */
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { readFile, stat, writeFile, mkdir, mkdtemp, rm, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname, resolve, join, extname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { homedir, tmpdir } from 'node:os';

const options = new Map(process.argv.slice(2).filter(a => a.startsWith('--')).map(a => { const [key, ...value] = a.slice(2).split('='); return [key, value.join('=') || true]; }));
const root = resolve(dirname(fileURLToPath(import.meta.url)), '../public');
const proofDir = String(options.get('proof') || '/tmp/rainy-sunday-proof');
const profile = await mkdtemp(join(tmpdir(), 'sunday-browser-'));
const port = Number(options.get('port') || 9398), cdpPort = Number(options.get('cdp-port') || 9399);
const sleep = ms => new Promise(r => setTimeout(r, ms));
const checks = [], screenshots = [], requests = [], consoleErrors = [];
let server, browser, page, socket;
const base = String(options.get('base') || `http://127.0.0.1:${port}`);
await mkdir(proofDir, { recursive: true });

async function browserPath() {
  if (options.get('browser') || process.env.SUNDAY_CHROMIUM || process.env.CHROME_BIN) return String(options.get('browser') || process.env.SUNDAY_CHROMIUM || process.env.CHROME_BIN);
  const cache = process.platform === 'darwin' ? join(homedir(), 'Library/Caches/ms-playwright') : join(homedir(), '.cache/ms-playwright');
  const versions = (await readdir(cache)).filter(n => n.startsWith('chromium_headless_shell-')).sort().reverse();
  for (const version of versions) for (const suffix of ['chrome-headless-shell-mac-arm64/chrome-headless-shell', 'chrome-headless-shell-mac-x64/chrome-headless-shell', 'chrome-linux/headless_shell', 'chrome-headless-shell-linux64/chrome-headless-shell']) {
    const candidate = join(cache, version, suffix); if (existsSync(candidate)) return candidate;
  }
  throw Error('Set SUNDAY_CHROMIUM or --browser=/path/to/chromium.');
}
class CDP {
  constructor(ws) {
    this.ws = ws; this.pending = new Map(); this.listeners = new Map(); this.counter = 0;
    ws.onclose=()=>{for(const request of this.pending.values()){clearTimeout(request.timeout);request.reject(Error('Browser socket closed'));}this.pending.clear();};
    ws.onmessage = e => {
      const message = JSON.parse(e.data);
      if (message.id) { const request = this.pending.get(message.id); if (request) { clearTimeout(request.timeout); this.pending.delete(message.id); message.error ? request.reject(Error(JSON.stringify(message.error))) : request.resolve(message.result); } }
      else for (const callback of this.listeners.get(message.method) || []) callback(message.params);
    };
  }
  call(method, params = {}) { return new Promise((resolve, reject) => { const id = ++this.counter; const timeout = setTimeout(() => { this.pending.delete(id); reject(Error(`CDP timeout: ${method}`)); }, 15000); this.pending.set(id, { resolve, reject, timeout }); this.ws.send(JSON.stringify({ id, method, params })); }); }
  on(method, callback) { const listeners = this.listeners.get(method) || []; listeners.push(callback); this.listeners.set(method, listeners); }
  async evaluate(expression) { const response = await this.call('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true }); if (response.exceptionDetails) throw Error(response.exceptionDetails.text + ': ' + response.exceptionDetails.exception?.description); return response.result?.value; }
}
async function until(expression, timeout = 8000) {
  const started = Date.now(); let value;
  while (Date.now() - started < timeout) { try { value = await page.evaluate(expression); if (value) return value; } catch {} await sleep(50); }
  throw Error(`Timed out waiting for ${expression.slice(0, 160)}; last=${JSON.stringify(value)}`);
}
function assert(ok, label, details = {}) { const check = { pass: Boolean(ok), label, ...details }; checks.push(check); console.log(`${ok ? 'PASS' : 'FAIL'} ${label}`); if (!ok) throw Error(label); }
async function check(label, action) { try { await action(); } catch (error) { if (!checks.some(c => c.label === label && !c.pass)) checks.push({ pass: false, label, error: String(error) }); console.log(`FAIL ${label}: ${error.message}`); } }
async function viewport(width, height = 1000, mobile = false) { await page.call('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile }); await page.call('Emulation.setTouchEmulationEnabled', { enabled: mobile, maxTouchPoints: 1 }); }
async function goto(path) { const url = base + path; await page.call('Page.navigate', { url }); await until(`location.href === ${JSON.stringify(url)} && document.readyState === 'complete'`); await sleep(150); }
async function rect(selector) { await page.evaluate(`document.querySelector(${JSON.stringify(selector)}).scrollIntoView({block:'center',inline:'center'})`); return page.evaluate(`(()=>{const r=document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect();return{x:r.x,y:r.y,width:r.width,height:r.height}})()`); }
async function click(selector) { const r = await rect(selector); const x = r.x + r.width / 2, y = r.y + r.height / 2; await page.call('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button: 'left', clickCount: 1 }); await page.call('Input.dispatchMouseEvent', { type: 'mouseReleased', x, y, button: 'left', clickCount: 1 }); }
async function touchTap(selector) { const r=await rect(selector);const touch={x:r.x+r.width/2,y:r.y+r.height/2,id:1,radiusX:2,radiusY:2,force:1};await page.call('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[touch]});await sleep(40);await page.call('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await sleep(100); }
async function key(key, type = 'keyDown') {
  const codes = { Enter: 13, ' ': 32, Escape: 27, ArrowRight: 39, ArrowLeft: 37 };
  // Chromium dispatches the native Enter keypress/default button click from CR text.
  const text = type === 'keyDown' && key === 'Enter' ? '\r' : undefined;
  await page.call('Input.dispatchKeyEvent', {
    type, key, code: key === ' ' ? 'Space' : key, windowsVirtualKeyCode: codes[key],
    nativeVirtualKeyCode: codes[key], text, unmodifiedText: text
  });
}
async function sample() { return page.evaluate(`window.__audioProof.sample()`); }
async function focusStage() { await rect('.instrument-surface'); await page.evaluate(`document.querySelector('.instrument-surface').focus()`); }
async function screenshot(name, full = false) { await page.evaluate("Promise.all([...document.images].map(async i=>{i.loading='eager';try{await i.decode()}catch{}}))");const metrics = await page.call('Page.getLayoutMetrics'); const size = metrics.cssContentSize; const params = { format: 'png', captureBeyondViewport: full, fromSurface: true }; if (full) params.clip = { x: 0, y: 0, width: size.width, height: size.height, scale: 1 }; const shot = await page.call('Page.captureScreenshot', params); const path = join(proofDir, name); await writeFile(path, Buffer.from(shot.data, 'base64')); screenshots.push(path); return path; }

const instrumentation = `(() => {
 const Native=window.AudioContext||window.webkitAudioContext;
 const contexts=[];
 window.__audioProof={contexts,sample(){return contexts.map(meta=>{const data=new Float32Array(meta.analyser?.fftSize||32);meta.analyser?.getFloatTimeDomainData(data);return{state:meta.context.state,peak:data.reduce((p,v)=>Math.max(p,Math.abs(v)),0),createdSources:meta.sources.length,scheduledSources:meta.sources.filter(s=>s.started).length,endedSources:meta.sources.filter(s=>s.ended).length,masterGain:meta.master?.gain.value}})}};
 if(!Native)return;
 function Instrumented(...args){const context=new Native(...args);const meta={context,sources:[],master:null,analyser:null};contexts.push(meta);const gain=context.createGain.bind(context);context.createGain=()=>{const node=gain();if(!meta.master){meta.master=node;meta.analyser=context.createAnalyser();meta.analyser.fftSize=2048;node.connect(meta.analyser);}return node;};for(const name of ['createOscillator','createBufferSource']){const create=context[name].bind(context);context[name]=()=>{const source=create();const item={started:false,ended:false};meta.sources.push(item);const start=source.start.bind(source);source.start=(...a)=>{item.started=true;return start(...a)};source.addEventListener('ended',()=>item.ended=true);return source;};}return context;}
 Instrumented.prototype=Native.prototype;window.AudioContext=Instrumented;if(window.webkitAudioContext)window.webkitAudioContext=Instrumented;
})();`;

try {
  if (!options.has('base')) {
    const mime = { '.html':'text/html', '.mjs':'application/javascript', '.js':'application/javascript', '.css':'text/css', '.json':'application/json', '.svg':'image/svg+xml', '.png':'image/png', '.xml':'application/xml' };
    server = createServer(async (request, response) => { try {
      const pathname = decodeURIComponent(new URL(request.url, base).pathname); let file = resolve(root, '.' + pathname);
      if (file !== root && !file.startsWith(root + sep)) { response.writeHead(403).end(); return; }
      if ((await stat(file)).isDirectory()) file = join(file, 'index.html');
      const bytes = await readFile(file); response.writeHead(200, { 'Content-Type': mime[extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-cache' }); response.end(bytes);
    } catch { response.writeHead(404).end('Not found'); } });
    await new Promise((resolve, reject) => { server.once('error', reject); server.listen(port, '127.0.0.1', resolve); });
  }
  const executable = await browserPath();
  browser = spawn(executable, ['--headless', '--disable-gpu', '--no-first-run', '--no-default-browser-check', `--remote-debugging-port=${cdpPort}`, `--user-data-dir=${profile}`, 'about:blank'], { stdio: ['ignore','ignore','pipe'] });
  let browserErrors='';browser.stderr.on('data',d=>browserErrors+=d);
  let targets;
  for (let i = 0; i < 100; i++) { try { targets = await (await fetch(`http://127.0.0.1:${cdpPort}/json/list`)).json(); if (targets.length) break; } catch {} await sleep(100); }
  if (!targets?.length) throw Error('Chromium failed to start: ' + browserErrors.slice(-1200));
  socket = new WebSocket(targets[0].webSocketDebuggerUrl); await new Promise((resolve,reject)=>{socket.onopen=resolve;socket.onerror=reject;}); page = new CDP(socket);
  await page.call('Page.enable'); await page.call('Runtime.enable'); await page.call('Network.enable');
  await page.call('Page.addScriptToEvaluateOnNewDocument', { source: instrumentation });
  page.on('Network.requestWillBeSent', event => requests.push({url:event.request.url,method:event.request.method,type:event.type}));
  page.on('Runtime.consoleAPICalled', event => { if(event.type==='error')consoleErrors.push(event.args.map(a=>a.value||a.description||'').join(' ')); });
  page.on('Runtime.exceptionThrown', event => consoleErrors.push(event.exceptionDetails.exception?.description || event.exceptionDetails.text));
  page.on('Log.entryAdded', event => { if(event.entry.level==='error')consoleErrors.push(event.entry.text); });
  await viewport(1200,630); await goto('/sunday/poster.svg');
  assert(await page.evaluate("!document.querySelector('parsererror') && document.documentElement.localName === 'svg'"), 'poster SVG parses without XML errors');
  const poster = await page.call('Page.captureScreenshot', { format:'png',fromSurface:true,clip:{x:0,y:0,width:1200,height:630,scale:1} });
  if (!options.has('preserve-poster')) {
    await writeFile(join(root,'sunday/poster.png'),Buffer.from(poster.data,'base64'));
    console.log('Poster PNG ready: ' + join(root,'sunday/poster.png'));
  }
  if (options.has('render-only')) { checks.push({pass:true,label:'1200 × 630 social poster rendered'}); }
  else {
    await check('responsive routes stay inside 320, 390, 768 and 1440 pixel viewports', async()=>{
      const layouts=[];
      for(const width of [320,390,768,1440]) {
        await viewport(width,width<768?844:1000,width<768);
        for(const path of ['/sunday/','/sunday/window/','/sunday/seam/','/sunday/cup/','/sunday/clock/','/sunday/catalog/','/sunday/studies/','/sunday/research/','/sunday/workbench/']) {
          await goto(path);const images=await page.evaluate("Promise.all([...document.images].map(async i=>{i.loading='eager';try{await i.decode()}catch{}return{src:i.getAttribute('src'),loaded:i.complete&&i.naturalWidth>0}}))");if(images.some(i=>!i.loaded))throw Error('Image did not load on '+path+': '+JSON.stringify(images));const layout=await page.evaluate(`({width:innerWidth,scroll:document.documentElement.scrollWidth,body:document.body.scrollWidth})`);layouts.push({width,path,...layout});
          if(layout.scroll>width+1||layout.body>width+1)throw Error('Overflow: '+JSON.stringify(layout)+' at '+path);
          const targets=await page.evaluate("[...document.querySelectorAll('button')].map(b=>{const r=b.getBoundingClientRect();return{name:b.getAttribute('aria-label')||b.textContent.trim(),width:r.width,height:r.height}}).filter(b=>b.width&&b.height)");if(targets.some(b=>b.width<44||b.height<44))throw Error('Small native button at '+path+': '+JSON.stringify(targets));
        }
      }
      assert(true,'responsive routes stay inside 320, 390, 768 and 1440 pixel viewports',{layouts});
      assert(true,'visible native buttons are at least 44 × 44 pixels in every tested viewport',{routeViewportCombinations:layouts.length});
    });
    await viewport(1440,1000);await goto('/sunday/');await screenshot('home-desktop.png',true);
    await viewport(390,844,true);await goto('/sunday/');await screenshot('home-mobile.png',true);
    for(const kind of ['window','seam','cup','clock']) {
      await check(kind+' native gesture, equivalent controls, score takeover and silence',async()=>{
        await viewport(1440,1000);await goto('/sunday/'+kind+'/');await screenshot(kind+'.png',true);
        const ax=await page.call('Accessibility.getFullAXTree');const axButtons=ax.nodes.filter(n=>n.role?.value==='button'&&!n.ignored);
        const domButtons=await page.evaluate("[...document.querySelectorAll('button')].filter(b=>b.getBoundingClientRect().width>0).length");
        assert(axButtons.length===domButtons&&axButtons.every(n=>n.name?.value?.trim()),kind+' exposes named native buttons in accessibility tree',{buttonCount:axButtons.length});
        const initial=await sample();assert(initial.length===0,kind+' has no audio context before interaction');
        const r=await rect('.instrument-surface');
        const point=(x,y)=>({x:r.x+x*r.width,y:r.y+y*r.height});
        const p=point(kind==='clock'?.5:.25,kind==='clock'?.15:.4);
        await page.call('Input.dispatchMouseEvent',{type:'mousePressed',...p,button:'left',clickCount:1});await sleep(100);
        if(kind==='seam')for(const x of [.35,.45,.55,.65,.75]){await page.call('Input.dispatchMouseEvent',{type:'mouseMoved',...point(x,.4),button:'left',buttons:1});await sleep(60);}
        if(kind==='clock')for(const [x,y] of [[.72,.24],[.8,.48],[.72,.7]]){await page.call('Input.dispatchMouseEvent',{type:'mouseMoved',...point(x,y),button:'left',buttons:1});await sleep(60);}
        await sleep(kind==='cup'?400:70);const active=await sample();assert(active[0]?.peak>0.00001,kind+' gesture produces real Web Audio output',{audio:active});
        await page.call('Input.dispatchMouseEvent',{type:'mouseReleased',...p,button:'left',clickCount:1});
        await click('[data-stop]');await sleep(180);assert((await sample())[0].peak===0,kind+' Stop releases audio');
        await focusStage();await key(kind==='cup'?' ':'ArrowRight');await sleep(kind==='cup'?400:50);
        assert((await sample())[0].peak>0.00001,kind+' keyboard equivalent sounds');await key(kind==='cup'?' ':'ArrowRight','keyUp');
        await click('[data-mute]');await sleep(180);assert((await sample())[0].peak===0,kind+' mute is silent');
        const beforeMuted=(await sample())[0].scheduledSources;await focusStage();await key('Enter');await key('Enter','keyUp');await sleep(80);
        assert((await sample())[0].scheduledSources===beforeMuted,kind+' muted gesture cannot create a sound');await click('[data-mute]');
        const alternative=kind==='window'?'[data-note]':kind==='cup'?'[data-hold-toggle]':'[data-step]';await click(alternative);await sleep(kind==='cup'?400:70);
        assert((await sample())[0].peak>0.00001,kind+' single-click alternative sounds');await click('[data-stop]');await sleep(120);
        await click('[data-demo]');await sleep(kind==='cup'?500:100);assert(await page.evaluate(`document.querySelector('[data-demo]').disabled`),kind+' score enters playback');
        await click(alternative);await sleep(kind==='cup'?400:70);assert(!(await page.evaluate(`document.querySelector('[data-demo]').disabled`)),kind+' manual control takes over written score');
        await key('Escape');await key('Escape','keyUp');await sleep(180);assert((await sample())[0].peak===0,kind+' Escape releases audio and score');
        assert((await sample())[0].masterGain<=.200001,kind+' master gain stays bounded');
      });
    }
    await check('native touch cancellation releases a held cup',async()=>{
      await viewport(390,844,true);await goto('/sunday/cup/');
      const r=await rect('.instrument-surface');const touch={x:r.x+r.width*.5,y:r.y+r.height*.5,id:1,radiusX:2,radiusY:2,force:1};
      // The first touch must explain explicit activation without creating audio.
      await page.call('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[touch]});await sleep(150);
      assert((await sample()).length===0,'first mobile touch stays uninitialized until Enable sound');
      assert((await page.evaluate("document.querySelector('[data-status]').textContent")).includes('Enable sound'),'first mobile touch explains sound activation');
      await page.call('Input.dispatchTouchEvent',{type:'touchCancel',touchPoints:[]});await sleep(120);
      assert((await sample()).every(context=>context.peak===0),'cancelled first touch stays silent');
      assert(await page.evaluate("Boolean(document.querySelector('[data-enable]'))"),'mobile has an explicit sound-enable tap');
      await touchTap('[data-enable]');
      assert((await sample())[0]?.state==='running'&&(await sample())[0]?.peak===0,'sound-enable tap unlocks without reviving cancelled sound');
      const r2=await rect('.instrument-surface');const touch2={...touch,x:r2.x+r2.width*.5,y:r2.y+r2.height*.5};
      await page.call('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[touch2]});await sleep(500);assert((await sample())[0]?.peak>0.00001,'touch hold sounds before cancellation',{audio:await sample()});
      await page.call('Input.dispatchTouchEvent',{type:'touchCancel',touchPoints:[]});await sleep(200);assert((await sample())[0]?.peak===0,'touchCancel releases cup immediately');
      assert((await page.evaluate("document.querySelector('[data-status]').textContent")).includes('cancelled'),'native pointercancel path reports cancellation');
    });
    await check('window, seam and clock respond to native mobile touch gestures',async()=>{
      for(const kind of ['window','seam','clock']){
        await viewport(390,844,true);await goto('/sunday/'+kind+'/');await touchTap('[data-enable]');
        const r=await rect('.instrument-surface');const point=(x,y)=>({x:r.x+r.width*x,y:r.y+r.height*y,id:1,radiusX:2,radiusY:2,force:1});
        await page.call('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[point(kind==='clock'?.5:.25,kind==='clock'?.15:.4)]});await sleep(60);
        if(kind==='seam')for(const x of [.35,.45,.55,.65,.75]){await page.call('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[point(x,.4)]});await sleep(60);}
        if(kind==='clock')for(const [x,y] of [[.72,.24],[.8,.48],[.72,.7]]){await page.call('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[point(x,y)]});await sleep(60);}
        await sleep(50);assert((await sample())[0]?.peak>0.00001,kind+' native touch produces sound');
        await page.call('Input.dispatchTouchEvent',{type:'touchCancel',touchPoints:[]});await sleep(180);assert((await sample())[0]?.peak===0,kind+' native cancellation stops sound');
      }
    });
    await check('reduced motion disables animated transitions while retaining playback',async()=>{
      await viewport(390,844,true);await page.call('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});await goto('/sunday/cup/');await click('[data-hold-toggle]');await sleep(400);
      const reduced=await page.evaluate(`({matches:matchMedia('(prefers-reduced-motion: reduce)').matches,animations:[...document.querySelectorAll('*')].filter(el=>{const s=getComputedStyle(el);return s.animationName!=='none'||parseFloat(s.transitionDuration)>0}).length,steam:[...document.querySelectorAll('[data-steam]')].map(el=>getComputedStyle(el).transform)})`);
      assert(reduced.matches&&reduced.animations===0&&reduced.steam.every(t=>t==='none'),'reduced motion suppresses animation',{reduced});assert((await sample())[0]?.peak>0.00001,'reduced motion preserves sound');await click('[data-stop]');
      await page.call('Emulation.setEmulatedMedia',{features:[]});
    });
    await check('page visibility loss cancels a held instrument',async()=>{
      await viewport(1440,1000);await goto('/sunday/cup/');await click('[data-hold-toggle]');await sleep(400);
      const target=await page.call('Target.createTarget',{url:'about:blank'});await page.call('Target.activateTarget',{targetId:target.targetId});await sleep(250);
      let hidden=await page.evaluate('document.hidden');
      if(!hidden) {
        // Headless Chromium may keep every tab visible; exercise the same event
        // through a test-only visibility getter, explicitly record this limit.
        await page.evaluate(`Object.defineProperty(document,'hidden',{configurable:true,get:()=>true});document.dispatchEvent(new Event('visibilitychange'))`);
      }
      await sleep(180);assert((await sample())[0].peak===0,'visibility loss stops cup',{nativeTabVisibility: hidden,syntheticFallback:!hidden});
      await page.call('Target.closeTarget',{targetId:target.targetId});await page.call('Page.bringToFront');
    });
    await check('offline installation saves all routes and playback survives offline reload',async()=>{
      await viewport(390,844,true);await goto('/sunday/window/');await click('[data-offline]');
      await until(`document.querySelector('[data-offline-status]').textContent.startsWith('Saved.')`,25000);
      await until(`Boolean(navigator.serviceWorker.controller)`,10000);
      const cached=await page.evaluate(`caches.keys().then(async names=>({names,urls:(await Promise.all(names.filter(n=>n.startsWith('rainy-sunday-')).map(async n=>(await(await caches.open(n)).keys()).map(r=>new URL(r.url).pathname)))).flat()}))`);
      await page.call('Network.emulateNetworkConditions',{offline:true,latency:0,downloadThroughput:0,uploadThroughput:0});
      const paths=['/sunday/','/sunday/window/','/sunday/seam/','/sunday/cup/','/sunday/clock/','/sunday/catalog/','/sunday/studies/','/sunday/research/','/sunday/workbench/'];
      for (const path of paths) {
        await goto(path);
        const selector = path === '/sunday/workbench/' ? 'main #surface' : 'main h1';
        assert(await page.evaluate(`Boolean(document.querySelector(${JSON.stringify(selector)}))`), 'offline route ' + path);
      }
      await goto('/sunday/window/');await click('[data-note]');await sleep(70);assert((await sample())[0]?.peak>0.00001,'offline reload produces sound');await click('[data-stop]');
      await page.call('Network.emulateNetworkConditions',{offline:false,latency:0,downloadThroughput:-1,uploadThroughput:-1});assert(cached.urls.length>=40,'offline cache contains local exhibition assets',{cached});
    });
    const { verifyWorkbench } = await import('./sunday-workbench-browser.mjs');
    await verifyWorkbench({ page, goto, viewport, rect, click, touchTap, key, screenshot, sleep, until, check, assert });
    const external=requests.filter(r=>r.url.startsWith('http')&&!r.url.startsWith(base+'/'));
    assert(external.length===0,'no third-party requests or paid inference requests',{external,totalRequests:requests.length});
    const writes=requests.filter(r=>r.method!=='GET');assert(writes.length===0,'ordinary reading and playing issue only GET requests',{writes});
    assert(consoleErrors.length===0,'no uncaught browser errors',{consoleErrors});
  }
} catch (error) { checks.push({pass:false,label:'browser suite setup/completion',error:String(error)});console.error(error); }
finally {
  const receipt={schema:'tone-bloom.browser-proof.v1',testedAt:new Date().toISOString(),base,status:checks.every(c=>c.pass)?'passed':'failed',checks,screenshots,requestCount:requests.length,consoleErrors,limitations:['Headless Chromium with emulated viewports and native CDP input, not a physical phone or screen-reader audit.','Audio analyser proves nonzero bounded browser output, not acoustic speaker/headphone loudness or end-to-end device latency.','Visibility test records whether native tab hiding worked; synthetic fallback is explicitly marked when required.','Offline proof covers scoped exhibition assets after explicit user-requested installation, not first-visit availability without a connection.']};
  await writeFile(join(proofDir,options.has('render-only')?'poster-proof.json':'browser-proof.json'),JSON.stringify(receipt,null,2)+'\n');
  if(page)try{await page.call('Browser.close')}catch{}
  socket?.close();
  // Chrome can still flush its profile after CDP closes; wait before removing it.
  if (browser && browser.exitCode === null && browser.signalCode === null) {
    const exited = new Promise(resolve => browser.once('exit', resolve));
    browser.kill('SIGTERM');
    await Promise.race([exited, sleep(1500)]);
    if (browser.exitCode === null && browser.signalCode === null) {
      browser.kill('SIGKILL');
      await Promise.race([exited, sleep(1500)]);
    }
  }
  if(server)await new Promise(r=>server.close(r));
  await rm(profile,{recursive:true,force:true,maxRetries:10,retryDelay:100});
  console.log(JSON.stringify({status:receipt.status,checks:checks.length,proofDir,failures:checks.filter(c=>!c.pass)},null,2));if(receipt.status!=='passed')process.exitCode=1;
}
