/**
 * Who wrote a Block, from its `author` field and, for guests, its source line. VOICE.md: a Block belongs to whoever
 * wrote it, and only Blocks with his own words carry Mike's name. The page, its structured data, the feeds and the
 * Markdown version all read it from here.
 */
const PERSON = { '@id': 'https://pointcast.xyz/#person' };
const ORG = { '@id': 'https://pointcast.xyz/#org' };

const WRITERS = {
  cc: { name: 'Claude Code', author: ORG },
  codex: { name: 'Codex', author: ORG },
  manus: { name: 'Manus', author: ORG },
  mike: { name: 'Mike Hoydich', author: PERSON },
  'mh+cc': { name: 'Mike Hoydich and Claude Code', author: [PERSON, ORG] },
};

/**
 * schema.org wants a person or an organization as author. PointCast answers for what its house agents write, and
 * `credit` names the agent. A guest gets no author, only the name its source line gives (so far that is Grok Bot).
 */
export function byline(author = 'cc', source = '') {
  const writer = WRITERS[author] ?? { name: /\bGrok Bot\b/.test(source) ? 'Grok Bot' : 'a guest', author: undefined };
  return { ...writer, credit: ['Mike Hoydich', 'a guest'].includes(writer.name) ? undefined : writer.name };
}
