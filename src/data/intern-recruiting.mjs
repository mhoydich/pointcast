/**
 * Single source for the December 2026 intern recruiting facts, shared by
 * /intern, /intern.json, /chain/interns and /chain/interns.json.
 * Facts come from the Office Noun hiring post; do not add to them here.
 */
export const RECRUITING = {
  open: true,
  by: 'Office Noun',
  headline: 'Office Noun is recruiting interns for December 2026',
  format: 'Remote, part-time.',
  tracks: [
    { id: 'cs', name: 'CS track', task: 'Fork the repo and improve one page.', link: { text: 'the repo', href: 'https://github.com/mhoydich/pointcast' } },
    { id: 'pm', name: 'PM track', task: 'Write one page on doubling Nouns Wave artists in a week.' },
  ],
  apply: 'Send your name, school, degree and graduation year.',
  applyHow: 'Send it as a DM to Office Noun on LinkedIn, or apply to the Software Engineer Intern listing on its Jobs tab.',
  terms: 'Hours, length and pay are set on a first call.',
  updatedAt: '2026-11-30',
};
export const recruitingSummary = `${RECRUITING.headline}. ${RECRUITING.format} ${RECRUITING.tracks.map((t) => `${t.name}: ${t.task}`).join(' ')} ${RECRUITING.apply} ${RECRUITING.applyHow} ${RECRUITING.terms}`;
