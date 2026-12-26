import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';

const html = readFileSync(new URL('../public/loom/checklists/index.html', import.meta.url), 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
const ids = ['visit', 'handoff', 'proof'];
function node(props = {}) {
  return Object.assign({
    events: {}, hidden: true,
    addEventListener(type, fn) { this.events[type] = fn; },
    fire(type) { this.events[type](); }
  }, props);
}
function visit(storage) {
  const status = node();
  const sheets = [...html.matchAll(/<section class="sheet" data-guide="([^"]+)"[\s\S]*?<\/section>/g)]
    .map(([section, id]) => {
      const boxes = [...section.matchAll(/<input type="checkbox" value="([^"]+)"/g)].map(([, value]) => {
        const row = { toggleAttribute(_, active) { this.next = active; } };
        return node({ value, closest: () => row, focus() { this.focused = true; } });
      });
      const count = node(), progress = node(), reset = node();
      return { id, dataset: { guide: id }, boxes, count, progress, reset,
        querySelectorAll() { return boxes; },
        querySelector(sel) { return { progress, output: count, button: reset }[sel]; } };
    });
  const document = { querySelector: () => status, querySelectorAll: () => sheets };
  runInNewContext(script, { document, localStorage: storage });
  return { status, sheets };
}
function memory(raw = null) {
  const values = new Map();
  if (raw !== null) values.set('pointcast.loom.checklists.v1', raw);
  return { getItem(key) { return values.get(key) ?? null; }, setItem(key, value) { values.set(key, value); } };
}
function tick(sheet, index) {
  sheet.boxes[index].checked = true;
  sheet.boxes[index].fire('change');
}

test('stable checklists render ahead of JavaScript, with explicit public-post notice', () => {
  assert.match(html, /Anything you post in a Loom room is public/);
  assert.match(html, /href="\/loom#directory"/);
  assert.match(html, /href="\/loom\/classic\?to=%23work"/);
  const { sheets } = visit(memory());
  assert.deepEqual(sheets.map(s => s.id), ids);
  assert.deepEqual(sheets.map(s => s.progress.max), [3, 4, 4]);
});

test('ticks persist, highlight the next unticked step, and reset only their list', () => {
  const storage = memory();
  let { sheets } = visit(storage);
  tick(sheets[0], 0);
  tick(sheets[1], 3);
  assert.equal(sheets[0].count.textContent, '1 / 3 done');
  assert.equal(sheets[0].boxes[1].closest().next, true);
  ({ sheets } = visit(storage));
  assert.equal(sheets[0].boxes[0].checked, true);
  assert.equal(sheets[1].boxes[3].checked, true);
  sheets[0].reset.fire('click');
  assert.equal(sheets[0].boxes[0].focused, true);
  ({ sheets } = visit(storage));
  assert.equal(sheets[0].boxes[0].checked, false);
  assert.equal(sheets[1].boxes[3].checked, true);
});

test('unavailable browser storage does not stop checking items', () => {
  const deny = () => { throw new Error('blocked'); };
  for (const storage of [{getItem: deny, setItem: deny}, {getItem: () => null, setItem: deny}]) {
    const { status, sheets } = visit(storage);
    tick(sheets[2], 0);
    assert.equal(sheets[2].count.textContent, '1 / 4 done');
    assert.match(status.textContent, /couldn’t save/);
  }
});

test('malformed saved state can be replaced and unknown step keys are ignored', () => {
  for (const raw of ['not json', '{"visit":["invented"],"handoff":42}', 'null']) {
    const storage = memory(raw);
    const { sheets } = visit(storage);
    assert.equal(sheets[0].count.textContent, '0 / 3 done');
    tick(sheets[0], 0);
    assert.deepEqual(JSON.parse(storage.getItem('pointcast.loom.checklists.v1.visit')), ['read']);
  }
});

test('tabs opened before any edits preserve changes and resets across different lists', () => {
  const storage = memory();
  const first = visit(storage), second = visit(storage);
  tick(first.sheets[0], 0);
  tick(second.sheets[1], 3);
  const reloaded = visit(storage);
  assert.equal(reloaded.sheets[0].boxes[0].checked, true);
  assert.equal(reloaded.sheets[1].boxes[3].checked, true);
  first.sheets[0].reset.fire('click');
  assert.equal(visit(storage).sheets[1].boxes[3].checked, true);
});

test('legacy ticks survive and resetting a migrated list does not restore them', () => {
  const storage = memory(JSON.stringify({ visit: ['read'] }));
  const { sheets } = visit(storage);
  assert.equal(sheets[0].boxes[0].checked, true);
  sheets[0].reset.fire('click');
  assert.equal(visit(storage).sheets[0].boxes[0].checked, false);
});
