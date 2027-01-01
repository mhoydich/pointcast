# ============================================================
# appendix_fa2.py
# Target: SmartPy v0.25 (compiled and tested locally with 0.25.3)
# FA2 lib: smartpy.templates.fa2_lib
#
# The appendix to the Office Noun annual report. Four pages: a, b, c and d.
# Mike, 2026-12-30: "collect these three, unlocks the four, smart contract yee"
#
#   0  appendix a   who we met
#   1  appendix b   seven chains, one key ring
#   2  appendix c   where we can talk
#   3  appendix d   it's all one street
#
# claim(page)  a, b or c. Free, one of each per wallet, until `closes`.
#              Whoever claims their third gets d in the same transaction.
# finish(who)  for somebody who got their third page from a friend instead.
#              Anybody can call it for anybody, and it never closes.
#
# d can only ever come out of those two. There is no admin mint and nothing
# changes the pages, the closing time or the rule, so the rule covers us too.
# The administrator can hand the job over and update the collection's own
# name card (TZIP-16 metadata), and that's all.
# ============================================================

import smartpy as sp
from smartpy.templates import fa2_lib as fa2

main = fa2.main


@sp.module
def m():
    import main

    class Appendix(
        main.Admin,
        main.Fungible,
        main.ChangeMetadata,
        main.OffchainviewTokenMetadata,
        main.OnchainviewBalanceOf,
    ):
        """Three pages anybody can claim. Hold all three and the fourth shows up."""

        def __init__(self, administrator, metadata, pages, closes):
            main.OnchainviewBalanceOf.__init__(self)
            main.OffchainviewTokenMetadata.__init__(self)
            main.ChangeMetadata.__init__(self)
            main.Fungible.__init__(self, metadata, {}, pages)
            main.Admin.__init__(self, administrator)
            # claims for a, b and c stop here. finish() doesn't.
            self.data.closes = sp.cast(closes, sp.timestamp)
            # who has already had which page. a page that's been given away still counts
            self.data.had = sp.cast(
                sp.big_map(), sp.big_map[sp.pair[sp.address, sp.nat], sp.unit]
            )
            # the first person to finish the street
            self.data.first = sp.cast(None, sp.option[sp.address])

        # a private function can't call another one, so these three stand on their own
        @sp.private(with_storage="read-only")
        def ready_(self, who):
            a = self.data.ledger.get((who, sp.nat(0)), default=sp.nat(0)) > 0
            b = self.data.ledger.get((who, sp.nat(1)), default=sp.nat(0)) > 0
            c = self.data.ledger.get((who, sp.nat(2)), default=sp.nat(0)) > 0
            return a and b and c

        @sp.private(with_storage="read-write")
        def give_(self, params):
            key = (params.who, params.page)
            assert not (key in self.data.had), "ONE_EACH"
            self.data.had[key] = ()
            self.data.ledger[key] = self.data.ledger.get(key, default=sp.nat(0)) + 1
            self.data.supply[params.page] += 1

        @sp.entrypoint
        def claim(self, page):
            """Take page 0, 1 or 2. The third one brings the fourth with it."""
            sp.cast(page, sp.nat)
            assert sp.amount == sp.mutez(0), "IT_IS_FREE"
            assert page < 3, "NOT_THAT_ONE"
            assert sp.now < self.data.closes, "CLOSED"
            who = sp.sender
            self.give_(sp.record(who=who, page=page))
            if self.ready_(who) and not ((who, sp.nat(3)) in self.data.had):
                self.give_(sp.record(who=who, page=sp.nat(3)))
                if self.data.first.is_none():
                    self.data.first = sp.Some(who)

        @sp.entrypoint
        def finish(self, who):
            """For somebody who holds all three and didn't claim the third."""
            sp.cast(who, sp.address)
            assert sp.amount == sp.mutez(0), "IT_IS_FREE"
            assert self.ready_(who), "NOT_ALL_THREE"
            self.give_(sp.record(who=who, page=sp.nat(3)))
            if self.data.first.is_none():
                self.data.first = sp.Some(who)

        @sp.onchain_view()
        def is_ready(self, who):
            """Does this wallet hold a, b and c right now?"""
            sp.cast(who, sp.address)
            return self.ready_(who)


def b(s):
    return sp.bytes("0x" + s.encode("utf-8").hex())


# the signing desk pins the pictures and the json, then puts the four addresses in here
PAGES = ["ipfs://PAGE_A", "ipfs://PAGE_B", "ipfs://PAGE_C", "ipfs://PAGE_D"]
CARD = "ipfs://COLLECTION"
CLOSES = 1801468800  # 2027-02-01 00:00 pacific


