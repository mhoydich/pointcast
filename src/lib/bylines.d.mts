type Ref = { '@id': string };
export function byline(author?: string, source?: string): { name: string; author: Ref | Ref[] | undefined; credit: string | undefined };
