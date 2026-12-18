# Operations — how work gets from an agent to pointcast.xyz

This is the current rulebook for Claude Code, Codex, and any other agent
working on PointCast, whether from Mike's iMac or from a cloud session. It
replaces older advice in `AGENTS.md` and `README.md` wherever they disagree.
Last revised 2026-11-11.

## 1. Work in a worktree, and remove it when the PR merges

On the iMac:

- Branch a worktree off a fresh `origin/main` under your home folder:
  `git -C ~/pointcast fetch origin && git -C ~/pointcast worktree add -b <agent>/<topic>-<date> ~/pc-<topic> origin/main`
- Never under `~/Documents` (iCloud evicts files, so reads hang and TCC blocks
  dev servers there), and never in a session scratchpad (it is wiped when the
  session ends).
- Never work in `~/pointcast` itself. It sits on a dead, divergent commit and
  other agents leave work in progress there.
- Copy `node_modules` rather than symlinking it, or Astro fails with
  "No cached compile metadata": `cp -c -R ~/pc-deploy/node_modules ~/pc-<topic>/`
  (an APFS clone, instant), then `npm install`.
- When your PR merges: `git -C ~/pointcast worktree remove ~/pc-<topic>`.
  A checkout costs 1.4G before node_modules (0.8G) and dist (1.8G). On
  2026-10-01, 21 merged-and-forgotten worktrees were holding ~30G.

In a cloud session:

- Work in a fresh clone or a new worktree off `origin/main`, never in a
  checkout another session left behind.
- Push a branch and open a PR. That is the whole path; CI does the rest.

## 2. Build only what you need to check

- `npm run build:bare` (plain astro build) is enough to prove a change compiles.
- Don't run the full `npm run build` just to verify; it regenerates every OG
  card. The GitHub deploy runs the full build.
- In a small cloud sandbox, don't run either build: the full build needs more
  than 8 GB. Run the focused tests and let CI's build be the proof.
- On the iMac, delete `dist/` when you are done with it.

## 3. Deploy: merge to main; GitHub builds, gates, uploads and smoke-tests

