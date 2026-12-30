# Sister sites

Four sites that live in repositories of their own and go live from here, because the Cloudflare key is here.

| Site | File | Repository |
| --- | --- | --- |
| [Industry Next](https://www.industrynext.xyz) | `industrynext.json` | [mhoydich/nouns5.4](https://github.com/mhoydich/nouns5.4) |
| [tez-cast](https://tez-cast.pages.dev) | `tez-cast.json` | [mhoydich/tez-experiments](https://github.com/mhoydich/tez-experiments), `tez-cast/` |
| [THAS HER](https://thasher.xyz) | `thasher.json` | [mhoydich/thas-her](https://github.com/mhoydich/thas-her) |
| [stampz](https://www.stampz.xyz) | `stampz.json` | [mhoydich/tez-experiments](https://github.com/mhoydich/tez-experiments), `tez-stamps/` |

## Put a change live

1. Merge the change in the site's own repository.
2. Here, set `commit` in the site's file to the full hash of that commit, and open a pull request. The pull request builds
   the site, so you find out before merging if it doesn't.
3. Merge. GitHub builds it again, puts it up at a test address, compares every file with what it built, and then does the
   same at the real address. The "Sister sites" run being green means it's live.

If the test address is wrong, the run stops there and the live site hasn't changed.

To see it before it goes anywhere: `node scripts/sister-sites.mjs build tez-cast /tmp/tez-cast` leaves the finished site
in `/tmp/tez-cast/public`. It needs no key.

## Go back

Put the old `commit` back and merge. Each run's summary names the commit that was live before it.

## What's in a file

- `repo`, `commit`, `folder`, `build`, `output`: what to fetch, how to build it, and where the finished site ends up.
  `commit` is always the full hash of something merged there. A branch name would let the site change without anybody
  saying so here.
- `settings`: what the site is built with. They end up in its public scripts, so nothing secret goes here.
- `project`, `address`: the Cloudflare Pages project and where people find the site.
- `atLeast`, `pages`, `script`: what the finished site has to have. A site that isn't right doesn't go up. `never` under
  `script` is how tez-cast and stampz can't go live reading a test network.
- `leaveOut`: folders that are merged in the site's repository but not okayed for the real address, each with the reason.
  Merging there and going live here are two different yeses. Before you change `commit`, look at what else has been merged
  since the last one, and at what its pull requests say about going live. A folder that's left out sends people to the one
  above it. That matters if it was ever up: Cloudflare can keep serving a removed file from some places for a week, but it
  follows a redirect first.
- `wrangler`: the Cloudflare settings of a site with a server side, storage included. They have to match the site's own
  `wrangler.jsonc`. The upload uses the copy here, so a site can't reach another site's storage by changing its own file.
- `answers`: what the server side has to answer, asked at the test address and again at the real one. Only questions that
  change nothing.

## Where the key is

A build runs the site's code and a few hundred packages from the internet, so it runs in a job that has no key. The job
with the key gets finished files only. It refuses links and anything beside `public/`, writes the Cloudflare settings from
the file here, and runs nothing that came from the site.

Two things that are easy to undo by accident:

- `--no-bundle` on both uploads. The server file goes up exactly as the other job compiled it, and one that pulls in
  anything else is refused. Without it, Cloudflare's tool would work on the site's code in the step that has the key.
- `cache-mode: none`. PointCast's own deploy starts from a cache, so a build that runs strangers' packages can't be allowed
  to leave anything there.

## Add a site

The key covers every Pages project in the same Cloudflare account. Add a file here, open a pull request, and check that the
last build made on somebody's laptop is what the new one makes. tez-cast and stampz had been running a change since October
that was never merged; comparing the files is how we found it.
