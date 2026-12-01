import { sha256, toBytes } from 'viem/utils';
import {
  CHANGES, PADDLES, PADDLE_REGISTER_URL, type Change, type Paddle, type RegisterCorrection, type TimelineEvent,
} from './paddle-register';

export const PADDLE_WATCH_METHOD = 'Counts source-linked edits the Paddle Register published for one model after the selected day. Evidence dates describe the events its sources recorded. Retailers provide live prices and inventory. Governing bodies maintain the current approval lists.';

export interface PaddleWatchQuery { paddle: string; since: string }

interface WatchEvidence {
  date: string;
  precision: string;
  kind: string;
  text: string;
  source: string;
}

export interface PaddleWatchEvent {
  id: string;
  paddle: string;
  kind: string;
  published: string;
  text: string;
  source: string;
  evidence: WatchEvidence[];
  correction?: Omit<RegisterCorrection, 'variants'> & {
    variants: (RegisterCorrection['variants'][number] & { listed: string | null })[];
  };
}

function isDay(value: unknown): value is string {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value) || value.startsWith('0000')) return false;
  const day = new Date(`${value}T00:00:00Z`);
  return Number.isFinite(day.getTime()) && day.toISOString().slice(0, 10) === value;
}

function isSource(url: string | undefined | null): url is string {
  return typeof url === 'string' && /^https?:\/\//i.test(url) && URL.canParse(url);
}

function hasEvidence(event: TimelineEvent): event is TimelineEvent & { source: string } {
  return isDay(event.date) && isSource(event.source) && !!event.text;
}

// A timeline is context, never an independent publication. Only attach entries
// linked to this edit. A shared source may cover multiple facts in a timeline.
function evidenceFor(change: Change, paddle: Paddle): WatchEvidence[] {
  const timeline = paddle.timeline.filter(hasEvidence);
  const correction = change.watchCorrection;
  let relevant;
  if (correction) {
    const entries = new Set(correction.variants.map((v) => v.source));
    relevant = timeline.filter((e) => e.kind === 'approval' && entries.has(e.source) && e.date <= correction.checked);
  } else {
    const source = change.source?.replace(/\/$/, '');
    const kind = change.kind === 'approved' || change.kind === 'corrected' ? 'approval' : change.kind;
    const candidates = timeline.filter((e) => e.kind === kind && e.date <= change.date);
    relevant = candidates.filter((e) => e.source.replace(/\/$/, '') === source);
    // Some register price entries cite a brand's homepage. The associated
    // dated price observation links straight to the model's product page.
    if (change.kind === 'price' && !relevant.length && candidates.length === 1 && candidates[0].date === change.date) {
      relevant = candidates;
    }
  }
  return relevant.map((e) => ({
    date: e.date, precision: e.precision ?? 'unspecified', kind: e.kind, text: e.text, source: e.source,
  }));
}

export function registerWatchEvents(changes: Change[], paddles: Paddle[]): PaddleWatchEvent[] {
  const models = new Map(paddles.map((p) => [p.id, p]));
  const events = new Map<string, PaddleWatchEvent>();
  for (const change of changes) {
    const paddle = change.paddle && models.get(change.paddle);
    if (!paddle || !isDay(change.date) || !isSource(change.source) || !change.text.trim()) continue;
    const evidence = evidenceFor(change, paddle);
    const digest = sha256(toBytes(JSON.stringify([paddle.id, change.date, change.kind, change.text, change.source])));
    const event: PaddleWatchEvent = {
      id: `paddle-change-${digest.slice(2, 26)}`, paddle: paddle.id, kind: change.kind, published: change.date,
      text: change.text, source: change.source, evidence,
    };
    if (change.watchCorrection) {
      const c = change.watchCorrection;
      event.correction = {
        ...c,
        variants: c.variants.map((v) => ({
          ...v, listed: evidence.find((e) => e.source === v.source && e.precision === 'day')?.date ?? null,
        })),
      };
    }
    events.set(event.id, event);
  }
  return [...events.values()].sort((a, b) => b.published.localeCompare(a.published) || a.id.localeCompare(b.id));
}

export const PADDLE_WATCH_EVENTS = registerWatchEvents(CHANGES, PADDLES);

export const PADDLE_WATCH_MODELS = PADDLES.map(({ id, brand, model }) => ({
  id, brand, model, url: `${PADDLE_REGISTER_URL}/${id}`,
  latestPublished: PADDLE_WATCH_EVENTS.find((event) => event.paddle === id)?.published ?? null,
})).sort((a, b) => a.brand.localeCompare(b.brand) || a.model.localeCompare(b.model) || a.id.localeCompare(b.id));

const modelsById = new Map(PADDLE_WATCH_MODELS.map((m) => [m.id, m]));

export function parsePaddleWatchQuery(body: unknown): PaddleWatchQuery | string {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return 'watch requires one paddle ID and a since day';
  const params = body as Record<string, unknown>;
  const paddle = params.watch ?? params.paddle;
  if (typeof paddle !== 'string' || !modelsById.has(paddle)) return 'watch must be an exact paddle ID from the register';
  if (!isDay(params.since)) return 'since must be a valid UTC calendar day in YYYY-MM-DD format';
  return { paddle, since: params.since };
}

function watchWindow(query: PaddleWatchQuery) {
  const model = modelsById.get(query.paddle);
  if (!model) throw new RangeError('Unknown paddle ID');
  const events = PADDLE_WATCH_EVENTS.filter((e) => e.paddle === model.id && e.published > query.since);
  const preview = { ...query, matched: events.length, latestPublished: model.latestPublished };
  return { model, events, preview };
}

export function previewPaddleWatch(query: PaddleWatchQuery) {
  return watchWindow(query).preview;
}

export function answerPaddleWatch(query: PaddleWatchQuery) {
  const { model, events, preview } = watchWindow(query);
  return { ...preview, model, events, method: PADDLE_WATCH_METHOD };
}
