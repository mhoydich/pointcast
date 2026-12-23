/**
 * carry: 100 El Segundo to each person on a list, in one go, from the owner's own wallet.
 *
 * Nothing in this file can move a token. It reads a public list, checks it, and shapes one
 * FA2 `transfer` call. The owner's wallet shows that call and the owner says yes or no there.
 * No keys, no operators, no approvals, no tez.
 *
 * The page is src/pages/carry.astro, its buttons are src/scripts/carry.ts, and the wallet is
 * src/lib/carry-wallet.ts. The tests are tests/carry.test.mjs and use fakes throughout.
 */
import { ValidationResult, validateAddress } from '@taquito/utils';
import { TEZOS_MAINNET } from './art-commerce.mjs';

// What goes out, and how much. The page and its words follow these.
export const TOKEN_CONTRACT = 'KT1N1U6esJHuhLpUKiebpyW9MJUCoqJyREtb';
export const TOKEN_ID = 0; // the same contract holds artworks under other ids; only 0 is El Segundo
export const TOKEN_DECIMALS = 5;
export const TOKEN_NAME = 'el segundo';
export const TOKENS_EACH = 100;
export const MAX_PEOPLE = 100; // in one operation

// Where the list comes from. The author's name is typed by whoever posts, so it proves nothing.
export const LIST_ROOM = '#mint-queue';
export const LIST_FEED = `/api/loom?to=${encodeURIComponent(LIST_ROOM)}`;
export const LIST_AUTHOR = "X desk (Mike's agent)";
export const LIST_HEADER = 'EL SEGUNDO LIST';

const TEZOS_DOMAINS = 'https://api.tezos.domains/graphql';
const NAMES_AT_ONCE = 50; // the most Tezos Domains answers in one go; left out, it quietly answers 10
const TRANSFERS_AT_ONCE = 1000;
const MAX_PAGES = 100;
const CATCH_UP_TRIES = 6; // about eight seconds; TzKT is usually a second or two behind a new block

type Fetcher = typeof fetch;
export const pause = (ms: number) => new Promise<void>((done) => { setTimeout(done, ms); });

/** Something stopped this before the wallet was asked, so nothing can have been sent. */
export class CarryStop extends Error {
  name = 'CarryStop';
}

// ── amounts ──────────────────────────────────────────────────────────────────

export function toUnits(tokens: number): bigint {
  if (!Number.isSafeInteger(tokens) || tokens < 0) throw new RangeError('Whole tokens only.');
  return BigInt(tokens) * 10n ** BigInt(TOKEN_DECIMALS);
}

/** "15,900,000", or "12.5" when there's a part of one. */
export function fromUnits(units: bigint): string {
  const one = 10n ** BigInt(TOKEN_DECIMALS);
  const part = (units % one).toString().padStart(TOKEN_DECIMALS, '0').replace(/0+$/, '');
  return (units / one).toLocaleString('en-US') + (part ? `.${part}` : '');
}

export const UNITS_EACH = toUnits(TOKENS_EACH);

/** Rounded up, so the page never promises less than the wallet will ask for. */
export function feeWords(mutez: number): string {
  const cents = Math.ceil(mutez / 10_000);
  return cents <= 1 ? 'less than 0.01 tez' : `about ${(cents / 100).toFixed(2)} tez`;
}

// ── addresses ────────────────────────────────────────────────────────────────

const ADDRESS = /^(?:tz[1-4]|KT1)[1-9A-HJ-NP-Za-km-z]{33}$/;
const TEZ_NAME = /^(?:[a-z0-9](?:[a-z0-9-]{0,98}[a-z0-9])?\.)+tez$/;
const ADDRESS_ISH = /^(?:tz[1-4]|KT1|sr1|0x)\w|\.tez$/i;

/** The shape first (validateAddress alone lets through sr1 rollups and KT1…%entrypoint), then the checksum. */
export function isAddress(value: string): boolean {
  return ADDRESS.test(value) && validateAddress(value) === ValidationResult.VALID;
}

