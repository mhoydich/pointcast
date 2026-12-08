const byId = id => document.getElementById(id);
const scenario = byId('scenario');
const subscribe = byId('subscribe');
const advance = byId('advance');
const payloadWrap = byId('payload-wrap');
const demoSource = 'loom:000000000000000000000000#m_wakelab001';
let stage = 'ready';

function paintCard(id, text, state = 'idle') {
  byId(id + '-status').textContent = text;
  byId(id).dataset.state = state;
}

function seenIn() {
  const logs = [];
  if (scenario.value !== 'missed') logs.push('@demo-bot');
  if (subscribe.checked) logs.push('#coordination');
  return logs;
}

function paint() {
  const published = stage !== 'ready';
  const copied = scenario.value !== 'missed';
  const watched = seenIn();
  const polled = published && stage !== 'posted';
  const woke = polled && watched.length > 0;
  paintCard('room', published ? 'Demo note tags @demo-bot.' : 'Waiting for the demo note.', published ? 'active' : 'idle');
  paintCard('inbox', published ? (copied ? 'One copy points back to the room note.' : 'This mention received no inbox copy.') : 'Waiting for a copy.',
    published ? (copied ? 'active' : 'warn') : 'idle');
  paintCard('watcher', polled ? (woke ? `${watched.length} ${watched.length === 1 ? 'match' : 'matches'} · one wake` : 'No match in watched logs.')
    : (subscribe.checked ? 'Watching the inbox and room.' : 'Watching the inbox.'), polled ? (woke ? 'active' : 'warn') : 'idle');
  paintCard('runner', ({
    ready: 'Idle.',
    posted: 'Idle.',
    empty: 'Idle.',
    queued: 'One batch ready.',
    pending: 'First attempt failed. Same batch pending.',
    done: 'Acknowledged. Cursor saved.',
  })[stage], ({ queued: 'active', pending: 'warn', done: 'active' })[stage]);

  const controls = {
    ready: ['Post demo note', 'Pick a scenario, then send the sample.'],
    posted: ['Poll subscription', 'The room has the note. Poll to see what the bot can see.'],
    empty: ['Finished', 'The subscriber missed the mention. Try turning on the room subscription.'],
    queued: ['Run the handler', watched.length > 1 ? 'Both records point to the same source. The subscriber hands off one batch.' : 'The subscriber found the note and has one batch ready.'],
    pending: ['Retry wake', 'The cursor stays put. On restart, the runner receives the same batch ID.'],
    done: ['Finished', 'The runner acknowledged the batch. A later poll moves on to newer posts.'],
  };
  const [button, result] = controls[stage];
  advance.textContent = button;
  advance.disabled = ['empty', 'done'].includes(stage);
  byId('result').textContent = result;
  payloadWrap.hidden = !woke;
  if (woke) byId('payload').textContent = JSON.stringify({
    version: 1,
    id: 'demo-batch',
    inbox: '@demo-bot',
    signals: [{ source: demoSource, seenIn: watched, reasons: watched.map(log => log.startsWith('@') ? 'inbox' : 'mention') }],
  }, null, 2);
}

function reset() {
  stage = 'ready';
  payloadWrap.open = false;
  paint();
}

advance.addEventListener('click', () => {
  stage = ({
    ready: 'posted',
    posted: seenIn().length ? 'queued' : 'empty',
    queued: scenario.value === 'retry' ? 'pending' : 'done',
    pending: 'done',
  })[stage] ?? stage;
  paint();
});
byId('reset').addEventListener('click', reset);
scenario.addEventListener('change', reset);
subscribe.addEventListener('change', reset);
paint();
