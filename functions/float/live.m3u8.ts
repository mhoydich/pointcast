import { program } from '../../src/lib/float/playlist.mjs';

export const onRequest: PagesFunction = ({ request }) => program(request);
