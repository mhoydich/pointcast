# The X desk: replies from @officenoun through X's official API

PointCast sends approved replies with X API v2, so nobody has to drive the website.
It sends what is in one public file, one reply at a time, each once.

| Address | What it does |
| --- | --- |
| `/api/x-desk/connect` | Start connecting. Only @officenoun can finish. |
| `/api/x-desk/run` | Send at most one waiting reply. Anyone may call it. |
| `/api/x-desk/status` | Connected, paused, last 24 hours, last 20 results. Public. |

## Before switching it on: the label

X's [automation rules](https://help.x.com/en/rules-and-policies/x-automation) (updated April 2026) say an AI reply bot
needs X's written approval. X's staff say otherwise for self-serve apps like this one: nothing to apply for, as long as
the app follows the rules and the account carries the **Automated** label. Read 2026-12-23, three separate answers:
[1](https://devcommunity.x.com/t/does-bytedenkt-need-approval-for-ai-replies-to-direct-questions-or-fixed-dm-replies/283850),
[2](https://devcommunity.x.com/t/policy-clarification-and-approval-request-for-ai-powered-mention-replies-hedgelayerbot/284072),
[3](https://devcommunity.x.com/t/where-should-norma-media-request-written-approval-for-ai-replies/283956).

So the label goes on before the first reply does. X's settings page says every automated account must be connected to
a managing account. Until then `data/replies.json` stays `"paused": true`: anybody can call `/api/x-desk/run`, so the
pause is the only thing that holds it. The way out for people we answer is on officenoun.xyz/special: say "stop",
and their handle goes in `data/replies-stop.json`.

## Set it up

1. The X app already exists: **office noun desk** (app id 33773776) in [console.x.com](https://console.x.com).
   Check its **User authentication settings** say exactly:
   - App permissions: **Read and write**
   - Type of app: **Native App** (a public client, so there is no client secret to paste anywhere)
   - Callback URI: `https://pointcast.xyz/api/x-desk/callback`
   - Website URL: `https://officenoun.xyz`

   Set a spending limit per billing cycle while you are there. OAuth 1.0a is not offered to apps made since
   December 1, 2026; the desk uses only OAuth 2.0 user context.
2. Nothing to add in Cloudflare. The client id is public and lives in `functions/_lib/x-desk.mjs`.
   The stored sign-in is locked with a key derived from `SPOTIFY_TOKEN_ENCRYPTION_KEY`, which production already has.
   To give the desk a key of its own, add a secret named `X_DESK_TOKEN_KEY` (32 characters or more) and connect again.
   `X_DESK_CLIENT_ID` and `X_DESK_CLIENT_SECRET` were used for one hour on 2026-12-23. Nothing reads them now: delete them.
3. Signed in to X **as @officenoun**, open `https://pointcast.xyz/api/x-desk/connect` and allow it.
   The page should say "Connected to @officenoun".
4. On @officenoun: Settings, Your account, Automation, Set up account automation. It asks for the managing account's
   name and its password, which only its owner types. The profile then says "Automated by" that account
   ([labels](https://help.x.com/en/using-x/automated-account-labels), [guidelines](https://docs.x.com/developer-guidelines)).

No database step: the two tables (`x_desk_state`, `x_desk_items`, in `AUTH_DB`) are made on first use.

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
- `allow_link`: text with a link, or anything shaped like a domain, is refused unless this is exactly `true`
  (a link costs twenty times as much).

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
It also stops at an **estimated $1.00 of X charges in any 24 hours**; status shows the estimate.
The estimate counts every attempt at list price, so it can run high, and leaves out the unpriced media upload.
Those numbers are constants at the top of `functions/_lib/x-desk.mjs`.

| State | Meaning |
| --- | --- |
| `sent` | Posted. |
| `unsure` | No clear answer after the request left. Never retried. Look on X. |
| `not_allowed` | X says the author did not mention or quote the account. Not retried. |
| `rejected` | X refused it some other way. Not retried. After an unexplained 403 the desk rests an hour. |
| `refused` | Our rules: too long (280 weighted), more than one @mention, same or nearly the same as one in the last 7 days, tweet already answered, stop list, a link without `allow_link`, or a bad field. A corrected item is looked at again. |
| `waiting` | Not posted (rate limit, account trouble, picture trouble); tried again later. |
| `failed` | The picture could not be attached three times. |

`rejected` and `not_allowed` use up the one reply for that tweet. To send again after `unsure`,
a person checks X and, if it truly is not there, adds it under a new `id` after the old row is removed from `x_desk_items`.

If X rejects the stored sign-in, status shows `connected: false`: open connect again.
Changing the key it is locked with does the same.

## Why D1 and not KV

A claim has to be atomic or two calls can send the same reply twice, and X's refresh token changes
when used, so a stale copy breaks the connection. KV guarantees neither; D1 does both.
Tokens are stored only AES-GCM encrypted. OAuth state lasts 10 minutes, is tied to the browser and is used once.

## What X's documentation says (checked 2026-12-23)

- [OAuth 2.0 with PKCE](https://docs.x.com/fundamentals/authentication/oauth-2-0/authorization-code):
  authorize at `x.com/i/oauth2/authorize`, token at `api.x.com/2/oauth2/token`, `client_id` in the body and no Authorization header for public clients (this one),
  the code lasts 30 seconds, access tokens 2 hours, `offline.access` gives a refresh token.
  Scopes asked for, as the app's console lists them: `tweet.read tweet.write users.read media.write offline.access`.
  The docs page calls `media.write` a deprecated alias of `media` that still works.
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
a summoned reply $0.010; an ordinary post $0.015; a post with a link $0.200; media metadata (alt text) $0.005;
a user read (the check at connect) $0.010; owned reads $0.001. A price for the media upload itself is **not listed**.
At the cap, 60 picture replies a day come to about $0.90. The desk prices a linked reply at $0.200.
The account had $3.39 of free credit on 2026-12-23: under four days at the full rate. With no credit, X refuses
and the desk waits.