Every push to `main` runs the GitHub workflow "Deploy PointCast to Cloudflare
Pages" (`.github/workflows/cloudflare-pages.yml`). It builds the full site
(one retry on failure, for transient `api.tzkt.io` fetches), refuses to upload
a dist missing `/`, `/court`, or `/blocks.json` or holding fewer than 3,000
files, moves the archived folders out and checks the file budget (see "The
20,000-file limit" below), uploads with wrangler, then smoke-tests `/`,
`/court/` and `/blocks.json` on pointcast.xyz.

- **Live means that run is green.** A merged PR whose run is still going, or
  red, is not live. `npm run audit:publishing` lists merged blocks that the
  live site does not serve yet; run it before telling anyone a page is up.
- Watch it: `gh run list --workflow cloudflare-pages.yml --branch main --limit 3`
  (then `gh run watch <id>`). A newer push cancels an older run in progress,
  so the newest commit is the one that ships.
- Redeploy the same commit (for example after changing Pages secrets):
  `gh workflow run cloudflare-pages.yml --ref main`.
- When the run is red: read the failed step. A build or gate failure means
  nothing was uploaded and the previous deploy is still live; fix forward with
  a PR, or re-run if it was transient. A smoke failure means the upload
  happened; check the site at once. A "Not deployed" warning means the
  `CLOUDFLARE_API_TOKEN` secret is missing; tell Mike.
- **Fallback only:** if the run cannot go green soon, or GitHub is down,
  `scripts/deploy.sh --fallback` on the iMac builds `origin/main` in the shared
  `~/pc-deploy` worktree with the same gates and smoke test. It refuses to
  upload if main moved during its build, so it cannot roll back a newer
  GitHub deploy. Without `--fallback` the script only prints these
  instructions; `--dry-run` still builds and gates without deploying. Log:
  `~/Library/Logs/pointcast-deploy.log` (build output in `.log.build`).
- When newer main changes cannot yet pass review, a reviewed corrective commit
  can ship independently: `scripts/deploy.sh --fallback --release-sha=<full 40-character SHA>`.
  This exception requires the selected source and any deployment-script change
  to pass independent review and the user's publication authorization. It still
  fetches main, uses the same shared lock/worktree, and runs the complete build,
  integrity gates, upload, smoke checks, and live marker update. The pin must be
  an ancestor of freshly fetched main and a descendant of the previous live
  commit. Missing history, missing live marker, and rollback pins stop before
  checkout/build; `--force` does not bypass these ancestry checks. Its live
  marker does not know about GitHub's deploys, and the next push to main
  replaces the pin.
- `npm run publish:live` pushes to main; GitHub then deploys it.
- Workers in `workers/*` are not deployed by GitHub. They still deploy by
  hand: `npx wrangler deploy` in that folder, from a machine signed in to
  Cloudflare, which today means the iMac. Deploy them before merging pages
  that depend on them.
- Don't run `wrangler pages deploy` by hand. Every manual deploy from a
  worktree is how prod went backwards in September.

### The 20,000-file limit: the file budget and the archive

Cloudflare Pages refuses a deployment of more than 20,000 files on the current
plan, and says so only at upload, after a green build. Every file in `public/`
and every generated page counts. On 18 December 2026 the build reached 20,046
files and deploys stopped (issue #2197). Two steps in the deploy keep it from
happening again.

**The file budget** (`scripts/pages-file-budget.mjs`, limits in
`scripts/pages-file-budget.json`) counts `dist/` before the upload.

- From 18,000 files the run carries a warning. From 19,500 the deploy stops
  with "Pages file budget" as the failed step and nothing is uploaded.
- The run summary lists the largest folders, so you can see where the files are.
- A pull request that touches `public/` gets a "Pages file budget" check that
  says how many static files it adds, and warns at 100 or more. It does not
  block the merge.
- When the deploy stops: archive a folder (below) or take out files that are no
  longer used. Do not delete another desk's files to make room.
- For recovery only, `override` in `scripts/pages-file-budget.json` moves the
  stop line for a short time:
  `{"failAt": 19900, "until": "2026-12-31", "reason": "why"}`. It needs a
  reason, runs for at most 14 days, cannot go above 20,000, and is ignored once
  it runs out. It goes in through a reviewed pull request like any other change.

**The archive** (`scripts/pages-offload.mjs`, list in
`scripts/pages-offload.json`) is a second Pages project that holds large
folders of files that rarely change. The files stay in this repo, which is
still their source: the build, the tests and local dev read them from
`public/` as before. At deploy time the listed folders are moved out of `dist/`
and published to the archive, and `dist/_redirects` gains a redirect for each,
so every old address on pointcast.xyz still works (302 to the same path on the
archive host). The archive is published first and every file in it is checked
(status, size, content type, and one file per folder byte for byte). The main
site is deployed only if that check passes, so a broken archive leaves the
previous deploy live.

- To archive a folder: add it to `prefixes` in `scripts/pages-offload.json`,
  as `/folder/subfolder/`. Pick folders that are large, finished, and made of
  images or media that pages load with a plain `<img>`, `<video>` or link.
  Do not archive a folder that a Pages Function reads, that a canvas draws
  from, that a page under a strict Content-Security-Policy loads, or whose
  addresses are written into token metadata.
- Never delete an archived folder from the repo. The archive is rebuilt from
  the repo, so a deleted folder disappears from the archive on the next deploy.
  To retire a folder, take it off the list first.
- Changing a file in an archived folder is fine: the next deploy publishes it.
  Browsers may show the old copy for up to a day.
- `extra` in the same file is for folders that live outside the build, such as
  `media/reel/v`. They are copied to the archive as they are and get no
  redirect; the page that uses them names the archive host itself
  (`tests/pages-offload.test.mjs` checks that the reel and the list agree).
- jsDelivr is not an option for this repo. It refuses files from a repository
  over 50 MB ("Package size exceeded the configured limit"), at random, a few
  percent of requests.
- If "Publish and check the archive" fails, the main site was not touched.
  Read the list of files it printed, check the archive project in the
  Cloudflare dashboard, and run the deploy again.

## 4. After the deploy

Walk the town and file the report in your next PR (see README, "After the
deploy: walk the town"): `npm run inspect:town -- --write`.

## 5. Disk (iMac)

`~/bin/pointcast-disk-sweep.sh` runs daily at 03:30. It strips node_modules
and dist from idle `~/pc-*` worktrees and gzips old Codex transcripts. It is
a backstop, not permission to leave things behind. Before ending a task,
remove what you created.