function whyNot(written: string): string {
  if (!written) return 'there’s no address on this line';
  if (/^(?:tz[1-4]|KT1)/.test(written)) return 'there’s a mistake in this address';
  if (/^0x/i.test(written)) return 'this is an ethereum address, not a tezos one';
  if (/\.tez$/i.test(written)) return 'we can’t look up a name like this';
  return 'this isn’t a tezos address';
}

// ── the list ─────────────────────────────────────────────────────────────────

export interface ListLine {
  /** Whatever name the post gave. May be empty, may be a lie. */
  name: string;
  /** The address part, as typed. */
  written: string;
  /** The Loom message it came from. */
  post: string;
}

export interface Person extends ListLine {
  /** The checked address, or '' when there isn't one we can use. */
  address: string;
  /** The .tez name the address was looked up from, or ''. */
  tezName: string;
  /** Why this line can't be used, in plain words, or ''. */
  problem: string;
}

/** Drops control characters and the invisible ones that can make text read backwards. */
const clean = (value: unknown, max: number) => Array.from(String(value ?? '')
  .replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff]/g, ' ')
  .replace(/\s+/g, ' ').trim()).slice(0, max).join('');

const isHeader = (line: string) => line.replace(/\s*:$/, '') === LIST_HEADER;

/**
 * Pull the lines out of every list post, oldest post first. A post holds 2,000 characters, about
 * fifty addresses, so a longer list arrives as several posts that each start with the header.
 *
 * A line is `address` or `name | address`. Lines we can't use are kept, so the page can show them
 * instead of losing somebody quietly. After a blank line, plain words are skipped: that's where a
 * signature goes.
 */
export function readList(messages: unknown): ListLine[] {
  const posts = (Array.isArray(messages) ? messages : [])
    // `via` marks a shortened copy that the Loom made of a post in another room.
    .filter((m) => m?.from?.name === LIST_AUTHOR && !m.hidden && !m.via && typeof m.body === 'string')
    .sort((a, b) => (Number(a.seq) || 0) - (Number(b.seq) || 0));

  const found: ListLine[] = [];
  for (const post of posts) {
    const lines: string[] = post.body.split(/\r?\n/).map((line: string) => clean(line, 200));
    const start = lines.findIndex(isHeader);
    if (start < 0) continue;
    let begun = false;
    let gap = false;
    for (const line of lines.slice(start + 1)) {
      if (!line) { gap = begun; continue; }
      if (isHeader(line)) continue;
      const bar = line.lastIndexOf('|');
      const written = line.slice(bar + 1).trim();
      if (gap && bar < 0 && !ADDRESS_ISH.test(written)) continue;
      begun = true;
      found.push({ name: clean(line.slice(0, Math.max(bar, 0)), 40), written, post: String(post.id ?? '') });
    }
  }
  return found;
}

/** Check every line, and turn .tez names into the addresses they point at today. */
export async function checkList(
  lines: ListLine[],
  lookUp: (names: string[]) => Promise<Map<string, string>> = lookUpNames,
): Promise<Person[]> {
  const asName = (line: ListLine) => {
    const name = line.written.toLowerCase();
    return TEZ_NAME.test(name) ? name : '';
  };
  const names = [...new Set(lines.map(asName).filter(Boolean))];
  let found: Map<string, string> | null = new Map();
  if (names.length) found = await lookUp(names).catch(() => null);

  return lines.map((line) => {
    const tezName = asName(line);
    const person = { ...line, tezName, address: '', problem: '' };
    if (!tezName) {
      return isAddress(line.written) ? { ...person, address: line.written } : { ...person, problem: whyNot(line.written) };
    }
    if (!found) return { ...person, problem: 'we couldn’t look this name up just now' };
    const address = found.get(tezName) ?? '';
    return isAddress(address) ? { ...person, address } : { ...person, problem: 'this name doesn’t point at an address' };
  });
}

