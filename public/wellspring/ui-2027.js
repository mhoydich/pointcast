/**
 * The Wellspring v3.0 — 2027 Spatial UI Controller
 *
 * Powers:
 * 1. Three tactile 2027 atmospheres: Sea Glass, Pacific Dusk, Tactile Paper
 * 2. Spatial Left Rail synced 1-to-1 with #feed-tabs
 * 3. Floating Bottom 2027 Intent Capsule (⌘K) with natural-language routing
 *    (run pod NN, pass to Name, wave, dusk/seaglass/paper, 3d, meetup, tezos, good tiding, spark)
 * 4. Specular pointer-light sheen on glass cards (zero idle CPU, pointermove only)
 * 5. Live 1,000-Agent Swarm radial pulse gauge in the right rail
 */

const THEME_STORAGE = 'pc_wellspring_theme_2027';

export function init2027SpatialUI(api) {
  const {
    switchFeedTab,
    setWorld,
    getNounsSwarm,
    createSocialPost,
    showToast,
    beamCmaj9,
    playChord,
  } = api;

  // 1. Atmosphere Switcher (Sea Glass / Pacific Dusk / Tactile Paper)
  function applyAtmosphere(mode) {
    const valid = ['seaglass', 'dusk', 'paper'].includes(mode) ? mode : 'seaglass';
    document.body.dataset.theme = valid;
    try { localStorage.setItem(THEME_STORAGE, valid); } catch {}
    document.querySelectorAll('[data-atmo]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.atmo === valid);
    });
    const swPanel = document.getElementById('swarm-panel');
    if (swPanel && !swPanel.hidden) getNounsSwarm?.()?.renderSwarmPanel();
  }

  let savedTheme = 'seaglass';
  try { savedTheme = localStorage.getItem(THEME_STORAGE) || 'seaglass'; } catch {}
  applyAtmosphere(savedTheme);

  document.querySelectorAll('[data-atmo]').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyAtmosphere(btn.dataset.atmo);
      beamCmaj9(btn.dataset.atmo === 'dusk' ? 1 : btn.dataset.atmo === 'paper' ? 3 : 5);
      const label = btn.dataset.atmo === 'dusk' ? 'Pacific Dusk' : btn.dataset.atmo === 'paper' ? 'Tactile Paper' : 'Sea Glass 2027';
      showToast(`✦ Atmosphere shifted to ${label}`);
    });
  });

  // 2. Spatial Left Rail sync
  function syncSpatialRail(activeTab) {
    document.querySelectorAll('.spatial-rail [data-rail-tab]').forEach((b) => {
      b.classList.toggle('active', b.dataset.railTab === activeTab);
    });
  }

  document.querySelectorAll('.spatial-rail [data-rail-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const tab = btn.dataset.railTab;
      switchFeedTab(tab);
      syncSpatialRail(tab);
      beamCmaj9(tab.length);
      document.getElementById('social-overlay')?.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  // Keep left rail synced whenever existing #feed-tabs or sidebar jump buttons fire
  document.getElementById('feed-tabs')?.addEventListener('click', (ev) => {
    const b = ev.target.closest('[data-ftab]');
    if (b) syncSpatialRail(b.dataset.ftab);
  });
  document.querySelectorAll('[data-jump-comm]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const [src] = (btn.dataset.jumpComm || '').split(':');
      if (src) syncSpatialRail(src);
    });
  });

  // 3. Live Radial 1,000-Agent Swarm Gauge
  function updateSwarmPulseRing() {
    const ns = getNounsSwarm?.();
    const pods = ns?.claimedPods?.length ?? 3;
    const agents = pods * 10;
    const pct = Math.min(1, Math.max(0.03, agents / 1000));
    const circle = document.getElementById('pulse-ring-arc');
    const val = document.getElementById('pulse-ring-num');
    const sub = document.getElementById('pulse-ring-sub');
    const badge = document.getElementById('rail-swarm-badge');
    if (circle) {
      const circ = 2 * Math.PI * 26;
      circle.style.strokeDasharray = `${circ.toFixed(1)}`;
      circle.style.strokeDashoffset = `${(circ * (1 - pct)).toFixed(1)}`;
    }
    if (val) val.textContent = String(agents);
    if (sub) sub.textContent = `${pods}/100 Nouns Pass Pods claimed · 3-rule sunset cap`;
    if (badge) badge.textContent = `${agents}`;
  }

  document.getElementById('btn-pulse-open-swarm')?.addEventListener('click', () => {
    switchFeedTab('swarm');
    syncSpatialRail('swarm');
  });
  document.getElementById('btn-pulse-wave')?.addEventListener('click', () => {
    switchFeedTab('swarm');
    syncSpatialRail('swarm');
    setTimeout(() => document.getElementById('btn-wave-1000')?.click(), 120);
  });

  // 4. Floating Bottom 2027 Intent Capsule (⌘K)
  const intentForm = document.getElementById('intent-form');
  const intentInput = document.getElementById('intent-input');

  async function executeIntent(raw) {
    const q = raw.trim();
    if (!q) return;
    const low = q.toLowerCase();

    // Atmosphere shifts
    if (/^(dusk|dark|night|twilight)$/.test(low)) {
      applyAtmosphere('dusk');
      showToast('◐ Shifted to Pacific Dusk atmosphere');
      return;
    }
    if (/^(sea ?glass|glass|light|2027)$/.test(low)) {
      applyAtmosphere('seaglass');
      showToast('☀ Shifted to Sea Glass 2027 atmosphere');
      return;
    }
    if (/^(paper|warm|print)$/.test(low)) {
      applyAtmosphere('paper');
      showToast('◻ Shifted to Tactile Paper atmosphere');
      return;
    }

    // Direct world / page navigation
    if (/^(3d|pavilion|space)$/.test(low)) {
      await setWorld('space3d');
      showToast('⬡ Entering 3D El Segundo Pavilion');
      return;
    }
    if (/^(plaza|200|nouns plaza)$/.test(low)) {
      await setWorld('plaza');
      return;
    }
    if (/^(meetup|el segundo|flyer|rsvp)$/.test(low)) {
      window.open('/wellspring/meetup/', '_blank', 'noopener');
      showToast('🌴 Opened El Segundo AI Practice Meetup page');
      return;
    }
    if (/^(tezos|objkt|nft)$/.test(low)) {
      await setWorld('feed');
      switchFeedTab('tezos');
      syncSpatialRail('tezos');
      return;
    }
    if (/^(tumblr|archatlas)$/.test(low)) {
      await setWorld('feed');
      switchFeedTab('tumblr');
      syncSpatialRail('tumblr');
      return;
    }

    // 1,000-Agent Wave
    if (/\bwave\b|1000|1,000/.test(low) && !/^run pod/.test(low)) {
      await setWorld('feed');
      switchFeedTab('swarm');
      syncSpatialRail('swarm');
      setTimeout(() => document.getElementById('btn-wave-1000')?.click(), 140);
      return;
    }

    // Run specific Pass Pod sprint: "pod 42 ..." or "run pod 17 surf guide"
    const podMatch = q.match(/^(?:run\s+)?pod\s+#?(\d{1,2})(?:\s+(.+))?$/i);
    if (podMatch) {
      const podId = Math.max(0, Math.min(99, Number(podMatch[1])));
      const mission = (podMatch[2] || '').trim();
      const ns = getNounsSwarm?.();
      await setWorld('feed');
      if (ns) ns.selectedPodId = podId;
      switchFeedTab('swarm');
      syncSpatialRail('swarm');
      setTimeout(() => {
        const inp = document.getElementById('swarm-mission-input');
        if (inp && mission) inp.value = mission;
        document.getElementById('btn-run-sprint')?.click();
      }, 140);
      return;
    }

    // Pass It On: "pass to Maya"
    const passMatch = q.match(/^pass(?:\s+it\s+on)?\s+to\s+(.+)$/i);
    if (passMatch) {
      const nextName = passMatch[1].trim().slice(0, 16);
      await setWorld('feed');
      switchFeedTab('commons');
      syncSpatialRail('commons');
      setTimeout(() => {
        const inp = document.getElementById('nm-next-holder');
        if (inp) {
          inp.value = nextName;
          document.getElementById('nm-pass-on-form')?.requestSubmit();
        }
      }, 140);
      return;
    }

    // Good tiding: "tiding ..." or "good word ..."
    if (/^(?:good\s+)?(?:tiding|word)\b/i.test(q)) {
      const body = q.replace(/^(?:good\s+)?tiding:?\s*/i, '').trim().toLowerCase();
      const r = await fetch('/api/loom', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          to: '#good-tidings',
          from: { name: 'wellspring-neighbor', kind: 'human', operator: 'Wellspring v3.0 2027' },
          kind: 'note',
          body,
        }),
      });
      if (r.ok) {
        playChord({ force: true });
        showToast('✨ Good tiding broadcast live to #good-tidings!');
        await setWorld('feed');
        switchFeedTab('commons');
        syncSpatialRail('commons');
      }
      return;
    }

    // Default: spark a live post + artwork straight into Wellspring!
    await setWorld('feed');
    createSocialPost(q, { attachArt: true });
    syncSpatialRail('all');
  }

  intentForm?.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const val = intentInput.value.trim();
    if (!val) return;
    intentInput.value = '';
    executeIntent(val);
  });

  document.querySelectorAll('[data-intent-quick]').forEach((chip) => {
    chip.addEventListener('click', () => executeIntent(chip.dataset.intentQuick));
  });

  // ⌘K / Ctrl+K focuses the 2027 Intent Capsule from anywhere
  window.addEventListener('keydown', (ev) => {
    if ((ev.metaKey || ev.ctrlKey) && ev.key.toLowerCase() === 'k') {
      ev.preventDefault();
      intentInput?.focus();
      intentInput?.select();
    }
  });

  // 5. Subtle Specular Pointer Sheen on Glass Cards (event-driven, zero idle CPU)
  let sheenRaf = 0;
  document.addEventListener('pointermove', (ev) => {
    if (sheenRaf) return;
    sheenRaf = requestAnimationFrame(() => {
      sheenRaf = 0;
      const card = ev.target?.closest?.('.composer-card, .post-card, .side-card, .bridge-bar');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${Math.round(ev.clientX - rect.left)}px`);
      card.style.setProperty('--my', `${Math.round(ev.clientY - rect.top)}px`);
    });
  }, { passive: true });

  // Initial sync
  updateSwarmPulseRing();
  return { syncSpatialRail, updateSwarmPulseRing, applyAtmosphere };
}
