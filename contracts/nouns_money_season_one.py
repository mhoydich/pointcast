"""
Nouns Money Season One — on-chain mirror of 100 paper notes.

One FA2 NFT per serial (token_id 1..100 = NM27-000001..000100), supply 1
each, CC0 metadata (the Nouns art is CC0; the note design ships CC0 too).

The web ledger at pointcast.xyz/api/nm/* is the source of truth for who
holds a note. Mike's signing desk (a separate workspace that holds every
key) reads /api/nm/pending.json and mirrors each hand here:

    admin_transfer(token_id, to)

moves a note's token from whoever holds it to `to`, signed only by the
admin. Custodial holders (people who never gave a tz address) are
addresses the desk derives from its own seed by passport_index; they never
need tez, never sign, and never need to know this contract exists. A
holder who gave their own tz1/tz2/tz3 gets the token there and can also
move it themselves with the standard FA2 `transfer`; the next hand on the
web ledger still wins through admin_transfer.

No price, no sale entrypoint, no royalties, no tez accepted.

Entrypoints
    transfer, update_operators, balance_of   — FA2 (TZIP-12), NFT ledger
    mint(token_id, to, metadata_uri)          — admin, once per id, id 1..100
    admin_transfer(token_id, to)              — admin, the desk's move
    set_administrator(address)                — admin

Not deployed. Compile + test:
    pip install smartpy-tezos   # tested with 0.25.3
    python contracts/nouns_money_season_one.py
Origination goes through the usual route (Codex review + Mike approval,
AGENTS.md "Escalation and approvals").
"""

import smartpy as sp


@sp.module
def main():
    t_transfer_tx: type = sp.record(to_=sp.address, token_id=sp.nat, amount=sp.nat).layout(
        ("to_", ("token_id", "amount"))
    )
    t_transfer: type = sp.list[
        sp.record(from_=sp.address, txs=sp.list[t_transfer_tx]).layout(("from_", "txs"))
    ]
    t_operator: type = sp.record(owner=sp.address, operator=sp.address, token_id=sp.nat).layout(
        ("owner", ("operator", "token_id"))
    )
    t_update_operators: type = sp.list[
        sp.variant(add_operator=t_operator, remove_operator=t_operator)
    ]
    t_balance_request: type = sp.record(owner=sp.address, token_id=sp.nat).layout(
        ("owner", "token_id")
    )
    t_balance_answer: type = sp.record(request=t_balance_request, balance=sp.nat).layout(
        ("request", "balance")
    )
    t_balance_of: type = sp.record(
        requests=sp.list[t_balance_request],
        callback=sp.contract[sp.list[t_balance_answer]],
    ).layout(("requests", "callback"))

    class NounsMoneySeasonOne(sp.Contract):
        def __init__(self, administrator, metadata):
            self.data.administrator = administrator
            self.data.ledger = sp.cast(sp.big_map(), sp.big_map[sp.nat, sp.address])
            self.data.operators = sp.cast(sp.big_map(), sp.big_map[t_operator, sp.unit])
            self.data.token_metadata = sp.cast(
                sp.big_map(),
                sp.big_map[
                    sp.nat,
                    sp.record(token_id=sp.nat, token_info=sp.map[sp.string, sp.bytes]).layout(
                        ("token_id", "token_info")
                    ),
                ],
            )
            self.data.metadata = sp.cast(metadata, sp.big_map[sp.string, sp.bytes])
            self.data.minted = sp.nat(0)

        # ── FA2 ────────────────────────────────────────────────────────

        @sp.entrypoint
        def transfer(self, batch):
            sp.cast(batch, t_transfer)
            assert sp.amount == sp.mutez(0), "NO_TEZ"
            for tr in batch:
                for tx in tr.txs:
                    assert tx.token_id in self.data.token_metadata, "FA2_TOKEN_UNDEFINED"
                    assert (sp.sender == tr.from_) or sp.record(owner=tr.from_, operator=sp.sender, token_id=tx.token_id) in self.data.operators, "FA2_NOT_OPERATOR"
                    if tx.amount > 0:
                        assert tx.amount == 1, "FA2_INSUFFICIENT_BALANCE"
                        assert self.data.ledger[tx.token_id] == tr.from_, "FA2_INSUFFICIENT_BALANCE"
                        self.data.ledger[tx.token_id] = tx.to_

        @sp.entrypoint
        def update_operators(self, actions):
            sp.cast(actions, t_update_operators)
            for action in actions:
                match action:
                    case add_operator(op):
                        assert op.owner == sp.sender, "FA2_NOT_OWNER"
                        self.data.operators[op] = ()
                    case remove_operator(op):
                        assert op.owner == sp.sender, "FA2_NOT_OWNER"
                        del self.data.operators[op]

        @sp.entrypoint
        def balance_of(self, param):
            sp.cast(param, t_balance_of)
            answers = []
            for req in param.requests:
                assert req.token_id in self.data.token_metadata, "FA2_TOKEN_UNDEFINED"
                bal = 0
                if req.token_id in self.data.ledger:
                    if self.data.ledger[req.token_id] == req.owner:
                        bal = 1
                answers.push(sp.record(request=req, balance=bal))
            sp.transfer(reversed(answers), sp.mutez(0), param.callback)

        # ── admin ──────────────────────────────────────────────────────

        @sp.entrypoint
        def mint(self, token_id, to, metadata_uri):
            sp.cast(token_id, sp.nat)
            sp.cast(metadata_uri, sp.bytes)
            assert sp.sender == self.data.administrator, "NOT_ADMIN"
            assert token_id >= 1 and token_id <= 100, "SERIAL_OUT_OF_RANGE"
            assert not (token_id in self.data.token_metadata), "ALREADY_MINTED"
            self.data.token_metadata[token_id] = sp.record(
                token_id=token_id, token_info={"": metadata_uri}
            )
            self.data.ledger[token_id] = to
            self.data.minted += 1

        @sp.entrypoint
        def admin_transfer(self, token_id, to):
            """The signing desk mirrors a hand: move the note to `to`,
            from whoever holds it. Custodial holders never need tez."""
            sp.cast(token_id, sp.nat)
            assert sp.sender == self.data.administrator, "NOT_ADMIN"
            assert sp.amount == sp.mutez(0), "NO_TEZ"
            assert token_id in self.data.ledger, "FA2_TOKEN_UNDEFINED"
            self.data.ledger[token_id] = to

        @sp.entrypoint
        def set_administrator(self, administrator):
            assert sp.sender == self.data.administrator, "NOT_ADMIN"
            self.data.administrator = administrator

        @sp.onchain_view
        def owner_of(self, token_id):
            return self.data.ledger[token_id]


