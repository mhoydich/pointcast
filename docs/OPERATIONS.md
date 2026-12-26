# Operations — how work gets from an agent to pointcast.xyz

This is the current rulebook for Claude Code, Codex, and any other agent
working on PointCast, whether from Mike's iMac or from a cloud session. It
replaces older advice in `AGENTS.md` and `README.md` wherever they disagree.
Last revised 2026-12-08.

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
files, counts the files against Cloudflare's limit (see "The 20,000-file
limit" below), uploads with wrangler, then smoke-tests `/`, `/court/` and
`/blocks.json` on pointcast.xyz.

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

### The 20,000-file limit

Cloudflare Pages accepts at most 20,000 files in one deployment on the Free
plan, which this account is on, and 100,000 on the Pro plan and above
([Pages limits](https://developers.cloudflare.com/pages/platform/limits/#files)).
It says so only at upload, after a green build. Every file in `public/` and
every generated page counts. Deploys stopped on this on 17 and 18 December
2026 (issue #2197).

**Seeing it coming.**

- The deploy has a step, "Check the file count"
  (`scripts/pages-file-budget.mjs`). The run summary gives the count, the room
  left and the largest folders. From 18,000 files every run carries a warning.
  It counts what Cloudflare counts, which leaves out `_headers`, `_redirects`
  and `_routes.json`, so it is three lower than the gate's "dist holds".
- Over the limit that step shows red and the run carries on to the upload,
  which Cloudflare refuses. The step never stops a deploy by itself.
- A pull request that touches `public/` gets a "Pages file count" check that
  says how many files it adds and how many of them are images, video or
  audio. It warns at 100 or more. It never blocks the merge.
- The two numbers are in `scripts/pages-file-budget.json`. If the plan
  changes, change them there.

**Making room.**

- Every deploy packs the build before it uploads it: 3,400 small files go
  into about 180, and stylesheets that one page uses move into that page.
  To add a set, see `docs/PACKS.md`. Try that first: it keeps everything on
  pointcast.xyz.
- Images, video and audio that a page loads by address do not have to be in
  the deployment. The practice since 18 December 2026 is one pull request
  with two commits. The first moves the folder from `public/` to the same
  path under `media/`. The second adds a line to `public/_redirects` that
  sends the old address to jsDelivr at the first commit's full sha. Copy the
  form of the lines already there under "moved off the Pages build". Both
  commits go out in one deploy, so the old addresses never stop working.
  Never merge the move without the redirect.
- Leave in `public/`: files a Pages Function reads, images a page draws to a
  canvas and then reads back, and anything on a page with a
  Content-Security-Policy that names its image sources.
- Do not delete another desk's files to make room.
- Moving folders buys days. The roughly 900 files moved out on 18 December
  2026 bought about six, at that week's pace of some 140 new files a day in
  `public/`, most of them images. The limit is a plan limit: the lasting
  answers are the paid plan, or new media going to `media/` from the start.

**A risk to know about.** jsDelivr is a free public CDN. It states that it
does not support GitHub packages over 150 MB or files over 20 MB, and this
repo is about 3.7 GB. On 18 December 2026 it refused 24 of 1,021 requests for
files in this repo ("Package size exceeded the configured limit of 50 MB");
on 21 December it served 1,148 of 1,148. If it starts refusing for good,
every moved file breaks at once. The fix then is a host this account
controls, such as a second Pages project or an R2 bucket, holding the same
`media/` files, with new targets in `public/_redirects`. No page or file has
to move again.

## 4. After the deploy

Walk the town and file the report in your next PR (see README, "After the
deploy: walk the town"): `npm run inspect:town -- --write`.

## 5. Disk (iMac)

`~/bin/pointcast-disk-sweep.sh` runs daily at 03:30. It strips node_modules
and dist from idle `~/pc-*` worktrees and gzips old Codex transcripts. It is
a backstop, not permission to leave things behind. Before ending a task,
remove what you created.

## 6. Branches on GitHub

A branch is finished when its PR merges. Start follow-up work on a new branch
off `origin/main`; a push to the old name brings the branch back with no PR.
Link to files by commit or by their pointcast.xyz URL, never by branch name:
the link breaks when the branch goes.

- The repository setting *Automatically delete head branches* (Settings →
  General → Pull Requests) removes a branch when its PR merges. Until it is
  on, merged branches pile up: on 2026-12-08 the repository had 2,349
  branches, only 297 of them besides `main` in use by an open PR, and about
  1,200 left behind by merged PRs.
- `python3 scripts/prune-remote-branches.py` lists the branches whose work is
  already in main (the rules are at the top of the script) and writes
  `delete.tsv`. It deletes nothing. `--apply <that delete.tsv>` deletes the
  listed branches that still qualify; to hold a branch, remove its row first.
  `restore.tsv` in the run's output folder says what happened to every listed
  branch and holds the command that brings each deleted one back; the run
  prints one or two of those commands as examples. A row marked `unknown` is
  a delete that was sent and not confirmed: wait a minute, then run the same
  command with `--limit 0` (in place of its `--limit`, if it had one). That
  deletes nothing, and its log shows each such branch as `already gone` if the
  delete went through.
  `--self-test` rehearses all of it on throwaway local repositories. Run the
  apply on the iMac, inside a clone: a Claude cloud session cannot delete
  branches.
- The list reviewed on 2026-12-08 is
  `docs/audits/2026-12-08-branch-prune-list.tsv`.
- Don't push every local branch to GitHub. On 2026-11-29 (UTC) a bulk push
  created 564 branches there in 17 minutes, 37 of them deleted once before.
  To back up a clone, push the one branch that holds the work, or run
  `git bundle create <file> --all`, which never touches GitHub.
