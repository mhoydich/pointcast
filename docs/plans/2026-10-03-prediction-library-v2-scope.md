# Prediction library v2 — exact private prototype and permission inventory

Prepared before implementation, 2026-10-03 21:06 UTC. Base: `a154574feb4fda082df8e126c9639e1f82bca492`, isolated HOME worktree `~/pc-prediction-libraries-v2`. The published v1 study is preserved. This scope authorizes a private, zero-network prototype and focused tests only. New public push, PR, package release, deployment and all-routes build remain held by the parent release instruction.

## Concrete scope

1. A dependency-free original `packages/prediction-data-core` library: bounded validation, dated evidence/freshness/failure semantics, original synthetic sentiment/price/forecast comparison and resolution/fee/slippage arithmetic. No fetch, file ingestion, venue client, accounts, credentials, orders, remote URL controls, persistence or timers. Package remains `private: true` and `license: UNLICENSED` pending an explicit owner-approved package license; no claim of an approved open-source release.
2. A PointCast facade that consumes the existing no-network `getSnapshot()` from `src/lib/business-feels.mjs`, carries canonical `pointcast.business-feels/v1` references/sourceHealth/provenance, and references the published study's official-fact source IDs and six conditional scenarios. No duplicate economic source registry or upstream adapter.
3. An independently authored rule/rights tracker: product/entity/jurisdiction, claim/posture, checked time, review interval, uncertainty, canonical source references and permission state. Government regulatory facts are distinct from venue-sourced market descriptions, IDs, wording, settlement metadata and quote records.
4. A separate educational child dashboard, proposed `/ues/prediction-markets/library`, plus static read-only JSON/schema/OpenAPI downloads. Native filters, explicit dated states, synthetic exercises and accessible mobile layout. Existing UES, dashboard, Hoydich and Business Feels owners retain their shared registries and links.
5. No registered MCP expansion. Existing broad MCP has write tools and a legacy Gamma read; neither is inherited. Documentation can describe a future wrapper of the reviewed static GET contract.

Proposed files are confined to the new package, `src/data/prediction-library-tracker.json`, `src/lib/prediction-library.mjs`, the new child route/downloads, one client/CSS pair, focused tests and review documentation. No v1 course, canonical economic adapter, auth/wallet, Home, shared UES shelf or dashboard registry edits.

## Permission and source inventory

| Source/material | Private prototype use | Rights/status and exact boundary |
| --- | --- | --- |
| Original new code, schema and synthetic fixture | Enabled privately | Formal package license is pending. Existing README says only “MIT-flavored”; there is no root LICENSE or root package license. A scoped existing Apache package does not license this work. Do not relabel third-party data as open-source code. |
| Business Feels snapshot | Existing canonical interface only | Preserve source links, sourceHealth, observation/release/verification dates, retained errors, disclosures and evidence hashes. No new upstream reads or cache/polling layer. |
| Treasury/BLS/Fed government data already in Business Feels | Dated context, never venue price/probability/sentiment | Dataset-specific government/public-domain bases and exceptions remain attached. BLS stays manual; global 25/day quota is not guaranteed by distributed cache. Add the required BLS retrieval disclaimer to downstream presentation/downloads without editing the canonical adapter. |
| ECB/BoE context already in Business Feels | Researched, excluded from this five-series projection | A future extension must preserve accurate reproduction, attribution, changed/derived labels and applicable exceptions. No ECB/BoE numerical values are included here. |
| CFTC government-authored registration/product facts and official court opinions | Independently written factual tracker, links | CFTC Web Policy excludes private contributions and requests acknowledgment. Preserve preliminary court posture, geography and unresolved post-opinion docket status; no personal California legal clearance. |
| Kalshi market data and associated metadata | Disabled | Data Terms cover descriptions and metadata, AI/software uses and redistribution; Developer Agreement purposes/sharing are separate. Public GET/demo/API docs do not provide project permission. No venue payloads or market IDs are ingested. |
| Polymarket US/global data | Disabled | US retail API existence is distinct from production/use permission and licensed data rights; global US restrictions are separate. No market descriptions, quotes or social corpus is used. |
| Jupiter prediction/API materials | Link-only factual rights review; feed disabled | Product/geography/contract restrictions are specific; do not infer a blanket spot-law ban or permission from public documentation. |
| Census BTOS candidate | Setup-required, methodology/source links only | A survey of business conditions/outlook is a plausible public aggregate sentiment source. Anonymous numeric download/schema and exact dataset scope remain unverified; no values or adapter are enabled. Future canonical registration belongs to Business Feels owner. |
| Venue SDKs, schemas, logos and private ad screenshot | Excluded | No copies or images imported. A separately licensed software repository does not license market data. |
| “Unlimited libraries” | Extensible architecture only | Explicit validation/record/size limits and finite resource policies; no unlimited quota, storage, availability or coverage promise. |

## Meaningful focused verification

Test invalid/future dates, missing references, unavailable and failed-refresh states, preserved last-good evidence, input immutability, count/sample validation, crossed bid/ask, price-versus-probability semantics, fee/slippage/resolution sensitivity and overflow. Verify no network/timer/storage/order path and no secrets/private account data. Compile only the new routes in a temporary fixture or use private dev preview; do not run an all-routes local build while the publisher lane is uncleared. Review desktop/mobile, keyboard, no-JavaScript and reduced-motion behavior within that scope.

## Parent-owned gates

Public release needs explicit package license/ownership approval, active Business Feels and Hoydich/dashboard owner coordination, publication permission and current-main revalidation in the serialized lane. Real sentiment/venue ingestion would need a separate approved data-use record, concrete source/license/schema, validation, timestamps, bounded access and failure policy. The prototype remains useful with synthetic examples and the already-reviewed bundled economic interface.
