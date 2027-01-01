(function () {
  'use strict';

  var source = document.currentScript;
  var networkOrigin = source && source.src
    ? new URL(source.src, window.location.href).origin
    : 'https://pointcast.xyz';
  var inventoryUrl = networkOrigin + '/ads.json';
  var metricsUrl = networkOrigin + '/api/ad-metrics';
  var inventoryPromise;
  var audioContext;
  var soundEnabled = false;
  var soundButtons = [];
  var playedMelodies = Object.create(null);
  var fixedSizes = {
    '300x250': [300, 250],
    '336x280': [336, 280],
    '728x90': [728, 90],
    '970x250': [970, 250],
    '300x600': [300, 600],
    '160x600': [160, 600],
    '320x50': [320, 50],
    '320x100': [320, 100],
    '1080x1080': [1080, 1080],
    '1080x1920': [1080, 1920],
  };
  var nounsCreativeRoutes = {
    'PC-NOUNS-EVERYBODY-001': 'everybody',
    'PC-NOUNS-EVERYBODY-002': 'no-audition',
    'PC-NOUNS-EVERYBODY-003': 'one-more',
  };

  function fixedSizeForMount(mount) {
    var key = String(mount.dataset.size || '').trim();
    var dimensions = fixedSizes[key];
    return dimensions ? { key: key, width: dimensions[0], height: dimensions[1] } : null;
  }

  function fixedCreativeAsset(ad, fixedSize) {
    if (!fixedSize || String(ad.campaign || '') !== 'PC-NOUNS-EVERYBODY-2026') return '';
    var creative = nounsCreativeRoutes[ad.id];
    return creative ? networkOrigin + '/ads/nouns-drum-club/' + creative + '-' + fixedSize.key + '.png' : '';
  }

  function trackingDisabled() {
    try {
      return navigator.doNotTrack === '1' || localStorage.getItem('pc:no-track') === '1';
    } catch (_) {
      return navigator.doNotTrack === '1';
    }
  }

  function words(value) {
    return String(value || '').toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
  }

  function hash(value) {
    var result = 2166136261;
    for (var index = 0; index < value.length; index += 1) {
      result ^= value.charCodeAt(index);
      result = Math.imul(result, 16777619);
    }
    return result >>> 0;
  }

  function loadInventory() {
    if (!inventoryPromise) {
      inventoryPromise = fetch(inventoryUrl, {
        mode: 'cors',
        credentials: 'omit',
        headers: { Accept: 'application/json' },
      }).then(function (response) {
        if (!response.ok) throw new Error('inventory ' + response.status);
        return response.json();
      });
    }
    return inventoryPromise;
  }

  function publisherForMount(feed, mount) {
    var configured = mount.dataset.publisher || 'unknown';
    var publishers = feed && feed.network && Array.isArray(feed.network.publishers)
      ? feed.network.publishers
      : [];
    if (configured === 'common-hours' && /^\/rally(?:\/|$)/.test(window.location.pathname)) {
      if (publishers.some(function (publisher) { return publisher.id === 'rally'; })) return 'rally';
    }
    return configured;
  }

  function selectCreative(feed, mount, publisherId) {
    var publishers = feed && feed.network && Array.isArray(feed.network.publishers)
      ? feed.network.publishers
      : [];
    var publisher = publishers.find(function (entry) { return entry.id === publisherId; });
    var aliases = new Set((publisher && publisher.advertiserAliases || []).map(function (entry) {
      return entry.toLowerCase();
    }));
    var requestedCampaign = String(mount.dataset.campaign || '').trim().toLowerCase();
    var retiredCampaignPins = new Set(['pc-network-el-segundo-2026']);
    if (retiredCampaignPins.has(requestedCampaign)) {
      mount.dataset.networkMigratedFrom = requestedCampaign;
      requestedCampaign = '';
    }
    var candidates = (Array.isArray(feed.campaigns) ? feed.campaigns : []).filter(function (ad) {
      if (!ad || ad.status !== 'house' || aliases.has(String(ad.advertiser || '').toLowerCase())) return false;
      if (!requestedCampaign) return true;
      return [ad.campaign, ad.id].some(function (value) {
        return String(value || '').toLowerCase() === requestedCampaign;
      });
    });
    var preferredCampaigns = new Set(Array.isArray(publisher && publisher.campaigns)
      ? publisher.campaigns.map(String)
      : []);
    if (preferredCampaigns.size) {
      var preferred = candidates.filter(function (ad) { return preferredCampaigns.has(String(ad.campaign || '')); });
      if (preferred.length) candidates = preferred;
    }
    if (!candidates.length) return null;

    var context = new Set(words([
      window.location.hostname,
      window.location.pathname,
      mount.dataset.context || '',
    ].join(' ')));
    var day = new Date().toISOString().slice(0, 10);
    var placement = mount.dataset.placement || 'site-footer';
    var seed = [publisherId, window.location.pathname, placement, day].join('|');

    return candidates.map(function (ad) {
      var matchScore = (Array.isArray(ad.contexts) ? ad.contexts : []).reduce(function (score, item) {
        return score + (context.has(String(item).toLowerCase()) ? 20 : 0);
      }, 0);
      return { ad: ad, score: matchScore + (hash(seed + '|' + ad.id) % 17) };
    }).sort(function (left, right) {
      return right.score - left.score || String(left.ad.id).localeCompare(String(right.ad.id));
    })[0].ad;
  }

  function destinationFor(ad, publisherId, placement) {
    var destination = new URL(ad.href, networkOrigin + '/');
    if (destination.protocol !== 'https:' && destination.origin !== window.location.origin) return null;
    if (String(ad.campaign || '') === 'PC-NETWORK-EL-SEGUNDO-2026') {
      var funnelSources = {
        pointcast: 'pointcast_ad',
        industrynext: 'industrynext',
        allworthy: 'allworthy',
        passportz: 'passportz',
        rally: 'rally',
        'common-hours': 'common_hours',
      };
      destination.searchParams.set('source', funnelSources[publisherId] || 'other');
    }
    destination.searchParams.set('utm_source', publisherId);
    destination.searchParams.set('utm_medium', 'open-ad-network');
    destination.searchParams.set('utm_campaign', String(ad.campaign || ad.id).toLowerCase());
    destination.searchParams.set('utm_content', placement + ':' + String(ad.id).toLowerCase());
    return destination.href;
  }

  function sendMetric(event, adId, publisher, placement) {
    if (trackingDisabled()) return;
    var payload = JSON.stringify({ event: event, adId: adId, publisher: publisher, placement: placement });
    if (navigator.sendBeacon) {
      var queued = navigator.sendBeacon(metricsUrl, new Blob([payload], { type: 'text/plain;charset=UTF-8' }));
      if (queued) return;
    }
    fetch(metricsUrl, {
      method: 'POST',
      mode: 'cors',
      credentials: 'omit',
      headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
      body: payload,
      keepalive: true,
    }).catch(function () {});
  }

  function observeImpression(element, ad, publisher, placement) {
    if (trackingDisabled() || !('IntersectionObserver' in window)) return;
    var key = ['pc', 'open-ad', publisher, window.location.pathname, placement, ad.id].join(':');
    try { if (sessionStorage.getItem(key) === '1') return; } catch (_) {}
    var timer;
    var observer = new IntersectionObserver(function (entries) {
      var entry = entries[0];
      if (entry && entry.isIntersecting && entry.intersectionRatio >= 0.5) {
        if (timer) return;
        timer = window.setTimeout(function () {
          try { sessionStorage.setItem(key, '1'); } catch (_) {}
          sendMetric('impression', ad.id, publisher, placement);
          observer.disconnect();
        }, 1000);
      } else if (timer) {
        window.clearTimeout(timer);
        timer = undefined;
      }
    }, { threshold: [0.5] });
    observer.observe(element);
  }

  function reportDisplayWidth(mount, element) {
    function measure() {
      mount.dataset.networkDisplayWidth = String(Math.round(element.getBoundingClientRect().width));
    }
    measure();
    if ('ResizeObserver' in window) new ResizeObserver(measure).observe(element);
  }

  function addText(parent, name, value, className) {
    var node = document.createElement(name);
    if (className) node.className = className;
    node.textContent = value;
    parent.appendChild(node);
    return node;
  }

  function spotifyUrl(value) {
    try {
      var url = new URL(value);
      return url.protocol === 'https:' && url.hostname === 'open.spotify.com' ? url.href : '';
    } catch (_) {
      return '';
    }
  }

  function tonePalette(tone) {
    return {
      signal: ['#7dd8ff', '#122a8a', '#070b23'],
      garden: ['#c9ff73', '#17785b', '#071e19'],
      play: ['#ffcf4a', '#df315f', '#250717'],
      ritual: ['#f1b6ff', '#6e39bd', '#160923'],
      network: ['#c8ff2f', '#2857ff', '#060c31'],
      field: ['#ffdc7c', '#b44c1d', '#261007'],
    }[tone] || ['#c8ff2f', '#2857ff', '#060c31'];
  }

  function contextForMelody() {
    if (audioContext) return audioContext;
    var AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    try { audioContext = new AudioContextClass(); } catch (_) { return null; }
    return audioContext;
  }

  function updateSoundButtons() {
    soundButtons = soundButtons.filter(function (button) { return button && button.isConnected; });
    soundButtons.forEach(function (button) {
      button.setAttribute('aria-pressed', String(soundEnabled));
      button.textContent = soundEnabled ? 'SOUND ON · PLAYS ON VIEW' : 'SOUND OFF · MELODY ON VIEW';
    });
  }

  function playMelody(ad, key) {
    if (!soundEnabled || playedMelodies[key] || !ad.melody || !Array.isArray(ad.melody.notes)) return;
    var notes = ad.melody.notes.map(Number).filter(Number.isFinite);
    if (!notes.length) return;
    var context = contextForMelody();
    if (!context) return;
    var ready = context.state === 'running' ? Promise.resolve() : context.resume();
    ready.then(function () {
      if (context.state !== 'running' || playedMelodies[key]) return;
      playedMelodies[key] = true;
      var beat = Math.max(100, Math.min(500, Number(ad.melody.beatMs) || 190)) / 1000;
      var waveform = ad.melody.waveform === 'triangle' ? 'triangle' : 'sine';
      var master = context.createGain();
      master.gain.setValueAtTime(0.0001, context.currentTime);
      master.gain.exponentialRampToValueAtTime(0.12, context.currentTime + 0.035);
      master.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + notes.length * beat + 0.62);
      master.connect(context.destination);
      notes.forEach(function (midi, index) {
        var start = context.currentTime + 0.04 + index * beat;
        var oscillator = context.createOscillator();
        var voice = context.createGain();
        oscillator.type = waveform;
        oscillator.frequency.setValueAtTime(440 * Math.pow(2, (midi - 69) / 12), start);
        voice.gain.setValueAtTime(0.0001, start);
        voice.gain.exponentialRampToValueAtTime(index === notes.length - 1 ? 0.55 : 0.38, start + 0.025);
        voice.gain.exponentialRampToValueAtTime(0.0001, start + beat * 1.8);
        oscillator.connect(voice);
        voice.connect(master);
        oscillator.start(start);
        oscillator.stop(start + beat * 1.9);
      });
    }).catch(function () {});
  }

  function setupMelody(creative, ad, publisher, placement, button) {
    if (!ad.melody || !button) return;
    var key = [publisher, window.location.pathname, placement, ad.id].join(':');
    var visible = false;
    var observer = 'IntersectionObserver' in window ? new IntersectionObserver(function (entries) {
      var entry = entries[0];
      visible = Boolean(entry && entry.isIntersecting && entry.intersectionRatio >= 0.5);
      if (visible) playMelody(ad, key);
    }, { threshold: [0.5] }) : null;
    if (observer) observer.observe(creative);

    soundButtons.push(button);
    updateSoundButtons();
    button.addEventListener('click', function () {
      if (soundEnabled) {
        soundEnabled = false;
        updateSoundButtons();
        return;
      }
      var context = contextForMelody();
      if (!context) {
        button.textContent = 'SOUND UNAVAILABLE';
        button.disabled = true;
        return;
      }
      var ready = context.state === 'running' ? Promise.resolve() : context.resume();
      ready.then(function () {
        soundEnabled = context.state === 'running';
        updateSoundButtons();
        if (soundEnabled && visible) playMelody(ad, key);
      }).catch(function () {});
    });
  }

  function setupTilt(scene, creative) {
    var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    var precisePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    var rx = 0;
    var ry = 0;
    function paint() {
      scene.style.setProperty('--rx', rx + 'deg');
      scene.style.setProperty('--ry', ry + 'deg');
    }
    function reset() {
      rx = 0;
      ry = 0;
      scene.style.setProperty('--mx', '50%');
      scene.style.setProperty('--my', '50%');
      paint();
    }
    if (precisePointer.matches && !reducedMotion.matches) {
      creative.addEventListener('pointermove', function (event) {
        var bounds = creative.getBoundingClientRect();
        var x = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
        var y = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height));
        rx = (0.5 - y) * 10;
        ry = (x - 0.5) * 13;
        scene.style.setProperty('--mx', (x * 100) + '%');
        scene.style.setProperty('--my', (y * 100) + '%');
        paint();
      });
      creative.addEventListener('pointerleave', reset);
    }
    creative.addEventListener('keydown', function (event) {
      if (reducedMotion.matches || !['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      if (event.key === 'ArrowUp') rx = Math.min(7, rx + 2);
      if (event.key === 'ArrowDown') rx = Math.max(-7, rx - 2);
      if (event.key === 'ArrowLeft') ry = Math.max(-9, ry - 2);
      if (event.key === 'ArrowRight') ry = Math.min(9, ry + 2);
      paint();
    });
    creative.addEventListener('blur', reset);
    reducedMotion.addEventListener('change', reset);
  }

  function render(mount, feed, ad, publisher) {
    var placement = mount.dataset.placement || 'site-footer';
    var destination = destinationFor(ad, publisher, placement);
    if (!destination) return;
    var fixedSize = fixedSizeForMount(mount);
    var fixedAsset = fixedCreativeAsset(ad, fixedSize);
    var root = mount.shadowRoot || mount.attachShadow({ mode: 'open' });
    var style = document.createElement('style');
    style.textContent = [
      ':host{display:block;--ink:#f7f5ed;--paper:#08080d;--accent:#c8ff2f;--mid:#2857ff;--deep:#060c31;color-scheme:dark}',
      '*{box-sizing:border-box}',
      '.unit{width:min(1120px,calc(100% - 24px));margin:32px auto;padding:12px;border:1px solid color-mix(in srgb,var(--accent) 35%,transparent);border-radius:28px;background:radial-gradient(circle at 50% 0%,color-mix(in srgb,var(--mid) 24%,var(--paper)),var(--paper) 62%);box-shadow:0 28px 90px color-mix(in srgb,var(--deep) 62%,transparent);color:var(--ink);font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}',
      '.unit--fixed{width:min(var(--fixed-width),100%);padding:0;border:0;border-radius:0;background:none;box-shadow:none}',
      '.unit--fixed .head{padding:6px 8px;background:#f5f0e7;color:#171717;font-size:10px;letter-spacing:.04em;border:0}',
      '.fixed-link{display:block;color:inherit;text-decoration:none}',
      '.fixed-link:focus-visible{outline:3px solid var(--accent);outline-offset:4px}',
      '.fixed-image{display:block;width:100%;height:auto;object-fit:contain;object-position:center;background:#000}',
      '.head,.boundary{display:flex;align-items:center;justify-content:space-between;gap:14px;font-size:8px;line-height:1.45;letter-spacing:.12em;text-transform:uppercase}',
      '.head{padding:3px 6px 10px;color:color-mix(in srgb,var(--accent) 78%,#fff);border-bottom:1px solid color-mix(in srgb,var(--accent) 24%,transparent)}',
      '.head a,.boundary a{color:inherit;text-underline-offset:3px}',
      '.sound{appearance:none;padding:2px 0;color:var(--accent);background:none;border:0;border-bottom:1px solid currentColor;font:inherit;letter-spacing:inherit;text-transform:uppercase;cursor:pointer}',
      '.sound[aria-pressed="true"]{color:#fff}',
      '.sound:focus-visible{outline:2px solid var(--accent);outline-offset:3px}',
      '.now{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:10px;margin-top:10px;padding:9px 11px;border:1px solid color-mix(in srgb,var(--accent) 42%,transparent);border-radius:14px;background:color-mix(in srgb,var(--deep) 80%,#08080d);color:var(--ink);text-decoration:none}',
      '.now:focus-visible{outline:3px solid var(--accent);outline-offset:3px}',
      '.now__pulse{width:9px;height:9px;border-radius:50%;background:var(--accent);box-shadow:0 0 0 4px color-mix(in srgb,var(--accent) 16%,transparent),0 0 18px color-mix(in srgb,var(--accent) 70%,transparent)}',
      '.now__copy{min-width:0;display:flex;flex-direction:column;gap:2px}',
      '.now__label{color:color-mix(in srgb,var(--accent) 82%,#fff);font-size:7px;line-height:1.2;letter-spacing:.15em;text-transform:uppercase}',
      '.now__title{overflow:hidden;color:#fff;font:600 12px/1.3 system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;text-overflow:ellipsis;white-space:nowrap}',
      '.now__cta{color:color-mix(in srgb,var(--accent) 82%,#fff);font-size:7px;letter-spacing:.12em;white-space:nowrap;text-transform:uppercase}',
      '.scene{--rx:0deg;--ry:0deg;--mx:50%;--my:50%;position:relative;min-height:clamp(360px,43vw,520px);margin-top:12px;perspective:1200px;isolation:isolate}',
      '.back,.middle,.creative{position:absolute;border-radius:22px;transform-style:preserve-3d}',
      '.back{inset:9% 6% 0;background:linear-gradient(135deg,color-mix(in srgb,var(--accent) 55%,transparent),transparent 58%),var(--deep);border:1px solid color-mix(in srgb,var(--accent) 28%,transparent);transform:rotateX(calc(var(--rx) * .35)) rotateY(calc(var(--ry) * .35)) translateZ(-80px) translateY(28px);transition:transform 500ms cubic-bezier(.2,.8,.2,1)}',
      '.middle{inset:5% 3% 5%;background:linear-gradient(145deg,color-mix(in srgb,var(--mid) 60%,#08080b),var(--deep));border:1px solid color-mix(in srgb,var(--accent) 46%,transparent);transform:rotateX(calc(var(--rx) * .68)) rotateY(calc(var(--ry) * .68)) translateZ(-40px) translateY(14px);transition:transform 420ms cubic-bezier(.2,.8,.2,1)}',
      '.creative{inset:0 0 8%;display:grid;grid-template-columns:minmax(0,1.3fr) minmax(220px,.7fr);grid-template-rows:auto 1fr auto;gap:16px 36px;align-items:end;overflow:hidden;padding:clamp(24px,4vw,46px);color:inherit;background:linear-gradient(115deg,color-mix(in srgb,var(--deep) 91%,transparent) 8%,color-mix(in srgb,var(--mid) 74%,transparent));border:1px solid color-mix(in srgb,var(--accent) 70%,#fff);box-shadow:inset 0 1px color-mix(in srgb,#fff 45%,transparent),0 28px 72px color-mix(in srgb,var(--deep) 70%,transparent);text-decoration:none;transform:rotateX(var(--rx)) rotateY(var(--ry));transition:transform 260ms cubic-bezier(.2,.8,.2,1),box-shadow 260ms ease;will-change:transform}',
      '.creative:after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,color-mix(in srgb,var(--deep) 92%,transparent) 0 42%,transparent 76%),linear-gradient(0deg,color-mix(in srgb,var(--deep) 90%,transparent),transparent 64%);pointer-events:none}',
      '.creative:hover{box-shadow:inset 0 1px color-mix(in srgb,#fff 55%,transparent),0 42px 96px color-mix(in srgb,var(--deep) 80%,transparent)}',
      '.creative:focus-visible{outline:4px solid var(--accent);outline-offset:5px}',
      '.image{position:absolute;inset:0;z-index:-2;overflow:hidden;border-radius:inherit;transform:translateZ(-2px) scale(1.04)}',
      '.image img{width:100%;height:100%;display:block;object-fit:cover;filter:saturate(1.12) contrast(1.08)}',
      '.uplift{position:absolute;inset:0;z-index:-2;overflow:hidden;background:radial-gradient(circle at 76% 25%,#fff7a8 0 9%,#ff6b3d 9% 18%,transparent 18%),repeating-linear-gradient(90deg,transparent 0 34px,color-mix(in srgb,var(--accent) 18%,transparent) 34px 35px),linear-gradient(135deg,var(--mid),var(--deep))}',
      '.creative[data-motif="bell"] .uplift{background:radial-gradient(ellipse at 75% 38%,#f1b6ff 0 10%,#6e39bd 10% 21%,transparent 21%),repeating-radial-gradient(circle at 75% 38%,transparent 0 30px,color-mix(in srgb,#fff 18%,transparent) 31px 32px),linear-gradient(135deg,#6e39bd,#160923)}',
      '.creative[data-motif="garden"] .uplift{background:radial-gradient(circle at 78% 24%,#fff7a8 0 8%,transparent 8%),radial-gradient(ellipse at 65% 85%,#c9ff73 0 10%,transparent 10%),radial-gradient(ellipse at 82% 78%,#7dd8ff 0 12%,transparent 12%),linear-gradient(160deg,#17785b,#071e19)}',
      '.creative[data-motif="chorus"] .uplift{background:radial-gradient(circle at 72% 34%,#ffcf4a 0 8%,transparent 8%),radial-gradient(circle at 84% 58%,#ff8aad 0 10%,transparent 10%),radial-gradient(circle at 64% 70%,#fff 0 6%,transparent 6%),linear-gradient(135deg,#df315f,#250717)}',
      '.creative[data-motif="lantern"] .uplift{background:radial-gradient(circle at 75% 44%,#fff7a8 0 7%,#ffcf4a 7% 13%,transparent 25%),repeating-linear-gradient(0deg,transparent 0 28px,color-mix(in srgb,#fff 9%,transparent) 28px 29px),linear-gradient(#17285e,#090c22)}',
      '.creative[data-motif="horizon"] .uplift{background:radial-gradient(circle at 77% 42%,#fff7c2 0 8%,transparent 8%),linear-gradient(180deg,#7dd8ff 0 50%,#ff8e52 50% 57%,#ffe96d 57% 100%)}',
      '.glint{position:absolute;inset:-1px;z-index:0;border-radius:inherit;background:radial-gradient(circle at var(--mx) var(--my),color-mix(in srgb,var(--accent) 34%,transparent),transparent 30%);mix-blend-mode:screen;pointer-events:none}',
      '.meta,.number,h2,.copy,.cta{position:relative;z-index:1;transform:translateZ(52px)}',
      '.meta{align-self:start;color:var(--accent);font-size:7px;letter-spacing:.13em;text-transform:uppercase}',
      '.number{align-self:start;justify-self:end;color:color-mix(in srgb,var(--accent) 75%,#fff);font-size:clamp(36px,7vw,76px);line-height:.75;letter-spacing:-.1em;opacity:.68;transform:translateZ(88px)}',
      'h2{align-self:end;margin:0;font:500 clamp(40px,7vw,78px)/.84 Georgia,serif;letter-spacing:-.055em;text-wrap:balance;text-shadow:0 4px 28px var(--deep)}',
      '.copy{max-width:44ch;color:color-mix(in srgb,#fff 82%,var(--accent));font:500 clamp(12px,1.5vw,15px)/1.48 system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;text-shadow:0 2px 14px var(--deep);transform:translateZ(68px)}',
      '.cta{grid-column:1/-1;width:max-content;padding:10px 13px;color:var(--deep);background:var(--accent);border-radius:999px;font-size:9px;font-weight:800;letter-spacing:.09em;text-transform:uppercase;transform:translateZ(96px)}',
      '.hint{margin:9px 5px 0;color:#85828e;font-size:7px;letter-spacing:.11em;text-align:center;text-transform:uppercase}',
      '.boundary{padding:10px 6px 2px;color:#85828e}',
      ':host([data-theme="light"]) .unit{--paper:#11111a}',
      '@media(max-width:640px){.unit{width:min(100% - 16px,1120px);margin:18px auto;border-radius:22px}.unit--fixed{width:min(var(--fixed-width),100%);margin:18px auto;border-radius:0}.now{grid-template-columns:auto minmax(0,1fr)}.now__cta{grid-column:2}.scene{min-height:480px}.creative{grid-template-columns:1fr auto;grid-template-rows:auto 1fr auto auto;gap:14px;padding:24px}.creative h2,.copy{grid-column:1/-1}.number{font-size:40px}.head,.boundary{align-items:flex-start;flex-direction:column}}',
      // A unit placed above the page ("...-lead") is a strip, so the page itself is what a visitor sees first.
      ':host([data-placement$="-lead"]) .unit{margin:10px auto;padding:7px 12px;border-radius:16px}',
      ':host([data-placement$="-lead"]) .head{padding:0 2px 6px}',
      ':host([data-placement$="-lead"]) .now,:host([data-placement$="-lead"]) .hint,:host([data-placement$="-lead"]) .back,:host([data-placement$="-lead"]) .middle,:host([data-placement$="-lead"]) .number,:host([data-placement$="-lead"]) .meta{display:none}',
      ':host([data-placement$="-lead"]) .scene{min-height:0;margin-top:7px}',
      ':host([data-placement$="-lead"]) .creative{position:relative;inset:auto;display:flex;align-items:center;gap:8px 18px;padding:10px 16px;border-radius:12px;transform:none}',
      ':host([data-placement$="-lead"]) h2{flex:none;align-self:center;font-size:21px;line-height:1.1;letter-spacing:-.02em}',
      ':host([data-placement$="-lead"]) .copy{flex:1;max-width:none;font-size:12px;line-height:1.35}',
      ':host([data-placement$="-lead"]) .cta{flex:none;padding:8px 12px}',
      ':host([data-placement$="-lead"]) .boundary{padding:6px 2px 0}',
      '@media(max-width:640px){:host([data-placement$="-lead"]) .copy,:host([data-placement$="-lead"]) .boundary span{display:none}:host([data-placement$="-lead"]) .creative{min-height:0;justify-content:space-between}:host([data-placement$="-lead"]) h2{flex:1;font-size:18px}:host([data-placement$="-lead"]) .head{flex-direction:row}}',
      '@media(prefers-reduced-motion:reduce){.back,.middle,.creative{transition:none;transform:none}.hint{display:none}}',
    ].join('');

    var unit = document.createElement('aside');
    unit.className = 'unit';
    unit.setAttribute('aria-label', 'Advertisement from ' + ad.advertiser);
    var palette = tonePalette(ad.tone);
    unit.style.setProperty('--accent', palette[0]);
    unit.style.setProperty('--mid', palette[1]);
    unit.style.setProperty('--deep', palette[2]);
    var head = document.createElement('div');
    head.className = 'head';
    addText(head, 'span', 'ADVERTISEMENT · POINTCAST OPEN AD NETWORK');
    var inspect = document.createElement('a');
    inspect.href = networkOrigin + '/ads';
    inspect.textContent = 'INSPECT THE NETWORK ↗';
    var soundButton = null;
    if (ad.melody) {
      soundButton = document.createElement('button');
      soundButton.className = 'sound';
      soundButton.type = 'button';
      soundButton.setAttribute('aria-pressed', 'false');
      soundButton.textContent = 'SOUND OFF · MELODY ON VIEW';
      head.appendChild(soundButton);
    }
    head.appendChild(inspect);
    unit.appendChild(head);

    if (fixedSize && fixedAsset) {
      unit.classList.add('unit--fixed');
      unit.style.setProperty('--fixed-width', fixedSize.width + 'px');
      unit.style.setProperty('--fixed-height', fixedSize.height + 'px');
      var fixedLink = document.createElement('a');
      fixedLink.className = 'fixed-link';
      fixedLink.href = destination;
      fixedLink.dataset.adRecord = ad.id;
      fixedLink.setAttribute('aria-label', 'Advertisement: ' + ad.headline + ' ' + ad.cta + '.');
      fixedLink.addEventListener('click', function () { sendMetric('click', ad.id, publisher, placement); });
      var fixedImage = document.createElement('img');
      fixedImage.className = 'fixed-image';
      fixedImage.src = fixedAsset;
      fixedImage.alt = '';
      fixedImage.width = fixedSize.width;
      fixedImage.height = fixedSize.height;
      fixedImage.loading = 'lazy';
      fixedImage.decoding = 'async';
      fixedLink.appendChild(fixedImage);
      unit.appendChild(fixedLink);
      root.replaceChildren(style, unit);
      mount.dataset.networkReady = 'true';
      mount.dataset.networkPublisher = publisher;
      mount.dataset.networkCampaign = String(ad.campaign || ad.id);
      mount.dataset.networkSize = fixedSize.key;
      mount.dataset.networkAssetWidth = String(fixedSize.width);
      mount.dataset.networkAssetHeight = String(fixedSize.height);
      reportDisplayWidth(mount, unit);
      observeImpression(fixedLink, ad, publisher, placement);
      return;
    }

    var playing = feed && feed.nowPlaying;
    var playingUrl = playing ? spotifyUrl(playing.url) : '';
    if (playing && playingUrl && playing.title && playing.artist) {
      var now = document.createElement('a');
      now.className = 'now';
      now.href = playingUrl;
      now.target = '_blank';
      now.rel = 'noopener noreferrer';
      now.dataset.nowPlaying = String(playing.trackId || '');
      now.setAttribute('aria-label', 'PointCast now playing: ' + playing.title + ' by ' + playing.artist + '. Open in Spotify.');
      var pulse = document.createElement('span');
      pulse.className = 'now__pulse';
      pulse.setAttribute('aria-hidden', 'true');
      now.appendChild(pulse);
      var nowCopy = document.createElement('span');
      nowCopy.className = 'now__copy';
      addText(nowCopy, 'span', 'POINTCAST NOW PLAYING', 'now__label');
      addText(nowCopy, 'span', playing.title + ' · ' + playing.artist, 'now__title');
      now.appendChild(nowCopy);
      addText(now, 'span', 'OPEN SPOTIFY ↗', 'now__cta');
      unit.appendChild(now);
      mount.dataset.networkNowPlaying = String(playing.trackId || 'playing');
    }

    var scene = document.createElement('div');
    scene.className = 'scene';
    var back = document.createElement('span');
    back.className = 'back';
    back.setAttribute('aria-hidden', 'true');
    scene.appendChild(back);
    var middle = document.createElement('span');
    middle.className = 'middle';
    middle.setAttribute('aria-hidden', 'true');
    scene.appendChild(middle);

    var creative = document.createElement('a');
    creative.className = 'creative';
    creative.href = destination;
    creative.dataset.adRecord = ad.id;
    if (ad.motif) creative.dataset.motif = ad.motif;
    creative.addEventListener('click', function () { sendMetric('click', ad.id, publisher, placement); });
    if (ad.image) {
      var imageFrame = document.createElement('span');
      imageFrame.className = 'image';
      imageFrame.setAttribute('aria-hidden', 'true');
      var image = document.createElement('img');
      image.src = new URL(ad.image, networkOrigin + '/').href;
      image.alt = '';
      image.loading = 'lazy';
      image.decoding = 'async';
      imageFrame.appendChild(image);
      creative.appendChild(imageFrame);
    }
    if (ad.motif) {
      var uplift = document.createElement('span');
      uplift.className = 'uplift';
      uplift.setAttribute('aria-hidden', 'true');
      creative.appendChild(uplift);
    }
    var glint = document.createElement('span');
    glint.className = 'glint';
    glint.setAttribute('aria-hidden', 'true');
    creative.appendChild(glint);
    addText(creative, 'span', 'HOUSE AD · ' + ad.id + ' · ' + ad.advertiser, 'meta');
    addText(creative, 'span', ad.melody ? '♪' : 'GOOD', 'number').setAttribute('aria-hidden', 'true');
    addText(creative, 'h2', ad.headline);
    addText(creative, 'span', ad.copy, 'copy');
    addText(creative, 'span', ad.cta + ' →', 'cta');
    scene.appendChild(creative);
    unit.appendChild(scene);
    addText(unit, 'p', ad.melody ? 'Turn sound on, then melody plays when this view returns · Move pointer / arrow keys to tilt' : 'Move pointer / arrow keys to tilt · Enter to open', 'hint');

    var boundary = document.createElement('div');
    boundary.className = 'boundary';
    addText(boundary, 'span', 'CONTEXT, NOT SURVEILLANCE · NO VISITOR PROFILE · NO WALLET DATA');
    var receipt = document.createElement('a');
    receipt.href = networkOrigin + '/ads.json';
    receipt.textContent = 'PUBLIC RECEIPT';
    boundary.appendChild(receipt);
    unit.appendChild(boundary);
    root.replaceChildren(style, unit);
    mount.dataset.networkReady = 'true';
    mount.dataset.networkPublisher = publisher;
    mount.dataset.networkCampaign = String(ad.campaign || ad.id);
    setupTilt(scene, creative);
    setupMelody(creative, ad, publisher, placement, soundButton);
    observeImpression(creative, ad, publisher, placement);
  }

  function initialize(mount) {
    if (mount.dataset.networkReady === 'true') return;
    loadInventory().then(function (feed) {
      var publisher = publisherForMount(feed, mount);
      var ad = selectCreative(feed, mount, publisher);
      if (ad) render(mount, feed, ad, publisher);
      else mount.dataset.networkReady = mount.dataset.campaign ? 'campaign-unavailable' : 'unavailable';
    }).catch(function () { mount.dataset.networkReady = 'unavailable'; });
  }

  function boot() {
    document.querySelectorAll('[data-pointcast-network]').forEach(initialize);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
  else boot();
}());