/** Who can still be sent to, and who was taken off and why. The first mention of an address wins. */
export function sortOut(people: Person[], { owner = '', paid = new Set<string>() } = {}) {
  const ready: Person[] = [];
  const already: Person[] = [];
  const twice: Person[] = [];
  const cannot: Person[] = [];
  const seen = new Set<string>();
  for (const person of people) {
    if (person.problem) cannot.push(person);
    else if (person.address === TOKEN_CONTRACT) cannot.push({ ...person, problem: 'this is the token’s own contract. anything sent here is stuck' });
    else if (person.address === owner) cannot.push({ ...person, problem: 'this is the wallet you’re sending from' });
    else if (seen.has(person.address)) twice.push(person);
    else {
      seen.add(person.address);
      (paid.has(person.address) ? already : ready).push(person);
    }
  }
  return { ready, already, twice, cannot };
}

// ── reading the public record ────────────────────────────────────────────────

async function readJson(fetcher: Fetcher, url: string, init: RequestInit = {}) {
  const response = await fetcher(url, { cache: 'no-store', signal: AbortSignal.timeout(15_000), ...init });
  if (!response.ok) throw new Error(`${url.split('?')[0]} answered ${response.status}`);
  return { body: await response.json(), headers: response.headers };
}

export async function fetchList(fetcher: Fetcher = fetch): Promise<ListLine[]> {
  const { body } = await readJson(fetcher, LIST_FEED);
  if (!Array.isArray(body?.messages)) throw new Error('The board sent something we can’t read.');
  return readList(body.messages);
}

export async function lookUpNames(names: string[], fetcher: Fetcher = fetch): Promise<Map<string, string>> {
  const query = `query Carry($names: [String!]) { domains(first: ${NAMES_AT_ONCE}, where: { name: { in: $names }, validity: VALID }) { items { name address } } }`;
  const found = new Map<string, string>();
  for (let i = 0; i < names.length; i += NAMES_AT_ONCE) {
    const { body } = await readJson(fetcher, TEZOS_DOMAINS, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query, variables: { names: names.slice(i, i + NAMES_AT_ONCE) } }),
    });
    const items = body?.data?.domains?.items;
    if (body?.errors || !Array.isArray(items)) throw new Error('Tezos Domains could not be read.');
    for (const item of items) if (typeof item?.address === 'string') found.set(String(item.name), item.address);
  }
  return found;
}

export interface WalletFacts {
  balance: bigint;
  /** Everybody this wallet has ever sent any of this token to. */
  paid: Set<string>;
}

/** Does this wallet have an operation waiting to get into a block? If the node won't say, carry on: it's an extra look. */
async function hasOneWaiting(owner: string, fetcher: Fetcher): Promise<boolean> {
  const url = `${TEZOS_MAINNET.rpc}/chains/main/mempool/pending_operations?validation_pass=3`; // 3 is transfers and calls
  const { body } = await readJson(fetcher, url).catch(() => ({ body: null }));
  return ['validated', 'unprocessed', 'branch_delayed'].flatMap((group) => body?.[group] ?? [])
    .some((operation) => operation?.contents?.some((part: any) => part?.source === owner));
}

/**
 * What this wallet holds, and who it has already sent some to. Throws when TzKT can't be read or
 * has fallen behind the chain, because then nobody can say who already got theirs.
 *
 * The order matters. A phone can reload this page while the owner is off in the wallet, so the page
 * can't be trusted to remember what it sent. An operation leaves the node's waiting room as it goes
 * into a block. So: the waiting room, then the newest block, then TzKT once it has that block (its
 * Tzkt-Level header). Whatever went out before this began shows up in one of them.
 */
