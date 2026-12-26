import assert from 'node:assert/strict';
import test from 'node:test';
import * as desks from '../functions/_lib/desks.mjs';

const read = (name, line, more = {}) => desks.readDesk({ name, line, thing: 0, ...more });
const why = (name, line, more) => read(name, line, more).why;

test('floor, row, seat and neighbours', () => {
  assert.deepEqual([desks.floorOf(8675309), desks.rowOf(8675309), desks.seatOf(8675309)], [8, 675, 309]);
  assert.equal(desks.floorOf(desks.TOTAL), 1000);
  assert.equal(desks.commas(8675309), '8,675,309');
  assert.deepEqual(desks.beside(8675309), { left: 8675308, right: 8675310 });
  assert.deepEqual(desks.beside(2000), { left: null, right: 2001 });
  assert.deepEqual(desks.beside(2999), { left: 2998, right: null });
  assert.deepEqual(desks.beside(desks.TOTAL), { left: null, right: null });
  for (const bad of [-1, 1.5, desks.TOTAL + 1, '1e3', '', 'abc', null, '12 ']) assert.equal(desks.parseNumber(bad), null, String(bad));
  assert.equal(desks.parseNumber('007'), 7);
});

test('names are tidied', () => {
  assert.equal(read('  Ｓａｍ\u200b\u0007   Spade \n', '').name, 'Sam Spade');
  assert.equal(read('a'.repeat(24), 'be '.repeat(20)).ok, true);
  assert.equal(why('a'.repeat(25)), 'name');
  for (const bad of ['', '   ', '!!!', '🙂', '\u3164\u200d', 5, undefined]) assert.equal(why(bad), 'name', JSON.stringify(bad));
  for (const good of ['小明', 'Zoë', '7', 'محمد']) assert.equal(read(good).ok, true, good);
  assert.equal(why('Sam', 'ce '.repeat(21)), 'line');
  assert.equal(why('Sam', 7), 'line');
  for (const thing of [-1, 24, 1.5, '3', undefined]) assert.equal(why('Sam', '', { thing }), 'thing', String(thing));
});

test('plain talk and the false alarms pass', () => {
  for (const text of ['badminton', 'Scunthorpe', 'Dick Van Dyke', 'Essex', '11/22/63', '3.14', 'wait... what', 'I hate Mondays, damn it', 'desk 8,675,309', 'costs $5', 'meet @ five', 'Awwwww', 'snigger', 'Unofficial Dan', 'raccoon', '100x100']) {
    assert.equal(read(text, '').ok, true, `name ${text}`);
    assert.equal(read('Sam', text).ok, true, `line ${text}`);
  }
  for (const line of ['supporting cast', 'the official story', 'i am the admin here', 'a chink of light']) assert.equal(read('Sam', line).ok, true, line);
});

test('links, handles, wallets, tickers, phones and scams are refused', () => {
  const lines = ['http://x', 'www.thing', 'see example.com', 'go to .io now', 't.me/abc', '@sam', 'me@home', 'a'.repeat(33), `0x${'a1'.repeat(20)}`,
    `tz1${'W'.repeat(33)}`, `KT1${'b'.repeat(33)}`, '$NOUN', 'call 310 555 0199', '+1 (310) 555-0199', '３１０５５５０１９９', 'my seed phrase', 'Private Key', 'connect your wallet',
    'airdrop', 'GIVEAWAY', 'dm me', 'WhatsApp', 'telegram', '100x soon', 'guaranteed'];
  for (const line of lines) assert.equal(why('Sam', line), 'words', line);
  assert.equal(why('sam.eth'), 'words');
});

test('names that pretend to be us, names only', () => {
  for (const name of ['Office Noun', 'officenoun', '0ffice N0un', 'OfficeNounHelp', 'ADMIN', 'adm1n', 'Adm!n', 'a d m i n', 'admin2', 'Sam (admin)', 'Moderator', 'Tech Support', 'offic1al', 'Front  Desk', 'FrontDesk', 'аdmin']) {
    assert.equal(why(name), 'words', name);
  }
});

test('barred words are refused, spelt out or in leet, and are not readable in the file', () => {
  const list = desks.BARRED.map((w) => Buffer.from(w, 'base64').toString());
  for (const word of list) {
    assert.equal(why('Sam', `you ${word}s`), 'words');
    assert.equal(why('Sam', [...word].join(' ')), 'words');
  }
  assert.equal(why(list[0].replace('i', '1')), 'words');
});
