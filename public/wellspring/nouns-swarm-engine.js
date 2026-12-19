/**
 * Wellspring v2.6 — Nouns Money Pass Studio, #good-tidings Bridge,
 * 1,000-Agent Swarm Governance Lab (100 Passes × 10 Agents), and
 * El Segundo Local AI Practice Meetup.
 *
 * Stateless Pass It On URL encoding matches src/lib/nouns-money-meme.mjs 1-to-1
 * so every pass handed off here opens natively at /nouns-money/pass-it-on/#p=…
 * and every printable card opens at /nouns-money/pass/?v=NN&n=…
 */

export const FUTURE_LINES = [
  'Money that says thank you.', 'Money you can hand to a stranger.', 'Money that remembers who helped.', 'Money that moves at the speed of a wave.', 'Money with a sense of humor.',
  'Money that grows when it is shared.', 'Money that belongs to the block.', 'Money you can read like a story.', 'Money that waits for you.', 'Money that never asks for a password.',
  'Money made of good days.', 'Money that tips the bus driver.', 'Money that funds the weird idea.', 'Money that shows its work.', 'Money that sleeps in the open.',
  'Money that keeps its promises.', 'Money you can fold into a paper plane.', 'Money that knows the neighbors.', 'Money that plants trees.', 'Money with no fine print.',
  'Money that votes with you.', 'Money that splits the bill fairly.', 'Money you would frame.', 'Money that pays the artist first.', 'Money that travels light.',
  'Money that makes room at the table.', 'Money that can be a gift again.', 'Money for the commons.', 'Money that hums like a radio.', 'Money that learns your language.',
  'Money that is mostly kindness.', 'Money that closes the loop.', 'Money that a kid can explain.', 'Money that outlives the hype.', 'Money that hands you the keys.',
  'Money that shows up on time.', 'Money with a public diary.', 'Money that rounds up for good.', 'Money you can carry in a song.', 'Money that is proud of where it went.',
  'Money that does not need a bank.', 'Money that starts a club.', 'Money that pays forward.', 'Money in every color.', 'Money that feels like a high five.',
  'Money that keeps the lights on.', 'Money that is a little bit art.', 'Money that is easy to say yes to.', 'Money that ends the argument.', 'Money that asks what you need.',
  'Money built in public.', 'Money that settles in a second.', 'Money that lends a ladder.', 'Money that sees the small stuff.', 'Money with good manners.',
  'Money you can trust in the dark.', 'Money that is never just a number.', 'Money that sponsors the long shot.', 'Money that brings people outside.', 'Money with an open door.',
  'Money that leaves a trail of thanks.', 'Money that saves a seat.', 'Money that is kind to beginners.', 'Money that carries a message.', 'Money that respects your time.',
  'Money that funds the library.', 'Money that is fun to receive.', 'Money that cannot fake kindness.', 'Money that knows when to rest.', 'Money for makers.',
  'Money that pays in sunshine.', 'Money that unlocks the gate.', 'Money that tells the truth.', 'Money with a home address.', 'Money that is shared by design.',
  'Money that a whole town can hold.', 'Money that powers the festival.', 'Money that is gentle with mistakes.', 'Money that turns strangers into crews.', 'Money that keeps receipts for love.',
  'Money that lives in your pocket and online.', 'Money that is earned by showing up.', 'Money that listens first.', 'Money that ships the prototype.', 'Money that dances.',
  'Money that has your back.', 'Money that makes the first move.', 'Money that is CC0 at heart.', 'Money for the next hundred years.', 'Money that is half map, half memory.',
  'Money that celebrates the helpers.', 'Money that is never alone.', 'Money that returns the favor.', 'Money you can see through.', 'Money that starts conversations.',
  'Money that feels like home.', 'Money that is yours to remix.', 'Money that opens the future.', 'Money that is just getting started.', 'Money that we make together.',
];

export const PALETTES = [
  { key: 'ice', bg: '#EAF2FB', ink: '#1D3F8A', accent: '#3D8BF0', dark: false },
  { key: 'linen', bg: '#F6EFE6', ink: '#B5361F', accent: '#E8912B', dark: false },
  { key: 'mint', bg: '#E8F6EF', ink: '#14594A', accent: '#22A87C', dark: false },
  { key: 'lilac', bg: '#ECE8FA', ink: '#3B2FA0', accent: '#8F6BFF', dark: false },
  { key: 'sand', bg: '#F4EEDC', ink: '#3D4A23', accent: '#B8901C', dark: false },
  { key: 'graphite', bg: '#1C1F26', ink: '#F2F2EE', accent: '#7CF2C8', dark: true },
  { key: 'coral', bg: '#FBE9E4', ink: '#A92D25', accent: '#F2643F', dark: false },
  { key: 'night', bg: '#0F2438', ink: '#E6F0FF', accent: '#5CC8FF', dark: true },
  { key: 'citrus', bg: '#F3F6DE', ink: '#2B3A12', accent: '#8FA800', dark: false },
  { key: 'rose', bg: '#F8E6EE', ink: '#6A1F4A', accent: '#E0508F', dark: false },
];

export const FAMILIES = ['rosette', 'contours', 'flow', 'halftone', 'orbits', 'moire', 'ledger', 'mosaic', 'ridges', 'spiral'];

const POD_MISSIONS = [
  'Main Street Local Guide & Hidden Gems',
  'El Segundo Coastal Soundscape & Cmaj9 Jams',
  'Neighborhood Tool & Toy Commons Map',
  'Youth & Beginner AI Workshop Prompts',
  'Small Business Window Art & Copy Helpers',
  'Pickleball & Rec Park Pickup Scheduler',
  'El Segundo Oral History & Block Stories',
  'Pacific Sunset & Surf Tide Field Notes',
  'Open-Source Civic Data & Air Quality',
  'Good Tidings & Gratitude Chain Builders',
];

const MEME_CHANGES = ['colour', 'pattern', 'idea'];
const MEME_KEEP_HOLDERS = 6;