export async function readWallet(owner: string, fetcher: Fetcher = fetch, wait = pause): Promise<WalletFacts> {
  if (!isAddress(owner)) throw new Error('That is not a wallet address.');
  if (await hasOneWaiting(owner, fetcher)) throw new CarryStop('your wallet has something on its way already. give it a minute, then check again.');
  const head = Number((await readJson(fetcher, `${TEZOS_MAINNET.rpc}/chains/main/blocks/head/header`)).body?.level);
  if (!Number.isSafeInteger(head) || head <= 0) throw new Error('The node did not say which block is newest.');

  const token = `token.contract=${TOKEN_CONTRACT}&token.tokenId=${TOKEN_ID}`;
  const ask = async (path: string): Promise<any[]> => {
    for (let tries = 1; ; tries += 1) {
      const { body, headers } = await readJson(fetcher, `${TEZOS_MAINNET.indexer}/v1/tokens/${path}`);
      if (Number(headers.get('tzkt-level')) >= head) {
        if (!Array.isArray(body)) throw new Error('TzKT sent something we can’t read.');
        return body;
      }
      if (tries === CATCH_UP_TRIES) throw new Error('TzKT is behind the chain.');
      await wait(1500);
    }
  };

  const [held = '0'] = await ask(`balances?account=${owner}&${token}&select=balance&limit=1`);
  const paid = new Set<string>();
  let after = '';
  for (let page = 0; ; page += 1) {
    if (page === MAX_PAGES) throw new Error('There are too many past transfers to check.');
    const rows = await ask(`transfers?from=${owner}&${token}&sort.asc=id&select=id,to,amount&limit=${TRANSFERS_AT_ONCE}${after}`);
    for (const row of rows) if (BigInt(row.amount) > 0n && row.to) paid.add(row.to.address);
    if (rows.length < TRANSFERS_AT_ONCE) break;
    after = `&offset.cr=${rows[rows.length - 1].id}`;
  }
  return { balance: BigInt(held), paid };
}

// ── the one operation ────────────────────────────────────────────────────────

export interface Batch extends WalletFacts {
  owner: string;
  recipients: string[];
}

/** Why this batch can't go, in plain words. '' means it can. */
export function whyNotSend({ owner, recipients, balance, paid }: Batch): string {
  const people = recipients.length;
  const need = UNITS_EACH * BigInt(people);
  if (!isAddress(owner)) return 'connect your wallet first.';
  if (!people) return 'there’s nobody to send to.';
  if (people > MAX_PEOPLE) return `that’s ${people} people. one send carries ${MAX_PEOPLE} at most.`;
  if (recipients.some((to) => !isAddress(to) || to === owner || to === TOKEN_CONTRACT)) return 'one of these addresses can’t be used.';
  if (new Set(recipients).size !== people) return 'somebody is on here twice.';
  if (recipients.some((to) => paid.has(to))) return 'somebody here already got theirs from this wallet.';
  if (balance < need) return `this wallet holds ${fromUnits(balance)} ${TOKEN_NAME}, and this needs ${fromUnits(need)}.`;
  return '';
}

/**
 * The whole request. This is the contract's own type, read from the chain:
 * list (pair (address from_) (list txs (pair (address to_) (pair (nat token_id) (nat amount)))))
 */
export function transferParams(owner: string, recipients: string[]) {
  return [{
    from_: owner,
    txs: recipients.map((to) => ({ to_: to, token_id: TOKEN_ID, amount: UNITS_EACH.toString() })),
  }];
}
export type TransferParams = ReturnType<typeof transferParams>;

export interface SentOperation {
  opHash: string;
  confirmation(count: number): Promise<unknown>;
  status(): Promise<string>;
}

/** What the page needs from a wallet. The real one is src/lib/carry-wallet.ts. */
export interface CarryWallet {
  connect(): Promise<unknown>;
  /** The account the wallet would sign with, read from the wallet library every time. */
  account(): Promise<{ address: string; network?: string } | null>;
  /** Let go of the connected account, so another can be picked. */
  forget(): Promise<void>;
  contract(address: string): Promise<{
    methodsObject: Record<string, (params: TransferParams) => { send(options: { amount: number; mutez: boolean }): Promise<SentOperation> }>;
  }>;
  /** What the node says this would cost in mutez. A question, not a send. */
  fee(params: TransferParams): Promise<number>;
}

/**
 * Hand the wallet one operation: one `transfer`, everybody in it, no tez. Every rule is checked
 * again here, so a mistake on the page can't turn into a wrong request.
 */
