import { chromium } from '/tmp/pointcast-rocks-browser-20261001/node_modules/playwright/index.mjs';
import fs from 'node:fs/promises';
import path from 'node:path';

const base = process.env.PUBLIC_SPACES_BASE_URL || 'http://127.0.0.1:4341';
const portable = process.env.PUBLIC_SPACES_PORTABLE === '1';
const out = '/tmp/public-spaces-qa';
await fs.mkdir(out, { recursive: true });
const report = { startedAt: new Date().toISOString(), base, scope: portable ? 'Scoped portable preview made from actual Astro-rendered HTML, original CSS/art, same feature module and final atlas JSON; this is not a full integration build.' : 'Actual Astro development route', checks: [], viewports: [], screenshots: [], screenshotErrors: [], consoleErrors: [], pageErrors: [], failedRequests: [], resourceErrors: [], skipped: [] };
const check = (name, pass, evidence) => report.checks.push({ name, pass: Boolean(pass), evidence });
const capture = async (p, filename) => {
  try {
    await p.screenshot({ path: path.join(out, filename), timeout: 15000 });
    report.screenshots.push(filename);
  } catch (e) {
    report.screenshotErrors.push({ filename, error: e.message });
    console.log(`QA: best-effort screenshot skipped ${filename}`);
  }
};
let browser;
let page;
try {
  browser = await chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true, timeout: 30000, args: ['--no-sandbox', '--disable-dev-shm-usage'] });
  console.log('QA: Chrome launched');
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1, acceptDownloads: true });
  page = await context.newPage();
  page.on('console', m => { if (m.type() === 'error') report.consoleErrors.push({ text: m.text(), location: m.location() }); });
  page.on('pageerror', e => report.pageErrors.push(e.message));
  page.on('requestfailed', r => report.failedRequests.push({ url: r.url(), error: r.failure()?.errorText }));
  page.on('response', r => { if (r.status() >= 400) report.resourceErrors.push({ url: r.url(), status: r.status() }); });
  const response = await page.goto(`${base}/public-spaces/`, { waitUntil: 'domcontentloaded', timeout: 45000 });
  console.log(`QA: draft route HTTP ${response?.status()}`);
  check('Draft page returns 200', response?.status() === 200, response?.status());
  if (response?.status() !== 200) {
    await page.screenshot({ path: path.join(out, 'server-error.png'), fullPage: true });
    await fs.writeFile(path.join(out, 'server-error.html'), await page.content());
    report.screenshots.push('server-error.png');
    throw new Error(`Draft route responded HTTP ${response?.status()}`);
  }
  await capture(page, 'initial-desktop-hero.png');
  await page.waitForSelector('[data-public-spaces][data-ready="true"]', { timeout: 45000 });
  await page.evaluate(() => document.fonts.ready);
  const dataResponse = await context.request.get(`${base}/public-spaces.json`);
  const atlas = await dataResponse.json();
  console.log(`QA: JSON ${atlas.cases.length} historical / ${atlas.localCases.length} local / ${atlas.sources.length} sources`);
  check('JSON endpoint succeeds and identifies a non-authorized draft', dataResponse.status() === 200 && atlas.status === 'local-review-draft' && atlas.publicationAuthorized === false, { status: dataResponse.status(), contentType: dataResponse.headers()['content-type'], statusValue: atlas.status, publicationAuthorized: atlas.publicationAuthorized, cases: atlas.cases.length, localCases: atlas.localCases.length });
  const sourceIds = atlas.sources.map(s => s.id);
  const allCaseRefs = [...atlas.cases, ...atlas.localCases].flatMap(c => c.sourceIds);
  const unknownRefs = allCaseRefs.filter(id => !sourceIds.includes(id));
  const missingAnchors = await page.evaluate(ids => ids.filter(id => !document.getElementById(`source-${id}`)), [...new Set(allCaseRefs)]);
  check('All case source references resolve to JSON source entries and page anchors', unknownRefs.length === 0 && missingAnchors.length === 0, { unknownRefs, missingAnchors, sourceCount: sourceIds.length });
  check('JSON image credits exist', Boolean(atlas.imageCredits?.description && atlas.imageCredits?.interpretation && atlas.imageCredits?.files?.length), atlas.imageCredits);
  const creditedAssets = [];
  for (const file of atlas.imageCredits.files) {
    const r = await context.request.get(`${base}/images/public-spaces/${file}`);
    creditedAssets.push({ file, status: r.status(), contentType: r.headers()['content-type'], bytes: (await r.body()).length });
  }
  check('Every credited image asset including the social image is served successfully', creditedAssets.every(a => a.status === 200 && a.bytes > 0), creditedAssets);

  for (const { width, height, label } of [
    { width: 1440, height: 1000, label: 'desktop-1440' },
    { width: 768, height: 1024, label: 'tablet-768' },
    { width: 390, height: 844, label: 'mobile-390' },
    { width: 320, height: 720, label: 'mobile-320' },
  ]) {
    await page.setViewportSize({ width, height });
    await page.evaluate(async () => {
      for (const img of document.images) { img.loading = 'eager'; }
      await Promise.all(Array.from(document.images).map(img => img.decode().catch(() => {})));
      window.scrollTo(0, 0);
    });
    const dimensions = await page.evaluate(() => ({ viewport: window.innerWidth, documentWidth: document.documentElement.scrollWidth, bodyWidth: document.body.scrollWidth, documentHeight: document.documentElement.scrollHeight, clippedElements: [...document.querySelectorAll('.ps *')].filter(e => { const r = e.getBoundingClientRect(); return r.width > 0 && (r.right > innerWidth + 1 || r.left < -1); }).map(e => ({ tag: e.tagName, class: e.className, text: e.textContent?.trim().slice(0, 80), right: e.getBoundingClientRect().right, left: e.getBoundingClientRect().left })).slice(0, 15), brokenImages: [...document.images].filter(i => !i.complete || i.naturalWidth === 0).map(i => i.src) }));
    report.viewports.push({ label, width, height, ...dimensions });
    check(`${label}: no horizontal overflow or clipped content`, dimensions.documentWidth <= width && dimensions.bodyWidth <= width && dimensions.clippedElements.length === 0, dimensions);
    check(`${label}: all images decode`, dimensions.brokenImages.length === 0, dimensions.brokenImages);
    console.log(`QA: ${label} overflow=${dimensions.documentWidth > width || dimensions.clippedElements.length > 0} brokenImages=${dimensions.brokenImages.length}`);
    await capture(page, `${label}-hero.png`);
    if (width === 390 || width === 320 || width === 1440) {
      for (const section of ['timeline', 'compare', 'practice']) {
        await page.locator(`#${section}`).scrollIntoViewIfNeeded();
        await capture(page, `${label}-${section}.png`);
      }
    }
  }

  await page.setViewportSize({ width: 1440, height: 1000 });
  const filterEvidence = [];
  for (const kind of ['all', ...atlas.types.map(t => t.id)]) {
    await page.locator(`[data-filter="${kind}"]`).click();
    const actual = await page.locator('[data-case]:visible').count();
    const expected = kind === 'all' ? atlas.cases.length : atlas.cases.filter(c => c.kind === kind).length;
    const pressed = await page.locator('[data-filter][aria-pressed="true"]').evaluateAll(els => els.map(el => el.dataset.filter));
    const status = await page.locator('[data-filter-status]').textContent();
    const visibleIds = await page.locator('[data-case]:visible').evaluateAll(els => els.map(el => el.id));
    const pass = actual === expected && pressed.length === 1 && pressed[0] === kind && visibleIds.every(id => kind === 'all' || atlas.cases.find(c => `case-${c.id}` === id)?.kind === kind);
    filterEvidence.push({ kind, expected, actual, pressed, status, visibleIds, pass });
  }
  check('Every typology filter has the correct count, cards and exactly one aria-pressed button', filterEvidence.every(e => e.pass), filterEvidence);
  console.log('QA: typology filters checked');
  const firstCase = atlas.cases[0];
  await page.locator('[data-filter="park"]').click();
  const hiddenBeforeTimelineClick = await page.locator(`#case-${firstCase.id}`).isHidden();
  await page.locator(`.ps-timeline a[href="#case-${firstCase.id}"]`).click();
  const timelineReveal = { hiddenBeforeTimelineClick, visibleAfterClick: await page.locator(`#case-${firstCase.id}`).isVisible(), pressed: await page.locator('[data-filter][aria-pressed="true"]').getAttribute('data-filter'), status: await page.locator('[data-filter-status]').textContent(), hash: new URL(page.url()).hash };
  check('Timeline link reveals a case hidden by the current filter and updates the filter state', timelineReveal.hiddenBeforeTimelineClick && timelineReveal.visibleAfterClick && timelineReveal.pressed === 'all' && /all spaces/.test(timelineReveal.status || '') && timelineReveal.hash === `#case-${firstCase.id}`, timelineReveal);
  await page.locator('[data-filter="park"]').click();
  await page.evaluate(id => { location.hash = `#case-${id}`; }, atlas.cases.find(c => c.kind !== 'park' && c.id !== firstCase.id).id);
  await page.waitForFunction(() => document.querySelector('[data-filter="all"]').getAttribute('aria-pressed') === 'true');
  const hashReveal = { pressed: await page.locator('[data-filter][aria-pressed="true"]').getAttribute('data-filter'), status: await page.locator('[data-filter-status]').textContent(), hash: new URL(page.url()).hash };
  check('Changed case fragment also resets a hiding filter', hashReveal.pressed === 'all' && /all spaces/.test(hashReveal.status || ''), hashReveal);
  await page.locator('[data-filter="all"]').click();

  await page.goto(`${base}/public-spaces/`, { waitUntil: 'domcontentloaded', timeout: 45000 });
  await page.waitForSelector('[data-public-spaces][data-ready="true"]');
  const keyboardTrace = [];
  let firstFilterFound = false;
  for (let i = 0; i < 50; i++) {
    await page.keyboard.press('Tab');
    const active = await page.evaluate(() => ({ tag: document.activeElement.tagName, text: document.activeElement.textContent?.trim().slice(0, 80), filter: document.activeElement.dataset.filter || null, comparison: document.activeElement.dataset.compare || null, focusVisible: document.activeElement.matches(':focus-visible'), outline: getComputedStyle(document.activeElement).outline, outlineWidth: getComputedStyle(document.activeElement).outlineWidth }));
    keyboardTrace.push(active);
    if (active.filter === 'all') { firstFilterFound = true; break; }
  }
  await page.keyboard.press('Tab');
  const keyboardFilter = await page.evaluate(() => ({ filter: document.activeElement.dataset.filter, focusVisible: document.activeElement.matches(':focus-visible'), outline: getComputedStyle(document.activeElement).outline, outlineWidth: getComputedStyle(document.activeElement).outlineWidth }));
  await page.keyboard.press('Space');
  const keyboardPressed = await page.locator('[data-filter][aria-pressed="true"]').getAttribute('data-filter');
  check('Tab reaches typology controls with visible focus; Space activates filter', firstFilterFound && keyboardFilter.filter === atlas.types[0].id && keyboardFilter.focusVisible && parseFloat(keyboardFilter.outlineWidth) >= 2 && keyboardPressed === keyboardFilter.filter, { keyboardTrace, keyboardFilter, keyboardPressed });
  await capture(page, 'keyboard-filter-focus.png');
  const select = page.locator('[data-compare="a"]');
  await select.focus();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Shift+Tab');
  const selectFocus = await select.evaluate(el => ({ focusVisible: el.matches(':focus-visible'), outline: getComputedStyle(el).outline, outlineWidth: getComputedStyle(el).outlineWidth }));
  const beforeValue = await select.inputValue();
  const keyTrace = [];
  for (const key of ['Space', 'ArrowDown', 'Enter']) {
    await page.keyboard.press(key);
    keyTrace.push({ key, value: await select.inputValue() });
  }
  let afterValue = await select.inputValue();
  let keyboardMethod = 'Native popup: Space, ArrowDown, Enter';
  if (afterValue === beforeValue) {
    await page.keyboard.press('Escape');
    await select.focus();
    await page.keyboard.press('o');
    afterValue = await select.inputValue();
    keyTrace.push({ key: 'o (native typeahead)', value: afterValue });
    keyboardMethod = 'Closed-select native typeahead o; the popup key sequence retained its current value in this headless session';
  }
  await page.keyboard.press('Escape');
  const afterCase = atlas.cases.find(c => c.id === afterValue);
  const actualHeading = await page.locator('[data-comparison] article').first().locator('h3').textContent();
  const actualRefs = await page.locator('[data-comparison] article').first().locator('.ps-evidence a').evaluateAll(els => els.map(el => el.getAttribute('href')));
  const actualDetails = await page.locator('[data-comparison] article').first().locator('dd').allTextContents();
  check('Native keyboard select changes comparison, details and evidence links with visible focus', selectFocus.focusVisible && parseFloat(selectFocus.outlineWidth) >= 2 && beforeValue !== afterValue && actualHeading === afterCase?.name && JSON.stringify(actualRefs) === JSON.stringify(afterCase?.sourceIds.map(id => `#source-${id}`)) && JSON.stringify(actualDetails) === JSON.stringify(['participation', 'exclusion', 'care', 'lesson'].map(k => afterCase?.[k])), { selectFocus, beforeValue, afterValue, keyboardMethod, keyTrace, actualHeading, actualRefs, actualDetails, liveStatus: await page.locator('[data-compare-status]').textContent() });
  await capture(page, 'keyboard-comparison-focus.png');
  const comparisonEvidence = [];
  for (const c of atlas.cases) {
    await page.locator('[data-compare="b"]').selectOption(c.id);
    const article = page.locator('[data-comparison] article').nth(1);
    const heading = await article.locator('h3').textContent();
    const refs = await article.locator('.ps-evidence a').evaluateAll(els => els.map(el => el.getAttribute('href')));
    comparisonEvidence.push({ id: c.id, heading, refs, pass: heading === c.name && JSON.stringify(refs) === JSON.stringify(c.sourceIds.map(id => `#source-${id}`)) });
  }
  check('Every comparison option updates the corresponding evidence links', comparisonEvidence.every(c => c.pass), comparisonEvidence);
  console.log('QA: keyboard and comparison references checked');

  const noteRequests = [];
  page.on('request', r => noteRequests.push({ method: r.method(), url: r.url(), postData: r.postData() }));
  await page.evaluate(() => {
    window.__psAudit = { storageWrites: [], networkWrites: [] };
    const setItem = Storage.prototype.setItem;
    Storage.prototype.setItem = function(k, v) { window.__psAudit.storageWrites.push({ key: k, value: v }); return setItem.call(this, k, v); };
    const fetchOriginal = window.fetch;
    window.fetch = function(...args) { window.__psAudit.networkWrites.push({ type: 'fetch', args: args.map(String) }); return fetchOriginal.apply(this, args); };
    const sendOriginal = navigator.sendBeacon;
    navigator.sendBeacon = function(...args) { window.__psAudit.networkWrites.push({ type: 'beacon', args: args.map(String) }); return sendOriginal.apply(this, args); };
    const xhrOriginal = XMLHttpRequest.prototype.send;
    XMLHttpRequest.prototype.send = function(...args) { window.__psAudit.networkWrites.push({ type: 'xhr', args: args.map(String) }); return xhrOriginal.apply(this, args); };
  });
  await page.locator('[data-download]').click();
  const emptyStatus = await page.locator('[data-note-status]').textContent();
  check('Empty note download gives an accessible empty-state message', /Write at least one observation or question/.test(emptyStatus || ''), emptyStatus);
  const typed = { observation: 'QA_PRIVATE_71239 — A bench needs shade.\nThe evidence is a seated view.', question: 'QA_PRIVATE_71239: Whose voice is absent? <script>literal</script>', care: 'QA_PRIVATE_71239 — Who pays for the next repair?' };
  for (const [name, value] of Object.entries(typed)) await page.locator(`textarea[name="${name}"]`).fill(value);
  const downloadPromise = page.waitForEvent('download');
  await page.locator('[data-download]').click();
  const download = await downloadPromise;
  const downloadPath = path.join(out, download.suggestedFilename());
  await download.saveAs(downloadPath);
  const downloaded = await fs.readFile(downloadPath, 'utf8');
  const expectedNote = `ROOM FOR A PUBLIC — PRIVATE FIELD NOTE\nIndependent learning exercise; not a civic submission.\n\nOBSERVATION / SOURCE\n${typed.observation}\n\nVOICE / ACCESS QUESTION\n${typed.question}\n\nDECISION / FUNDING / CARE\n${typed.care}\n\nContext: https://pointcast.xyz/public-spaces/ (local review draft, 3 October 2026)\n`;
  check('TXT download exactly matches typed fields and context', downloaded === expectedNote && download.suggestedFilename() === 'room-for-a-public-field-note.txt', { filename: download.suggestedFilename(), bytes: Buffer.byteLength(downloaded), content: downloaded });
  const valuesAfterDownload = await page.locator('textarea').evaluateAll(els => Object.fromEntries(els.map(el => [el.name, el.value])));
  check('Downloading retains the note in the tab', Object.entries(typed).every(([k,v]) => valuesAfterDownload[k] === v), valuesAfterDownload);
  await page.locator('[data-fieldnote]').getByRole('button', { name: 'Clear fields' }).click();
  const cleared = await page.locator('textarea').evaluateAll(els => els.map(el => ({ name: el.name, value: el.value })));
  const clearStatus = await page.locator('[data-note-status]').textContent();
  check('Clear fields empties every textarea and announces the result', cleared.every(v => v.value === '') && /fields were cleared/.test(clearStatus || ''), { cleared, clearStatus });
  const audit = await page.evaluate(() => ({ ...window.__psAudit, localStorage: { ...localStorage }, sessionStorage: { ...sessionStorage } }));
  check('Note actions make no storage write, network call or note submission', audit.storageWrites.length === 0 && audit.networkWrites.length === 0 && !JSON.stringify(audit.localStorage).includes('QA_PRIVATE_71239') && !JSON.stringify(audit.sessionStorage).includes('QA_PRIVATE_71239') && noteRequests.every(r => !JSON.stringify(r).includes('QA_PRIVATE_71239') && r.method === 'GET'), { audit, noteRequests });
  console.log('QA: private note download/clear/privacy checked');
  await capture(page, 'private-note-cleared.png');

  const related = [];
  if (portable) {
    report.skipped.push({ check: 'Related internal PointCast/UES routes resolve locally', reason: 'The portable preview stages only this isolated feature. Parent verified related crosslinks against native source JSON; unrelated routes are outside this browser fixture.', crosslinks: atlas.crosslinks });
  }
  const localRelated = atlas.crosslinks.filter(link => {
    const url = new URL(link.url, base);
    return url.origin === new URL(base).origin || ['pointcast.xyz','www.pointcast.xyz'].includes(url.hostname);
  });
  for (const link of portable ? [] : localRelated) {
    const url = new URL(link.url, base);
    if (url.origin === new URL(base).origin || ['pointcast.xyz','www.pointcast.xyz'].includes(url.hostname)) {
      const localUrl = `${base}${url.pathname}${url.search}`;
      const r = await context.request.get(localUrl);
      const body = await r.text();
      related.push({ title: link.title, declared: link.url, localUrl, status: r.status(), contentType: r.headers()['content-type'], pageTitle: body.match(/<title>([^<]+)<\/title>/)?.[1], pass: r.status() === 200 && !/<title>404|page not found/i.test(body) });
    }
  }
  if (!portable) check('Related internal PointCast/UES routes resolve locally', related.length === localRelated.length && related.every(r => r.pass), related);

  const noJs = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  const noJsPage = await noJs.newPage();
  await noJsPage.goto(`${base}/public-spaces/`, { waitUntil: 'domcontentloaded', timeout: 45000 });
  const noJsEvidence = { cases: await noJsPage.locator('[data-case]:visible').count(), expected: atlas.cases.length, enhancementVisible: await noJsPage.locator('[data-enhancement]:visible').count(), comparisonHeadings: await noJsPage.locator('[data-comparison] h3').allTextContents(), textareas: await noJsPage.locator('[data-fieldnote] textarea:visible').count(), privacyText: await noJsPage.locator('.ps-fieldnote').textContent(), noScriptText: await noJsPage.locator('noscript').textContent(), documentWidth: await noJsPage.evaluate(() => document.documentElement.scrollWidth) };
  check('No-JS shows all cases, default Athens/Oodi comparison, editable form text and hides enhancements', noJsEvidence.cases === atlas.cases.length && noJsEvidence.enhancementVisible === 0 && noJsEvidence.comparisonHeadings[0] === atlas.cases[0].name && noJsEvidence.comparisonHeadings[1] === atlas.cases.find(c => c.id === 'oodi-library')?.name && noJsEvidence.textareas === 3 && /Copy them, print them/.test(noJsEvidence.privacyText) && /All historical cases are shown/.test(noJsEvidence.noScriptText) && noJsEvidence.documentWidth <= 390, noJsEvidence);
  await capture(noJsPage, 'nojs-mobile-hero.png');
  await noJsPage.locator('#compare').scrollIntoViewIfNeeded();
  await capture(noJsPage, 'nojs-comparison.png');
  await noJs.close();
  console.log('QA: no-JS fallback checked');

  const reduced = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 1440, height: 1000 } });
  const reducedPage = await reduced.newPage();
  await reducedPage.goto(`${base}/public-spaces/`, { waitUntil: 'domcontentloaded', timeout: 45000 });
  const motion = await reducedPage.evaluate(() => ({ matches: matchMedia('(prefers-reduced-motion: reduce)').matches, nonzero: [...document.querySelectorAll('.ps, .ps *')].flatMap(el => { const s = getComputedStyle(el); const ad = s.animationDuration.split(',').some(v => parseFloat(v) > 0); const td = s.transitionDuration.split(',').some(v => parseFloat(v) > 0); return ad || td ? [{ tag: el.tagName, class: el.className, animationDuration: s.animationDuration, transitionDuration: s.transitionDuration, animationName: s.animationName }] : []; }), scrolling: getComputedStyle(document.documentElement).scrollBehavior }));
  check('Reduced-motion preference is active and every feature animation/transition duration is zero', motion.matches && motion.nonzero.length === 0, motion);
  await reduced.close();
  console.log('QA: reduced motion checked');
  const expectedFixtureErrors = portable ? report.resourceErrors.filter(e => /\/favicon\.ico$/.test(e.url)) : [];
  const unexpectedResourceErrors = report.resourceErrors.filter(e => !expectedFixtureErrors.includes(e));
  const unexpectedConsoleErrors = report.consoleErrors.filter(e => !(portable && /\/favicon\.ico$/.test(e.location.url)));
  check('No browser page or feature resource errors', report.pageErrors.length === 0 && unexpectedConsoleErrors.length === 0 && report.failedRequests.length === 0 && unexpectedResourceErrors.length === 0, { pageErrors: report.pageErrors, consoleErrors: unexpectedConsoleErrors, failedRequests: report.failedRequests, unexpectedResourceErrors, expectedFixtureErrors });
  await context.close();
} catch (error) {
  report.fatal = { message: error.message, stack: error.stack };
  if (page && !page.isClosed()) {
    try {
      await page.screenshot({ path: path.join(out, 'runtime-fatal.png'), timeout: 10000 });
      report.screenshots.push('runtime-fatal.png');
      await fs.writeFile(path.join(out, 'runtime-fatal.html'), await page.content());
    } catch (captureError) { report.captureError = captureError.message; }
  }
} finally {
  await browser?.close();
  report.finishedAt = new Date().toISOString();
  report.summary = { passed: report.checks.filter(c => c.pass).length, failed: report.checks.filter(c => !c.pass).length, fatal: Boolean(report.fatal) };
  await fs.writeFile(path.join(out, 'report.json'), JSON.stringify(report, null, 2));
  const md = [`# Public spaces browser QA`, '', `Base: ${base}`, `Scope: ${report.scope}`, `Started: ${report.startedAt}`, `Finished: ${report.finishedAt}`, `Result: ${report.summary.passed} passed, ${report.summary.failed} failed${report.fatal ? ', fatal error' : ''}`, '', ...report.checks.map(c => `- ${c.pass ? 'PASS' : 'FAIL'} — ${c.name}`), '', ...report.skipped.map(s => `- SKIPPED — ${s.check}: ${s.reason}`), '', ...(report.fatal ? [`Fatal: ${report.fatal.message}`, ''] : []), '## Reproduce', '', portable ? '`PUBLIC_SPACES_PORTABLE=1 PUBLIC_SPACES_BASE_URL=http://127.0.0.1:4342 node /tmp/public-spaces-qa/qa.mjs`' : '`node /tmp/public-spaces-qa/qa.mjs`', '', 'Uses the installed Playwright module and headless Google Chrome. Override `PUBLIC_SPACES_BASE_URL` when needed.', '', '## Evidence', '', 'Detailed results: report.json', 'Screenshots: ' + report.screenshots.join(', '), '', 'TXT download: room-for-a-public-field-note.txt', '', 'External source content accuracy and current legal access/opening status are outside this browser interaction check.'];
  await fs.writeFile(path.join(out, 'report.md'), md.join('\n') + '\n');
  console.log(JSON.stringify({ summary: report.summary, failed: report.checks.filter(c => !c.pass).map(c => ({ name: c.name, evidence: c.evidence })), fatal: report.fatal, report: path.join(out,'report.json'), screenshotCount: report.screenshots.length }, null, 2));
  process.exitCode = report.summary.failed || report.fatal ? 1 : 0;
}