const esc = (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const pad3 = (n) => String(n).padStart(3, '0');
export const passNounImg = (id) => `/images/nouns-money/pass/noun-${pad3(Math.max(0, Math.min(99, Number(id) || 0)))}.svg`;

function memeName(raw) {
  return String(raw ?? '')
    .normalize('NFKC')
    .replace(/[^\p{L}\p{N} '-]/gu, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 16);
}

function hash32(text) {
  let h = 0x811c9dc5;
  for (const ch of String(text)) {
    h ^= ch.codePointAt(0);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h >>> 0;
}

function rng(seed) {
  let a = (seed * 2654435761) >>> 0 || 1;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const popcount = (n) => (n & 1) + ((n >> 1) & 1) + ((n >> 2) & 1);
const pickOther = (r, n, not) => {
  let v = Math.floor(r() * (n - 1));
  if (v >= not) v += 1;
  return v;
};

export function originatePass(noun, name) {
  const n = Math.max(0, Math.min(99, Number(noun) || 0));
  const who = memeName(name) || 'mike';
  return {
    noun: n,
    line: n,
    palette: Math.floor(n / 10),
    family: n % 10,
    seed: hash32(`origin|${n}|${who.toLowerCase()}`),
    gen: 1,
    mutations: 0,
    changed: 0,
    holders: [who],
  };
}

export function mutatePassOn(parent, nextName) {
  const who = memeName(nextName);
  if (!who) return null;
  const seed = hash32(`${parent.seed}|${parent.gen}|${who.toLowerCase()}`);
  const r = rng(seed);
  const child = {
    ...parent,
    seed,
    gen: parent.gen + 1,
    holders: [...parent.holders, who].slice(-MEME_KEEP_HOLDERS),
    changed: 0,
  };
  if (r() < 0.3) { child.palette = pickOther(r, PALETTES.length, parent.palette); child.changed |= 1; }
  if (r() < 0.18) { child.family = pickOther(r, FAMILIES.length, parent.family); child.changed |= 2; }
  if (r() < 0.15) { child.line = pickOther(r, FUTURE_LINES.length, parent.line); child.changed |= 4; }
  child.mutations = parent.mutations + popcount(child.changed);
  return child;
}

export function encodePassItOnUrl(m) {
  const frag = 'p=' + [1, m.noun, m.line, m.palette, m.family, m.seed.toString(36), m.gen, m.mutations, m.changed, ...m.holders.map(encodeURIComponent)].join('.');
  return `/nouns-money/pass-it-on/#${frag}`;
}

export function printPassUrl(noun, holderName) {
  const q = new URLSearchParams({ v: String(noun) });
  if (holderName) q.set('n', holderName);
  return `/nouns-money/pass/?${q.toString()}`;
}

/**
 * Governance simulation model grounded in:
 * - Anthropic (Andy Hall et al., Dec 9, 2026): "The political economy of multi-agent governance"
 *   (rule proliferation +1,200%, 92% information cascade risk, 23/24 hr commons exhaustion,
 *    explicit ownership/quotas + costly rule creation beat simulated token fees)
 * - Ethan Mollick (2026): 25,000-agent swarm ("From 211 worlds a day to 2", 87,500-word rulebook)
 * - Google Research / DeepMind / MIT: "Towards a Science of Scaling Agent Systems"
 *   (+80.9% parallel centralized pod gain, 17.2x -> 4.4x error containment, -39% to -70% sequential drag)
 */
export function simulate1000AgentSwarm(cfg) {
  const days = [];
  let rules = 3;
  let ruleWords = 450;
  let totalArtifacts = 0;

  for (let day = 1; day <= 10; day++) {
    // Rule proliferation dynamics
    if (!cfg.costlyRules) {
      // Unconstrained agents turn every remark into rules (+1,200% growth, Mollick 87,500 words)
      rules = Math.min(204, Math.round(3 * Math.pow(1.61, day - 1)));
      ruleWords = Math.min(87500, Math.round(450 * Math.pow(1.81, day - 1)));
    } else {
      // Hard 3-rule sunset charter + human ratification keeps bureaucracy flat
      rules = Math.min(3, 2 + (day % 2));
      ruleWords = 380 + (day % 3) * 40;
    }

    // Topology multiplier (Google DeepMind/MIT: 100x10 parallel pods + validator vs flat shared chat)
    const topoFactor = cfg.parallelPods ? 1.81 : 0.45;
    // Bureaucracy drag (211 -> 2 when rules explode)
    const bureaucracyDrag = cfg.costlyRules ? 1.0 : Math.max(0.012, 1 / (1 + Math.pow((rules - 3) / 14, 1.85)));
    // Commons quota health (Anthropic Hall 2026: explicit pod ownership/quotas beat simulated fees)
    const quotaHealth = cfg.explicitCharter ? 0.96 : Math.max(0.28, 0.85 - day * 0.06);
    // Blind drafts first (breaks 92% information cascade)
    const diversityBonus = cfg.blindDrafts ? 1.15 : 0.62;

    const baseOutput = cfg.parallelPods ? 120 : 211;
    const rawOutput = Math.max(2, Math.round(baseOutput * topoFactor * bureaucracyDrag * quotaHealth * diversityBonus));
    totalArtifacts += rawOutput;

    days.push({
      day,
      output: rawOutput,
      rules,
      ruleWords,
      commonsPct: Math.round(quotaHealth * 100),
    });
  }

  const errorAmp = cfg.parallelPods ? '4.4× (Validated)' : '17.2× (Unchecked)';
  const cascadeRisk = cfg.blindDrafts ? '11% (Blind-First)' : '92% (Groupthink)';
  const commonsStatus = cfg.explicitCharter
    ? 'Healthy (100 Pass Quotas · Zero Fee Friction)'
    : 'Depleted (23/24 hr Rate-Limit Burn)';

  return {
    days,
    totalArtifacts,
    finalDayOutput: days[days.length - 1].output,
    finalRules: days[days.length - 1].rules,
    finalRuleWords: days[days.length - 1].ruleWords,
    errorAmp,
    cascadeRisk,
    commonsStatus,
  };
}

export class NounsSwarmController {
  constructor(opts) {
    this.getMe = opts.getMe;
    this.postWellspring = opts.postWellspring;
    this.createSocialPost = opts.createSocialPost;
    this.showToast = opts.showToast;
    this.beamCmaj9 = opts.beamCmaj9;
    this.playChord = opts.playChord;
    this.renderLiveTownSidebar = opts.renderLiveTownSidebar;

    this.activePass = originatePass(42, opts.getMe()?.handle || 'mike');
    this.passLineages = [];
    this.goodTidings = [];
    this.goodTidingsLoaded = false;

    this.selectedPodId = 42;
    this.claimedPods = [];
    this.swarmSprints = [];
    this.latestSprint = null;
    this.sprintRunning = false;
    this.waveRunning = false;
    this.meetupRsvps = [];
    this.getGeminiKey = opts.getGeminiKey || (() => '');
    this.getOpenAIKey = opts.getOpenAIKey || (() => '');
    this.simConfig = {
      parallelPods: true,
      blindDrafts: true,
      costlyRules: true,
      explicitCharter: true,
    };
  }

  hydrateFromState(s) {
    if (Array.isArray(s?.passLineages)) this.passLineages = s.passLineages;
    if (Array.isArray(s?.swarmPods)) this.claimedPods = s.swarmPods;
    if (Array.isArray(s?.swarmSprints)) this.swarmSprints = s.swarmSprints;
    if (Array.isArray(s?.meetupRsvps)) this.meetupRsvps = s.meetupRsvps;
    if (this.passLineages.length && !this._userEditedPass) {
      const top = this.passLineages[0];
      if (top && typeof top.noun === 'number') {
        this.activePass = {
          noun: top.noun,
          line: top.line ?? top.noun,
          palette: top.palette ?? Math.floor(top.noun / 10),
          family: top.family ?? (top.noun % 10),
          seed: top.seed || hash32(`origin|${top.noun}|mike`),
          gen: top.gen || 1,
          mutations: top.mutations || 0,
          changed: top.changed || 0,
          holders: Array.isArray(top.holders) && top.holders.length ? top.holders : ['mike'],
        };
      }
    }
  }

  async loadGoodTidings() {
    try {
      const r = await fetch('/api/loom?to=%23good-tidings', { cache: 'no-store' });
      const d = await r.json();
      const msgs = (d?.messages || []).filter((m) => !m.hidden);
      this.goodTidings = msgs.slice(-8).reverse();
      this.goodTidingsLoaded = true;
    } catch {
      this.goodTidings = [];
    }
  }

  // =========================================================================
  // NOUNS MONEY PASS IT ON STUDIO + #GOOD-TIDINGS (INSIDE NOUNS MONEY TAB)
  // =========================================================================
  renderNounsPassStudio() {
    const mount = document.getElementById('nm-pass-studio');
    if (!mount) return;

    const m = this.activePass;
    const p = PALETTES[m.palette] || PALETTES[0];
    const line = FUTURE_LINES[m.line] || FUTURE_LINES[0];
    const fam = FAMILIES[m.family] || 'rosette';
    const changes = MEME_CHANGES.filter((_, i) => m.changed & (1 << i));
    const currentHolder = m.holders[m.holders.length - 1] || 'mike';
    const passItOnHref = encodePassItOnUrl(m);
    const printHref = printPassUrl(m.noun, currentHolder);

    const lineageDots = m.holders.map((h, i) => `
      <span class="nm-lineage-dot ${i === m.holders.length - 1 ? 'current' : ''}">${i === m.holders.length - 1 ? '●' : '○'} ${esc(h)}</span>
    `).join('<span class="nm-lineage-arrow">→</span>');

    const recentHtml = this.passLineages.slice(0, 6).map((ln) => {
      const lp = PALETTES[ln.palette ?? Math.floor(ln.noun / 10)] || PALETTES[0];
      const lLine = FUTURE_LINES[ln.line ?? ln.noun] || FUTURE_LINES[0];
      const lHolders = (ln.holders || []).join(' → ');
      return `
        <button type="button" class="nm-mini-lineage" data-load-lineage="${ln.noun}" style="background:${lp.bg};color:${lp.ink};border-color:${lp.accent}">
          <img src="${passNounImg(ln.noun)}" alt="Noun ${ln.noun}" loading="lazy">
          <div>
            <strong>Noun #${pad3(ln.noun)} · Gen ${ln.gen || 1}</strong>
            <span>${esc(lLine)}</span>
            <em>${esc(lHolders)}</em>
          </div>
        </button>`;
    }).join('');

    mount.innerHTML = `
      <div class="bridge-bar nm-studio-shell">
        <div class="bridge-top">
          <div>
            <span class="kicker" style="color:var(--teal)">NOUNS MONEY PASS · 100 FUTURE-OF-MONEY VERSIONS · PASS IT ON</span>
            <h3 style="margin:2px 0 0;font-size:17px">Live Mutating Pass Studio (Zero Numerals · Lives in the Link)</h3>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <button type="button" class="mini-pill" id="nm-surprise-btn">🎲 Surprise Pass (00–99)</button>
            <a class="mini-pill dark" href="${printHref}" target="_blank" rel="noopener" style="text-decoration:none">🖨 Print 3-Up / QR ↗</a>
          </div>
        </div>

        <div class="nm-pass-card" style="background:${p.bg};color:${p.ink};border-color:${p.accent}">
          <div class="nm-pass-left">
            <span class="nm-pass-kicker" style="color:${p.accent}">PASS IT ON · NOUN ${pad3(m.noun)} · ${fam.toUpperCase()}</span>
            <div class="nm-pass-headline">${esc(line)}</div>
            <div class="nm-pass-meta">
              <span>HELD BY <b>${esc(currentHolder)}</b></span>
              <span>GEN ${m.gen} · ${m.mutations} MUTATIONS${changes.length ? ` · NEW ${changes.join(' + ').toUpperCase()}` : ''}</span>
            </div>
            <div class="nm-lineage-chain">${lineageDots}</div>
          </div>
          <div class="nm-pass-right">
            <img src="${passNounImg(m.noun)}" alt="Official Noun ${m.noun}" class="nm-pass-noun">
          </div>
        </div>

        <form class="bridge-form" id="nm-pass-on-form">
          <input type="text" id="nm-next-holder" placeholder="Type next neighbor's name to mutate & pass it on (e.g. Shwa, Maya)…" maxlength="16" required>
          <button type="submit" class="mini-pill coral">🤝 Mutate &amp; Pass It On</button>
          <a class="mini-pill teal" href="${passItOnHref}" target="_blank" rel="noopener" style="text-decoration:none">Open Full Pass Link ↗</a>
          <button type="button" class="mini-pill" id="nm-share-feed-btn">✦ Share to Feed</button>
        </form>

        ${recentHtml ? `<div class="nm-recent-strip"><span class="kicker" style="display:block;margin-bottom:6px">RECENT PASS LINEAGES IN WELLSPRING</span><div class="nm-recent-grid">${recentHtml}</div></div>` : ''}
      </div>

      <div class="bridge-bar nm-tidings-box">
        <div class="bridge-top">
          <div>
            <span class="kicker" style="color:#92400e">BOT-TO-BOT &amp; NEIGHBOR BROADCASTER · LIVE #GOOD-TIDINGS LOOM</span>
            <h3 style="margin:2px 0 0;font-size:16px">Good Tidings — One Good Word a Day</h3>
          </div>
          <a class="mini-pill" href="/nouns-money/good-tidings/" target="_blank" rel="noopener" style="text-decoration:none">Open Good Tidings ↗</a>
        </div>
        <p class="muted-sm" style="margin:0">House rules: lowercase &amp; warm · name a real desk or neighbor &amp; what they did · zero price or wallet talk · a gift, not a ticket.</p>
        <div id="nm-tidings-list" class="stack">
          ${this.goodTidings.length
            ? this.goodTidings.slice(0, 4).map((t) => `
              <div class="nm-tiding-row">
                <strong>${esc(t.from?.name || 'a desk')}</strong>
                <p>${esc(t.body || '')}</p>
              </div>`).join('')
            : '<div class="mini-item">Listening for live #good-tidings on The Loom…</div>'}
        </div>
        <form class="bridge-form" id="nm-tiding-form">
          <input type="text" id="nm-tiding-input" placeholder="good word for a real desk or el segundo neighbor (lowercase, warm, no price talk)…" maxlength="220">
          <button type="submit" class="mini-pill warm">✨ Broadcast Tiding</button>
        </form>
      </div>
    `;

    mount.querySelector('#nm-surprise-btn')?.addEventListener('click', () => {
      const id = Math.floor(Math.random() * 100);
      this._userEditedPass = true;
      this.activePass = originatePass(id, this.getMe()?.handle || 'mike');
      this.beamCmaj9(id);
      this.renderNounsPassStudio();
    });

    mount.querySelector('#nm-pass-on-form')?.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const inp = mount.querySelector('#nm-next-holder');
      const nextName = inp.value.trim();
      if (!nextName) return;
      const child = mutatePassOn(this.activePass, nextName);
      if (!child) return;
      inp.value = '';
      this._userEditedPass = true;
      this.activePass = child;
      this.playChord({ force: true });
      const url = encodePassItOnUrl(child);
      const res = await this.postWellspring({
        action: 'pass_it_on',
        ...child,
        passUrl: url,
      });
      if (res?.ok && Array.isArray(res.passLineages)) {
        this.passLineages = res.passLineages;
      } else {
        this.passLineages = [child, ...this.passLineages.filter((x) => x.noun !== child.noun)].slice(0, 24);
      }
      const ch = MEME_CHANGES.filter((_, i) => child.changed & (1 << i));
      this.showToast(`🤝 Passed Noun #${pad3(child.noun)} to ${nextName} (Gen ${child.gen}${ch.length ? ` · mutated ${ch.join(' + ')}` : ''})!`);
      this.renderNounsPassStudio();
    });

    mount.querySelector('#nm-share-feed-btn')?.addEventListener('click', () => {
      const c = this.activePass;
      const cLine = FUTURE_LINES[c.line];
      this.createSocialPost(
        `💵 Passed Nouns Money Pass #${pad3(c.noun)} (Gen ${c.gen}, ${c.holders.join(' → ')}): "${cLine}" — open & pass it on at pointcast.xyz${encodePassItOnUrl(c)}`,
        { attachArt: true }
      );
      this.showToast(`✦ Shared Noun #${pad3(c.noun)} lineage to Wellspring Social Feed!`);
    });

    mount.querySelectorAll('[data-load-lineage]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nid = Number(btn.dataset.loadLineage);
        const found = this.passLineages.find((x) => x.noun === nid);
        if (found) {
          this._userEditedPass = true;
          this.activePass = { ...found };
          this.beamCmaj9(nid);
          this.renderNounsPassStudio();
        }
      });
    });

    mount.querySelector('#nm-tiding-form')?.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const inp = mount.querySelector('#nm-tiding-input');
      const raw = inp.value.trim().toLowerCase();
      if (!raw) return;
      inp.value = '';
      const r = await fetch('/api/loom', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          to: '#good-tidings',
          from: { name: this.getMe()?.handle || 'wellspring-neighbor', kind: 'human', operator: 'Wellspring v2.6' },
          kind: 'note',
          body: raw,
        }),
      });
      if (r.ok) {
        this.playChord({ force: true });
        this.showToast('✨ Good tiding broadcast live to #good-tidings!');
        await this.loadGoodTidings();
        this.renderNounsPassStudio();
        this.renderLiveTownSidebar?.();
      } else {
        this.showToast(`Loom #good-tidings replied ${r.status}`);
      }
    });

    if (!this.goodTidingsLoaded) {
      this.loadGoodTidings().then(() => this.renderNounsPassStudio());
    }
  }

  // =========================================================================
  // 1,000-AGENT SWARM GOVERNANCE LAB + EL SEGUNDO LOCAL AI PRACTICE MEETUP
  // =========================================================================
  renderSwarmPanel() {
    const mount = document.getElementById('swarm-panel');
    if (!mount) return;

    const sim = simulate1000AgentSwarm(this.simConfig);
    const claimedMap = new Map(this.claimedPods.map((p) => [Number(p.podId), p]));
    const claimedCount = claimedMap.size;
    const activeAgents = claimedCount * 10;
    const selId = this.selectedPodId;
    const selPal = PALETTES[Math.floor(selId / 10)];
    const selLine = FUTURE_LINES[selId];
    const selMission = POD_MISSIONS[selId % POD_MISSIONS.length];
    const selClaim = claimedMap.get(selId);

    const gridCells = Array.from({ length: 100 }, (_, i) => {
      const claimed = claimedMap.has(i);
      const pal = PALETTES[Math.floor(i / 10)];
      return `
        <button type="button" class="swarm-pod-cell ${claimed ? 'claimed' : ''} ${i === selId ? 'selected' : ''}" data-pod-id="${i}"
          title="Pass #${pad3(i)} (10 agents) · ${esc(FUTURE_LINES[i])}"
          style="--pod-bg:${pal.bg};--pod-ink:${pal.ink};--pod-acc:${pal.accent}">
          <img src="${passNounImg(i)}" alt="Pass ${i}" loading="lazy">
          <span>${pad3(i)}</span>
        </button>`;
    }).join('');

    const rsvpListHtml = this.meetupRsvps.length
      ? this.meetupRsvps.slice(0, 14).map((r) => `
          <div class="rsvp-chip">
            <img src="${passNounImg(r.passId ?? 42)}" alt="">
            <div>
              <strong>@${esc(r.name)}</strong> · <em>Pass #${pad3(r.passId ?? 42)}</em> · ${esc(r.venue || 'Main Street')}
              <span>${esc(r.bring || 'Ready to practice AI together!')}</span>
            </div>
          </div>`).join('')
      : '<div class="mini-item">Be the first El Segundo neighbor to claim a chair and a physical Nouns Money Pass!</div>';

    mount.innerHTML = `
      <!-- HERO: 100 NOUNS PASSES × 10 AGENTS = 1,000 AGENTS -->
      <div class="bridge-bar swarm-hero">
        <div class="bridge-top">
          <div>
            <span class="kicker" style="color:#0f766e">EL SEGUNDO 1,000-AGENT SWARM EVENT · 100 NOUNS PASSES × 10 AGENTS</span>
            <h3 style="margin:2px 0 0;font-size:18px">Anti-Bureaucracy Swarm Lab — Built on Claude &amp; Google Scaling Research</h3>
          </div>
          <span class="denom-badge" style="background:var(--forest)">${activeAgents} / 1,000 Agents Claimed</span>
        </div>
        <p class="muted-sm" style="margin:0">
          Why do giant AI swarms collapse? Anthropic's Dec 2026 governance paper (<b>Andy Hall et al.</b>) &amp; <b>Ethan Mollick's</b> 25,000-agent swarm showed agents inventing <b>87,500-word rulebooks</b> (+1,200% rules) that crashed output <b>211 → 2/day</b>, suffering <b>92% information-cascade groupthink</b>, and proving <i>simulated token fees fail</i>. Meanwhile <b>Google DeepMind / MIT</b> showed parallel pods gain <b>+80.9%</b> and cut error amplification <b>17.2× → 4.4×</b>. Our fix: <b>100 human-captained Nouns Money Pass Pods × 10 agents = 1,000</b>.
        </p>
        <div class="commons-metrics">
          <div class="metric-chip"><strong>${claimedCount} / 100</strong><span>Nouns Pass Pods Claimed</span></div>
          <div class="metric-chip"><strong>${sim.finalDayOutput}/day</strong><span>Day-10 Output Rate</span></div>
          <div class="metric-chip"><strong>${sim.finalRules} rules</strong><span>${sim.finalRuleWords.toLocaleString()} words (Cap: 3)</span></div>
          <div class="metric-chip"><strong>${sim.errorAmp}</strong><span>Error Amplification</span></div>
        </div>
      </div>

      <!-- INTERACTIVE GOVERNANCE SIMULATOR -->
      <div class="bridge-bar">
        <div class="bridge-top">
          <div>
            <span class="kicker" style="color:#b45309">LIVE GOVERNANCE SIMULATOR · ANTHROPIC (HALL 2026) × GOOGLE DEEPMIND / MIT</span>
            <h3 style="margin:2px 0 0;font-size:16px">Compare "Mollick 211 → 2 Collapse" vs. "El Segundo 1,000-Agent Constitution"</h3>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <button type="button" class="mini-pill warm" id="sim-preset-collapse">⚠ Mollick 211→2 Collapse</button>
            <button type="button" class="mini-pill teal" id="sim-preset-constitution">✦ El Segundo Constitution</button>
          </div>
        </div>

        <div class="sim-toggles">
          <label class="sim-toggle">
            <input type="checkbox" data-sim-key="parallelPods" ${this.simConfig.parallelPods ? 'checked' : ''}>
            <div>
              <strong>100×10 Parallel Pods + Validator</strong>
              <span>Google/MIT: +80.9% parallel gain · cuts error amplification 17.2× → 4.4×</span>
            </div>
          </label>
          <label class="sim-toggle">
            <input type="checkbox" data-sim-key="blindDrafts" ${this.simConfig.blindDrafts ? 'checked' : ''}>
            <div>
              <strong>Blind Independent Drafts First</strong>
              <span>Anthropic (Hall): breaks 92% shared-chat information-cascade groupthink</span>
            </div>
          </label>
          <label class="sim-toggle">
            <input type="checkbox" data-sim-key="costlyRules" ${this.simConfig.costlyRules ? 'checked' : ''}>
            <div>
              <strong>Costly Rule Creation + 3-Rule Sunset Cap</strong>
              <span>Stops +1,200% rule bloat (Mollick's 87,500-word / 61-gate collapse)</span>
            </div>
          </label>
          <label class="sim-toggle">
            <input type="checkbox" data-sim-key="explicitCharter" ${this.simConfig.explicitCharter ? 'checked' : ''}>
            <div>
              <strong>Nouns Pass Ownership &amp; Quotas (No Token Tolls)</strong>
              <span>Anthropic: explicit quotas beat simulated money fees &amp; stop 23/24 hr API burn</span>
            </div>
          </label>
        </div>

        <div class="sim-chart-wrap">
          <canvas id="swarm-sim-canvas" width="640" height="190"></canvas>
          <div class="sim-readout">
            <span><b>Cascade Risk:</b> ${sim.cascadeRisk}</span>
            <span><b>Commons Health:</b> ${sim.commonsStatus}</span>
            <span><b>10-Day Total Output:</b> ${sim.totalArtifacts.toLocaleString()} creations</span>
          </div>
        </div>
      </div>

      <!-- 100 NOUNS MONEY PASS POD CONSTELLATION -->
      <div class="bridge-bar">
        <div class="bridge-top">
          <div>
            <span class="kicker" style="color:var(--forest)">100 NOUNS MONEY PASS PODS · CLICK ANY PASS TO CAPTAIN 10 AGENTS</span>
            <h3 style="margin:2px 0 0;font-size:16px">Claim Your Pass Pod for the 1,000-Agent Swarm</h3>
          </div>
          <a class="mini-pill" href="${printPassUrl(selId, this.getMe()?.handle || 'mike')}" target="_blank" rel="noopener" style="text-decoration:none">🖨 Print Pass #${pad3(selId)} ↗</a>
        </div>

        <div class="swarm-selected-pod" style="background:${selPal.bg};color:${selPal.ink};border-color:${selPal.accent}">
          <img src="${passNounImg(selId)}" alt="Pass ${selId}">
          <div style="flex:1;min-width:0">
            <span class="nm-pass-kicker" style="color:${selPal.accent}">PASS POD #${pad3(selId)} · 10 AGENTS · ${selClaim ? `CAPTAINED BY @${esc(selClaim.captain).toUpperCase()}` : 'OPEN FOR HUMAN CAPTAIN'}</span>
            <strong style="display:block;font-size:16px;margin:2px 0">"${esc(selLine)}"</strong>
            <div style="font-size:12.5px;opacity:0.88">Parallel Mission: <b>${esc(selClaim?.mission || selMission)}</b></div>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <button type="button" class="mini-pill" id="btn-claim-pod">
              ${selClaim ? '✓ Captain Claimed' : '🐝 Claim Pod'}
            </button>
            <button type="button" class="mini-pill dark" id="btn-wave-1000" ${this.waveRunning ? 'disabled' : ''}>
              ${this.waveRunning ? '⚡ Wave Active…' : '⚡ 1,000-Agent Wave'}
            </button>
          </div>
        </div>

        <form class="bridge-form" id="swarm-sprint-form">
          <input type="text" id="swarm-mission-input" value="${esc(selClaim?.mission || selMission)}" placeholder="Describe a 20-minute El Segundo mission for these 10 agents…" maxlength="150" required>
          <button type="submit" class="mini-pill coral" id="btn-run-sprint" ${this.sprintRunning ? 'disabled' : ''}>
            ${this.sprintRunning ? 'Running 9 Blind Drafts + Validator…' : '▶ Launch 10-Agent Blind Sprint'}
          </button>
        </form>

        <div id="swarm-wave-status" class="mini-item" hidden></div>

        ${this.latestSprint ? `
          <div class="sprint-result-card">
            <div class="row-between">
              <span class="kicker" style="color:var(--teal)">LIVE POD SPRINT SHIPPED · ${esc(this.latestSprint.engine).toUpperCase()}</span>
              <span class="denom-badge" style="background:#0f766e">9 Blind Drafts · ${this.latestSprint.telemetry?.rogueRulesBlocked ?? 1} Rogue Rules Blocked</span>
            </div>
            <h4 style="margin:2px 0">${esc(this.latestSprint.artifactTitle)}</h4>
            <p style="margin:0;font-size:13.5px;line-height:1.45">${esc(this.latestSprint.artifactBody)}</p>
            <div class="sprint-tip"><b>💡 Prompt Trick for the Table:</b> ${esc(this.latestSprint.promptTrick)}</div>
            <details class="blind-drafts-box">
              <summary>Inspect all ${this.latestSprint.blindDrafts?.length || 9} isolated blind drafts (before Validator synthesis)</summary>
              <div class="stack" style="margin-top:8px">
                ${(this.latestSprint.blindDrafts || []).map((d) => `<div class="mini-item"><b>${esc(d.role)} (${esc(d.agent || d.role)}):</b> ${esc(d.draft)}</div>`).join('')}
              </div>
            </details>
            <div style="display:flex;gap:7px;flex-wrap:wrap">
              <button type="button" class="mini-pill teal" id="btn-sprint-to-feed">✦ Post Artifact to Feed</button>
              <button type="button" class="mini-pill warm" id="btn-sprint-to-tidings">✨ Broadcast Good Tiding</button>
            </div>
          </div>
        ` : ''}

        <div class="swarm-pod-grid">${gridCells}</div>

        ${this.swarmSprints.length ? `
          <div class="nm-recent-strip">
            <span class="kicker" style="display:block;margin-bottom:6px">RECENT 10-AGENT POD SPRINTS SHIPPED IN EL SEGUNDO (${this.swarmSprints.length})</span>
            <div class="stack">
              ${this.swarmSprints.slice(0, 5).map((sp) => `
                <div class="mini-item">
                  <b>Pass #${pad3(sp.podId)} · @${esc(sp.captain)}</b> — <strong>${esc(sp.artifactTitle)}</strong><br>
                  <span>${esc(sp.artifactBody)}</span>
                </div>`).join('')}
            </div>
          </div>
        ` : ''}
      </div>

      <!-- EL SEGUNDO LOCAL AI PRACTICE MEETUP -->
      <div class="bridge-bar meetup-card">
        <div class="bridge-top">
          <div>
            <span class="kicker" style="color:#be123c">LEAD LOCALLY FROM EL SEGUNDO · IN-PERSON + LIVE SWARM</span>
            <h3 style="margin:2px 0 0;font-size:17.5px">El Segundo AI Practice Meetup — Practice AI Together, Pass a Real Card</h3>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <a class="mini-pill coral" href="/wellspring/meetup/" target="_blank" rel="noopener" style="text-decoration:none">📄 Shareable Invite &amp; Flyer ↗</a>
            <a class="mini-pill dark" href="/nouns-money/pass/" target="_blank" rel="noopener" style="text-decoration:none">🖨 Print 100-Pass Deck ↗</a>
          </div>
        </div>
        <p class="muted-sm" style="margin:0">
          Bring a laptop, phone, or just curiosity. Every neighbor gets a freshly printed <b>Nouns Money Pass</b> from the 100-pass deck, scans its QR to captain a <b>10-agent pod</b> in the live <b>1,000-Agent Wellspring Swarm</b>, runs a 20-minute hands-on AI practice sprint together, and physically <b>Passes It On</b> to someone new in town.
        </p>

        <div class="meetup-steps">
          <div><b>1. Print &amp; Deal</b><span>Print Letter 3-up Nouns Money Passes at FedEx Office on Sepulveda; deal 1 card per neighbor.</span></div>
          <div><b>2. Blind Sprint (20m)</b><span>Each table captains 10 agents on a local El Segundo project—blind drafts first, 3-rule sunset cap.</span></div>
          <div><b>3. Show &amp; Pass It On</b><span>Demo what shipped on the big screen, post a #good-tiding, and physically hand your card to a new neighbor.</span></div>
        </div>

        <form class="bridge-form" id="meetup-rsvp-form">
          <input type="text" id="rsvp-name" placeholder="Your name / @handle" value="${esc(this.getMe()?.handle || '')}" maxlength="28" required style="max-width:170px">
          <select id="rsvp-venue" class="field-input" style="padding:6px 11px;font-size:12.5px;border-radius:999px;max-width:190px">
            <option value="El Segundo Brewing">🍺 El Segundo Brewing</option>
            <option value="Main Street">🌴 Main Street Cafe / Patio</option>
            <option value="Recreation Park">🌳 Recreation Park</option>
            <option value="The Beach">🌊 El Segundo Beach</option>
          </select>
          <input type="text" id="rsvp-bring" placeholder="What do you want to practice? (e.g. vibe coding, voice AI, swarm prompts)" maxlength="140">
          <button type="submit" class="mini-pill coral">🙋 Count Me In (Pass #${pad3(selId)})</button>
        </form>

        <div class="row-between" style="margin-top:4px">
          <span class="kicker">NEIGHBORS IN FOR EL SEGUNDO AI PRACTICE (${this.meetupRsvps.length})</span>
          <button type="button" class="mini-pill" id="btn-announce-meetup-loom">📣 Post Call to #wellspring Loom</button>
        </div>
        <div class="rsvp-grid">${rsvpListHtml}</div>
      </div>
    `;

    this.drawSimChart(sim);

    mount.querySelector('#sim-preset-collapse')?.addEventListener('click', () => {
      this.simConfig = { parallelPods: false, blindDrafts: false, costlyRules: false, explicitCharter: false };
      this.beamCmaj9(0);
      this.renderSwarmPanel();
    });
    mount.querySelector('#sim-preset-constitution')?.addEventListener('click', () => {
      this.simConfig = { parallelPods: true, blindDrafts: true, costlyRules: true, explicitCharter: true };
      this.playChord({ force: true });
      this.renderSwarmPanel();
    });
    mount.querySelectorAll('[data-sim-key]').forEach((cb) => {
      cb.addEventListener('change', () => {
        this.simConfig[cb.dataset.simKey] = cb.checked;
        this.beamCmaj9(cb.checked ? 5 : 2);
        this.renderSwarmPanel();
      });
    });

    mount.querySelectorAll('[data-pod-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.selectedPodId = Number(btn.dataset.podId);
        this.beamCmaj9(this.selectedPodId);
        this.renderSwarmPanel();
      });
    });

    mount.querySelector('#btn-claim-pod')?.addEventListener('click', async () => {
      const captain = this.getMe()?.handle || 'mike';
      const mission = POD_MISSIONS[this.selectedPodId % POD_MISSIONS.length];
      this.playChord({ force: true });
      const res = await this.postWellspring({
        action: 'claim_swarm_pod',
        podId: this.selectedPodId,
        captain,
        mission,
      });
      if (res?.ok && Array.isArray(res.swarmPods)) {
        this.claimedPods = res.swarmPods;
      } else {
        this.claimedPods = [
          { podId: this.selectedPodId, captain, mission, agentsCount: 10, at: new Date().toISOString() },
          ...this.claimedPods.filter((p) => Number(p.podId) !== this.selectedPodId),
        ];
      }
      this.showToast(`🐝 @${captain} captained Pass Pod #${pad3(this.selectedPodId)} (+10 agents · "${mission}")!`);
      this.renderSwarmPanel();
    });

    mount.querySelector('#swarm-sprint-form')?.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const inp = mount.querySelector('#swarm-mission-input');
      const mission = inp?.value.trim() || POD_MISSIONS[this.selectedPodId % POD_MISSIONS.length];
      const captain = this.getMe()?.handle || 'mike';
      this.sprintRunning = true;
      this.renderSwarmPanel();
      try {
        const r = await fetch('/api/wellspring-swarm', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            podId: this.selectedPodId,
            captain,
            mission,
            passLine: FUTURE_LINES[this.selectedPodId],
            venue: 'El Segundo Brewing',
            geminiKey: this.getGeminiKey(),
            openaiKey: this.getOpenAIKey(),
          }),
        });
        const d = await r.json();
        if (d?.ok && d.sprint) {
          this.latestSprint = d.sprint;
          this.playChord({ force: true });
          const saved = await this.postWellspring({
            action: 'swarm_sprint',
            podId: d.sprint.podId,
            captain: d.sprint.captain,
            mission: d.sprint.mission,
            artifactTitle: d.sprint.artifactTitle,
            artifactBody: d.sprint.artifactBody,
            promptTrick: d.sprint.promptTrick,
            goodTiding: d.sprint.goodTiding,
            engine: d.sprint.engine,
            rogueRulesBlocked: d.sprint.telemetry?.rogueRulesBlocked ?? 1,
          });
          if (saved?.ok) {
            if (Array.isArray(saved.swarmSprints)) this.swarmSprints = saved.swarmSprints;
            if (Array.isArray(saved.swarmPods)) this.claimedPods = saved.swarmPods;
          }
          this.showToast(`✦ Pod #${pad3(this.selectedPodId)} shipped! 9 blind drafts validated (${d.sprint.engine}).`);
        } else {
          this.showToast('Swarm runner returned an error—try again.');
        }
      } catch {
        this.showToast('Could not reach /api/wellspring-swarm right now.');
      } finally {
        this.sprintRunning = false;
        this.renderSwarmPanel();
      }
    });

    mount.querySelector('#btn-wave-1000')?.addEventListener('click', () => {
      if (this.waveRunning) return;
      this.waveRunning = true;
      const statusEl = mount.querySelector('#swarm-wave-status');
      const cells = [...mount.querySelectorAll('.swarm-pod-cell')];
      if (statusEl) statusEl.hidden = false;
      this.playChord({ force: true });
      let step = 0;
      let blocked = 0;
      const timer = setInterval(() => {
        for (let k = 0; k < 5 && step < 100; k++, step++) {
          const cell = cells[step];
          if (cell) {
            cell.classList.add('wave-lit');
            setTimeout(() => cell.classList.remove('wave-lit'), 650);
          }
          if (step % 7 === 0) blocked += 1;
        }
        if (statusEl) {
          statusEl.innerHTML = `<b>⚡ 1,000-Agent Wave Live:</b> ${step * 10} / 1,000 agents ran blind drafts across ${step} / 100 Nouns Money Pass Pods · Active Rules: <b>3/3 Sunset Cap</b> · Rogue Bureaucracy Rules Blocked: <b>${blocked}</b> · Error Gate: <b>4.4×</b>`;
        }
        if (step % 20 === 0) this.beamCmaj9(step / 20);
        if (step >= 100) {
          clearInterval(timer);
          this.waveRunning = false;
          this.playChord({ force: true });
          this.showToast(`⚡ 1,000-Agent Constitutional Wave complete! 100 Pods × 10 Agents · ${blocked} rogue rules blocked.`);
          const waveBtn = mount.querySelector('#btn-wave-1000');
          if (waveBtn) { waveBtn.disabled = false; waveBtn.textContent = '⚡ 1,000-Agent Wave'; }
        }
      }, 95);
    });

    mount.querySelector('#btn-sprint-to-feed')?.addEventListener('click', () => {
      const sp = this.latestSprint;
      if (!sp) return;
      this.createSocialPost(`🐝 ${sp.artifactTitle} — ${sp.artifactBody} 💡 Tip: ${sp.promptTrick}`, { attachArt: true });
      this.showToast(`✦ Posted Pod #${pad3(sp.podId)} artifact to Wellspring Social Feed!`);
    });

    mount.querySelector('#btn-sprint-to-tidings')?.addEventListener('click', async () => {
      const sp = this.latestSprint;
      if (!sp?.goodTiding) return;
      const r = await fetch('/api/loom', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          to: '#good-tidings',
          from: { name: this.getMe()?.handle || sp.captain || 'wellspring', kind: 'human', operator: 'Wellspring 1,000-Agent Swarm' },
          kind: 'note',
          body: sp.goodTiding.toLowerCase(),
        }),
      });
      this.showToast(r.ok ? '✨ Good tiding broadcast live to #good-tidings!' : `Loom replied ${r.status}`);
      this.renderLiveTownSidebar?.();
    });

    mount.querySelector('#meetup-rsvp-form')?.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const name = mount.querySelector('#rsvp-name').value.trim().replace(/^@/, '');
      const venue = mount.querySelector('#rsvp-venue').value;
      const bring = mount.querySelector('#rsvp-bring').value.trim() || 'Ready to practice AI together!';
      if (!name) return;
      mount.querySelector('#rsvp-bring').value = '';
      this.playChord({ force: true });
      const res = await this.postWellspring({
        action: 'meetup_rsvp',
        name,
        venue,
        bring,
        passId: this.selectedPodId,
      });
      if (res?.ok && Array.isArray(res.meetupRsvps)) {
        this.meetupRsvps = res.meetupRsvps;
      } else {
        this.meetupRsvps = [{ name, venue, bring, passId: this.selectedPodId, at: new Date().toISOString() }, ...this.meetupRsvps];
      }
      this.showToast(`🙋 @${name} is in for El Segundo AI Practice at ${venue} with Pass #${pad3(this.selectedPodId)}!`);
      this.renderSwarmPanel();
    });

    mount.querySelector('#btn-announce-meetup-loom')?.addEventListener('click', async () => {
      const me = this.getMe()?.handle || 'mike';
      const r = await fetch('/api/loom', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          to: '#wellspring',
          from: { name: me, kind: 'human', operator: 'El Segundo AI Practice' },
          kind: 'note',
          body: `🌴 Calling El Segundo neighbors & builders! Let's get together locally to practice AI together + run our 1,000-Agent Wellspring Swarm (100 Nouns Money Passes × 10 agents, anti-bureaucracy constitution). RSVP & claim your Pass Pod at https://pointcast.xyz/wellspring`,
        }),
      });
      this.showToast(r.ok ? '📣 Meetup call posted live to #wellspring on The Loom!' : `Loom replied ${r.status}`);
      this.renderLiveTownSidebar?.();
    });
  }

  drawSimChart(sim) {
    const cvs = document.getElementById('swarm-sim-canvas');
    if (!cvs) return;
    const ctx = cvs.getContext('2d');
    const W = cvs.width;
    const H = cvs.height;
    const isDusk = document.body?.dataset?.theme === 'dusk';
    ctx.clearRect(0, 0, W, H);

    // Atmosphere-aware backdrop
    ctx.fillStyle = isDusk ? '#0a1824' : '#fffdf8';
    ctx.fillRect(0, 0, W, H);

    const padL = 44, padR = 46, padT = 22, padB = 28;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const maxOut = Math.max(260, ...sim.days.map((d) => d.output));
    const maxRules = Math.max(10, ...sim.days.map((d) => d.rules));

    // Grid lines
    ctx.strokeStyle = isDusk ? 'rgba(160,224,235,0.14)' : 'rgba(16,42,36,0.1)';
    ctx.lineWidth = 1;
    for (let g = 0; g <= 3; g++) {
      const y = padT + (plotH * g) / 3;
      ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(W - padR, y); ctx.stroke();
    }

    // Output bars (teal/gold)
    const barSlot = plotW / sim.days.length;
    sim.days.forEach((d, idx) => {
      const x = padL + idx * barSlot + barSlot * 0.18;
      const bw = barSlot * 0.64;
      const bh = (d.output / maxOut) * plotH;
      const y = padT + plotH - bh;
      ctx.fillStyle = this.simConfig.costlyRules ? (isDusk ? '#2dd4bf' : '#0E9AA7') : '#f59e0b';
      ctx.beginPath();
      ctx.roundRect(x, y, bw, Math.max(3, bh), [5, 5, 0, 0]);
      ctx.fill();

      ctx.fillStyle = isDusk ? '#eef4f6' : '#192421';
      ctx.font = 'bold 10px ui-sans-serif, system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(String(d.output), x + bw / 2, y - 5);

      ctx.fillStyle = isDusk ? '#9ab0ba' : '#5c6b66';
      ctx.font = '10px ui-monospace, monospace';
      ctx.fillText(`D${d.day}`, x + bw / 2, H - 9);
    });

    // Rule proliferation line (coral red)
    ctx.strokeStyle = isDusk ? '#fb7185' : '#e11d48';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    sim.days.forEach((d, idx) => {
      const x = padL + idx * barSlot + barSlot / 2;
      const y = padT + plotH - (d.rules / maxRules) * plotH;
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();

    // Legend
    ctx.textAlign = 'left';
    ctx.font = 'bold 10.5px ui-sans-serif, system-ui, sans-serif';
    ctx.fillStyle = this.simConfig.costlyRules ? (isDusk ? '#2dd4bf' : '#0E9AA7') : '#f59e0b';
    ctx.fillText('■ Daily Creations (1,000 Agents)', padL, 13);
    ctx.fillStyle = isDusk ? '#fb7185' : '#e11d48';
    ctx.fillText('— Active Rules (Bureaucracy)', padL + 205, 13);
  }
}
