// Runs with the existing Magpie browser harness. All requests are intercepted.
// A second profile verifies the exact packet that the first one published to SQLite.
import assert from 'node:assert/strict';
import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { decode, PREFIX } from '../../public/towers/model.js';
import { places } from '../../public/towers/places.js';

const snap = async (p, name, widths=[1200,390]) => {
  if (!process.env.TOWER_SCREENSHOTS) return;
  for (const width of widths) {
    await p.setViewportSize({width,height:900});
    await p.evaluate(()=>{ window.scrollTo(0,0);return document.fonts.ready; });
    await p.screenshot({path:resolve(process.env.TOWER_SCREENSHOTS, name+'-'+width+'.png'),fullPage:false});
  }
  await p.setViewportSize({width:1200,height:920});
};
const checked = p => p.locator('#visit .eyebrow').filter({hasText:'Signature checked'}).waitFor();
const live = p => p.locator('.receipt-item').filter({hasText:'Verified live'}).waitFor();
const open = async (p,id) => {
  if (!await p.locator('#'+id).evaluate(el=>el.open)) await p.click('#'+id+' > summary');
};

export async function checkLightTowers({openProfile,base,checkOverflow}) {
  const {ctx,page:p} = await openProfile();
  const {ctx:listener,page:q} = await openProfile();
  const url = base+'/towers/';
  const writes = [], remote = [], scopes = [];
  p.on('request',r=>{
    if(r.method()==='PUT') writes.push(r.url());
    if(!r.url().startsWith(base+'/')) remote.push(r.url());
  });
  await p.addInitScript(()=>{
    Object.defineProperty(navigator,'clipboard',{value:{writeText:async text=>{window.copied=text;}}});
  });
  await p.route('https://officenoun.xyz/**',async route=>{
    if (route.request().url()==='https://officenoun.xyz/lot/street.json') {
      assert.equal(route.request().headers().referer,undefined);
      const body=process.env.TOWER_LOTS ? await readFile(process.env.TOWER_LOTS,'utf8') :
        JSON.stringify({buildings:[{no:1,name:'Toast',by:'the office',art:'FF8889-_'}]});
      return route.fulfill({body,contentType:'application/json',headers:{'Access-Control-Allow-Origin':'*'}});
    }
    const place=places.find(x=>x.image===route.request().url());
    if(!place)return route.abort();
    assert.equal(route.request().headers().referer,undefined);
    if(process.env.TOWER_ART) {
      const file=resolve(process.env.TOWER_ART,place.side==='d'?'dream-street':'turf',place.side+place.image.split('/').pop());
      await route.fulfill({body:await readFile(file),contentType:'image/webp'});
    } else {
      await route.fulfill({body:'<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12"><rect width="12" height="12" fill="blue"/></svg>',contentType:'image/svg+xml'});
    }
  });
  // Use the real Connect client and a disposable consent window, never a real account.
  await ctx.route(base+'/connect?*',async route=>{
    const query=new URL(route.request().url()).searchParams;
    scopes.push(query.get('scope'));
    assert.equal(query.get('client'),base);
    const msg={type:'pointcast:connect',code:'fixture',state:query.get('state')};
    await route.fulfill({contentType:'text/html',body:'<script>opener.postMessage('+JSON.stringify(msg)+',location.origin)</script>'});
  });
  await p.route(base+'/api/connect/token',async route=>{
    assert.deepEqual(route.request().postDataJSON(),{code:'fixture',client:base});
    await route.fulfill({json:{ok:true,sub:'private-id',card:{handle:'open-window',name:'Fixture Person',wallet:'private-wallet',bio:'private-bio',onchain:{owner:'private-owner'}}}});
  });

  await p.goto(url);
  await checked(p);
  await p.locator('#list a[href="#station=MH"]').waitFor();
  assert.equal((await p.locator('#visit .play').getAttribute('title')),'G D – E C');
  await p.click('#ring');
  await p.locator('#ring:disabled').waitFor();
  await p.click('#pause');
  await p.click('#sky');
  assert.equal(await p.locator('#sky span').textContent(),'Night');
  await p.click('#sky');await p.click('#sky');
  assert.deepEqual(remote,[]);
  const png = async (page,name) => {
    const [art]=await Promise.all([page.waitForEvent('download'),page.click('#visit .print')]);
    const file=await readFile(await art.path());
    assert.ok(file.includes(Buffer.from('PNG')));
    assert.equal(file.readUInt32BE(16),1440);
    assert.equal(file.readUInt32BE(20),940);
    if(process.env.TOWER_SCREENSHOTS) await writeFile(resolve(process.env.TOWER_SCREENSHOTS,name+'.png'),file);
  };
  await png(p,'mh-light');
  await checkOverflow(p,'light-towers-harbor');
  await snap(p,'harbor',[1200,768,390,320]);
  await p.click('#list a[href="#night-shift"]');
  await p.locator('#visit .eyebrow').filter({hasText:'Sample walk'}).waitFor();
  assert.equal(await p.locator('#shelf a').count(),4);
  assert.equal(await p.locator('#sky span').textContent(),'Night');
  assert.deepEqual(remote,[]);
  await p.click('#visit .heart');
  await p.click('#visit .heart');
  await p.locator('#visit button').filter({hasText:'Make a copy'}).click();
  await p.click('#cancel');
  assert.equal(await p.evaluate(()=>localStorage.getItem('pointcast:towers:draft:v1')),null);
  await p.click('#list a[href="#keep-going"]');
  await p.locator('#visit h2').filter({hasText:'Keep Going FM'}).waitFor();
  assert.equal(await p.locator('#shelf a').count(),5);
  assert.equal(await p.getAttribute('#visit .profile','href'),base+'/b/0306/');
  assert.equal(await p.getAttribute('#visit .play','title'),'C D E G A');
  assert.deepEqual(remote,[]);
  await p.locator('#visit button').filter({hasText:'Make a copy'}).click();
  await p.click('#accept');
  await p.locator('#workshop').waitFor();
  await open(p,'collection');
  await p.click('button[aria-label="Remove Catnip Music House"]');
  await p.selectOption('#add-plot','d759768');
  await p.click('#add');
  await p.click('#share');
  const remix = await p.evaluate(()=>window.copied);
  assert.deepEqual(decode(remix.slice(PREFIX.length)).plots,['d727996','a8','d692102','t1782','d759768']);
  await p.click('#discard');
  await p.click('#accept');
  await p.locator('#visit h2').filter({hasText:'My light'}).waitFor();
  console.log('PASS  Keep Going FM turns Block 0306 into a call and passes a changed street on without publishing');

  // Hold verification while someone types their next destination.
  const mhFile = base+'/mh/station.json';
  const address = 'pc://tezos/KT1RJ6PbjHpwc3M5rw5s2Nbmefwbuwbdxton/759768';
  let release;
  const gate = new Promise(resolve => { release = resolve; });
  await p.route(mhFile, async route => { await gate; await route.fallback(); });
  const pending = p.waitForRequest(mhFile);
  try {
    await p.click('#close-editor');
    await pending;
    await p.fill('#address',address);
  } finally { release(); }
  await checked(p);
  await p.unroute(mhFile);
  assert.equal(await p.inputValue('#address'),address,'A late station check must leave the next address intact');
  await p.press('#address','Enter');
  await p.locator('#visit h2').filter({hasText:'Rhapsody Radio House'}).waitFor();
  assert.equal(await p.locator('#list .stop').count(),52);
  assert.equal(await p.locator('#list .gap').count(),1);
  assert.equal(await p.locator('#street img').count(),3);
  await p.fill('#search','no. 42');
  assert.equal(await p.locator('#list .stop').count(),2);
  await p.fill('#search','');
  await checkOverflow(p,'dream-street');
  await snap(p,'dream',[1200,390]);
  await p.fill('#address','pc://ethereum/0x55d89273143de3de00822c9271dbcbd9b44b44c6/1782');
  await p.press('#address','Enter');
  await p.locator('#visit h2').filter({hasText:'Office'}).waitFor();
  await p.click('#next');
  await p.locator('#visit p').filter({hasText:'26 minutes'}).waitFor();
  await p.click('#visit .heart');
  await p.click('#saved-link');
  await p.locator('#list a[href="#place=t3912"]').click();
  await p.locator('#visit h2').filter({hasText:'Donut Shop'}).waitFor();
  await checkOverflow(p,'turf-stops');
  await snap(p,'turf');
  assert.ok(remote.every(u=>places.some(x=>x.image===u)));
  console.log('PASS  signed MH call, both streets, address bar, gap, duplicate numbers, coordinate game and saved stops');

  await p.click('#visit .primary');
  await p.waitForURL(url+'#build');
  await p.waitForFunction(()=>!!window.PointCast);
  await p.setViewportSize({width:320,height:605});
  for(const [shortcut,target] of [['to-edit','workshop'],['to-share','share'],['to-preview','window']]) {
    await p.click('#'+shortcut);
    assert.equal(await p.evaluate(()=>document.activeElement.id),target);
    const bounds=await p.locator('#'+target).boundingBox();
    assert.ok(bounds.y>=50 && bounds.y<550,shortcut+' clears the sticky tabs');
    assert.equal(new URL(p.url()).hash,'#build');
  }
  await p.setViewportSize({width:1200,height:920});
  await p.click('#connect');
  await p.locator('#identity button').filter({hasText:'Fixture Person'}).waitFor();
  assert.equal(await p.inputValue('#light-name'),'My light');
  await p.locator('#identity button').filter({hasText:'Fixture Person'}).click();
  assert.deepEqual(scopes,['card']);
  assert.equal(await p.inputValue('#light-name'),'Fixture Person');
  assert.equal(await p.inputValue('#web'),'');
  assert.doesNotMatch(await p.evaluate(()=>JSON.stringify(localStorage)),/private-(owner|wallet|id|bio)/);
  await p.click('#identity .link');
  await p.fill('#light-name','Whistle Point');
  await p.fill('#message','Listen for the ferry <b>at dusk</b>.');
  await p.getByRole('button',{name:'Observatory',exact:true}).click();
  await p.getByRole('button',{name:'Mint',exact:true}).click();
  await open(p,'art');
  await p.click('#clear-flag');
  await p.locator('#flag button').first().focus();
  await p.keyboard.press('ArrowRight');
  await p.keyboard.press('Space');
  assert.equal(await p.locator('#flag button').nth(1).getAttribute('aria-pressed'),'true');
  await p.click('#pattern');
  await p.locator('#notes select').first().selectOption('3');
  await open(p,'collection');
  assert.equal(await p.locator('#plot-list .row').count(),3);
  await p.locator('#plot-list button[aria-label="Move up Donut Shop"]').click();
  await p.click('#get-lots');
  await p.selectOption('#lot','a1');
  await p.click('#add-lot');
  await p.click('.show-street');
  await p.locator('#parade canvas').waitFor();
  assert.equal(await p.locator('#parade img').count(),3);
  await snap(p,'mix');
  await p.click('#close-street');
  await open(p,'door');
  await p.selectOption('#block','0300');
  assert.equal(await p.inputValue('#web'),'#0300');
  await p.click('#door details summary');
  await p.selectOption('#network','ethereum');
  await p.fill('#contract','0x55d89273143de3de00822c9271dbcbd9b44b44c6');
  await p.fill('#token','1782');
  await p.click('#use-token');
  assert.ok((await p.inputValue('#web')).endsWith('/1782'));
  await p.fill('#web','javascript:alert(1)');
  assert.ok(await p.isDisabled('#share'));
  assert.equal(await p.getAttribute('#broadcast','href'),null);
  await p.fill('#web','https://example.test/'+'z'.repeat(500));
  assert.equal(await p.getAttribute('#broadcast','href'),null);
  assert.ok(await p.isEnabled('#share'));
  await p.fill('#web','station/mh');
  assert.equal(await p.getAttribute('#visit .profile','href'),'#station=MH');
  await p.fill('#web','https://example.test/my-porch');
  await open(p,'time');
  await p.fill('#meet','2030-11-05T18:15');
  const [ics]=await Promise.all([p.waitForEvent('download'),p.click('.meeting button')]);
  assert.match(await readFile(await ics.path(),'utf8'),/BEGIN:VEVENT\r\nUID:light-.+@pointcast\.xyz/);
  await p.click('#share');
  const card=await p.evaluate(()=>window.copied);
  assert.ok(card.startsWith(PREFIX));
  const body=decode(card.slice(PREFIX.length));
  await png(p,'visitor-light');
  if(process.env.TOWER_SCREENSHOTS) await writeFile(resolve(process.env.TOWER_SCREENSHOTS,'visitor-light.txt'),card);
  assert.equal(body.design,2);
  assert.equal(body.lamp,2);
  assert.deepEqual(body.plots,['d759768','t3912','t1782','a1']);
  assert.equal(body.name,'Whistle Point');
  assert.doesNotMatch(JSON.stringify(body),/private-|Fixture Person|open-window/);
  assert.deepEqual(writes,[]);
  await checkOverflow(p,'tower-workshop-open');
  await snap(p,'studio',[1200,390,320]);
  await p.reload();
  assert.equal(await p.inputValue('#light-name'),'Whistle Point');
  assert.equal(await p.inputValue('#meet'),'2030-11-05T18:15');
  console.log('PASS  Connect scope, opt-in name, flag keys, chime, street order, Block, contract, capacity, calendar and local draft');

  await q.goto(url+'#build');
  await q.fill('#light-name','My own place');
  await q.goto(card);
  await q.locator('#visit h2').filter({hasText:'Whistle Point'}).waitFor();
  assert.match(await q.locator('#visit .eyebrow').textContent(),/unsigned/);
  assert.equal(await q.locator('#visit p b').count(),0);
  await q.click('#build');
  assert.equal(await q.inputValue('#light-name'),'My own place');
  await q.goto(url+'#light=bad');
  await q.locator('#status[data-error]').waitFor();
  await q.click('#build');
  assert.equal(await q.inputValue('#light-name'),'My own place');
  const other=await ctx.newPage();
  await other.goto(url+'#build');
  await other.fill('#light-name','Edited next door');
  await p.locator('#conflict').waitFor();
  await p.fill('#light-name','Keep this light');
  assert.equal(await other.evaluate(()=>JSON.parse(atob(localStorage.getItem('pointcast:towers:draft:v1').slice(2).replace(/-/g,'+').replace(/_/g,'/')))[0]),'Edited next door');
  await p.click('#load-newer');
  assert.equal(await p.inputValue('#light-name'),'Edited next door');
  await other.close();
  await p.fill('#light-name','Whistle Point');
  assert.deepEqual(writes,[]);
  console.log('PASS  unsigned and malformed postcards preserve visitor drafts, concurrent updates require a choice');

  await p.click('#broadcast');
  await p.locator('#tower-review').waitFor();
  assert.equal(await p.inputValue('#code'),'');
  assert.match(await p.locator('#tower-preview').textContent(),/Whistle Point[\s\S]*my-porch/);
  await p.fill('#code','LIGHT8');
  await p.locator('#code-availability').filter({hasText:'Available'}).waitFor();
  await checkOverflow(p,'tower-magpie-review');
  assert.deepEqual(writes,[]);
  await p.fill('#title','Edited');
  assert.ok(await p.isDisabled('#sign'));
  await p.fill('#title','Light Tower · Whistle Point');
  await p.click('#sign');await live(p);
  assert.deepEqual(writes,[base+'/api/stations/LIGHT8']);
  await q.goto(base+'/s/LIGHT8/');
  await q.locator('#badge[data-checked]').waitFor();
  await q.locator('a[href^="/towers/#light="]').waitFor();
  await checkOverflow(q,'tower-station-host');
  await q.locator('a[href="/towers/#station=LIGHT8"]').click();
  await checked(q);
  assert.equal(await q.locator('#visit h2').textContent(),'Whistle Point');
  await snap(q,'station',[1200,390]);
  // Keep a real earlier packet to exercise the rollback guard after the reset.
  const localRecord = () => q.evaluate(async()=>{
    const lib = await import('/sparrow-stations/library.js'), db=await lib.openLibrary();
    try { return await lib.lookup(db,'LIGHT8'); } finally {db.close();}
  });
  assert.equal(await localRecord(),null);
  await q.click('#visit .follow');
  await q.locator('#visit .following').waitFor();
  const saved = await localRecord();
  assert.equal(saved.read,0);
  assert.equal(saved.pin.height,3);
  const [eventFile] = await Promise.all([q.waitForEvent('download'),q.click('.meeting button')]);
  assert.match(await readFile(await eventFile.path(),'utf8'),/URL:https:\/\/pointcast.xyz\/towers\/#station=LIGHT8/);
  assert.equal(await q.locator('#shelf a').count(),4);
  await q.emulateMedia({reducedMotion:'reduce'});
  await q.click('.west');
  await q.locator('#walk').waitFor();
  assert.equal(await q.locator('#street img').count(),0);
  await q.locator('#art-credit button').waitFor();
  await q.fill('#address','turf/1782');
  await q.emulateMedia({reducedMotion:'no-preference'});
  // This second profile blocks third-party art. Watch the motion control
  // disappear instead of racing the unavailable image's fallback text.
  await q.locator('#art-credit button').waitFor({state:'detached'});
  assert.equal(await q.inputValue('#address'),'turf/1782');
  await q.click('#walk a[href="#harbor"]');

  await p.click('#leave-tower');
  await p.fill('#title','A regular program');
  await p.fill('#note','Tonight at the pier.');
  await p.click('#sign');await live(p);
  await q.goto(url+'#station=LIGHT8');
  await q.locator('#visit a').filter({hasText:'A regular program'}).waitFor();
  assert.equal(await q.locator('#visit h2').textContent(),'Whistle Point');
  assert.equal((await localRecord()).pin.height,3);
  assert.equal((await localRecord()).read,0);
  await q.locator('#visit .follow').filter({hasText:'Save new shows'}).click();
  await q.locator('#visit .following').waitFor();
  assert.equal((await localRecord()).pin.height,5);
  assert.equal((await localRecord()).read,0);
  await p.click('#standard-light');
  await p.locator('#tower-preview').filter({hasText:'standard light'}).waitFor();
  await p.click('#sign');await live(p);
  await q.reload();await checked(q);
  assert.equal(await q.locator('#visit h2').textContent(),'LIGHT8');
  assert.equal(await q.locator('#shelf .meeting').count(),0);
  assert.equal(writes.length,3);
  const stationFile=base+'/s/LIGHT8/station.json';
  await q.route(stationFile,route=>route.fulfill({body:saved.text,contentType:'application/json'}));
  await q.reload();
  await q.locator('#visit .eyebrow').filter({hasText:'unverified'}).waitFor();
  assert.equal(await q.locator('#visit .follow').count(),0);
  assert.equal((await localRecord()).pin.height,5);
  await q.unroute(stationFile);
  console.log('PASS  local Sparrow subscriptions keep unread counts, reject older signed packets and preserve the saved tip');
  assert.ok(remote.every(u=>u==='https://officenoun.xyz/lot/street.json'||places.some(x=>x.image===u)));
  console.log('PASS  owner review, signed broadcast, checked hosted page, second profile, ordinary show and signed reset');
  await ctx.close();await listener.close();
  await checkFallbacks({openProfile,base,url});

  const status = await openProfile();
  try {
    const page = status.page;
    await page.goto(base+'/status/#contracts');
    const records = page.locator('#contracts');
    await records.locator('table').waitFor();
    assert.equal(await records.locator('th[scope="row"]').count(), 8);
    const links = records.locator('.agent__role a');
    assert.ok(await links.count() > 2);
    assert.ok(await links.evaluateAll(nodes => nodes.every(a => getComputedStyle(a).textDecorationLine.includes('underline'))));
    await page.evaluate(() => document.fonts.ready);
    for (const width of [320, 390, 540, 750, 1200]) {
      await page.setViewportSize({width,height:840});
      assert.ok(await records.locator('table a').evaluateAll(nodes => nodes.every(a =>
        a.getBoundingClientRect().height >= 24)), 'Small contract link at '+width+'px');
      assert.ok(await records.locator('a').evaluateAll(nodes => nodes.every(a =>
        a.getBoundingClientRect().right <= innerWidth && a.getBoundingClientRect().left >= 0)), 'Contract link outside '+width+'px');
    }
    console.log('PASS  contract receipt links are underlined in prose and fit the narrowest screen');
  } finally {
    await status.ctx.close();
  }
}

async function checkFallbacks({openProfile,base,url}) {
  const {ctx,page:p}=await openProfile();
  const requests=[];
  p.on('request',r=>requests.push([r.method(),r.url()]));
  await p.addInitScript(()=>{
    // Simulate a browser without persistent storage / clipboard access.
    for (const key of ['localStorage','indexedDB']) Object.defineProperty(window,key,{get(){throw new Error('Storage disabled')}});
    Object.defineProperty(navigator,'clipboard',{value:undefined});
  });
  await p.route(base+'/api/stations?*',r=>r.fulfill({status:503,body:'Unavailable'}));
  await p.goto(url);
  await p.locator('#visit .eyebrow').filter({hasText:'Signature checked'}).waitFor();
  await p.locator('#more').filter({hasText:'Retry directory'}).waitFor();
  await p.click('#visit .heart');
  await p.locator('#status[data-error]').waitFor();
  await p.click('#build');
  await p.fill('#light-name','Any lamp');
  assert.equal(await p.locator('#storage').textContent(),'In this tab only');
  await p.click('#share');await p.locator('#manual-copy').waitFor();
  const copied=await p.inputValue('#manual-copy');
  assert.ok(copied.startsWith(url+'#light=1.'));
  await p.click('#accept');
  await p.goto(copied);
  await p.locator('#visit h2').filter({hasText:'Any lamp'}).waitFor();
  assert.deepEqual(requests.filter(([method,address])=>method!=='GET'||!address.startsWith(base+'/')),[]);
  console.log('PASS  no storage, no clipboard, directory outage, manual sharing and signed fallback');
  await ctx.close();

  // Exercise a full redirect when a mobile browser declines to open a popup.
  const {ctx:c,page:q}=await openProfile();
  const calls=[];
  await q.addInitScript(()=>{ window.open=()=>null;Object.defineProperty(navigator,"clipboard",{value:undefined}); });
  await q.route(base+'/connect?*',r=>{
     const uri=new URL(r.request().url()), params=uri.searchParams;
     assert.equal(params.get('scope'),'card');assert.equal(params.get('redirect_uri'),url+'#build');
     assert.equal(params.get('mode'),'redirect');
     const target=new URL(params.get('redirect_uri'));target.searchParams.set('pc_code','temporary-return');target.searchParams.set('pc_state',params.get('state'));
     return r.fulfill({contentType:'text/html',body:'<script>location.replace('+JSON.stringify(target.href)+')</script>'});
  });
  await q.route(base+'/api/connect/token',r=>{
     calls.push(r.request().postDataJSON());
     return r.fulfill({json:{ok:true,sub:'subject-1',card:{handle:'little-desk',name:'Little Desk',wallet:'ignored-1',onchain:{owner:'ignored-2'}}}});
  });
  await q.goto(url+'#build');
  await q.fill('#light-name','My own desk');
  await q.waitForFunction(()=>!!window.PointCast);await q.click('#connect');
  await q.locator('#identity button').filter({hasText:'@little-desk'}).waitFor();
  assert.equal(q.url(),url+'#build');assert.equal(await q.inputValue('#light-name'),'My own desk');
  assert.equal(await q.inputValue('#web'),'');
  await q.locator('#identity button').filter({hasText:'@little-desk'}).click();
  assert.equal(await q.inputValue('#web'),base+'/shortwave#@little-desk');
  assert.equal(calls.length,1);assert.deepEqual(calls[0],{code:'temporary-return',client:base});
  await q.reload();
  assert.equal(await q.inputValue('#web'),base+'/shortwave#@little-desk');
  assert.equal(calls.length,1);assert.equal(await q.locator('#identity button').count(),0);
  console.log('PASS  blocked popup returns by redirect, exchanges once, strips the code, keeps the draft and applies only the chosen profile link');

  await q.fill('#light-name','Shelter');await q.fill('#message','🏝'.repeat(120));
  assert.equal(await q.getAttribute('#broadcast','href'),null);
  await q.click('#share');
  await q.click('#accept');
  await q.fill('#message','Edited');
  await open(q,'door');
  await q.fill('#web','https://example.test/'+('x'.repeat(1700)));
  await q.click('#visit .print');
  await q.locator('#status').filter({hasText:'too long'}).waitFor();
  assert.ok(await q.isEnabled('#share'));assert.equal(await q.getAttribute('#broadcast','href'),null);
  console.log('PASS  very long Unicode text and links preserve copy while skipping printing or an oversized signed show');
  await c.close();
}
