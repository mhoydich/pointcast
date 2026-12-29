import { handleWaters } from '../../src/lib/waters/service.mjs';

export const onRequest: PagesFunction = (context) =>
  handleWaters(context.request, { cache: caches.default });
