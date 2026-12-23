/**
 * The buttons on /carry. The rules live in src/lib/carry.ts; this file draws them.
 *
 * Names and addresses on the list are typed by strangers, so they only ever go on the page as
 * text, never as HTML. `deps` lets the tests hand in a fake network and a fake wallet.
 */
import {
  CarryStop, LIST_ROOM, MAX_PEOPLE, TOKENS_EACH, TOKEN_CONTRACT, TOKEN_NAME, UNITS_EACH,
  chainSaysNo, checkList, feeWords, fetchList, fromUnits, isAddress, lookUpNames, pause, readWallet, readWalletError,
  sendBatch, sortOut, transferParams, waitForOne, whyNotSend,
  type CarryWallet, type Person, type WalletFacts,
} from '../lib/carry.ts';

interface Deps {
  fetcher?: typeof fetch;
  wallet?: () => Promise<CarryWallet>;
  wait?: (ms: number) => Promise<void>;
}

const CANT_CHECK = 'we can’t read tzkt right now, so we can’t tell who already got theirs. nothing can go out until we can.';
const some = (n: number) => (n === 1 ? '1 person' : `${n.toLocaleString('en-US')} people`);

export function mountCarry(root: HTMLElement, deps: Deps = {}) {
  const fetcher: typeof fetch = deps.fetcher ?? ((...args) => fetch(...args));
  const openWallet = deps.wallet ?? (() => import('../lib/carry-wallet').then((module) => module.carryWallet));
  const wait = deps.wait ?? pause;
  const document = root.ownerDocument;
  const $ = <T extends HTMLElement = HTMLElement>(name: string) => root.querySelector<T>(`[data-${name}]`)!;

  let people: Person[] = [];
  let listReady = false;
  let wallet: CarryWallet | null = null;
  let owner = '';
  let facts: WalletFacts | null = null;
  let busy = false;
  let checking = false;
  let fee = '';
  let feeFor = '';
  let chainNo = '';
  const off = new Set<string>(); // unticked by the owner
  const later = new Set<string>(); // waiting for the next batch
  const sent = new Set<string>(); // went out from this page

  const sorted = () => sortOut(people, { owner, paid: new Set([...(facts?.paid ?? []), ...sent]) });
  const chosen = () => sorted().ready.map((person) => person.address).filter((address) => !off.has(address) && !later.has(address));
  const says = (words: string) => { $('says').textContent = words; };

  function make<K extends keyof HTMLElementTagNameMap>(tag: K, className = '', text = ''): HTMLElementTagNameMap[K] {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  /** All 36 characters, in sixes so they can be compared by eye. It still copies as one piece. */
  function spelledOut(address: string) {
    const node = make('span', 'ad');
    for (const six of address.match(/.{1,6}/g) ?? []) node.append(make('i', '', six));
    return node;
  }

  function postLink(person: Person) {
    const link = make('a', 'post', 'the post');
    link.setAttribute('aria-label', `the post that listed ${person.name || person.written}`);
    link.href = `/loom?to=${encodeURIComponent(LIST_ROOM)}${/^m_[0-9a-z]+$/.test(person.post) ? `#${person.post}` : ''}`;
    link.target = '_blank';
    link.rel = 'noopener';
    return link;
  }

  function describe(person: Person) {
    const box = make('span', 'who');
    box.append(make('bdi', 'name', person.name || 'no name given'));
    if (person.tezName) box.append(make('span', 'note', `${person.tezName} points at`));
    box.append(person.address ? spelledOut(person.address) : make('span', 'ad', person.written || '…'));
    if (person.address.startsWith('KT1')) box.append(make('span', 'note', 'this is a contract, not somebody’s wallet'));
    if (person.problem) box.append(make('span', 'no', person.problem));
    return box;
  }

  function drawList() {
    const { ready, already, twice, cannot } = sorted();
    $('people').replaceChildren(...ready.map((person) => {
      const row = make('li');
      const label = make('label');
      const tick = make('input');
      tick.type = 'checkbox';
      tick.value = person.address;
      tick.checked = !off.has(person.address) && !later.has(person.address);
      tick.addEventListener('change', () => {
        later.delete(person.address);
        if (tick.checked) off.delete(person.address); else off.add(person.address);
        drawWallet();
      });
      label.append(tick, describe(person));
      row.append(label, postLink(person));
      return row;
    }));

    const group = (words: string, members: Person[], open = false) => {
      if (!members.length) return [];
      const details = make('details');
      details.open = open;
      const list = make('ul');
      for (const person of members) {
        const row = make('li');
        row.append(describe(person), postLink(person));
        list.append(row);
      }
      details.append(make('summary', '', `${words}: ${members.length}`), list);
      return [details];
    };
    $('taken-off').replaceChildren(
      ...group('lines we can’t use', cannot, true),
      ...group('already sent to', already),
      ...group('repeats taken off', twice),
    );

    if (!listReady) return;
    const gone = already.length ? 'everybody on the list has theirs.' : 'nobody’s on the list yet.';
    $('list-says').textContent = ready.length ? `${some(ready.length)}.` : gone;
  }

  function drawWallet() {
    const to = chosen();
    const connected = Boolean(owner);
    $('no-wallet').hidden = connected;
    $('has-wallet').hidden = !connected;
    $<HTMLButtonElement>('connect').disabled = busy;
    $<HTMLFieldSetElement>('list').disabled = busy;
    $<HTMLButtonElement>('other-wallet').disabled = busy;
    $('other-wallet').hidden = !connected;
    if (!connected) return;

    const { ready, already } = sorted();
    let reason = '';
    if (!listReady) reason = 'the list isn’t here yet.';
    else if (facts && already.length && !ready.length) reason = 'that’s everybody on the list.';
    else if (facts) reason = whyNotSend({ owner, recipients: to, ...facts });
    if (facts && !reason) priceIt(to);

    $('owner').replaceChildren(spelledOut(owner));
    $('balance').textContent = facts ? `${fromUnits(facts.balance)} ${TOKEN_NAME}` : '…';
    // No numbers until TzKT has said who already got theirs: they'd be wrong.
    $('count').textContent = facts ? some(to.length) + (later.size ? `, ${later.size} next time` : '') : '…';
    $('total').textContent = facts ? `${fromUnits(UNITS_EACH * BigInt(to.length))} ${TOKEN_NAME}` : '…';
    $('fee').textContent = !facts || reason ? '…' : fee;
    $('why-not').textContent = reason || (facts ? chainNo : '');
    $('why-not').className = to.length ? 'no' : 'quiet'; // an empty list is an ending, not a mistake

    const send = $<HTMLButtonElement>('send');
    send.hidden = !facts || !to.length;
    send.disabled = busy || Boolean(reason || chainNo);
    send.textContent = to.length === 1 ? `send ${TOKENS_EACH} to 1 person` : `send ${TOKENS_EACH} to each of ${some(to.length)}`;
    const first = $<HTMLButtonElement>('first-batch');
    first.hidden = busy || !facts || to.length <= MAX_PEOPLE;
    first.textContent = `take the first ${MAX_PEOPLE}`;
    $<HTMLButtonElement>('check-again').hidden = busy || checking || Boolean(facts && !chainNo);
  }

  const draw = () => { drawList(); drawWallet(); };

  /** Ask the node what this exact batch would cost, once the ticking has stopped. */
  async function priceIt(to: string[]) {
    const key = [owner, ...to].join();
    if (key === feeFor || !wallet) return;
    feeFor = key;
    fee = 'working it out…';
    chainNo = '';
    await wait(500);
    if (key !== feeFor) return;
    let words = 'your wallet will show it';
    let no = '';
    try { words = feeWords(await wallet.fee(transferParams(owner, to))); } catch (error) { no = chainSaysNo(error); }
    if (key !== feeFor) return;
    fee = words;
    chainNo = no;
    drawWallet();
  }

  async function loadList() {
    if (busy) return;
    listReady = false;
    people = [];
    $('list-says').textContent = 'reading the board…';
    draw();
    try {
      people = await checkList(await fetchList(fetcher), (names) => lookUpNames(names, fetcher));
      listReady = true;
    } catch {
      $('list-says').textContent = 'we can’t read the board right now. try again in a minute.';
    }
    draw();
  }

  function letGo(words: string) {
    owner = '';
    facts = null;
    feeFor = '';
    checking = false;
    says(words);
    draw();
  }

  /** Fresh facts about this wallet, or null and why not. */
  async function look(address: string): Promise<[WalletFacts | null, string]> {
    try { return [await readWallet(address, fetcher, wait), '']; } catch (error) {
      return [null, error instanceof CarryStop ? error.message : CANT_CHECK];
    }
  }

  async function check() {
    const asked = owner;
    facts = null;
    feeFor = '';
    chainNo = '';
    checking = true;
    says('checking who already got theirs…');
    draw();
    const [answer, trouble] = await look(asked);
    if (asked !== owner) return;
    checking = false;
    facts = answer;
    says(trouble);
    draw();
  }

  async function connect() {
    if (busy) return;
    busy = true;
    says('opening your wallet. connecting doesn’t send anything.');
    drawWallet();
    let words = 'we couldn’t reach a wallet. try again.';
    try {
      wallet = await openWallet();
      await wallet.connect();
      const account = await wallet.account();
      if (account && isAddress(account.address)) owner = account.address;
    } catch (error) {
      if (readWalletError(error).sent === 'no') words = 'not connected. nothing was sent.';
    }
    busy = false;
    if (owner) await check(); else letGo(words);
  }

  function showLink(words: string, path: string) {
    const link = make('a', '', words);
    link.href = `https://tzkt.io/${encodeURIComponent(path)}`;
    link.target = '_blank';
    link.rel = 'noopener';
    $('receipt').replaceChildren(link);
  }

  async function send() {
    if (busy || !facts || !wallet) return;
    const recipients = chosen();
    if (whyNotSend({ owner, recipients, ...facts })) return;
    busy = true;
    $('receipt').replaceChildren();
    says('one last look at who already got theirs…');
    drawWallet();
    try {
      const [fresh, trouble] = await look(owner);
      facts = fresh;
      if (!fresh) { says(`nothing was sent. ${trouble}`); return; }
      const late = recipients.filter((address) => fresh.paid.has(address)).length;
      if (late) { says(`nothing was sent. ${some(late)} got theirs while this page was open, so we took them off. look again, then press send.`); return; }

      says('look at your wallet. it’s asking you now. if you closed it without answering, reload this page.');
      const operation = await sendBatch({ owner, recipients, ...fresh }, wallet);
      for (const address of recipients) sent.add(address);
      showLink(operation.opHash, operation.opHash);
      says('sent. waiting for the chain to confirm it…');

      const ending = await waitForOne(operation);
      if (ending === 'landed') {
        later.clear();
        says(`done. ${some(recipients.length)} got ${TOKENS_EACH} ${TOKEN_NAME}${recipients.length === 1 ? '' : ' each'}.`);
        facts = (await look(owner))[0] ?? facts;
      } else if (ending === 'refused') {
        for (const address of recipients) sent.delete(address);
        says(`the chain said no, so no ${TOKEN_NAME} moved. the network fee is still spent.`);
      } else {
        says('it went out, but we haven’t seen it land yet. follow it on tzkt before you send anything else.');
      }
    } catch (error) {
      const { sent: went, words } = readWalletError(error);
      says(words);
      if (went === 'unsure') { facts = null; showLink('your wallet on tzkt', owner); }
      else if ((await wallet.account().catch(() => null))?.address !== owner) letGo(words);
    } finally {
      busy = false;
      draw();
    }
  }

  $('contract').replaceChildren(spelledOut(TOKEN_CONTRACT));
  $('connect').addEventListener('click', connect);
  $('send').addEventListener('click', send);
  $('check-again').addEventListener('click', () => { $('receipt').replaceChildren(); void check(); });
  $('read-again').addEventListener('click', loadList);
  $('first-batch').addEventListener('click', () => {
    for (const address of chosen().slice(MAX_PEOPLE)) later.add(address);
    draw();
  });
  $('other-wallet').addEventListener('click', async () => {
    if (busy) return;
    letGo('');
    await wallet?.forget().catch(() => undefined);
    await connect();
  });
  // Any wallet news on the site is a nudge to ask the wallet library again, never an answer in itself.
  document.defaultView?.addEventListener('pc:wallet-change', async () => {
    if (!wallet || !owner || busy) return;
    const account = await wallet.account().catch(() => null);
    if (owner && !busy && account?.address !== owner) letGo('your wallet changed. connect it again.');
  });

  return loadList();
}