def new(admin, closes=CLOSES):
    return m.Appendix(
        administrator=admin,
        metadata=sp.big_map({"": b(CARD)}),
        pages=[{"": b(u), "decimals": b("0")} for u in PAGES],
        closes=sp.timestamp(closes),
    )


@sp.add_test()
def test_appendix():
    sc = sp.test_scenario("appendix", m)
    sc.h1("three pages, and the fourth shows up")
    admin, ann, bo, cy = (sp.test_account(n) for n in ("admin", "ann", "bo", "cy"))
    c = new(admin.address)
    sc += c
    t = sp.timestamp(1798700000)
    bal = lambda who, page: c.data.ledger.get((who.address, sp.nat(page)), 0)

    sc.h2("ann claims three and gets four")
    c.claim(0, _sender=ann, _now=t)
    c.claim(0, _sender=ann, _now=t, _valid=False, _exception="ONE_EACH")
    c.finish(ann.address, _sender=ann, _now=t, _valid=False, _exception="NOT_ALL_THREE")
    c.claim(2, _sender=ann, _now=t)
    sc.verify(bal(ann, 3) == 0)
    sc.verify(c.data.first == sp.none)
    c.claim(1, _sender=ann, _now=t)
    sc.verify(bal(ann, 3) == 1)
    sc.verify(c.data.supply[3] == 1)
    sc.verify(c.data.first == sp.some(ann.address))
    c.finish(ann.address, _sender=ann, _now=t, _valid=False, _exception="ONE_EACH")

    sc.h2("nobody can just take the last one, and that's us too")
    for who in (admin, bo):
        c.claim(3, _sender=who, _now=t, _valid=False, _exception="NOT_THAT_ONE")
        c.claim(4, _sender=who, _now=t, _valid=False, _exception="NOT_THAT_ONE")
        c.finish(who.address, _sender=who, _now=t, _valid=False, _exception="NOT_ALL_THREE")

    sc.h2("it's free, so it won't take money")
    c.claim(0, _sender=bo, _now=t, _amount=sp.tez(1), _valid=False, _exception="IT_IS_FREE")

    sc.h2("bo gets his third from ann, and cy lets him in")
    c.claim(0, _sender=bo, _now=t)
    c.claim(1, _sender=bo, _now=t)
    c.transfer([sp.record(from_=ann.address, txs=[sp.record(to_=bo.address, token_id=2, amount=1)])], _sender=ann, _now=t)
    sc.verify(bal(bo, 3) == 0)
    sc.verify(c.is_ready(bo.address))
    sc.verify(~c.is_ready(ann.address))
    c.finish(bo.address, _sender=cy, _now=t)
    sc.verify(bal(bo, 3) == 1)
    sc.verify(c.data.first == sp.some(ann.address))

    sc.h2("ann gave a page away, so she can't take another")
    c.claim(2, _sender=ann, _now=t, _valid=False, _exception="ONE_EACH")
    sc.verify(bal(ann, 3) == 1)

    sc.h2("bo already had the last page before he claims his own c")
    c.claim(2, _sender=bo, _now=t)
    sc.verify(bal(bo, 2) == 2)
    sc.verify(bal(bo, 3) == 1)

    sc.h2("after the end of january")
    late = sp.timestamp(CLOSES)
    c.claim(0, _sender=cy, _now=sp.timestamp(CLOSES - 1))
    c.claim(1, _sender=cy, _now=late, _valid=False, _exception="CLOSED")
    c.transfer([sp.record(from_=bo.address, txs=[sp.record(to_=cy.address, token_id=1, amount=1), sp.record(to_=cy.address, token_id=2, amount=1)])], _sender=bo, _now=late)
    c.finish(cy.address, _sender=cy, _now=late)
    sc.verify(bal(cy, 3) == 1)
    sc.verify(c.data.supply[3] == 3)

    sc.h2("the last page can be passed on like any other")
    c.transfer([sp.record(from_=cy.address, txs=[sp.record(to_=ann.address, token_id=3, amount=1)])], _sender=cy, _now=late)
    sc.verify(bal(ann, 3) == 2)
    c.transfer([sp.record(from_=ann.address, txs=[sp.record(to_=bo.address, token_id=3, amount=1)])], _sender=bo, _now=late, _valid=False, _exception="FA2_NOT_OPERATOR")
