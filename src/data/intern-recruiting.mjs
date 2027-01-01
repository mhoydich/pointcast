/**
 * Single source for the Office Noun intern recruiting facts, shared by
 * /intern, /intern.json, /chain/interns and /chain/interns.json.
 * Facts come from the Office Noun hiring post and officenoun.xyz/interns/.
 */
export const RECRUITING = {
  open: true,
  by: 'Office Noun',
  headline: 'Office Noun is recruiting interns',
  format: 'Remote, part-time.',
  guide: 'https://officenoun.xyz/interns/',
  tracks: [
    { id: 'cs', name: 'CS track', task: 'Fork the repo and improve one page.', link: { text: 'the repo', href: 'https://github.com/mhoydich/pointcast' } },
    { id: 'pm', name: 'PM track', task: 'Write one page on doubling Nouns Wave artists in a week.' },
  ],
  apply: 'Send your name, school, degree and graduation year.',
  applyHow: 'Send it as a DM to Office Noun on LinkedIn, or apply to the Software Engineer Intern listing on its Jobs tab.',
  terms: 'Hours, length and pay are set on a first call.',
  updatedAt: '2026-12-28',
};
export const recruitingSummary = `${RECRUITING.headline}. ${RECRUITING.format} ${RECRUITING.tracks.map((t) => `${t.name}: ${t.task}`).join(' ')} ${RECRUITING.apply} ${RECRUITING.applyHow} ${RECRUITING.terms} Start at ${RECRUITING.guide}`;
