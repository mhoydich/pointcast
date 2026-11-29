# PointCast first $100/day — review handoff

Prepared July 30, 2026 from clean `origin/main` SHA `0345066052bce90a832ece440780464d7d5ff737`.

Nothing in this packet is deployed. No purchase was made.

## Revenue rung

- Offer: PointCast 25 / 2026 Founding Season Ticket
- Price: $25 one time
- First target: 4 paid tickets/day = $100 gross/day
- Operating target: 5 paid tickets/day to leave room for processor fees
- Fulfillment: a public Tuesday belief board during the 2026 season, reasons, movement history, source receipts, permanent team pages, and an end-of-season accountability ledger
- Card boundary: Stripe-hosted checkout; PointCast does not receive or store card details

## Review patch

Apply `sketches/codex/pointcast-100-day-season-ticket.patch` to a clean checkout based on the SHA above.

Patch SHA-256:

`698f67c1de4c3de877b2fbdca94974a1d0140fff7c3df416cc1f32aa4cba6b11`

The patch:

1. Pins one disclosed Season Ticket house creative on the PointCast homepage and public Open Ad Rail surfaces outside `/25`.
2. Adds the campaign to the public `/ads` desk and `/ads.json` receipt.
3. Fixes fragment-bearing ad destinations so UTM parameters come before `#ticket`.
4. Writes a 90-day, identifier-free `checkout_start` event to `PC_ANALYTICS_KV` only after the Stripe HTTPS target passes the allowlist.
5. Adds `/api/25/stripe-webhook`, which verifies Stripe's signature against the exact raw request body, enforces a five-minute replay window, accepts only two paid Checkout event types, and requires the exact live Payment Link, `$25` amount, and USD currency.
6. Deduplicates Stripe retries by Checkout Session ID and stores only transaction IDs, amount, currency, and paid time—never buyer name, email, card, IP, cookie, wallet, or user agent.
7. Adds private `GET /api/25/funnel?days=30`, protected by `Authorization: Bearer <ADMIN_TOKEN>`, with daily Pacific-time impressions, clicks, checkout starts, paid tickets, gross dollars, conversion rates, and the four-ticket target.
8. Locks the house creative to the exact public Tuesday-board promise in the live terms; tests reject the earlier four-boards-a-week overstatement.

## Validation completed

- All 612 repository tests passed on clean current `main` with the patch applied.
- Astro production build passed on that same tree: 1,812 pages.
- Wrangler 4.116.0 generated the expected KV binding types and compiled the Pages Worker successfully.
- Local Pages runtime returned the expected checkout `302`.
- A local signed live-mode fixture produced one `$25` sale; submitting the identical event twice still produced one paid ticket.
- The private funnel returned two impressions, one click, one checkout start, one paid ticket, and `$25` gross.
- The funnel rejected a request without the bearer token with `401`.
- Focused tests reject invalid signatures, stale signatures, Stripe test-mode events, the wrong amount, and the wrong Payment Link.
- `git diff --check` passed.
- Cloudflare's production deployment list showed source `203511e`, one commit behind current `origin/main` `0345066`; the canonical `/25` route and immutable deployment route both returned `200` with the same 92,507-byte body and SHA-256 `b4ab2ae14f31b407863502e1b29e46122fa63751b6fc0664e8833256e7d34483`.
- The production checkout was independently observed rendering the correct `$25` PointCast product. No payment was attempted.
- The seven-day public ad-network snapshot showed 346 impressions and 6 clicks across all campaigns (1.73% aggregate CTR). The Season Ticket campaign was not live, so this is traffic evidence rather than its conversion baseline.
- The first-day distribution copy, tracked doors, funnel math, decision rules, and scale ladder are ready in `sketches/codex/pointcast-100-day-acquisition-kit.md`.

## Production activation gate

Mike approval is required before merge or production configuration changes.

After approval:

1. Have the owning engineer apply and review the patch on current `main`.
2. Re-run `npm test` and `npm run build:bare`.
3. In Stripe Workbench, add `https://pointcast.xyz/api/25/stripe-webhook` and subscribe only to:
   - `checkout.session.completed`
   - `checkout.session.async_payment_succeeded`
4. Add the resulting Stripe signing secret to the PointCast Pages production environment as `POINTCAST_25_STRIPE_WEBHOOK_SECRET`.
5. Add the exact production Payment Link resource ID (`plink_...`) as `POINTCAST_25_STRIPE_PAYMENT_LINK_ID`.
6. Merge and deploy the exact reviewed SHA through the normal PointCast release path.
7. Verify the homepage, one interior route, `/ads`, `/ads.json`, `/25`, `/api/25/checkout`, webhook delivery, and an authenticated `/api/25/funnel?days=1`.
8. Confirm one buyer-authorized live Stripe purchase appears both in Stripe and as exactly one paid ticket in the private funnel before counting revenue.

Read-only Cloudflare inspection on July 30 confirmed that production already has encrypted `ADMIN_TOKEN` and `POINTCAST_25_CHECKOUT_URL` values. The two new Stripe webhook values above are not configured yet.

## Daily scoreboard

Track one row per Pacific day:

| Metric | Source |
| --- | --- |
| Viewable campaign impressions | ad-metrics KV |
| Campaign clicks | ad-metrics KV |
| Checkout starts | `event:checkout_start:YYYY-MM-DD` KV prefix |
| Paid tickets | Stripe-signed sale ledger |
| Gross revenue | paid tickets × $25 |

Use the private funnel for the operating view and Stripe for financial authority. The funnel reports gross only; processor fees and refunds are not deducted. Never infer purchases from clicks or checkout starts.

## Scaling gates

- First prove 4 paid tickets/day for three consecutive Pacific days.
- If viewable-impression-to-click is weak, rotate the creative before changing the product.
- If clicks reach checkout but purchases do not, inspect checkout and terms friction before buying traffic.
- Once the offer clears the first gate, add a second authored creative and one bounded external distribution channel at a time; keep UTMs distinct.
- Report gross and net separately. Never call the goal reached from projected sales.