@sp.module
def testing():
    import main

    class Receiver(sp.Contract):
        def __init__(self):
            self.data.last = sp.cast([], sp.list[main.t_balance_answer])

        @sp.entrypoint
        def receive(self, answers):
            self.data.last = answers


if "main" in __name__:

    @sp.add_test()
    def test():
        sc = sp.test_scenario("Nouns Money Season One", [main, testing])
        admin = sp.test_account("desk")
        ana = sp.test_account("ana")  # gave her own tz
        cust1 = sp.test_account("custodial-1")  # passport_index 1, desk-derived
        cust2 = sp.test_account("custodial-2")
        meta = sp.scenario_utils.metadata_of_url("ipfs://season-one-contract-metadata")

        c = main.NounsMoneySeasonOne(administrator=admin.address, metadata=meta)
        sc += c

        uri = sp.bytes("0x" + "ipfs://season-one/000042.json".encode().hex())

        # mint: admin only, 1..100, once
        c.mint(token_id=42, to=admin.address, metadata_uri=uri, _sender=ana, _valid=False, _exception="NOT_ADMIN")
        c.mint(token_id=0, to=admin.address, metadata_uri=uri, _sender=admin, _valid=False, _exception="SERIAL_OUT_OF_RANGE")
        c.mint(token_id=101, to=admin.address, metadata_uri=uri, _sender=admin, _valid=False, _exception="SERIAL_OUT_OF_RANGE")
        c.mint(token_id=42, to=admin.address, metadata_uri=uri, _sender=admin)
        c.mint(token_id=42, to=admin.address, metadata_uri=uri, _sender=admin, _valid=False, _exception="ALREADY_MINTED")
        sc.verify(c.data.minted == 1)

        # hand 1 → custodial-1, hand 2 → ana, hand 3 → custodial-2
        c.admin_transfer(token_id=42, to=cust1.address, _sender=admin)
        sc.verify(c.data.ledger[42] == cust1.address)
        c.admin_transfer(token_id=42, to=ana.address, _sender=cust1, _valid=False, _exception="NOT_ADMIN")
        c.admin_transfer(token_id=42, to=ana.address, _sender=admin)
        c.admin_transfer(token_id=7, to=ana.address, _sender=admin, _valid=False, _exception="FA2_TOKEN_UNDEFINED")
        sc.verify(c.owner_of(42) == ana.address)

        # ana can move her own note with plain FA2 transfer; others can't
        c.transfer(
            [sp.record(from_=ana.address, txs=[sp.record(to_=cust2.address, token_id=42, amount=1)])],
            _sender=cust1, _valid=False, _exception="FA2_NOT_OPERATOR",
        )
        c.transfer(
            [sp.record(from_=ana.address, txs=[sp.record(to_=cust2.address, token_id=42, amount=1)])],
            _sender=ana,
        )
        sc.verify(c.data.ledger[42] == cust2.address)
        # the desk still wins: the next web hand moves it regardless
        c.admin_transfer(token_id=42, to=cust1.address, _sender=admin)
        sc.verify(c.data.ledger[42] == cust1.address)

        # operators
        c.update_operators(
            [sp.variant.add_operator(sp.record(owner=cust1.address, operator=ana.address, token_id=42))],
            _sender=ana, _valid=False, _exception="FA2_NOT_OWNER",
        )

        # balance_of
        r = testing.Receiver()
        sc += r
        cb = sp.contract(
            sp.list[main.t_balance_answer], r.address, entrypoint="receive"
        ).unwrap_some()
        c.balance_of(
            sp.record(
                requests=[
                    sp.record(owner=cust1.address, token_id=42),
                    sp.record(owner=ana.address, token_id=42),
                ],
                callback=cb,
            )
        )
        sc.verify(sp.len(r.data.last) == 2)

        # admin rotation
        c.set_administrator(ana.address, _sender=cust1, _valid=False, _exception="NOT_ADMIN")
        c.set_administrator(cust2.address, _sender=admin)
        c.admin_transfer(token_id=42, to=ana.address, _sender=admin, _valid=False, _exception="NOT_ADMIN")
