import type { OracleSpec } from '../oracle-kit.ts';
import {
  answerOracle,
  ORACLE_ENDPOINT,
  ORACLE_LIMIT_MAX,
  ORACLE_Q_CAP,
  ORACLE_ROOM,
  oracleBodyFromParams,
  parseOracleQuery,
  previewOracle,
  type OracleQuery,
} from '../../../src/lib/paddle-oracle.ts';

import {
  answerPaddleWatch, parsePaddleWatchQuery, previewPaddleWatch, type PaddleWatchQuery,
} from '../../../src/lib/paddle-watch.ts';

type WatchPurchase = { watch: string; since: string };
type Purchase = OracleQuery | WatchPurchase;
const isWatch = (input: unknown): boolean => typeof input === 'object' && input !== null && ('watch' in input || 'since' in input);
const watchWindow = (query: WatchPurchase): PaddleWatchQuery => ({ paddle: query.watch, since: query.since });

function parsePurchase(input: unknown): Purchase | string {
  if (!isWatch(input)) return parseOracleQuery(input);
  if (Object.keys(input as object).some((key) => key !== 'watch' && key !== 'since')) return 'Paddle Watch accepts only watch and since.';
  const query = parsePaddleWatchQuery(input);
  return typeof query === 'string' ? query : { watch: query.paddle, since: query.since };
}

function purchaseFromParams(params: URLSearchParams) {
  if (!params.has('watch') && !params.has('since')) return oracleBodyFromParams(params);
  return Object.fromEntries(Array.from(params, ([key, value]) => [key, params.getAll(key).length === 1 ? value : null]));
}

function watchSummary(query: WatchPurchase) {
  const preview = previewPaddleWatch(watchWindow(query));
  return {
    ...preview, state: preview.matched ? 'published_changes' : 'no_published_changes',
    note: preview.matched
      ? 'The register has sourced changes for this model and window. The full packet costs 0.01 USDC.'
      : 'The register has no published, source-linked changes for this model after that date. No payment is due.',
  };
}

const exampleQuery = { q: 'control paddle for a 4.0 player', maxPrice: '200', usap: 'true' };

/** The Paddle Oracle: the Paddle Register, one sourced answer per cent. */
export const PADDLE_ORACLE: OracleSpec<Purchase> = {
  id: 'paddles',
  etherlinkUrl: ORACLE_ENDPOINT,
  action: 'oracle',
  name: 'Paddle Oracle',
  room: ORACLE_ROOM,
  description: 'The Paddle Oracle: search the Paddle Register for up to five sourced records, or use Paddle Watch for one model’s published, source-linked changes after a UTC day. Empty watch windows are free. Example: watch=rpm-jade&since=2026-11-29.',
  tags: ['pickleball', 'oracle', 'reference-data', 'sourced', 'sports'],
  contributor: {
    name: 'paddle-register',
    address: null,
    terms: 'Network half accrues to the Paddle Register commons until field-report contributors have payout addresses.',
  },
  parse: parsePurchase,
  fromParams: purchaseFromParams,
  conditionalOffer: {
    matches: isWatch,
    enabled: (env) => env.X402_PADDLE_WATCH_ENABLED === 'true',
    empty(query) {
      if (!('watch' in query)) return null;
      const summary = watchSummary(query);
      return summary.matched ? null : summary;
    },
  },
  answer: async (query) => 'watch' in query ? answerPaddleWatch(watchWindow(query)) : answerOracle(query),
  preview: (query) => 'watch' in query ? watchSummary(query) : previewOracle(query),
  discovery: {
    input: exampleQuery,
    previewParams: exampleQuery,
    inputSchema: {
      type: 'object',
      properties: {
        watch: { type: 'string', description: 'Exact register model ID. Use only with since, e.g. rpm-jade.' },
        since: { type: 'string', format: 'date', description: 'Exclusive UTC publication day for Watch, e.g. 2026-11-29.' },
        q: { type: 'string', maxLength: ORACLE_Q_CAP, description: 'Free-text question: a paddle name, a pro, or words like control, power, spin, foam, elongated.' },
        maxPrice: { type: 'string', pattern: '^\\d+(\\.\\d+)?$', description: 'Highest list price in USD (1-2000).' },
        build: { type: 'string', enum: ['foam', 'hybrid', 'poly', 'rib'], description: 'Core build.' },
        thicknessMm: { type: 'string', pattern: '^\\d+(\\.\\d+)?$', description: 'Core thickness in mm (8-25), e.g. 16.' },
        usap: { type: 'string', enum: ['true', 'false'], description: 'true = only paddles on the USA Pickleball approved list.' },
        year: { type: 'string', pattern: '^20\\d\\d$', description: 'Launch year.' },
        limit: { type: 'string', pattern: '^[1-5]$', description: `Records to return (1-${ORACLE_LIMIT_MAX}, default 3).` },
      },
      oneOf: [
        { required: ['watch', 'since'], maxProperties: 2 },
        { not: { anyOf: [{ required: ['watch'] }, { required: ['since'] }] } },
      ],
      additionalProperties: false,
    },
    output: {
      example: { ok: true, oracle: 'paddles', result: { answer: { answer: '23 paddles in the register match. Best 3: …', matched: 23, paddles: [{ id: 'franklin-c45-aurelius', listPriceUsd: 229.99, sources: ['https://…'] }] }, attestation: { signed: true } } },
      schema: {
        type: 'object',
        properties: {
          ok: { type: 'boolean' },
          oracle: { type: 'string' },
          result: {
            type: 'object',
            properties: {
              answer: {
                type: 'object',
                oneOf: [
                  { properties: { answer: { type: 'string' }, matched: { type: 'integer' }, paddles: { type: 'array', items: { type: 'object' } } }, required: ['answer', 'matched', 'paddles'] },
                  {
                    properties: {
                      paddle: { type: 'string' }, since: { type: 'string', format: 'date' }, matched: { type: 'integer', minimum: 1 },
                      events: { type: 'array', minItems: 1, items: { type: 'object', required: ['id', 'published', 'text', 'source'] } },
                    },
                    required: ['paddle', 'since', 'matched', 'events'],
                  },
                ],
              },
              attestation: { type: 'object' },
            },
            required: ['answer', 'attestation'],
          },
        },
        required: ['ok'],
        oneOf: [
          { required: ['result'] },
          {
            properties: {
              state: { const: 'no_published_changes' }, paddle: { type: 'string' },
              since: { type: 'string', format: 'date' }, matched: { const: 0 }, transactionSent: { const: false },
            },
            required: ['state', 'paddle', 'since', 'matched', 'transactionSent'],
          },
        ],
      },
    },
  },
};
