# ============================================================
# bakers_dozen_fa2.py
# Target: SmartPy v0.24+ (compiled and tested locally with 0.25.3)
# FA2 lib: smartpy.templates.fa2_lib
#
# Baker's Dozen FA2: a baker's dozen of new CC0 Noun heads for Tezos bakers.
# Thirteen token_ids, each one whole Noun (official CC0 body, accessory and
# glasses + a new bakery head drawn for this set). Mike, 2026-12-17:
# "build a tez dozen tezos minter ... mint with tezos pass costs". Named
# Baker's Dozen: "Tez Dozen" is an existing Tezos PFP project (tezdozen.xyz).
#
#   0 croissant  144 | 1 baguette 144 | 2 sourdough 144 | 3 bagel 144
#   4 pretzel     72 | 5 donut     72 | 6 cupcake    72 | 7 cinnamon roll 72
#   8 muffin      36 | 9 waffle    36 | 10 rolling pin 24 | 11 whisk 12
#   12 the thirteenth 13
#
# Public mint at cost: price 0, the minter pays only the network's gas and
# storage. Anyone calls mint_dozen(token_id); the caller is the recipient.
# Edition caps are enforced on-chain. Same mixins and pattern as
# coffee_mugs_fa2.py (live at KT1JQ3AjzFvMnjZ9mGqrM13aj8LQBx9JpoXt).
#
# DEPLOY: Mike originates from his wallet via /admin/deploy at his Mac,
# then calls register_tokens once, then pastes the KT1 into
# src/data/contracts.json bakers_dozen.mainnet.
# ============================================================

import smartpy as sp
from smartpy.templates import fa2_lib as fa2

main = fa2.main


@sp.module
def m():
    # SmartPy v0.24 pattern: stdlib + main module imports live INSIDE the
    # @sp.module function body so the SmartPy compiler processes them
    # alongside the contract source. Top-level imports break the IDE's
    # pyodide module resolution (ModuleNotFoundError on smartpy.stdlib.*).
    # Mirrors visit_nouns_fa2.py @sp.module def my_module() pattern.
    import main
    import smartpy.stdlib.string_utils as string_utils

    class BakersDozenFA2(
        main.Admin,
        main.Fungible,
        main.ChangeMetadata,
        main.WithdrawMutez,
        main.OffchainviewTokenMetadata,
        main.OnchainviewBalanceOf,
    ):
        """Baker's Dozen FA2 multi-asset contract.

        FA2 / TZIP-12 compliant fixed-edition minting contract with five
        edition tiers. Each token_id 0-12 is one whole Noun with a
        hard edition cap baked into storage at origination.

        Public mint, gas-only. Caller mints to self. Contract enforces
        edition caps per token_id. No eligibility gate.
        """

        def __init__(
            self,
            administrator,
            metadata,
            metadata_base_uri,
            royalty_bps,
            edition_caps,  # sp.map[sp.nat, sp.nat] — token_id → cap
        ):
            # ── Mixin initialisation (same reverse-dep order as Visit Nouns) ──
            main.OnchainviewBalanceOf.__init__(self)
            main.OffchainviewTokenMetadata.__init__(self)
            main.WithdrawMutez.__init__(self)
            main.ChangeMetadata.__init__(self)
            # Token metadata for all 13 tokens is pre-registered post-origination
            # via a separate `register_tokens` admin op. Origination itself
            # leaves the contract empty — the metadata bytes would otherwise
            # blow up the origination tx beyond the gas/storage limit.
            main.Fungible.__init__(self, metadata, {}, [])
            main.Admin.__init__(self, administrator)

            # ── Custom storage fields ─────────────────────────────────────
            # Base URI for token metadata. Either ipfs://<cid> or
            # https://pointcast.xyz/bakers-dozen/meta/<id>.json
            # — we'll start with the HTTPS path for zero IPFS deps, migrate
            # to ipfs:// in a follow-up admin op.
            self.data.metadata_base_uri = sp.cast(metadata_base_uri, sp.string)

            # Royalty basis points — 2500 max enforced by FA2 lib (25%).
            # 750 = 7.5% (per the brief default).
            self.data.royalty_bps = sp.cast(royalty_bps, sp.nat)

            # Per-token edition caps (token_id → max supply).
            # Origination passes the full map; not modifiable post-origin.
            self.data.edition_caps = sp.cast(
                edition_caps, sp.map[sp.nat, sp.nat]
            )

            # Per-token edition counter — token_id → minted-so-far.
            self.data.dozen_supply = sp.cast(
                sp.big_map(), sp.big_map[sp.nat, sp.nat]
            )

        # ── Admin: register all 5 tokens with metadata ────────────────────
        # Called once by admin after origination. Registers token_id → name
        # + uri + royalties for all thirteen tokens in one op.
        @sp.entrypoint
        def register_tokens(self, token_names):
            """Register the 13 tokens with their metadata. Admin-only.

            token_names is a sp.map[sp.nat, sp.string] mapping
            token_id → human-readable name (e.g. 0 → "Croissant").

            Idempotent guard: refuses if next_token_id != 0 (i.e.
            tokens already registered).
            """
            sp.cast(token_names, sp.map[sp.nat, sp.string])
            assert sp.sender == self.data.administrator, "NOT_ADMIN"
            assert self.data.next_token_id == 0, "ALREADY_REGISTERED"

            for token_id in token_names.keys():
                # Confirm token_id has a cap configured (defensive guard).
                assert token_id in self.data.edition_caps, "NO_CAP_FOR_ID"

                # Build the metadata URI: <base>/<token_id>.json
                uri = (
                    self.data.metadata_base_uri
                    + "/"
                    + string_utils.from_int(sp.to_int(token_id))
                    + ".json"
                )

                # Token info map (TZIP-12 §8.1 + TZIP-21).
                token_info = sp.cast({}, sp.map[sp.string, sp.bytes])
                token_info[""] = sp.pack(uri)
                token_info["name"] = sp.pack(token_names[token_id])
                token_info["decimals"] = sp.pack("0")
                token_info["royalties"] = sp.pack(
                    sp.record(
                        decimals=sp.nat(4),
                        shares={self.data.administrator: self.data.royalty_bps},
                    )
                )

                self.data.token_metadata[token_id] = sp.record(
                    token_id=token_id,
                    token_info=token_info,
                )

                # Initialise supply tracking.
                self.data.supply[token_id] = 0
                self.data.dozen_supply[token_id] = 0

                # Bump next_token_id to keep the all_tokens view consistent.
                if token_id >= self.data.next_token_id:
                    self.data.next_token_id = token_id + 1

        # ── Public mint ───────────────────────────────────────────────────
        @sp.entrypoint
        def mint_dozen(self, token_id):
            """Mint one edition of token_id to the caller.

            - token_id must be 0..4 (i.e. registered).
            - Edition cap enforced: cannot exceed edition_caps[token_id].
            - Free mint, gas-only (mint_price_mutez = 0).
            - No eligibility gate: anyone can mint at cost; the
              hard cap is what's enforced on-chain.
            """
            sp.cast(token_id, sp.nat)

            # Guard: token_id must be registered.
            assert token_id in self.data.token_metadata, "TOKEN_NOT_REGISTERED"

            # Guard: edition cap.
            cap = self.data.edition_caps[token_id]
            current = self.data.dozen_supply.get(token_id, default=sp.nat(0))
            assert current < cap, "EDITION_CAP_REACHED"

            # ── Increment supply + ledger ──────────────────────────────────
            self.data.dozen_supply[token_id] = current + 1
            self.data.supply[token_id] += 1

            ledger_key = (sp.sender, token_id)
            self.data.ledger[ledger_key] = (
                self.data.ledger.get(ledger_key, default=sp.nat(0)) + 1
            )

        # ── Admin: update metadata base URI ───────────────────────────────
        # Used to migrate from HTTPS to IPFS (or rotate IPFS gateway)
        # without re-originating. Cannot change the per-token name or
        # royalties — those are baked at register_tokens time.
        @sp.entrypoint
        def set_metadata_base_uri(self, new_base):
            sp.cast(new_base, sp.string)
            assert sp.sender == self.data.administrator, "NOT_ADMIN"
            self.data.metadata_base_uri = new_base

        # ── Read-only views ───────────────────────────────────────────────
        @sp.onchain_view()
        def get_dozen_supply(self, token_id):
            """Return current minted supply for a token_id."""
            sp.cast(token_id, sp.nat)
            return self.data.dozen_supply.get(token_id, default=sp.nat(0))

        @sp.onchain_view()
        def get_edition_cap(self, token_id):
            """Return the configured edition cap for a token_id."""
            sp.cast(token_id, sp.nat)
            assert token_id in self.data.edition_caps, "NO_CAP_FOR_ID"
            return self.data.edition_caps[token_id]


