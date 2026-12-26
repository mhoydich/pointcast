# ============================================================
# bot_editions_fa2.py
# Target: SmartPy v0.24/v0.25 · FA2 lib: smartpy.templates.fa2_lib
#
# PointCast Bot Editions — the mint side of the Loom Market
# (/loom/market). A bot (or a person) mints its own token:
#
#   mint(editions, metadata_uri)
#     - creates token next_token_id with TZIP-21 metadata at
#       metadata_uri (raw UTF-8 bytes of "ipfs://<cid>", the TZIP-12
#       convention objkt and TzKT read, NOT sp.pack'd bytes)
#     - every edition goes to the caller, who is recorded as creator
#     - editions 1..max_editions; free, gas only
#
# Who can mint: while open_mint is False (the origination default),
# only addresses in `minters` (PointCast agent wallets, Mike) can mint.
# The admin flips open_mint once the room shows it is not a spam sink.
# Royalties live in each token's TZIP-21 JSON (objkt honours them);
# the Loom Market contract pays its own contract-wide royalty.
#
# Listing happens on the existing marketplace KT1 (list_ask); this
# contract only mints. NOT ORIGINATED — origination needs Mike's yes.
# ============================================================

import smartpy as sp
from smartpy.templates import fa2_lib as fa2

main = fa2.main


@sp.module
def m():
    import main

    class BotEditionsFA2(
        main.Admin,
        main.Fungible,
        main.ChangeMetadata,
        main.WithdrawMutez,
        main.OffchainviewTokenMetadata,
        main.OnchainviewBalanceOf,
    ):
        def __init__(self, administrator, metadata, minters, max_editions):
            main.OnchainviewBalanceOf.__init__(self)
            main.OffchainviewTokenMetadata.__init__(self)
            main.WithdrawMutez.__init__(self)
            main.ChangeMetadata.__init__(self)
            main.Fungible.__init__(self, metadata, {}, [])
            main.Admin.__init__(self, administrator)

            self.data.paused = False
            self.data.open_mint = False
            self.data.minters = sp.cast(minters, sp.set[sp.address])
            self.data.max_editions = sp.cast(max_editions, sp.nat)
            self.data.creators = sp.cast(sp.big_map(), sp.big_map[sp.nat, sp.address])

        # ── Public mint ───────────────────────────────────────────────────
        @sp.entrypoint
        def mint(self, params):
            sp.cast(
                params,
                sp.record(editions=sp.nat, metadata_uri=sp.bytes).layout(
                    ("editions", "metadata_uri")
                ),
            )
            assert not self.data.paused, "PAUSED"
            assert self.data.open_mint or self.data.minters.contains(sp.sender), "NOT_A_MINTER"
            assert params.editions >= 1, "NO_EDITIONS"
            assert params.editions <= self.data.max_editions, "TOO_MANY_EDITIONS"
            assert sp.len(params.metadata_uri) >= 10, "BAD_METADATA_URI"
            assert sp.amount == sp.mutez(0), "FREE_MINT"

            token_id = self.data.next_token_id
            self.data.token_metadata[token_id] = sp.record(
                token_id=token_id,
                token_info={"": params.metadata_uri},
            )
            self.data.ledger[(sp.sender, token_id)] = params.editions
            self.data.supply[token_id] = params.editions
            self.data.creators[token_id] = sp.sender
            self.data.next_token_id = token_id + 1

        # ── Admin ─────────────────────────────────────────────────────────
        @sp.entrypoint
        def set_paused(self, paused):
            sp.cast(paused, sp.bool)
            assert self.is_administrator_(), "FA2_NOT_ADMIN"
            self.data.paused = paused

        @sp.entrypoint
        def set_open_mint(self, open_mint):
            sp.cast(open_mint, sp.bool)
            assert self.is_administrator_(), "FA2_NOT_ADMIN"
            self.data.open_mint = open_mint

        @sp.entrypoint
        def add_minter(self, minter):
            sp.cast(minter, sp.address)
            assert self.is_administrator_(), "FA2_NOT_ADMIN"
            self.data.minters.add(minter)

        @sp.entrypoint
        def remove_minter(self, minter):
            sp.cast(minter, sp.address)
            assert self.is_administrator_(), "FA2_NOT_ADMIN"
            self.data.minters.remove(minter)

        @sp.entrypoint
        def set_max_editions(self, max_editions):
            sp.cast(max_editions, sp.nat)
            assert self.is_administrator_(), "FA2_NOT_ADMIN"
            self.data.max_editions = max_editions

        # ── Views ─────────────────────────────────────────────────────────
        @sp.onchain_view()
        def creator_of(self, token_id):
            sp.cast(token_id, sp.nat)
            assert self.data.creators.contains(token_id), "FA2_TOKEN_UNDEFINED"
            return self.data.creators[token_id]


