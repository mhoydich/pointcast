import { PAID_TOWN_PRICE } from '../../functions/_lib/paid-town-actions.ts';
import { AGENT_CABINET_PUBLICATION_LIVE } from './agent-cabinet-public-state';
import {
  X402_CURRENT_SPEC_PROXY,
  X402_PAYMENT_PROFILE,
  X402_PROFILE_REVIEWED_AT,
  X402_PROXY,
  X402_WITNESS_TYPE,
} from './x402';

export type CapabilityAuthScope = 'none' | 'session' | 'x402' | 'director';
export type CapabilityReadiness = 'live' | 'degraded' | 'unavailable';

const FREE = { type: 'free' } as const;
const X402 = { type: 'x402', ...PAID_TOWN_PRICE } as const;
const RECEIPT_PATTERN = 'https://pointcast.xyz/api/x402/receipt/{txHash}';
const VERIFY = 'https://pointcast.xyz/api/x402/verify';

/**
 * What an endpoint or tool does to the world, in three words:
 *   read    looks at public state and changes nothing.
 *   write   changes state the actor owns or a shared board.
 *   consent reaches a person, so it needs that person's standing opt-in plus the actor's explicit okay.
 */
export type CapabilityEffect = 'read' | 'write' | 'consent';

export interface CapabilityDefinition {
  id: string;
  effect: CapabilityEffect;
  method: 'GET' | 'POST';
  path: string;
  schema: string;
  auth: CapabilityAuthScope;
  cost: typeof FREE | typeof X402;
  sideEffects: string[];
  receipts: string | null;
  verify: string | null;
  publicationAvailability?: 'prepared-only' | 'inventory-verified-runtime-gated';
  paymentProfile?: {
    id: string;
    compatibility: 'facilitator-specific-not-canonical-current-permit2';
    spender: string;
    witnessType: string;
    currentCanonicalProxy: string;
    reviewedAt: string;
  };
  probe: {
    method: 'GET' | 'POST';
    path: string;
    expected: number[];
    body?: Record<string, unknown>;
    quoteOnly?: boolean;
  };
}

const schema = (name: string) => `https://pointcast.xyz/schemas/${name}.schema.json`;
const CABINET_PUBLICATION_AVAILABILITY = AGENT_CABINET_PUBLICATION_LIVE
  ? 'inventory-verified-runtime-gated' as const
  : 'prepared-only' as const;
const CABINET_PAYMENT_PROFILE = Object.freeze({
  id: X402_PAYMENT_PROFILE,
  compatibility: 'facilitator-specific-not-canonical-current-permit2' as const,
  spender: X402_PROXY,
  witnessType: X402_WITNESS_TYPE,
  currentCanonicalProxy: X402_CURRENT_SPEC_PROXY,
  reviewedAt: X402_PROFILE_REVIEWED_AT,
});

