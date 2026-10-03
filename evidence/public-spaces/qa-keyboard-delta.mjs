import { chromium } from '/tmp/pointcast-rocks-browser-20261001/node_modules/playwright/index.mjs';
import fs from 'node:fs/promises';
const out='/tmp/public-spaces-qa';
const base='http://127.0.0.1:4342';
const delta={startedAt:new Date().toISOString(),base,scope:'Focused CSS/keyboard/hash-scroll delta on the same scoped portable preview; all completed independent checks preserved.',checks:[],screenshots:[],screenshotErrors:[],keyTrace:[]};
const check=(name,pass,evidence)=>delta.checks.push({name,pass:Boolean(pass),evidence});
let browser;
try {
  browser=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true,timeout:30000,args:['--no-sandbox','--disable-dev-shm-usage']});
  console.log('Delta: Chrome launched');
  const context=await browser.newContext({viewport:{width:1440,height:1000},deviceScaleFactor:1});
  const page=await context.newPage();
  const response=await page.goto(`${base}/public-spaces/`,{waitUntil:'domcontentloaded',timeout:45000});
  if(response.status()!==200)throw new Error(`Draft HTTP${response.status()}`);
  await page.waitForSelector('[data-public-spaces][data-ready="true"]',{timeout:20000});
  const atlas=await (await context.request.get(`${base}/public-spaces.json`)).json();
  const select=page.locator('[data-compare="a"]');
  await select.focus();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Shift+Tab');
  const focus=await select.evaluate(el=>({focusVisible:el.matches(':focus-visible'),outline:getComputedStyle(el).outline,outlineColor:getComputedStyle(el).outlineColor,outlineWidth:getComputedStyle(el).outlineWidth,outlineOffset:getComputedStyle(el).outlineOffset}));
  check('Comparison control uses the corrected acid focus outline',focus.focusVisible&&focus.outlineColor==='rgb(220, 232, 97)'&&parseFloat(focus.outlineWidth)===3,{focus,expectedColor:'rgb(220, 232, 97)',cssSelector:'.ps .ps-comparison :focus-visible'});
  const beforeValue=await select.inputValue();
  for(const key of ['Space','ArrowDown','Enter']) {
    await page.keyboard.press(key);
    delta.keyTrace.push({key,value:await select.inputValue()});
  }
  let afterValue=await select.inputValue();
  let method='Space opens the native select; ArrowDown and Enter choose the next option';
  if(afterValue===beforeValue) {
    await page.keyboard.press('Escape');
    await select.focus();
    await page.keyboard.press('o');
    delta.keyTrace.push({key:'o (native typeahead)',value:await select.inputValue()});
    afterValue=await select.inputValue();
    method='The popup key sequence retained its current value in this headless session; closed-select native keyboard typeahead o chooses Oodi';
  }
  await page.keyboard.press('Escape');
  const c=atlas.cases.find(c=>c.id===afterValue);
  const article=page.locator('[data-comparison] article').first();
  const heading=await article.locator('h3').textContent();
  const refs=await article.locator('.ps-evidence a').evaluateAll(els=>els.map(el=>el.getAttribute('href')));
  const details=await article.locator('dd').allTextContents();
  check('Native keyboard select changes comparison, details and evidence links with visible focus',focus.focusVisible&&beforeValue!==afterValue&&heading===c?.name&&JSON.stringify(refs)===JSON.stringify(c?.sourceIds.map(id=>`#source-${id}`))&&JSON.stringify(details)===JSON.stringify(['participation','exclusion','care','lesson'].map(k=>c?.[k])),{selectFocus:focus,beforeValue,afterValue,method,keyTrace:delta.keyTrace,actualHeading:heading,actualRefs:refs,actualDetails:details,liveStatus:await page.locator('[data-compare-status]').textContent()});
  await select.scrollIntoViewIfNeeded();
  try { await page.screenshot({path:`${out}/keyboard-comparison-focus.png`,timeout:15000});delta.screenshots.push('keyboard-comparison-focus.png'); } catch(e){delta.screenshotErrors.push(e.message);}
  console.log(`Delta: keyboard ${beforeValue} → ${afterValue}; ${focus.outlineColor}`);
  const first=atlas.cases[0];
  const second=atlas.cases.find(c=>c.kind!=='park'&&c.id!==first.id);
  const scrollEvidence=[];
  for(const [mechanism,c]of [['timeline-click',first],['hash-change',second]]) {
    await page.locator('[data-filter="park"]').click();
    const hiddenBefore=await page.locator(`#case-${c.id}`).isHidden();
    if(mechanism==='timeline-click') await page.locator(`.ps-timeline a[href="#case-${c.id}"]`).click();
    else await page.evaluate(id=>{location.hash=`#case-${id}`},c.id);
    await page.waitForFunction(id=>{const el=document.getElementById(`case-${id}`);const r=el.getBoundingClientRect();return !el.hidden&&r.top>=-1&&r.top<=80;},c.id,{timeout:5000});
    const geometry=await page.locator(`#case-${c.id}`).evaluate(el=>({top:el.getBoundingClientRect().top,bottom:el.getBoundingClientRect().bottom,viewportHeight:innerHeight,hidden:el.hidden}));
    scrollEvidence.push({mechanism,id:c.id,hiddenBefore,geometry,pressed:await page.locator('[data-filter][aria-pressed="true"]').getAttribute('data-filter'),hash:new URL(page.url()).hash});
  }
  check('Timeline and changed case fragments reveal their card at the visible scroll target',scrollEvidence.every(e=>e.hiddenBefore&&!e.geometry.hidden&&e.geometry.top>=-1&&e.geometry.top<=80&&e.pressed==='all'&&e.hash===`#case-${e.id}`),scrollEvidence);
  console.log('Delta: click/hash scroll targets checked');
  await context.close();
}catch(e){delta.fatal={message:e.message,stack:e.stack};}
finally {
  await browser?.close();
  delta.finishedAt=new Date().toISOString();
  delta.summary={passed:delta.checks.filter(c=>c.pass).length,failed:delta.checks.filter(c=>!c.pass).length,fatal:Boolean(delta.fatal)};
  await fs.writeFile(`${out}/keyboard-delta.json`,JSON.stringify(delta,null,2));
  if(!delta.fatal&&delta.summary.failed===0){
    const report=JSON.parse(await fs.readFile(`${out}/report.json`,'utf8'));
    const keyboardName='Native keyboard select changes comparison, details and evidence links with visible focus';
    const original=report.checks.find(c=>c.name===keyboardName);
    report.originalKeyboardTestSetup={result:original,reason:'ArrowDown followed by Enter retained the current value in the headless session. The focused delta verifies an explicit popup sequence, then successful native closed-select keyboard typeahead.'};
    report.checks=report.checks.filter(c=>c.name!==keyboardName);
    report.checks.push(...delta.checks);
    report.focusedDelta={file:'keyboard-delta.json',startedAt:delta.startedAt,finishedAt:delta.finishedAt};
    report.screenshots=[...new Set([...report.screenshots,...delta.screenshots])];
    report.summary={passed:report.checks.filter(c=>c.pass).length,failed:report.checks.filter(c=>!c.pass).length,fatal:Boolean(report.fatal)};
    await fs.writeFile(`${out}/report.json`,JSON.stringify(report,null,2));
    const md=['# Public spaces browser QA','',`Base: ${report.base}`,`Scope: ${report.scope}`,`Completed suite: ${report.finishedAt}`,`Focused keyboard/focus/hash delta: ${delta.finishedAt}`,`Result: ${report.summary.passed} passed, ${report.summary.failed} failed, ${report.screenshotErrors.length} screenshot warnings`,'',...report.checks.map(c=>`- ${c.pass?'PASS':'FAIL'} — ${c.name}`),'',...report.skipped.map(s=>`- SKIPPED — ${s.check}: ${s.reason}`),'','## Reproduce','', '`PUBLIC_SPACES_PORTABLE=1 PUBLIC_SPACES_BASE_URL=http://127.0.0.1:4342 node /tmp/public-spaces-qa/qa.mjs`','', '`node /tmp/public-spaces-qa/qa-keyboard-delta.mjs`','', 'The focused delta preserves previously completed independent checks and updates the keyboard result after the focus CSS correction. Original key-sequence evidence is retained in report-native-select-first-key-sequence.json.','', 'Earlier full-page capture failed because of Chrome load/limits; viewport captures were successful and do not abort behavioral QA.','', 'Detailed evidence: report.json, keyboard-delta.json, nineteen PNG viewport crops, room-for-a-public-field-note.txt.','', 'Related PointCast/UES routes are not staged in this portable fixture. Native crosslinks were verified separately by the parent. This is not a full integration build or a publication check.'];
    await fs.writeFile(`${out}/report.md`,md.join('\n')+'\n');
  }
  console.log(JSON.stringify(delta,null,2));
  process.exitCode=delta.summary.failed||delta.fatal?1:0;
}
