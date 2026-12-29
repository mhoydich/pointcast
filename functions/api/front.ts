import { handleFront } from '../../src/lib/front/service.mjs';

export const onRequest: PagesFunction = (context) =>
  handleFront(context.request, { cache: caches.default });
