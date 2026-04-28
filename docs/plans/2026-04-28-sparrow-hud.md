# Sparrow · HUD plan

**Author:** Claude (in conversation with Mike) · 2026-04-28
**Status:** plan + ship-this-week shortlist
**Pairs with:** [Sparrow 2026 → 2027 browser plan](2026-04-24-sparrow-2026-2027-browser.md), [TV mode plan](2026-04-28-sparrow-tv-mode.md)

---

## TL;DR

The HUD is the chrome of the agentic-web browser. It's the URL-bar-equivalent — what lives there *defines the product*. Sparrow's HUD today (`SparrowLayout.astro`'s `.sp-hud` row) does six things competently for a 2026 reader. It needs to do twelve things, gracefully, across five surfaces (desktop / TV / mobile / Sparrow.app / future browser-shell), without ever feeling like Chrome's toolbar.

This doc inventories what's there, names the slots that need to exist, composes per-surface layouts from those slots, and ends with a five-item ship-this-week shortlist that closes the gap between v0.36 chrome and the 2027 vocabulary without breaking anything.

---

## 1. What's in the HUD today

`src/layouts/SparrowLayout.astro` lines 119–158:

```
[ ← back-link ]   [ ✦ Sparrow / pointcast reader · v0.36 ]   [ … action row ]
                                                                 │
            ┌─ offline-pill (hidden until navigator.onLine = false)
            ├─ install-btn (hidden until beforeinstallprompt fired)
            ├─ sync-toggle  (3-state: unavailable / off / on · NIP-44 cross-device)
            ├─ saved-count  (link to /sparrow/saved · ☆ + N from sparrow:saved)
            ├─ ⌘K kbd       (palette opener · 60 most-recent blocks + channels + routes)
            └─ theme-toggle (blue-hour ↔ dawn)
```

Plus:
- `.sp-tune-progress` — 2 px scroll-driven tuning bar above the HUD.
- `.sp-foot` — reader-only footer with manifest + atom links.
- The TV variant in `/sparrow/tv*` strips the HUD entirely and rolls a self-contained head row.

**Strengths.** Fits a single line at any laptop width. Each affordance has one job. The aesthetic — Gloock wordmark + Departure Mono kbd + OKLCH dot accents — is distinctive at a glance. Mute → loud progression respects power users (kbd is the most common interaction; theme toggle is the rarest; both are visible without competing).

**Gaps.**
- **No lane indicator.** When you're on `/sparrow/friends/activity` vs `/sparrow/saved` vs `/sparrow`, the HUD reads identically. The 2027 plan introduces five lanes — the chrome needs to say where you are.
- **No federation pulse.** Friends arriving in real time (the v0.30 motion watcher) is the most distinctive thing Sparrow does, and it shows up *only* in transient toast popups + the `/sparrow/friends` strip. The HUD is silent.
- **⌘K is a keyboard hint, not a surface.** Power users find it; non-power users miss it for weeks. Arc/Dia put a typable command bar inline. Sparrow needs the same — without losing the kbd hint.
- **No capability/session/model affordances.** When v0.37+ adds capability binding and sessions, those primitives have nowhere to live in the chrome.
- **Density doesn't adapt.** Same compact layout on a 13" laptop as a 4K monitor. TV mode side-steps this by rolling its own; mobile suffers.
- **No relay-health signal.** Federation lives or dies on the relay pool. A tiny indicator earns its space.
- **The footer carries metadata that should be in the HUD's "manifest" affordance.** Atom + manifest are agent-discovery surfaces — they belong with the kbd group, not at the bottom of every page.

---

## 2. Design principles

Five tight rules. Anything proposed below has to pass all five or get cut.

1. **Glanceable, not interactive.** The HUD answers "where am I, what's happening, what can I press?" in <500 ms. Anything that requires a click to read is content, not chrome.
2. **Surface-aware.** Same vocabulary across desktop / TV / mobile / native / browser-shell, but slot membership and density vary. A TV doesn't need a save-count; a phone doesn't need a sync-toggle.
3. **Keyboard-first muscle memory.** Every visible affordance maps to a key. The kbd stays prominent. Adding mouse clicks doesn't subtract keys.
4. **Federated by default, never noisy.** Friends pulse, relays glow — but quietly. The HUD is calm even when the network isn't.
5. **No framework, no chrome libraries.** The 0 kB framework runtime stance holds. Anything proposed below is plain HTML + CSS + a small inline script. If a slot can't be built that way, it doesn't ship.

---

## 3. Slot vocabulary

Twelve slots. Each is a named cell that any surface can include or omit. CSS grid + `data-slot=…` so layout assembly is declarative.

| Slot | What it shows | Source of truth | Default visibility |
|---|---|---|---|
| `crumb` | Back link to parent surface | route hierarchy | always |
| `wordmark` | ✦ + Sparrow + sub-line (lane name + version) | route + manifest | always |
| `lane` | Tiny chip naming the current lane (Reading / Capability / Session / Artifact / Federation) | route → lane map | desktop, TV |
| `prompt` | Inline command bar (typeable, not just kbd hint) | ⌘K palette | desktop wide; phone collapses to ⌘K |
| `presence` | Federation pulse — moss dot + "N here" tooltip | kind-20078 watcher | desktop, TV |
| `capability` | Active capability scope chip ("3 caps in scope") | session capability binding (post-v0.37) | session views only |
| `model` | Bound model name + token glyph | session model selection (post-v0.37) | session views only |
| `relay` | Relay-health pill ("3/3" green, "2/3" yellow) | streaming WS health | desktop, TV; mobile compact |
| `saved` | ☆ + N saved-list count | localStorage + reader-state mirror | desktop, mobile |
| `sync` | NIP-44 cross-device sync state (3-state) | window.nostr + sparrow:sync-enabled | desktop |
| `offline` | Offline pill | navigator.onLine | desktop, mobile |
| `install` | PWA install button | beforeinstallprompt | desktop, mobile |
| `palette` | ⌘K kbd hint | static | desktop, mobile, TV |
| `theme` | Theme + density toggle | sparrow:theme + sparrow:density | desktop, mobile |
| `clock` | LA-time clock | system | TV only |

Every slot is a `<span>` or `<button>` with `data-slot="<name>"`. SparrowLayout exposes a `<HudSlots>` component that renders the slots in order from a prop list; surfaces compose by passing slot lists, not by laying out HTML.

---

## 4. Per-surface compositions

Slot lists per surface, left → right, with notes on what's omitted and why.

### 4.1 Desktop reader (the v0.36 mainline)

```
[ crumb ] · [ wordmark + lane ] · [ presence · prompt · saved · sync · ⌘K · theme ] · [ install · offline (transient) ]
```

- `lane` slides under the wordmark sub-line, replacing today's "pointcast reader · v0.36" with the lane name + version compactly.
- `prompt` becomes a real input ~28 ch wide — tap or focus to expand into the palette card; ⌘K still works. Replaces the kbd-only affordance.
- `presence` joins the right cluster; transparent until friends fresh, then a moss dot.
- `relay` shows up only when at least one relay is unhealthy — quiet by default.
- `install` + `offline` stay transient (hidden until events fire).

### 4.2 Desktop reader · "compact" density

```
[ crumb ] · [ ✦ ] · [ presence · ⌘K · saved · theme ]
```

- For laptops <1100 px or for users who flip `sparrow:density="compact"`.
- `wordmark` collapses to glyph only; lane disappears (URL is the source of truth on a small screen).
- `prompt` collapses back to ⌘K. Sync + install + offline still appear when triggered.

### 4.3 TV (the `/sparrow/tv*` mode)

```
[ ✦ Sparrow / tv · live ] · [ … presence (top-right corner) ] · [ clock (right edge) ]
```

Below the head row, the channel rosette acts as a *secondary* HUD — the 1-9 preset row that already exists. So the TV "HUD" is really a two-row construct:

```
TOP    : [ wordmark · lane ]                        [ presence ] [ clock ]
BOTTOM : [ 1·FD ] [ 2·CRT ] [ 3·SPN ] [ 4·GF ] … [ 9·BTL ]   ← rosette
```

- No `prompt`, no `saved`, no `sync`, no `theme`, no `install`. TVs lean back; chrome stays out of the way.
- `lane` fills the wordmark sub-line ("tv · live" today; "tv · friends" on the federation channel).
- `clock` only ships in TV mode.

### 4.4 Mobile

```
TOP    : [ ✦ ] · [ presence · saved ]
BOTTOM : [ ⌘K · home · friends · saved · about ]   ← thumb-zone tab bar
```

- HUD splits — wordmark + presence + saved up top (thumb-friendly read), action bar at the bottom (thumb-friendly tap).
- `prompt` becomes the tap target on the bottom-bar ⌘K — full-screen palette modal, not inline.
- `theme` moves into the `/sparrow/about` surface; not a HUD affordance on phones.

### 4.5 Sparrow.app native menu-bar

The native shell isn't a webpage HUD; it's a menu-bar item with a dropdown. The slot vocabulary still applies but maps to NSMenuItem rows:

- Tray title: `wordmark` (✦ + optional N for friend presence count).
- Dropdown rows: `lane` (current view link), `presence` (friends-here count), `saved` (count + open), `sync` (status), `palette` ("Open in browser"), `theme` (light/dark follows system).
- Native gives us system-level keyboard hooks the web can't have — the kbd slot becomes a global ⌃⇧Space binding.

### 4.6 Future browser-shell (Q4 2026 +)

The Tauri/Servo native shell extends the desktop reader composition with two new slots that only make sense in a real browser shell:

```
[ crumb · forward · reload ] · [ wordmark + lane ] · [ tabs ▾ ] · [ … standard right cluster + capability + model ]
```

- `tabs ▾` becomes a sessions/lanes switcher — not Chrome tabs but a multi-session picker, since a session is the new tab.
- `capability` and `model` finally find their home; visible when the active surface is a session view.

---

## 5. Visual language tightening

Specific calls. Each is a small CSS edit, not a redesign.

- **One pill style, ten variants.** Today's HUD has subtly different border-radius / padding / font-size between offline-pill, install-btn, sync-toggle, saved-count, kbd. Unify on a single `.sp-pill` base class with `--pill-bg`, `--pill-fg`, `--pill-border` vars. Variants set vars only.
- **Two type sizes only in chrome.** 11 px Departure Mono for everything mono (kbd, sub, pill labels), 14 px Gloock/Inter Tight for wordmark name. Three is one too many; the existing v0.36 sometimes drifts.
- **Animation budget: 200ms on enter, 600ms on dwell, none on exit.** Friend presence pulses, theme transitions, lane changes — all bounded. Nothing should animate at idle.
- **Federation moss is the pulse color, oxblood is the warning color.** Use them consistently. Today's HUD uses ember for both kbd hover *and* sync-active state. Sync should pulse moss when active (federation = moss); ember stays for "this needs your attention."
- **Density toggle reuses the existing data-attr pattern.** `<body data-density="comfortable">` (default) and `data-density="compact"` switch slot padding via CSS vars. Like `data-surface` on `/sit` and `/sparrow/tv`.

---

## 6. Implementation outline

A new `SparrowHud.astro` component lives at `src/components/SparrowHud.astro`. SparrowLayout passes a `slots` prop:

```astro
<SparrowHud
  slots={['crumb', 'wordmark', 'lane', 'prompt', 'presence', 'saved', 'sync', 'palette', 'theme']}
  lane="reading"
  homeHref={homeHref}
/>
```

Each slot is a small subcomponent under `src/components/sparrow-hud/`:
- `SparrowHudCrumb.astro`
- `SparrowHudWordmark.astro`
- `SparrowHudLane.astro`
- `SparrowHudPrompt.astro`
- `SparrowHudPresence.astro`
- `SparrowHudSaved.astro`
- `SparrowHudSync.astro`
- `SparrowHudRelay.astro`
- `SparrowHudPalette.astro`
- `SparrowHudTheme.astro`
- `SparrowHudClock.astro`
- `SparrowHudOffline.astro`
- `SparrowHudInstall.astro`

Each subcomponent owns its CSS + its inline script. The shared `<SparrowHud>` wrapper handles the grid + density. This factors today's monolithic `SparrowLayout.astro` HUD without breaking it — the existing HUD HTML stays as a fallback during migration.

The SparrowLayout migration itself stays small: rip out lines 119–158, replace with a `<SparrowHud slots={…}>` call. The slot list per route is a one-liner per page (mostly identical, occasionally trimmed).

---

## 7. Ship this week — five concrete items

Smallest possible diffs that move the HUD in this direction without committing to the full slot refactor. Each is a single PR.

### 7.1 Lane indicator under the wordmark
Replace today's hard-coded "pointcast reader · v0.36" with a route → lane lookup. One small `src/lib/sparrow-lane.ts` (~30 LOC) maps `/sparrow/friends*` → "friends · federation", `/sparrow/saved` → "saved · reading", `/sparrow/signals` → "signals · federation", etc. SparrowLayout renders `<span class="sp-sub">{lane(currentPath)}</span>`. Default → "pointcast reader". One test: every existing route maps to a lane.

**Why first.** Closest parallel to "tab title" — affects every page, requires no new infra, tells visitors what they're looking at.

### 7.2 Federation pulse dot in the wordmark
Add a 6 px moss dot inside the `.sp-wordmark` block (between the glyph and the name). Subscribe to the existing kind-20078 watcher (already running for `/sparrow/friends` and `/sparrow/tv`). When a friend's presence event lands, dot pulses 600 ms moss → fades. When zero friends present, dot is `transparent`.

**Why.** This is the most distinctive thing Sparrow does and the HUD doesn't show it. One CSS keyframe + a script subscription. ≤40 LOC. Reuses existing watcher.

### 7.3 Make ⌘K typable inline (small step)
Don't replace the kbd entirely yet — add a hover-expand. The `.sp-kbd` element grows on hover/focus into a 24-ch input that submits to the palette. Click outside collapses it. Keyboard ⌘K still works as today. This is the "Arc/Dia inline command bar" idea, scoped down to a quiet first step.

**Why.** Discoverability of ⌘K is the biggest accessibility gap right now. A visible-but-quiet input solves it without adding visual weight.

### 7.4 Density toggle (`data-density="compact|comfortable"`)
Add a toggle at the end of the action row. Stores `sparrow:density` in localStorage. CSS reads `body[data-density="compact"]` and shrinks slot padding + drops the wordmark sub-line. Default behavior on viewports <1100 px is compact. TV mode forces comfortable.

**Why.** Cheap accessibility win, sets up the slot-vocabulary refactor (compact mode is the first surface variant the new system has to handle).

### 7.5 Move atom + manifest into the kbd cluster
Remove from footer; add as small `<a class="sp-pill sp-pill--meta">json</a>` and `<a class="sp-pill sp-pill--meta">atom</a>` in the action row, hidden by default behind the ⌘K hover-expand. They show up in the palette anyway, so this is mostly aesthetic — the footer stops carrying metadata.

**Why.** The footer wants to die; agent-discovery surfaces want to live in the chrome. Both wins from the same edit.

---

## 8. What this enables for the 2027 plan

Each of these slots maps to a primitive in the [browser plan](2026-04-24-sparrow-2026-2027-browser.md):

| 2027 primitive | HUD slot | Status |
|---|---|---|
| Capabilities | `capability` | placeholder slot defined; lights up when first capability binds in v0.37 |
| Sessions | `lane` (lane=Session) + `tabs` | lane shipped now; tabs deferred to native shell |
| Artifacts | `saved` (extended schema) | already exists; schema extension v0.38 |
| Prompts | `prompt` | hover-expand kbd is the path to inline prompt bar |
| Manifests | meta pills (json, atom) | move-from-footer ships now |

The slot system is the bridge. Build it and the 2027 chrome assembles itself one quarter at a time.

---

## 9. Anti-patterns to avoid

- **Don't add a hamburger.** If a slot doesn't fit, cut it from that surface. The compact density ladder is the answer; a hamburger is the wrong answer.
- **Don't show counts that aren't actionable.** "12 unread" is fine if there's a click. "12 followed signers" is noise unless it's part of an action.
- **Don't over-pulse.** Federation moss dot fades to transparent at idle. Sync toggle doesn't blink. Two pulsing things at once is broken.
- **Don't add color outside the OKLCH palette.** Every slot uses `--sp-ember` / `--sp-moss` / `--sp-oxblood` / `--sp-lilac` already defined. New colors require a design discussion, not an inline `#hex`.
- **Don't break v0.36.** The slot system is *additive* until the migration PR explicitly replaces the SparrowLayout HUD HTML. Each ship-this-week item is a tiny diff that leaves existing chrome running.

---

## 10. What to read next

- `2026-04-24-sparrow-2026-2027-browser.md` — the surrounding plan; HUD is the chrome layer of the 2027 thesis.
- `2026-04-28-sparrow-tv-mode.md` — the surface where the HUD already had to be re-thought; informs the slot vocabulary.
- `src/layouts/SparrowLayout.astro` lines 117–162 — the HUD as it stands today, the thing being refactored.
- `src/pages/sparrow/tv.astro` head row — already a slot-shaped composition by accident; codifying the pattern.