export async function sendBatch(batch: Batch, wallet: Pick<CarryWallet, 'account' | 'contract'>): Promise<SentOperation> {
  const reason = whyNotSend(batch);
  if (reason) throw new CarryStop(reason);
  const contract = await wallet.contract(TOKEN_CONTRACT).catch(() => null);
  const transfer = contract?.methodsObject?.transfer;
  if (typeof transfer !== 'function') throw new CarryStop('we couldn’t read the token’s contract just now.');
  const account = await wallet.account().catch(() => null);
  if (account?.address !== batch.owner) throw new CarryStop('your wallet changed. connect it again.');
  if (account.network && account.network !== 'mainnet') throw new CarryStop('your wallet is on a test network.');
  // This contract doesn't turn tez away, so say zero out loud.
  return transfer(transferParams(batch.owner, batch.recipients)).send({ amount: 0, mutez: true });
}

/** Wait for one confirmation, then ask how it went: an operation can be in a block and still have failed. */
export async function waitForOne(operation: SentOperation): Promise<'landed' | 'refused' | 'unsure'> {
  try {
    await operation.confirmation(1);
    const status = await operation.status();
    if (status === 'applied') return 'landed';
    return ['failed', 'backtracked', 'skipped'].includes(status) ? 'refused' : 'unsure';
  } catch {
    return 'unsure';
  }
}

// ── what a wallet or a node says back ────────────────────────────────────────

const AGAIN = 'connect it again.';
const NOTHING_SENT: Record<string, string> = {
  ABORTED_ERROR: '',
  NOT_GRANTED_ERROR: `your wallet hasn’t agreed to be asked. ${AGAIN}`,
  NO_ADDRESS_ERROR: `your wallet doesn’t have this account. ${AGAIN}`,
  NO_PRIVATE_KEY_FOUND_ERROR: `your wallet doesn’t have this account. ${AGAIN}`,
  NETWORK_NOT_SUPPORTED: 'your wallet is on another network.',
  PARAMETERS_INVALID_ERROR: 'your wallet couldn’t read the request.',
  TOO_MANY_OPERATIONS: 'your wallet says that’s too many at once. untick some people.',
  TRANSACTION_INVALID_ERROR: 'your wallet tried it out first, and the chain would have said no.',
  BeaconWalletNotInitialized: `your wallet isn’t connected any more. ${AGAIN}`,
  MissingRequiredScopes: `your wallet hasn’t agreed to be asked. ${AGAIN}`,
};

/**
 * Did it go? "no" only when that's certain. The wallet library throws the wallet's raw answer,
 * `{ errorType: 'ABORTED_ERROR' }`, which has no message, so look at errorType before anything else.
 */
export function readWalletError(error: any): { sent: 'no' | 'unsure'; words: string } {
  if (error instanceof CarryStop) return { sent: 'no', words: `nothing was sent. ${error.message}` };
  const kind = String(error?.errorType || /\[([A-Z_]+)\]/.exec(String(error?.message ?? ''))?.[1] || error?.name || '');
  if (Object.hasOwn(NOTHING_SENT, kind)) return { sent: 'no', words: `nothing was sent. ${NOTHING_SENT[kind]}`.trim() };
  return { sent: 'unsure', words: 'we lost your wallet’s answer, so we can’t tell if it went. look at your wallet on tzkt, give it a minute, then check again.' };
}

/** The node tried it and said no: that's worth knowing before the wallet opens. '' for anything else. */
export function chainSaysNo(error: any): string {
  if (error?.name !== 'TezosOperationError') return '';
  const code = clean(error.message, 90);
  if (/INSUFFICIENT_BALANCE/.test(code)) return `this wallet doesn’t hold enough ${TOKEN_NAME}.`;
  if (/PAUSED/.test(code)) return 'the token is paused right now.';
  if (/cannot_pay_storage_fee|balance_too_low|empty_implicit/.test(code)) return 'there isn’t enough tez in this wallet for the network fee.';
  return `the chain would say no to this: ${code}`;
}