# ──────────────────────────────────────────────────────────────────────────
# Test scenario — origination + register + mint smoke test.
# Run via the SmartPy IDE or smartpy compile. Confirms:
#   1. Origination with the 5-tier edition_caps works
#   2. register_tokens(...) succeeds once, fails on retry (idempotent)
#   3. mint_dozen(0) works for any caller
#   4. mint_dozen(0) past the cap returns EDITION_CAP_REACHED
#   5. mint_dozen(99) returns TOKEN_NOT_REGISTERED
# ──────────────────────────────────────────────────────────────────────────


@sp.add_test()
def test_bakers_dozen():
    sc = sp.test_scenario("bakers_dozen", m)
    sc.h1("Baker's Dozen FA2")
    admin = sp.test_account("admin")
    alice = sp.test_account("alice")
    bob = sp.test_account("bob")
    caps = {0: 144, 1: 144, 2: 144, 3: 144, 4: 72, 5: 72, 6: 72, 7: 72, 8: 36, 9: 36, 10: 24, 11: 12, 12: 13}
    names = {0: "Croissant", 1: "Baguette", 2: "Sourdough", 3: "Bagel", 4: "Pretzel", 5: "Donut", 6: "Cupcake",
             7: "Cinnamon Roll", 8: "Muffin", 9: "Waffle", 10: "Rolling Pin", 11: "Whisk", 12: "The Thirteenth"}
    contract = m.BakersDozenFA2(
        administrator=admin.address,
        metadata=sp.scenario_utils.metadata_of_url("https://pointcast.xyz/bakers-dozen/meta/contract.json"),
        metadata_base_uri="https://pointcast.xyz/bakers-dozen/meta",
        royalty_bps=750,
        edition_caps=sp.map(l=caps),
    )
    sc += contract
    contract.register_tokens(sp.map(l=names), _sender=admin)
    contract.register_tokens(sp.map(l={0: "Bogus"}), _sender=admin, _valid=False)
    contract.mint_dozen(0, _sender=alice)
    sc.verify(contract.get_dozen_supply(0) == 1)
    for _ in range(13):
        contract.mint_dozen(12, _sender=bob)
    sc.verify(contract.get_dozen_supply(12) == 13)
    contract.mint_dozen(12, _sender=alice, _valid=False)
    contract.mint_dozen(13, _sender=alice, _valid=False)