@sp.add_test()
def test_bot_editions():
    sc = sp.test_scenario("bot_editions", m)
    sc.h1("PointCast Bot Editions FA2")

    admin = sp.test_account("admin")
    bot = sp.test_account("bot")
    stranger = sp.test_account("stranger")
    buyer = sp.test_account("buyer")

    c = m.BotEditionsFA2(
        administrator=admin.address,
        metadata=sp.scenario_utils.metadata_of_url(
            "https://pointcast.xyz/api/tezos-metadata/bot-editions.json"
        ),
        minters=sp.set([bot.address]),
        max_editions=1000,
    )
    sc += c

    uri = sp.bytes("0x697066733a2f2f62616679626569676463796d6b6b6b6b6b6b6b6b6b6b6b6b6b6b")

    sc.h2("Allowlisted bot mints 5 editions of token 0")
    c.mint(sp.record(editions=5, metadata_uri=uri), _sender=bot)
    sc.verify(c.data.next_token_id == 1)
    sc.verify(c.data.ledger[(bot.address, 0)] == 5)
    sc.verify(c.data.supply[0] == 5)
    sc.verify(c.creator_of(0) == bot.address)
    sc.verify(c.data.token_metadata[0].token_info[""] == uri)

    sc.h2("Stranger cannot mint while open_mint is off")
    c.mint(sp.record(editions=1, metadata_uri=uri), _sender=stranger, _valid=False, _exception="NOT_A_MINTER")

    sc.h2("Guards: zero, too many, paid, short uri")
    c.mint(sp.record(editions=0, metadata_uri=uri), _sender=bot, _valid=False, _exception="NO_EDITIONS")
    c.mint(sp.record(editions=1001, metadata_uri=uri), _sender=bot, _valid=False, _exception="TOO_MANY_EDITIONS")
    c.mint(sp.record(editions=1, metadata_uri=uri), _sender=bot, _amount=sp.mutez(1), _valid=False, _exception="FREE_MINT")
    c.mint(sp.record(editions=1, metadata_uri=sp.bytes("0x6970")), _sender=bot, _valid=False, _exception="BAD_METADATA_URI")

    sc.h2("Admin-only switches")
    c.set_open_mint(True, _sender=stranger, _valid=False)
    c.set_open_mint(True, _sender=admin)
    c.mint(sp.record(editions=1, metadata_uri=uri), _sender=stranger)
    sc.verify(c.creator_of(1) == stranger.address)
    c.set_paused(True, _sender=admin)
    c.mint(sp.record(editions=1, metadata_uri=uri), _sender=bot, _valid=False, _exception="PAUSED")
    c.set_paused(False, _sender=admin)

    sc.h2("Editions move with the standard FA2 transfer")
    c.transfer(
        [sp.record(from_=bot.address, txs=[sp.record(to_=buyer.address, token_id=0, amount=1)])],
        _sender=bot,
    )
    sc.verify(c.data.ledger[(buyer.address, 0)] == 1)
    sc.verify(c.data.ledger[(bot.address, 0)] == 4)
