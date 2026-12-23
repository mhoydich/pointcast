import { serveHearthActivity } from '../../src/lib/loom/hearth-activity.mjs';

type Env = { PC_LOOM_KV?: KVNamespace; VISITS?: KVNamespace; AUTH_DB?: D1Database };

export const onRequestGet: PagesFunction<Env> = (context) =>
  serveHearthActivity(context.request, context.env.PC_LOOM_KV ?? context.env.VISITS, Date.now(), {
    db: context.env.AUTH_DB,
    cache: typeof caches === 'undefined' ? undefined : caches.default,
    waitUntil: (task: Promise<unknown>) => context.waitUntil(task),
  });
