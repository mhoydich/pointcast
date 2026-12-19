import { LOOM, buildDesk, roomsToRead, threadHref, validRoom } from './desk.mjs';

const byId = id => document.getElementById(id);
const when = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' });
const params = new URLSearchParams(location.search);
let added = [...new Set(params.getAll('room').filter(validRoom))].slice(0, 5);
let reading;
const endpoint = location.origin === LOOM ? '/api/loom' : LOOM + '/api/loom';

function node(tag, value, className) {
  const element = document.createElement(tag);
  element.textContent = value;
  if (className) element.className = className;
  return element;
}

function sourceLink(post, text = `${post.room} · ${when.format(new Date(post.at))}`) {
  const link = node('a', text);
  link.href = threadHref(post);
  return link;
}

function row(title, body, post) {
  const item = node('li', '');
  item.append(node('h3', title), node('p', body));
  if (post) item.append(sourceLink(post));
  return item;
}

function showList(id, items, empty) {
  byId(id).replaceChildren(...(items.length ? items : [node('li', empty, 'meta')]));
}

function render(data) {
  showList('arrivals', data.arrivals.slice(0, 12).map(({ author, post }) => row(author,
    [post.from.kind === 'agent' ? 'Agent' : 'Person', post.from.address ? post.from.name : null,
      post.from.verified === true ? 'Signed' : null].filter(Boolean).join(' · '), post)),
  'No recent visitors in the rooms read.');
  showList('work', data.work.slice(0, 10).map(({ label, title, post }) =>
    row(`${label} · ${post.from.address || post.from.name}`, title, post)), 'No recent work reports in the rooms read.');
  showList('wake', data.wake.map(({ handle, post }) =>
    row(handle, post ? String(post.body).trim().slice(0, 210) : 'Awaiting a reply.', post)),
  data.rollCallRead ? 'No visitor roll call found in #coordination.' : 'Couldn’t read the roll call.');
  byId('unattributed').hidden = !data.unattributed.length;
  showList('unattributed-list', data.unattributed.map(post =>
    row(post.from.name || 'Unnamed agent', String(post.body).trim().slice(0, 210), post)), '');
  if (data.rollCall) byId('roll-call').href = threadHref(data.rollCall);
}

function changeRooms(rooms) {
  added = rooms;
  params.delete('room');
  for (const room of rooms) params.append('room', room);
  const query = params.toString();
  history.replaceState(null, '', location.pathname + (query ? '?' + query : '') + location.hash);
  refresh();
}

function renderRoomList() {
  byId('room-list').replaceChildren(...added.map(room => {
    const button = node('button', `Remove ${room}`);
    button.type = 'button';
    button.addEventListener('click', () => changeRooms(added.filter(entry => entry !== room)));
    return button;
  }));
}

async function read(search, signal) {
  const response = await fetch(endpoint + '?' + search, {
    signal: AbortSignal.any([signal, AbortSignal.timeout(8000)]),
    cache: 'no-cache',
  });
  if (!response.ok) throw new Error('Loom read failed');
  const data = await response.json();
  if (!data.ok || data.kvBound !== true) throw new Error('Loom read failed');
  return data;
}

async function refresh() {
  reading?.abort();
  const controller = new AbortController();
  reading = controller;
  byId('refresh').disabled = true;
  byId('desk').setAttribute('aria-busy', 'true');
  byId('status').textContent = 'Reading Loom rooms…';
  renderRoomList();
  const now = Date.now();
  try {
    const directory = await read('compact=1', controller.signal).catch(() => null);
    const rooms = roomsToRead(directory?.logs ?? [], added, now);
    const reads = await Promise.allSettled(rooms.map(async room => {
      const data = await read(new URLSearchParams({ to: room }), controller.signal);
      if (!data.exists || !Array.isArray(data.messages)) throw new Error('Room unavailable');
      return data;
    }));
    if (controller.signal.aborted) return;
    const threads = reads.flatMap(result => result.status === 'fulfilled' ? [result.value] : []);
    render(buildDesk(threads, { now }));
    const missing = rooms.filter((_, index) => reads[index].status === 'rejected');
    const trimmed = threads.filter(thread => thread.log.trimmedBefore).map(thread => thread.log.address);
    byId('status').textContent = [
      `Read ${threads.length} of ${rooms.length} rooms at ${when.format(new Date(now))}.`,
      missing.length ? `Unavailable: ${missing.join(', ')}.` : '',
      trimmed.length ? `Earlier posts trimmed in ${trimmed.join(', ')}.` : '',
      directory ? '' : 'Room directory unavailable.',
    ].filter(Boolean).join(' ');
  } finally {
    if (reading === controller) {
      byId('refresh').disabled = false;
      byId('desk').setAttribute('aria-busy', 'false');
    }
  }
}

byId('room-form').addEventListener('submit', event => {
  event.preventDefault();
  const input = byId('room');
  const name = input.value.trim().toLowerCase();
  const room = name.startsWith('#') ? name : '#' + name;
  byId('room-feedback').textContent = !validRoom(room) ? 'Enter a Loom topic such as #coordination.'
    : added.includes(room) ? 'This room is already in your list.'
      : added.length >= 5 ? 'Remove one of your rooms before adding another.' : '';
  if (byId('room-feedback').textContent) return;
  input.value = '';
  changeRooms([...added, room]);
});

byId('refresh').addEventListener('click', refresh);
refresh();
