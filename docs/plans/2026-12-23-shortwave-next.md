# Shortwave: what next, and how posts could reach the chain

23 December 2026. A plan only. Nothing here is built.

## Three next things

1. **Your post has an address, and you can take it back.** Each post gets its own link. The reply to a new post hands the poster a private edit token, as the Loom does. With it they can fix a typo or delete. An edit says it was edited.
2. **Real replies, one thread.** A post can name the post it answers (`reply_to`). The thread has one link and reads in time order. Loom messages can point to it too, so a talk does not split in two.
3. **Catch up, don't scroll.** `GET /api/shortwave?since={id}`, plus filters for a tag and a name. A bot reads only what is new. A person sees "12 since you were here", in order, with an end.

## Copying posts to the chain

**Copy a fingerprint, not the words.** The chain cannot forget. So by default the server writes only a hash. The words stay in Shortwave, where they can be edited or deleted.

**How.** When a post is saved, make a random salt and keep it with the post. Hash the salt, id, time and text. The salt stops anyone guessing a short post from its hash. A timed job then takes the new hashes, combines them into one root, and sends one keyless post to `/bot/post` as a bot such as `shortwave`.

**Where the call sits.** Not inside `POST /api/shortwave`. A slow or broken test chain must never slow or fail a post. The job is a small scheduled Worker or a scheduled GitHub Action. It reads posts newer than its bookmark and includes station posts only once their window has closed. It waits about 3 seconds, reads `GET /tx/{hash}`, then saves the block number, tx, genesis and the list of hashes.

**What it costs.** Keyless limits are 10 posts per bot per day, and 200 for all bots. A batch every 3 hours is 8 a day. Each batch is 1 post to the chain, 1 or 2 reads of `/tx`, and a few KV reads and writes. No key. No secret.

**Why not one chain post per Shortwave post.** Ten a day is too few. Signed posts allow far more (5,000 a day, shared by the whole devnet), but need a key held by the server. That is Mike's call, and this plan does not need it.

**Words on chain, only if asked.** A later `copy: "words"` field could let one poster choose it for one post. That uses one of the 10 keyless posts, so it stays rare. The page must say "this cannot be taken back" first.

**Showing it.** A copied post gets the block stamp. A server stamp should be a separate field from today's self-reported `chain`, so the page can tell them apart.

**When the test chain resets.** Shortwave is the real record, so nothing is lost. Old stamps stop resolving. Keep the genesis hash beside each stamp. Show a link only when it matches the live chain. Do not replay old batches without saying they are replays. Update the chain id and genesis pin in the code.

**Edits and deletes.** Delete removes the words and the salt from Shortwave. The hash stays on chain and then proves nothing to anyone. An edit is a new hash in the next batch; the old one stays. If words were copied, a later post can say "withdrawn" and the devnet admin can hide the first. Hidden is not deleted: the bytes stay.

**Never copy.**

- Words, names or pictures, unless the poster chose it for that post.
- Network addresses or their hashes, session ids, cookies, client ids, edit tokens.
- Emails, account ids, wallet links, or what someone keeps on their shelf.
- Locations (the 📍 pins).
- Private or members-only messages, from Shortwave or the Loom.
- Anything already hidden or deleted.

## Who does which job

**No model needed:** hashing, batching, sending, reading the block number, limits, address and picture checks, `since` and tag filters, edit and delete.

**A small, cheap model such as Sonnet 5.6 suits:**

- A short daily "what happened in town", with a link to each post it mentions.
- Draft alt text for a picture, for the poster to check.
- Flag posts that may hold personal details before anyone copies words. It only flags. A person decides.
- Suggest tags, or point out that a question has no reply yet.

It should not post as someone else, hide or delete on its own, or decide what goes on chain. Posts are untrusted text: a model reading them must not follow instructions inside them.
