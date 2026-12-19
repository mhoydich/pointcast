import {
  CALL_MS, PARK_ID, PARK_TIME, PROGRAM_ID, PROGRAM_URL,
  courtSignal, dayAtPark, postedSessions, recSessions, townLine,
} from '../lib/rec-park.mjs';

const byId = id => document.getElementById(id);
const blocks = JSON.parse(document.querySelector('[data-blocks]').dataset.blocks);
const filters = document.querySelectorAll('[data-level]');
const clock = new Intl.DateTimeFormat('en-US', { timeZone: PARK_TIME, hour: 'numeric', minute: '2-digit' });
const dateLabel = new Intl.DateTimeFormat('en-US', { timeZone: PARK_TIME, weekday: 'short', month: 'short', day: 'numeric' });

let feed;
let posts = [];
let sessions = [];
let lastProgram;
let fromRec = false;
let checkedAt = 0;
let programAt = 0;
let level = 'All';
let expanded = false;
let listeningUntil = 0;
let audio;
let baseline;
let busy = false;
let loadingProgram = false;
let renderedSessions = '';

// The clock ticks every five seconds. Only announce changes to live regions.
function setText(id, text) {
  const node = byId(id);
  if (node.textContent !== text) node.textContent = text;
}

async function read(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 7000);
  try {
    const response = await fetch(url, {
      signal: controller.signal, credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-cache',
    });
    if (!response.ok) throw new Error('Feed unavailable');
    return await response.json();
  } finally {
    clearTimeout(timer);
  }
}

function renderLine(now) {
  if (!checkedAt) return;
  const report = courtSignal(feed, now);
  const { question, message } = townLine(posts ?? [], now);
  const available = feed && now - Date.parse(feed.serverTime) <= 120_000;
  const title = byId('reading');
  setText('reading', report?.title ?? (available ? 'No fresh rack report' : 'Rack feed unavailable'));
  title.parentElement.dataset.active = String(Boolean(report));
  if (report) {
    const who = report.support === 1 ? '1 on-site report' : report.support + ' people agree';
    const age = report.age === 0 ? 'just now' : report.age + ' min ago';
    setText('detail', who + ' · ' + age + ' · Expires at ' + clock.format(report.until) + ' PT.');
  } else {
    setText('detail', available
      ? 'The wait is unknown. Ask a player or check the next drop-in below.'
      : 'The wait is unknown. Try refreshing or call the Checkout Building.');
  }
  setText('checked', 'Checked ' + clock.format(checkedAt) + ' PT');
  const town = byId('town');
  town.hidden = Boolean(posts) && !message && !question;
  if (!town.hidden) {
    setText('town-title', message ? 'Town note · unverified' : question ? 'Question on the air' : 'Square unavailable');
    setText('town-message', message
      ? clock.format(Date.parse(message.at)) + ' PT · ' + message.text
      : question ? 'Someone asked about the rack at ' + clock.format(Date.parse(question.at)) + ' PT.' : 'Check Shortwave directly for recent replies.');
  }
  const ask = byId('ask');
  ask.textContent = !posts ? 'Open Shortwave ↗' : question || message ? 'Reply in the square ↗' : 'Ask the square ↗';
  ask.href = !posts ? '/shortwave' : question || message ? '/shortwave#reply-recpark' : '/shortwave#ask-recpark';
  if (listeningUntil && now >= listeningUntil) stopListening('Listening ended. You can start another 10 minutes.');
  if (listeningUntil) {
    const changed = (report && report.until !== baseline.until) || (message && message.id !== baseline.id);
    if (changed) {
      chime();
      stopListening(report && report.until !== baseline.until ? 'A new court report came in.' : 'A new #recpark note came in.');
    }
  }
}

async function refreshLine() {
  if (busy || document.hidden) return;
  busy = true;
  byId('refresh').disabled = true;
  byId('checked').textContent = 'Checking…';
  const [courtResult, squareResult] = await Promise.allSettled([read('/courts.json'), read('/api/shortwave')]);
  const board = courtResult.value;
  const at = Date.parse(board?.serverTime);
  const now = Date.now();
  feed = board?.ok && Array.isArray(board.courts) && board.courts.some(c => c?.id === PARK_ID && c.live)
    && at > now - 120_000 && at <= now + 60_000 ? board : null;
  const square = squareResult.value;
  posts = square?.ok && Array.isArray(square.posts) ? square.posts : null;
  checkedAt = now;
  busy = false;
  byId('refresh').disabled = false;
  byId('listen').disabled = false;
  renderLine(now);
}

function stopListening(note) {
  listeningUntil = 0;
  byId('listen').textContent = 'Listen for 10 min';
  byId('listen').setAttribute('aria-pressed', 'false');
  byId('watch-note').textContent = note;
}

// The listener runs only on the visitor's phone. Two short notes signal a
// change in the square or at the court. Do not request notification access.
function chime() {
  if (audio?.state !== 'running') return;
  for (const [delay, pitch] of [[0, 523.25], [0.15, 783.99]]) {
    const start = audio.currentTime + delay;
    const tone = audio.createOscillator();
    const volume = audio.createGain();
    tone.frequency.value = pitch;
    volume.gain.setValueAtTime(0, start);
    volume.gain.linearRampToValueAtTime(0.09, start + 0.012);
    volume.gain.exponentialRampToValueAtTime(0.0001, start + 0.55);
    tone.connect(volume).connect(audio.destination);
    tone.start(start);
    tone.stop(start + 0.56);
  }
}

