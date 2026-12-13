export const SHORTLIST_LIMIT = 5;
export interface WatchList { picked: string[]; since: string }
type SharedWatch = { list: WatchList } | { error: string } | null;

export function validWatchDay(value: unknown): value is string {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value) || value.startsWith('0000')) return false;
  const day = new Date(value + 'T00:00:00Z');
  return Number.isFinite(day.getTime()) && day.toISOString().slice(0, 10) === value;
}

// A fragment stays on the reader's device when the page is requested.
export function readWatchLink(hash: string, known: ReadonlySet<string>): SharedWatch {
  const params = new URLSearchParams(hash.replace(/^#/, ''));
  if (!params.has('paddles') && !params.has('since')) return null;
  if (params.size !== 2 || !params.has('paddles') || !params.has('since')) {
    return { error: 'This link needs one paddle list and one cutoff date.' };
  }
  const since = params.get('since');
  if (!validWatchDay(since)) return { error: 'This link has an invalid cutoff date.' };
  const picked = [...new Set(params.get('paddles')!.split(','))];
  if (picked.length > SHORTLIST_LIMIT) return { error: 'A shared shortlist can contain up to five paddles.' };
  if (picked.some(id => !known.has(id))) return { error: 'This link contains an unrecognized paddle.' };
  return { list: { picked, since } };
}

export function watchShareUrl(origin: string, list: WatchList): string {
  const url = new URL('/paddles/watch', origin);
  url.hash = 'paddles=' + list.picked.map(encodeURIComponent).join(',') + '&since=' + list.since;
  return url.href;
}

/** A shared view cannot change the reader's shortlist until they explicitly adopt it. */
export class WatchShortlists {
  shared: SharedWatch = null;
  private personal: WatchList;
  private readonly save: (list: WatchList) => void;
  constructor(personal: WatchList, save: (list: WatchList) => void) {
    this.personal = personal;
    this.save = save;
  }
  get current(): WatchList {
    if (!this.shared) return this.personal;
    return 'list' in this.shared ? this.shared.list : { picked: [], since: this.personal.since };
  }
  edit(list: WatchList) {
    if (this.shared) return;
    this.personal = list;
    this.save(list);
  }
  closeShared(adopt: boolean) {
    const shared = this.shared;
    this.shared = null;
    if (adopt && shared && 'list' in shared) this.edit(shared.list);
  }
}
