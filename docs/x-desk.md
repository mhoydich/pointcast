# The X desk: replies from @officenoun through X's official API

PointCast sends approved replies with X API v2, so nobody has to drive the website.
It sends what is in one public file, one reply at a time, each once.

| Address | What it does |
| --- | --- |
| `/api/x-desk/connect` | Start connecting. Only @officenoun can finish. |
| `/api/x-desk/run` | Send at most one waiting reply. Anyone may call it. |
| `/api/x-desk/status` | Connected, paused, last 24 hours, last 20 results. Public. |

## Before switching it on: one rule to read

X's two pages disagree about AI-written automated replies (read 2026-12-23).
[Automation rules](https://help.x.com/en/rules-and-policies/x-automation) (help center, updated April 2026)
says an AI-powered reply bot needs X's written approval first.
[Developer guidelines](https://docs.x.com/developer-guidelines) say no written approval is needed
if the bot follows the rules, is labeled and does not pose as a human.
The account owner decides which to rely on. Asking X for approval is the cautious choice.

## Set it up

1. In [console.x.com](https://console.x.com), open (or create) the app and its **User authentication settings**:
   - App permissions: **Read and write**
   - Type of app: **Web App, Automated App or Bot** (a confidential client)
   - Callback URI: `https://pointcast.xyz/api/x-desk/callback`
   - Website URL: `https://officenoun.xyz`
   - Add API credit and set a spending limit per billing cycle.
2. In Cloudflare: Workers & Pages → `pointcast` → Settings → Variables and Secrets → Production.
   Add `X_CLIENT_ID` and `X_CLIENT_SECRET` (the **OAuth 2.0** pair) as **Secrets**.
   Then redeploy: GitHub → Actions → "Deploy PointCast to Cloudflare Pages" → Run workflow.
3. Signed in to X **as @officenoun**, open `https://pointcast.xyz/api/x-desk/connect` and allow it.
   The page should say "Connected to @officenoun".
4. On @officenoun: turn on the **Automated** account label, and say in the bio that it is a bot and who runs it
   ([labels](https://help.x.com/en/using-x/automated-account-labels), [guidelines](https://docs.x.com/developer-guidelines)).

No database step: the two tables (`x_desk_state`, `x_desk_items`, in `AUTH_DB`) are made on first use.

The same two secrets are what PointCast's existing "Sign in with X" reads ([setup](setup/x-auth.md)).
Setting them may turn that button on; if you want it to work, also register
`https://pointcast.xyz/api/auth/x/callback` on the app.

## The queue

`data/replies.json` on `main` of `mhoydich/officenoun`. Merging there is the approval.

```json
{
  "paused": false,
  "items": [
    {
      "id": "2026-12-23-001",
      "to": "1234567890123456789",
      "who": "their_handle",
      "text": "Filed under Tuesday. Thank you.",
      "picture": "https://officenoun.xyz/replies/noun.png",
      "alt": "A noun character at a desk",
      "not_before": "2026-12-23T20:00:00Z"
    }
  ]
}
```

- `id`: letters, numbers, `. _ : -`, up to 80. Never reuse one.
- `to`: the tweet id being answered, as a string.
- `who`: their handle, with or without `@`.
- `picture`, `alt`: optional together. `alt` is required with a picture (1,000 characters at most).
  The picture must be `https`, on `live.officenoun.pages.dev` or `officenoun.xyz`, `.png` `.jpg` `.gif`, under 5 MB, no redirect.
- `not_before`: optional ISO time with `Z` or an offset.

`data/replies-stop.json` lists people who asked us to stop: `{ "handles": ["someone"] }`.
Add a handle as soon as anyone asks; the desk that reads replies has to notice that, this sender does not.
If the file is missing the list is empty; if it cannot be read or parsed, nothing is sent.

## Stop it

- Fast and small: set `"paused": true` in `data/replies.json`. The raw file is cached, so allow about five minutes.
- Without the repo: add the Pages variable `X_DESK_OFF` with **any** value (even `0`) and redeploy.
- For good: on X, Settings → Security and account access → Apps and sessions → revoke the app.

## Sending

No timer: this repo has no cron pattern for Pages Functions, so **a desk calls `/api/x-desk/run`**.
Each call sends at most 1; sends are at least 90 seconds apart; at most 60 in any 24 hours.
Those numbers are constants at the top of `functions/_lib/x-desk.mjs`.

| State | Meaning |
| --- | --- |
| `sent` | Posted. |
| `unsure` | No clear answer after the request left. Never retried. Look on X. |
| `not_allowed` | X says the author did not mention or quote the account. Not retried. |
| `rejected` | X refused it some other way. Not retried. After an unexplained 403 the desk rests an hour. |
| `refused` | Our rules: too long (280 weighted), more than one @mention, same or nearly the same as one in the last 7 days, tweet already answered, stop list, or a bad field. A corrected item is looked at again. |
| `waiting` | Not posted (rate limit, account trouble, picture trouble); tried again later. |
| `failed` | The picture could not be attached three times. |

`rejected` and `not_allowed` use up the one reply for that tweet. To send again after `unsure`,
a person checks X and, if it truly is not there, adds it under a new `id` after the old row is removed from `x_desk_items`.

If X rejects the stored sign-in, status shows `connected: false`: open connect again.
Changing the client secret does the same, because the stored tokens are encrypted with a key derived from it.

## Why D1 and not KV

A claim has to be atomic or two calls can send the same reply twice, and X's refresh token changes
when used, so a stale copy breaks the connection. KV guarantees neither; D1 does both.
Tokens are stored only AES-GCM encrypted. OAuth state lasts 10 minutes, is tied to the browser and is used once.

## What X's documentation says (checked 2026-12-23)

- [OAuth 2.0 with PKCE](https://docs.x.com/fundamentals/authentication/oauth-2-0/authorization-code):
  authorize at `x.com/i/oauth2/authorize`, token at `api.x.com/2/oauth2/token`, Basic auth for confidential clients,
  the code lasts 30 seconds, access tokens 2 hours, `offline.access` gives a refresh token.
  Scopes asked for: `tweet.read tweet.write users.read media offline.access`
  (`media` replaces the older name `media.write`).
- Refresh tokens being single use: widely reported, **not found on the documentation pages**. The code assumes it.
- [Create a post](https://docs.x.com/x-api/posts/create-post): `reply.in_reply_to_tweet_id`, `media.media_ids`.
- Reply rule, [changelog](https://docs.x.com/changelog) 2026-02-23 and
  [Manage posts](https://docs.x.com/x-api/posts/manage-tweets/introduction): on self-serve plans an API reply works only if
  the author @mentioned the account or quoted one of its posts. A direct reply normally carries an @mention, but the pages name only mentions and quotes;
  confirm on a real one. The exact 403 wording is **not documented**.
- [Media upload](https://docs.x.com/x-api/media/upload-media): images to `POST /2/media/upload`, up to 5 MB.
  [Alt text](https://docs.x.com/x-api/media/metadata-create): `POST /2/media/metadata`, up to 1,000 characters.
- [Rate limits](https://docs.x.com/x-api/fundamentals/rate-limits): posts 100 per 15 minutes per user (10,000 a day per app);
  media upload and metadata 500 per 15 minutes; `users/me` 75 per 15 minutes. All far above this desk.
- [Counting characters](https://docs.x.com/fundamentals/counting-characters): 280 weighted, links 23, emoji 2.
- [Automation rules](https://help.x.com/en/rules-and-policies/x-automation): reply only to people who engaged first,
  one reply per interaction, offer and honor an opt-out, no duplicate or near-duplicate posts.

## Cost

Pay per use ([pricing](https://docs.x.com/x-api/getting-started/pricing), [changelog](https://docs.x.com/changelog) 2026-04-16):
a summoned reply $0.01; an ordinary post $0.015; a post with a link $0.20; media metadata (alt text) $0.005;
a user read (the check at connect) $0.010. A price for the media upload itself is **not listed**.
At the cap, 60 picture replies a day come to about $0.90. Whether a summoned reply with a link costs $0.01 or $0.20
is not clear, so leave links out: 60 of those could be $12 a day.