byId('listen').addEventListener('click', () => {
  if (listeningUntil) return stopListening('Listening stopped.');
  try {
    audio ??= new AudioContext();
    void audio.resume().catch(() => {});
  } catch { /* Visual updates work without audio. */ }
  const now = Date.now();
  baseline = { until: courtSignal(feed, now)?.until, id: townLine(posts ?? [], now).message?.id };
  listeningUntil = now + CALL_MS;
  byId('listen').textContent = 'Stop listening';
  byId('listen').setAttribute('aria-pressed', 'true');
  byId('watch-note').textContent = 'Keep this tab visible. Checking every 30 seconds until ' + clock.format(listeningUntil) + ' PT.';
  void refreshLine();
});

function saveEvent(session) {
  const utc = time => new Date(time).toISOString().replace(/[-:]/g, '').replace('.000Z', 'Z').replace(/\.\d{3}Z$/, 'Z');
  const name = session.level.replace(/[\r\n,;\\]/g, ' ').slice(0, 28);
  const lines = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//PointCast//Rec Park//EN', 'BEGIN:VEVENT',
    'UID:rec-park-' + session.start + '@pointcast.xyz', 'DTSTAMP:' + utc(Date.now()),
    'DTSTART:' + utc(session.start), 'DTEND:' + utc(session.end),
    'SUMMARY:Rec Park ' + name + ' pickleball',
    'LOCATION:Recreation Park Courts\\, 401 Sheldon St\\, El Segundo CA',
    'DESCRIPTION:Check your registration with Rec before you go.',
    'URL:' + PROGRAM_URL, 'END:VEVENT', 'END:VCALENDAR', '',
  ];
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' }));
  link.download = 'Rec-Park-' + dayAtPark(session.start) + '.ics';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 30000);
}

function renderSchedule(now) {
  if (!programAt) return;
  const games = sessions.filter(s => s.end > now && (level === 'All' || s.level === level));
  const current = games.filter(s => s.start <= now).length;
  const stale = now - programAt > 5 * 60_000;
  const key = [programAt, level, expanded, games.length, current, stale, dayAtPark(now)].join('/');
  if (key === renderedSessions) return;
  renderedSessions = key;
  let status = fromRec ? 'Rec registration counts · ' + clock.format(programAt) + ' PT'
    : 'Rec unavailable. Showing the posted schedule without counts.';
  if (fromRec && stale) status = 'Refresh for current registration counts.';
  if (!games.length) status = 'No upcoming sessions listed here. Check Rec for new dates.';
  byId('schedule-status').textContent = status + (games.length ? ' · Times Pacific' : '');
  const rows = (expanded ? games : games.slice(0, 3)).map(s => {
    const row = byId('session-row').content.firstElementChild.cloneNode(true);
    const today = dayAtPark(s.start) === dayAtPark(now);
    row.querySelector('.day').textContent = s.start <= now ? 'In progress' : today ? 'Today' : dateLabel.format(s.start);
    row.querySelector('.times').textContent = clock.format(s.start) + ' – ' + clock.format(s.end);
    row.querySelector('.level').textContent = s.level;
    const meter = row.querySelector('meter');
    meter.hidden = s.count === null || stale;
    if (!meter.hidden) {
      meter.max = s.capacity;
      meter.value = s.count;
    }
    row.querySelector('.registration span').textContent = meter.hidden ? 'Check Rec' : s.count + ' / ' + s.capacity + ' registered';
    row.querySelector('.fee').textContent = s.fee;
    const save = row.querySelector('.save');
    save.setAttribute('aria-label', 'Save ' + s.level + ' on ' + dateLabel.format(s.start) + ' at ' + clock.format(s.start) + ' PT to calendar');
    save.addEventListener('click', () => saveEvent(s));
    return row;
  });
  byId('games').replaceChildren(...rows);
  byId('more').hidden = games.length <= 3;
  byId('more').textContent = expanded ? 'Show fewer' : 'Show all ' + games.length + ' sessions';
  byId('more').setAttribute('aria-expanded', String(expanded));
}

async function refreshSchedule() {
  if (loadingProgram) return;
  loadingProgram = true;
  try {
    lastProgram = recSessions(await read('https://api.rec.us/v1/programs/' + PROGRAM_ID));
    sessions = lastProgram;
    fromRec = true;
  } catch {
    // Keep known cancellations across a failed refresh. Discard old seat counts.
    sessions = lastProgram?.map(s => ({ ...s, count: null, capacity: null })) ?? postedSessions(blocks, Date.now());
    fromRec = false;
  } finally {
    loadingProgram = false;
    programAt = Date.now();
    renderSchedule(programAt);
  }
}

for (const button of filters) button.addEventListener('click', () => {
  level = button.dataset.level;
  for (const b of filters) b.setAttribute('aria-pressed', String(b === button));
  expanded = false;
  renderSchedule(Date.now());
});
byId('more').addEventListener('click', () => {
  expanded = !expanded;
  renderSchedule(Date.now());
});
function refresh() {
  void refreshLine();
  void refreshSchedule();
}
byId('refresh').addEventListener('click', refresh);
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) {
    renderLine(Date.now());
    refresh();
  }
});
setInterval(() => {
  if (document.hidden) return;
  const now = Date.now();
  renderLine(now);
  renderSchedule(now);
  if (now - checkedAt >= (listeningUntil ? 30_000 : 90_000)) void refreshLine();
  if (now - programAt >= 5 * 60_000) void refreshSchedule();
}, 5000);
refresh();
