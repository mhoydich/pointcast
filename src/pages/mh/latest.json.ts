import { feed } from '../../lib/mh-edition.mjs';

export const GET = () => Response.json(feed);
