# Prediction Data Core · private prototype

This dependency-free ES module provides bounded validation and original arithmetic for a private educational prediction-market prototype. It is **private and UNLICENSED**. An explicit owner-approved package license and publication scope remain pending. No root repository license is changed, and this package is not an approved open-source release. Code licensing never grants rights to upstream data, venue descriptions, market metadata, text corpora or images.

The module contains no network client, source import, file ingestion, credentials, storage, timer, wallet or order operation. Every sentiment, event-price and expected-value input represents a synthetic classroom example. The surrounding PointCast facade owns selection of its already-reviewed offline government context and factual source ledger. Successful structural validation does not establish the truth of a claim, source permission, legal status, production approval or account eligibility.

Run the focused package tests with `npm test` or `node --test test/core.test.mjs`. No all-routes build or publication operation is included.

## Exports

| Export | Meaning and return value |
| --- | --- |
| `SCHEMA_VERSION` | `pointcast.prediction-library/v0.1` |
| `LIMITS` | Frozen finite record/count/text/complexity/clock bounds. Limits describe this small prototype; there is no unlimited resource or coverage promise. |
| `utcTimestamp(value, now = new Date())` | Validates a real ISO UTC calendar timestamp ending in `Z`, with at most three fractional-second digits. Rejects evidence more than five minutes after supplied `now`; returns the unchanged string. `now` may be a valid Date or UTC timestamp. |
| `evidenceState(record, now)` | Returns `{status,checkedAt,staleAfterHours,lastAttemptAt,lastSuccessAt,lastError,ageHours}`. Missing checked time is unavailable, an outstanding failure or expired review is stale, otherwise snapshot. Error and original last-good dates are retained. The returned error object is independently copied. |
| `sentimentBalance({positive,negative,neutral})` | Returns `{total,balance,positiveShare}`. Each count is a safe integer from 0 to 100,000; total must be nonzero. Balance is `(positive-negative)/total`, in [-1,1]. Positive share is a descriptive label share, not an event probability. |
| `priceContext({bid,ask,availableQuantity,observedAt}, now)` | Returns the unchanged inputs plus `{mode:'synthetic',midpoint,spread}`. Prices are in [0,1], bid cannot exceed ask, and available quantity is an integer from 1 to 100,000. These are invented prices, not a calibrated probability or executable offer. |
| `resolutionEV(assumptions)` | Returns per-unit expected payout/cost/EV bounds, total EV bounds, total cost, and total YES/NO/void branch nets. See conventions below. |
| `validateContext(context, sourceCatalog = null, now)` | Returns true or throws a field-specific error. Always checks intrinsic canonical context; an optional source catalog also checks aliases/registry/source URL coherence. No input is mutated. |
| `validatePacket(packet, now)` | Returns true or throws. Requires the private, zero-network, pending-license envelope, bounded records, provenance, dates/units/status, synthetic fixture and existing internal source references. No input is mutated. |

Other metadata passed to the small arithmetic helpers is ignored; packet validation itself uses strict object fields. Additional properties are accepted only inside preserved canonical context series, history, source-health and provenance records, where authored upstream evidence must remain intact. Known optional fields still have their documented types. The module rejects cycles, unsafe prototype keys, sparse/undefined JSON values, nonfinite numbers and excessive nesting or record counts.

## Time and failure conventions

`evidenceState` evaluates at its supplied `now`. It describes the currency of a dated evidence record, independently of whether that record's factual conclusion is verified, limited or unresolved and independently of whether a use is permitted. An unresolved rights question can have a recently checked snapshot state; that is not rights clearance.

A serialized packet is a dated snapshot. `validatePacket` checks stored rule states at `packet.generatedAt`, and stored context statuses at `context.generatedAt`, rather than silently advancing their age to the validation time. Supplied `now` rejects future evidence; child records must also fit their enclosing generation clock, allowing the documented five-minute skew. Stored `rule.state.ageHours` must match its generation-time calculation within `LIMITS.ageToleranceHours` (1e-9 hours). Revalidating a saved packet later does not make it current, erase its old generation date or demand that old source checks be redone. A consumer can separately calculate present review age with `evidenceState` and label that calculation.

