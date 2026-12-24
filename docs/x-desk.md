# The X desk: replies from @officenoun through X's official API

PointCast sends approved replies with X API v2, so nobody has to drive the website.
It sends what is in one public file, one reply at a time, each once.

| Address | What it does |
| --- | --- |
| `/api/x-desk/connect` | Start connecting. Only @officenoun can finish. |
| `/api/x-desk/run` | Read the inbox, then send at most one waiting reply. Anyone may call it. |
| `/api/x-desk/status` | Connected, paused, when the inbox was last read, last 24 hours, last 20 results. Public. |
| `/api/x-desk/inbox` | Who wrote to the account and any pictures they attached, locked so only the answering desk can read it. |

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
- `after`: the `id` of another item, in place of `to`. This one goes under that one once it's been sent, so one answer can run to a few posts. If the first never goes, neither does this.
- `after`: instead of `to`, the id of another item. This one goes under it once it's sent, so one answer can run to a few posts
- `leave_out`: up to ten user ids, as strings. X tells everybody mentioned in the post we answer, and these are people who didn't ask us anything
- `allow_link`: text with a link, or anything shaped like a domain, is refused unless this is exactly `true`
  (a link costs twenty times as much).

**"Stop" works by itself.** `/api/x-desk/run` reads the inbox before it sends. Anybody who writes "stop" to us, on its own or
nearly, in any of the languages people write to us in (`askedToStop` in `functions/_lib/x-desk-inbox.mjs`), is never replied to
again, whatever is in the queue and whether or not a desk is awake. Until X has told us that person's handle, nothing goes to anybody.
`data/replies-stop.json` is for the ones only a person would catch: `{ "handles": ["someone"] }`. Add a handle as soon as anyone asks.
If the file is missing the list is empty; if it cannot be read or parsed, nothing is sent.

## Stop it

- Fast and small: set `"paused": true` in `data/replies.json`. The raw file is cached, so allow about five minutes.
- Without the repo: add the Pages variable `X_DESK_OFF` with **any** value (even `0`) and redeploy.
- For good: on X, Settings → Security and account access → Apps and sessions → revoke the app.

## Sending

No timer: this repo has no cron pattern for Pages Functions, so **a desk calls `/api/x-desk/run`**.
Each call sends at most 1; sends are at least 45 seconds apart; at most 400 in any 24 hours. (It was 90 seconds until December 24, 2026, when one person was writing in faster than that, asking for ten parts at a time.)
It sends nothing if the inbox hasn't been read for six hours (`not_listening`), since somebody may have asked us to stop.
It also stops at an **estimated $12.00 of X charges in any 24 hours**; status shows the estimate. (It was $7.50 until later on December 24, 2026: a post with a link in it is priced at $0.200, and somebody asked for a thread with lots of links.)
The estimate counts every attempt at list price, so it can run high, and leaves out the unpriced media upload.
Those numbers are constants at the top of `functions/_lib/x-desk.mjs`.

| State | Meaning |
| --- | --- |
| `sent` | Posted. |
| `unsure` | No clear answer after the request left. Never retried. Look on X. |
| `not_allowed` | X says the author did not mention or quote the account, or that their post is gone. Not retried. |
| `rejected` | X refused it some other way. Not retried. After an unexplained 403 the desk rests an hour. `why` says the kind of refusal in one word (`account_locked`, `looks_automated`, `duplicate`, `limit`, `not_permitted`, or `http_403`), for a week. X's own sentence isn't kept. |
| `refused` | Our rules: too long (280 weighted), more than one @mention, same or nearly the same as one in the last 7 days, tweet already answered, stop list, a link without `allow_link`, or a bad field. A corrected item is looked at again. |
| `waiting` | Not posted (rate limit, account trouble, picture trouble); tried again later. |
| `failed` | The picture could not be attached three times. |

`rejected` and `not_allowed` use up the one reply for that tweet. To send again after `unsure`,
a person checks X and, if it truly is not there, adds it under a new `id` after the old row is removed from `x_desk_items`.

