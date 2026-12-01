// The parent harness supplies a Chromium tab, native input, and the proof writer.
// The output analyser follows every new master gain, including restart/release graphs.
function traceOutput() {
  const meters = [];
  let peak = 0;
  const connect = AudioNode.prototype.connect;
  AudioNode.prototype.connect = function (target, ...args) {
    if (!(target instanceof AudioDestinationNode)) return connect.call(this, target, ...args);
    const meter = this.context.createAnalyser();
    meter.fftSize = 2048;
    meters.push({ meter, buffer: new Float32Array(meter.fftSize) });
    connect.call(this, meter, ...args);
    connect.call(meter, target);
    return target;
  };
  setInterval(() => {
    for (const { meter, buffer } of meters) {
      meter.getFloatTimeDomainData(buffer);
      for (const sample of buffer) peak = Math.max(peak, Math.abs(sample));
    }
  }, 12);
  window.__workbenchSignal = { peak: () => peak, reset: () => { peak = 0; } };
}

export async function verifyWorkbench({ page, goto, viewport, rect, click, touchTap, key, screenshot, sleep, until, check, assert }) {
  const path = '/sunday/workbench/';
  const signal = 'window.__workbenchSignal';
  const playing = "document.querySelector('#play-toggle').getAttribute('aria-pressed') === 'true' && window.WorkbenchAudio.active()";
  const stopped = "document.querySelector('#play-toggle').getAttribute('aria-pressed') === 'false' && !window.WorkbenchAudio.active()";
  const focus = selector => page.evaluate('document.querySelector(' + JSON.stringify(selector) + ').focus()');
  const choose = id => click('[data-study="' + id + '"]');
  async function sounding() {
    await until(playing, 2300);
    await until(signal + '.peak() > 0.0002', 1700);
  }
  async function silence() {
    await until(stopped, 2300);
    await sleep(160); // output release + analyser history
    await page.evaluate(signal + '.reset()');
    await sleep(225);
    return (await page.evaluate(signal + '.peak()')) < 0.00001;
  }
  async function surfacePoint(fraction = 0.5) {
    const box = await rect('#surface');
    return { x: box.x + fraction * box.width, y: box.y + box.height / 2 };
  }
  const mouse = (type, point, buttons) => page.call('Input.dispatchMouseEvent', { type, ...point, button: 'left', buttons, clickCount: 1 });
  const touch = (type, point) => page.call('Input.dispatchTouchEvent', {
    type, touchPoints: point ? [{ ...point, id: 1, radiusX: 2, radiusY: 2, force: 1 }] : []
  });

  const { identifier } = await page.call('Page.addScriptToEvaluateOnNewDocument', { source: '(' + traceOutput.toString() + ')()' });
  try {
    await page.call('Network.emulateNetworkConditions', { offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });
    await check('workbench native pointer and keyboard release', async () => {
      await viewport(1380, 850);
      await goto(path);
      assert(await page.evaluate("window.__audioProof.contexts.length === 0 && document.querySelectorAll('[data-study]').length === 3"), 'Workbench opens with three silent studies');
      const ax = await page.call('Accessibility.getFullAXTree');
      const buttons = ax.nodes.filter(node => !node.ignored && node.role?.value === 'button');
      assert(buttons.length === 5 && buttons.every(node => node.name?.value?.trim()), 'Workbench exposes five named buttons in its accessibility tree');
      await screenshot('workbench-desktop.png');
      const point = await surfacePoint();
      await mouse('mousePressed', point, 1);
      await sounding();
      await mouse('mouseReleased', point, 0);
      assert(await silence(), 'Mended Circuit plays a native signal and releases on pointerup');
      await focus('#surface');
      await key(' ');
      await sounding();
      await key(' ', 'keyUp');
      assert(await silence() && await page.evaluate("document.activeElement.id === 'surface'"), 'Space hold and release preserve focus and silence');
      for (let i = 0; i < 8; i++) {
        await mouse('mousePressed', point, 1);
        await mouse('mouseReleased', point, 0);
      }
      assert(await silence(), 'Eight rapid pointer contacts leave no sustained source');
      await focus('#play-toggle');
      await page.evaluate(`(() => {
        const button = document.querySelector('#play-toggle');
        const events = [];
        for (const type of ['keydown', 'keypress', 'click', 'keyup']) {
          button.addEventListener(type, e => events.push({ type, key: e.key, detail: e.detail, trusted: e.isTrusted }), { once: true });
        }
        window.__enterProof = () => ({
          events, focus: document.activeElement.id, pressed: button.getAttribute('aria-pressed'),
          status: document.querySelector('[role=status]').textContent,
          audio: window.__audioProof.sample(), peak: window.__workbenchSignal.peak()
        });
      })()`);
      await key('Enter');
      await key('Enter', 'keyUp');
      const activation = await page.evaluate('window.__enterProof()');
      assert(activation.events.some(e => e.type === 'click' && e.trusted && e.detail === 0),
        'Native Enter activates the focused Workbench play button', activation);
      try { await sounding(); }
      catch (error) {
        const details = await page.evaluate('window.__enterProof()');
        throw Error('Enter generated a native click but the instrument did not sound: ' + JSON.stringify(details), { cause: error });
      }
      await choose('espresso');
      assert(await silence(), 'Changing study interrupts a keyboard-latched circuit');
      await click('#play-toggle');
      await sounding();
      await page.evaluate("window.dispatchEvent(new Event('blur'))");
      assert(await silence(), 'Window blur interrupts Espresso Thread', { syntheticBlurEvent: true });
      await click('#play-toggle');
      await sounding();
      await page.evaluate("Object.defineProperty(document,'hidden',{configurable:true,value:true});document.dispatchEvent(new Event('visibilitychange'));delete document.hidden");
      assert(await silence(), 'Visibility loss interrupts the sounding phrase', { syntheticVisibilityEvent: true });
    });

    await check('workbench native sweep and keyboard gap', async () => {
      await goto(path + '?visit=meridian#meridian');
      assert(await page.evaluate("document.querySelector('#instrument-name').textContent === 'Meridian Table' && window.__audioProof.contexts.length === 0"), 'Meridian deep link opens silently on the correct study');
      await focus('#gap');
      const before = await page.evaluate("Number(document.querySelector('#gap').value)");
      await key('ArrowRight');
      await key('ArrowRight', 'keyUp');
      assert(await page.evaluate("Number(document.querySelector('#gap').value)") === before + 1, 'The Meridian range changes one step from the keyboard');
      const left = await surfacePoint(0.12);
      const right = await surfacePoint(0.87);
      await mouse('mousePressed', left, 1);
      await sounding();
      await mouse('mouseMoved', right, 1);
      assert(await page.evaluate("Number(document.querySelector('#gap').value) > 80"), 'Sweeping the sounding map updates the same gap as the slider');
      await mouse('mouseReleased', right, 0);
      assert(await silence(), 'Meridian releases to silence after a sweep');
    });

    await check('workbench phone and cancelled touch', async () => {
      await viewport(320, 568, true);
      await page.call('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
      await goto(path + '?visit=phone');
      const first = await surfacePoint();
      await touch('touchStart', first);
      await sleep(260);
      const firstSounded = await page.evaluate(signal + '.peak() > 0.0002');
      await touch('touchEnd');
      if (!firstSounded) {
        await until("document.querySelector('[role=status]').textContent.includes('Sound enabled')", 2600);
      }
      assert(await silence(), 'First mobile drawing contact either plays and releases or primes silently', { firstSounded });
      await touch('touchStart', first);
      await sounding();
      await touch('touchCancel');
      assert(await silence(), 'The next hold plays after first contact and native cancellation leaves silence');
      await goto(path + '?visit=first-toggle');
      await touchTap('#play-toggle');
      await sounding();
      await touchTap('#play-toggle');
      assert(await silence(), 'The dedicated play button works on the first mobile tap');
      for (const width of [320, 390]) {
        await viewport(width, width === 320 ? 568 : 844, true);
        for (const id of ['circuit', 'espresso', 'meridian']) {
          await touchTap('[data-study="' + id + '"]');
          const fits = await page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1 && Array.from(document.querySelectorAll('#surface,#play-toggle,#gap')).filter(el=>el.getClientRects().length).every(el=>{const r=el.getBoundingClientRect();return r.x>=-1 && r.right<=innerWidth+1})");
          assert(fits, 'Workbench ' + id + ' controls fit a ' + width + 'px phone');
          await page.evaluate('scrollTo(0,0)');
          if (width === 390) await screenshot('workbench-phone-' + id + '.png');
        }
      }
      await touchTap('[data-study="circuit"]');
      const point = await surfacePoint();
      await touch('touchStart', point);
      await sounding();
      await touch('touchCancel');
      assert(await silence(), 'Native touchcancel stops the held circuit in reduced-motion mode');
      await page.call('Emulation.setEmulatedMedia', { features: [] });
    });

    await check('workbench finite completions on the real audio clock', async () => {
      await viewport(1280, 850);
      await goto(path + '?visit=durations');
      for (const [id, seconds, finished] of [
        ['circuit', 8, 'Four bars complete.'],
        ['espresso', 9.6, 'Sixteen pairs complete.'],
        ['meridian', 16, 'Survey complete.']
      ]) {
        await choose(id);
        await click('#play-toggle');
        await sounding();
        await until(stopped, (seconds + 3) * 1000);
        const elapsed = await page.evaluate('window.WorkbenchAudio.elapsed()');
        const status = await page.evaluate("document.querySelector('[role=status]').textContent");
        assert(Math.abs(elapsed - seconds) < 0.1 && status === finished && await silence(), 'Workbench ' + id + ' completes at ' + seconds + 's with a silent tail', { elapsed, status });
      }
    });
  } finally {
    await page.call('Emulation.setEmulatedMedia', { features: [] });
    await page.call('Page.removeScriptToEvaluateOnNewDocument', { identifier });
  }
}