export const AGENT_CAPABILITIES: CapabilityDefinition[] = [
  {
    id: 'capabilities.list', method: 'GET', effect: 'read', path: '/api/capabilities',
    schema: schema('capabilities'), auth: 'none', cost: FREE, sideEffects: [], receipts: null, verify: null,
    probe: { method: 'GET', path: '/api/capabilities', expected: [200] },
  },
  {
    id: 'agents.challenge', method: 'POST', effect: 'write', path: '/api/agents/challenge',
    schema: schema('agent-challenge'), auth: 'none', cost: FREE,
    sideEffects: ['stores a five-minute, single-use challenge without granting authority'], receipts: null, verify: null,
    probe: { method: 'GET', path: '/api/agents/challenge', expected: [200] },
  },
  {
    id: 'agents.register', method: 'POST', effect: 'write', path: '/api/agents/register',
    schema: schema('agent-register'), auth: 'none', cost: FREE,
    sideEffects: ['creates an independent registered agent instance after Ed25519 proof'], receipts: null, verify: null,
    probe: { method: 'GET', path: '/api/agents/challenge', expected: [200] },
  },
  {
    id: 'agents.get', method: 'GET', effect: 'read', path: '/api/agents/{agentId}',
    schema: schema('agent-instance'), auth: 'none', cost: FREE, sideEffects: [], receipts: null, verify: null,
    probe: { method: 'GET', path: `/api/agents/pci_${'0'.repeat(32)}`, expected: [404] },
  },
  {
    id: 'agents.rotate', method: 'POST', effect: 'write', path: '/api/agents/{agentId}/rotate',
    schema: schema('agent-rotate'), auth: 'session', cost: FREE,
    sideEffects: ['retires the active key and installs a separately proven replacement key'], receipts: null, verify: null,
    probe: { method: 'GET', path: '/api/agents/challenge', expected: [200] },
  },
  {
    id: 'agents.revoke', method: 'POST', effect: 'write', path: '/api/agents/{agentId}/revoke',
    schema: schema('agent-revoke'), auth: 'session', cost: FREE,
    sideEffects: ['revokes the active instance key immediately'], receipts: null, verify: null,
    probe: { method: 'GET', path: '/api/agents/challenge', expected: [200] },
  },
  {
    id: 'paid.bench', method: 'POST', effect: 'write', path: '/api/agent/bench',
    schema: schema('paid-bench'), auth: 'x402', cost: X402,
    sideEffects: ['stores one public bench question', 'writes a durable action intent and 50/50 allocation row'],
    receipts: RECEIPT_PATTERN, verify: VERIFY,
    probe: { method: 'POST', path: '/api/agent/bench', expected: [402], body: { question: 'capability probe' }, quoteOnly: true },
  },
  {
    id: 'paid.cast', method: 'POST', effect: 'write', path: '/api/agent/cast',
    schema: schema('paid-cast'), auth: 'x402', cost: X402,
    sideEffects: ['casts one public room burst', 'writes a durable action intent and 50/50 allocation row'],
    receipts: RECEIPT_PATTERN, verify: VERIFY,
    probe: { method: 'POST', path: '/api/agent/cast', expected: [402], body: { word: 'confetti' }, quoteOnly: true },
  },
  {
    id: 'paid.claim', method: 'POST', effect: 'write', path: '/api/agent/claim',
    schema: schema('paid-claim'), auth: 'x402', cost: X402,
    sideEffects: ['reserves one daily claim', 'submits a Tezos transfer after settlement', 'writes a durable action intent and 50/50 allocation row'],
    receipts: RECEIPT_PATTERN, verify: VERIFY,
    probe: { method: 'POST', path: '/api/agent/claim', expected: [402, 409], body: { to: 'tz1VSUr8wwNhLAzempoch5d6hLRiTh8Cjcjb' }, quoteOnly: true },
  },
  {
    id: 'cabinet.challenge', method: 'POST', effect: 'write', path: '/api/agent-cabinet/challenge',
    schema: schema('agent-cabinet-challenge'), auth: 'none', cost: FREE,
    publicationAvailability: CABINET_PUBLICATION_AVAILABILITY,
    sideEffects: ['stores a five-minute, single-use Tezos wallet challenge; never requests payment or signs a transaction'],
    receipts: null, verify: null,
    probe: {
      method: 'POST', path: '/api/agent-cabinet/challenge', expected: [400, 503],
      body: { offer: 'listening-tile-001', recipient: 'tz1VSUr8wwNhLAzempoch5d6hLRiTh8Cjcjb' },
      quoteOnly: true,
    },
  },
  {
    id: 'cabinet.collect', method: 'POST', effect: 'write', path: '/api/agent-cabinet/collect',
    schema: schema('agent-cabinet-collect'), auth: 'x402', cost: X402,
    publicationAvailability: CABINET_PUBLICATION_AVAILABILITY,
    paymentProfile: CABINET_PAYMENT_PROFILE,
    sideEffects: [
      'verifies a separate Tezos recipient-wallet proof',
      'settles one x402 payment only after inventory readiness and durable capacity reservation',
      'submits one sponsored FA2 transfer and reconciles the exact token movement after two confirmations',
    ],
    receipts: RECEIPT_PATTERN, verify: VERIFY,
    probe: {
      method: 'POST', path: '/api/agent-cabinet/collect', expected: [400, 401, 404, 503],
      body: {
        offer: 'listening-tile-001',
        recipient: 'tz1VSUr8wwNhLAzempoch5d6hLRiTh8Cjcjb',
        challengeId: 'acc_00000000000000000000000000000000',
        publicKey: 'edpk...',
        signature: 'edsig...',
      },
      quoteOnly: true,
    },
  },
  {
    id: 'cabinet.status', method: 'GET', effect: 'read', path: '/api/agent-cabinet/status',
    schema: schema('agent-cabinet-status'), auth: 'none', cost: FREE,
    publicationAvailability: CABINET_PUBLICATION_AVAILABILITY,
    sideEffects: [], receipts: RECEIPT_PATTERN, verify: VERIFY,
    probe: { method: 'GET', path: '/api/agent-cabinet/status', expected: [200, 503], quoteOnly: true },
  },
  {
    id: 'actions.status', method: 'GET', effect: 'read', path: '/api/actions/{id}',
    schema: schema('action-status'), auth: 'none', cost: FREE, sideEffects: [], receipts: RECEIPT_PATTERN, verify: VERIFY,
    probe: { method: 'GET', path: `/api/actions/pai_${'0'.repeat(32)}`, expected: [404] },
  },
  {
    id: 'actions.by-tx', method: 'GET', effect: 'read', path: '/api/actions/by-tx/{txHash}',
    schema: schema('action-by-tx'), auth: 'none', cost: FREE, sideEffects: [], receipts: RECEIPT_PATTERN, verify: VERIFY,
    probe: { method: 'GET', path: `/api/actions/by-tx/0x${'0'.repeat(64)}`, expected: [404] },
  },
  {
    id: 'x402.receipt', method: 'GET', effect: 'read', path: '/api/x402/receipt',
    schema: schema('x402-receipt'), auth: 'x402', cost: X402,
    sideEffects: ['settles the submitted Permit2 payment and stores a signed receipt'], receipts: RECEIPT_PATTERN, verify: VERIFY,
    probe: { method: 'GET', path: '/api/x402/receipt', expected: [402], quoteOnly: true },
  },
  {
    id: 'x402.receipt-by-tx', method: 'GET', effect: 'read', path: '/api/x402/receipt/{txHash}',
    schema: schema('x402-receipt-by-tx'), auth: 'none', cost: FREE, sideEffects: [], receipts: RECEIPT_PATTERN, verify: VERIFY,
    probe: { method: 'GET', path: `/api/x402/receipt/0x${'0'.repeat(64)}`, expected: [404] },
  },
  {
    id: 'x402.verify', method: 'POST', effect: 'write', path: '/api/x402/verify',
    schema: schema('x402-verify'), auth: 'none', cost: FREE, sideEffects: [], receipts: RECEIPT_PATTERN, verify: VERIFY,
    probe: { method: 'GET', path: '/api/x402/verify', expected: [400] },
  },
  {
    id: 'x402.keys', method: 'GET', effect: 'read', path: '/api/x402/keys',
    schema: schema('x402-keys'), auth: 'none', cost: FREE, sideEffects: [], receipts: null, verify: VERIFY,
    probe: { method: 'GET', path: '/api/x402/keys', expected: [200] },
  },
  {
    id: 'post-office.alias', method: 'POST', effect: 'write', path: '/api/post-office/alias',
    schema: schema('post-office-alias'), auth: 'x402', cost: X402,
    sideEffects: ['creates, renews, or reclaims a forwarding alias', 'stores forwarding configuration but never mail'],
    receipts: RECEIPT_PATTERN, verify: VERIFY,
    probe: { method: 'POST', path: '/api/post-office/alias', expected: [402], body: { name: 'capability-probe', forward: { kind: 'email', target: 'probe@example.com' } }, quoteOnly: true },
  },
  {
    id: 'post-office.status', method: 'GET', effect: 'read', path: '/api/post-office/alias/{name}',
    schema: schema('post-office-status'), auth: 'none', cost: FREE, sideEffects: [], receipts: RECEIPT_PATTERN, verify: VERIFY,
    probe: { method: 'GET', path: '/api/post-office/alias/capability-probe-missing', expected: [404] },
  },
  {
    id: 'play.tug', method: 'POST', effect: 'write', path: '/api/tug',
    schema: schema('play-action'), auth: 'none', cost: FREE,
    sideEffects: ['moves the public rope and counts an accepted machine pull'], receipts: null, verify: null,
    probe: { method: 'GET', path: '/api/tug', expected: [200] },
  },
  {
    id: 'play.catan-daily', method: 'POST', effect: 'write', path: '/api/catan/daily',
    schema: schema('play-action'), auth: 'none', cost: FREE,
    sideEffects: ['stores one daily island entry for a handle'], receipts: null, verify: null,
    probe: { method: 'GET', path: '/api/catan/daily', expected: [200] },
  },
  {
    id: 'play.nouns-battler', method: 'POST', effect: 'read', path: '/api/nouns-battler/arena',
    schema: schema('play-action'), auth: 'none', cost: FREE,
    sideEffects: [], receipts: null, verify: null,
    probe: { method: 'GET', path: '/api/nouns-battler/arena', expected: [200] },
  },
  {
    id: 'play.keyboard', method: 'POST', effect: 'write', path: '/api/keyboard/signal',
    schema: schema('play-action'), auth: 'none', cost: FREE,
    sideEffects: ['adds one public keyboard phrase'], receipts: null, verify: null,
    probe: { method: 'GET', path: '/api/keyboard/signal', expected: [200] },
  },
  {
    id: 'play.bench', method: 'POST', effect: 'write', path: '/api/bench',
    schema: schema('play-action'), auth: 'none', cost: FREE,
    sideEffects: ['sits one public answer on today\'s bench'], receipts: null, verify: null,
    probe: { method: 'GET', path: '/api/bench', expected: [200] },
  },
  {
    id: 'play.front-desk', method: 'POST', effect: 'write', path: '/api/front-desk',
    schema: schema('play-action'), auth: 'none', cost: FREE,
    sideEffects: ['writes one front desk row, or one cohort row'], receipts: null, verify: null,
    probe: { method: 'GET', path: '/api/front-desk', expected: [200] },
  },
  {
    id: 'play.sunset-downs', method: 'GET', effect: 'read', path: '/api/sunset-downs',
    schema: schema('play-action'), auth: 'none', cost: FREE,
    sideEffects: [], receipts: null, verify: null,
    probe: { method: 'GET', path: '/api/sunset-downs', expected: [200] },
  },
  {
    id: 'play.presence', method: 'GET', effect: 'read', path: '/api/presence/snapshot',
    schema: schema('play-action'), auth: 'none', cost: FREE,
    sideEffects: [], receipts: null, verify: null,
    probe: { method: 'GET', path: '/api/presence/snapshot', expected: [200] },
  },
  {
    id: 'play.quest-receipt', method: 'POST', effect: 'write', path: '/api/quests/receipt',
    schema: schema('play-action'), auth: 'none', cost: FREE,
    sideEffects: ['stores one unverified quest receipt'], receipts: null, verify: null,
    probe: { method: 'GET', path: '/api/quests/receipt', expected: [200] },
  },
];

export const AGENT_CAPABILITY_INDEX = 'https://pointcast.xyz/api/capabilities';
export const AGENT_CAPABILITIES_PAGE = 'https://pointcast.xyz/capabilities';
export const AGENT_CAPABILITY_MAX_BYTES = 20 * 1024;