If X rejects the stored sign-in, status shows `connected: false`: open connect again.
Changing the key it is locked with does the same.

## Reading: the inbox

`GET /api/x-desk/inbox?after=<post id>` reads X's
[mentions timeline](https://docs.x.com/x-api/users/get-mentions) for @officenoun, which has every reply to our posts in it.
It replaces reading the website with a browser. It uses the same sign-in and needs no new permission.

- It asks X at most once a minute, for posts newer than the last one it saw, so a post is fetched and paid for once.
- **The answer is locked.** The address is public, and X's developer terms let an app hand on post ids but not a feed of
  other people's posts. So the posts are encrypted (AES-256-GCM, the key wrapped with RSA-OAEP) to a public key whose other half
  only the X desk has. Everybody else sees a count, the newest id and the estimated cost.
- If the desk loses its half: make a new pair, then change `PUBLIC_KEY` in `functions/_lib/x-desk-inbox.mjs`
  or set the Pages variable `X_DESK_INBOX_KEY` to the new public key (base64 SPKI).
  `openssl genpkey -algorithm RSA -pkeyopt rsa_keygen_bits:3072 -out inbox.pem`, then
  `openssl pkey -in inbox.pem -pubout -outform DER | base64 -w0`.
- Posts are kept 48 hours, then dropped. Names are kept 30 days, so a person is paid for once a month.
- Names are not looked up for a post with a Solana address in it: the office wallet's receipt already says who that was.
- `reason` says what happened: `read`, `read_some` (there was more than we took), `too_soon`, `read_limit`, `cooling_off`,
  `rate_limited`, `no_credit`, `refused_by_x`, `x_trouble`, `not_connected`, `not_configured`, `paused`.
  Whatever it says, posts read earlier still come back.
- It stops at an **estimated $5.50 of reading in any 24 hours**, apart from the sender's own limit. Set `X_DESK_OFF` to stop both. A busy night is about 200 posts, or $1.
- `data/names-wanted.json` in the officenoun repository, `{"handles": ["…"]}`, asks for the names people go by ($0.010 each, once a month at most, a hundred at a time). They come back locked with `&names=1`, each with the account's id, so the desk can tell whose post is whose. Names stop with $1.50 of the day's reading left, so they can't keep the desk from hearing somebody.
- `data/looks.json` in the officenoun repository, `{"asks": [{"key": "advent-24", "query": "from:somebody \"day 24\""}, {"key": "one-post", "ids": ["…"]}]}`, asks to see posts that don't mention us: up to 25 by id, or a search of the last week (`max` 10 to 25). $0.005 a post. Each key is asked once. Each post comes with how it's doing (views, likes, replies). They come back locked with `&looks=1` and are dropped after 48 hours. Looks share the names' budget, so they stop with $1.50 of the day's reading left. The list is public: it's what we read, so it's for things like a calendar's word of the day, not for keeping an eye on anybody.

The sender and the inbox share one refresh token that works once, so refreshing is behind a lock (`token-gate`).

## Counting: our own numbers

`GET /api/x-desk/counts` answers with views, likes, replies, reposts, quotes and bookmarks for the posts listed in
`data/counted.json` in the officenoun repo (`{"posts":[{"id":"…","what":"…"}]}`, at most 40), with a history for each.
Nothing is taken from the request. It reads X at most once every five minutes, at $0.005 a post into the inbox's
read ledger, and stops itself at $0.50 a day so the inbox always has budget left. `paidViews` and `organicViews`
appear only if X lets the account's sign-in see them; if it refuses, only the public numbers are asked for, for a week.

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
At the cap, 400 picture replies a day come to about $6.00, under the $12.00 a day the desk stops at. The desk prices a linked reply at $0.200.
Reading: a post is $0.005, or $0.001 as an "owned read" when the app belongs to the account being read; the inbox counts $0.005
because we have not confirmed which applies. A name is $0.010.
The account had about $28 of credit on 2026-12-23: a couple of weeks at the full rate. With no credit, X refuses
and the desk waits.