For the fixed selected canonical context, the Fed policy clock uses `lastSuccessAt` (manual verification), while Treasury/BLS use their observation/reference dates. Fixed canonical IDs determine categories and clocks; arbitrary metadata cannot relabel a yield as policy. Existing `staleAfterDays` thresholds are preserved rather than invented. Failures retain last-good values/dates and require stale labels. Partial missing coverage remains explicitly null/unavailable and makes the aggregate context stale. If every selected value is unavailable or the canonical input is malformed, the facade must produce the explicit unavailable branch with empty series/health/evidence, `verifiedAt:null`, a dated error and disclosures. The core never invents replacement values.

Canonical selected IDs are `fed-target-upper`, `treasury-2y`, `treasury-10y`, `us-cpi-yoy`, and `us-unemployment`; native source-health IDs remain `fed`, `treasury`, and `bls`. Catalog aliases are `context:<native-id>` under `pointcast.business-feels/v1`. Treasury/BLS histories must include their latest headline observation and value. The current canonical Fed policy record can legitimately have no history; any supplied policy history must still agree with its headline. Canonical extra metadata stays preserved and bounded.

Future event-resolution windows and future rule effective dates are definitions/chronology, not evidence observations. Their calendars are validated without comparing them to the actual current clock. This permits explicit synthetic 2027 exercises without representing future observations as known facts.

## Resolution arithmetic

Inputs are `{probabilityLow,probabilityHigh,ask,slippage,fee,quantity,voidProbability,refund}`. Probabilities satisfy `0 <= probabilityLow <= probabilityHigh <= 1`; they are assumed YES probabilities **conditional on non-void resolution**, not inferred from sentiment. Their range is a sensitivity assumption, not a statistical confidence interval. `voidProbability` is in [0,1]. `refund` is dollars returned per hypothetical $1-payout unit in the void branch, also in [0,1]; it is not a fraction of purchase cost. Ask and slippage are in [0,1], fee is finite/nonnegative, and quantity is an integer from 1 to 100,000. Fees and slippage are fixed per-unit costs paid regardless of outcome.

For conditional YES probability `p`, expected payout per unit is `(1-v)*p + v*refund`. Unit cost is `ask + slippage + fee`; expected net is payout minus cost. Total bounds multiply by quantity. `netIfYes`, `netIfNo`, and `netIfVoid` are **total** terminal branch nets, not per-unit values. They are hypothetical branch arithmetic, not execution, sizing or strategy recommendations. Numeric overflow is rejected; negative EV and cost above the $1 payout remain visible rather than being clipped.

Example: p=[0.55,0.65], ask=$0.56, slippage=$0.01, fee=$0.02, quantity=20, void probability=0.10 and refund=$0.56 produce payout=[0.551,0.641], cost=$0.59/unit, total EV=[-$0.78,+$1.02], and total YES/NO/void nets of [$8.20,-$11.80,-$0.60]. None is a promised return or an available trade.

## Schema and release boundary

`schema.json` is JSON Schema 2020-12 for the authored packet. It documents required fields, strict object boundaries and canonical evidence exceptions. Runtime checks add real calendar validation, finite arithmetic, supplied/generation-clock comparisons, unique IDs, internal references, native category and source alias integrity, latest-history coherence, and derived state consistency that plain structural JSON Schema cannot express. The schema does not fetch URLs or certify their rights.

External catalog references require valid credential-free HTTPS URLs. An original private synthetic fixture uses `kind:'original-synthetic'`, `url:null` and an authored `src/data/...` local path; it does not invent a published source URL. Top-level `codeLicense:'pending-owner-approval'`, `releaseState:'private-prototype'` and `networkEnabled:false` remain mandatory. A real source adapter, package license choice, registered MCP expansion, shared registry edit, public package release, PR/push or deployment requires the separate owning release process. The existing broad MCP reader and its venue-feed behavior are outside this core.
