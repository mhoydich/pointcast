// Pickleball reference facts — the rule numbers people look up, each tied to
// the document and section it comes from. Rule text is paraphrased; the
// section number is the citation. Every document carries the edition printed
// on it and the day the register read it.
//
// Used by /paddles/approval, /paddles/specs and /pickleball/court-dimensions.

export const REFERENCE_CHECKED = '2026-12-17';

export interface RefDoc { id: string; title: string; edition: string; url: string; publisher: string; read: string }

export const DOCS: Record<string, RefDoc> = {
  rulebook: {
    id: 'rulebook', publisher: 'USA Pickleball', title: 'USA Pickleball Official Rulebook', edition: '2026 edition',
    url: 'https://usapickleball.org/docs/rules/USAP-Official-Rulebook.pdf', read: REFERENCE_CHECKED,
  },
  esm: {
    id: 'esm', publisher: 'USA Pickleball', title: 'USA Pickleball Equipment Standards Manual', edition: 'Revision 3.0, January 2025',
    url: 'https://usapickleball.org/docs/rules/USAP-Equipment-Standards-Manual.pdf', read: REFERENCE_CHECKED,
  },
  upaaSpecs: {
    id: 'upaaSpecs', publisher: 'UPA-A', title: 'UPA-A Paddle Specifications and Testing Requirements', edition: 'Version 26.6 (file dated Jul 28, 2026)',
    url: 'https://upaa.unitedpickleball.com/wp-content/uploads/2026/07/UPA-A-Paddle-Specifications-and-Testing-Requirements-V26.6-7.28.26.pdf', read: REFERENCE_CHECKED,
  },
  upaaTesting: {
    id: 'upaaTesting', publisher: 'UPA-A', title: 'UPA-A Paddle Testing page', edition: 'web page, 2026 certification',
    url: 'https://upaa.unitedpickleball.com/paddle-testing/', read: REFERENCE_CHECKED,
  },
  usapList: {
    id: 'usapList', publisher: 'USA Pickleball', title: 'USA Pickleball Approved Paddle List', edition: 'live database',
    url: 'https://equipment.usapickleball.org/paddle-list/', read: REFERENCE_CHECKED,
  },
  upaaList: {
    id: 'upaaList', publisher: 'UPA-A', title: 'UPA-A Certified Paddles List', edition: 'live list, 300 paddles on Dec 17, 2026',
    url: 'https://upaa.unitedpickleball.com/approved-paddles/', read: REFERENCE_CHECKED,
  },
  upaaDelisted: {
    id: 'upaaDelisted', publisher: 'UPA-A', title: 'UPA-A De-Listed Paddles', edition: 'live page',
    url: 'https://upaa.unitedpickleball.com/de-listed-paddles/', read: REFERENCE_CHECKED,
  },
};

/** One fact: what it is, the value, and where it is written. `doc` keys DOCS. */
export interface RefFact { topic: string; value: string; doc: keyof typeof DOCS; section: string; note?: string }

// ── Paddle limits, side by side ──────────────────────────────────────────────
export interface LimitRow { topic: string; usap: RefFact | null; upaa: RefFact | null }

export const PADDLE_LIMITS: LimitRow[] = [
  {
    topic: 'Length plus width',
    usap: { topic: 'Length plus width', value: 'No more than 24 in (60.96 cm), edge guard and butt cap included', doc: 'rulebook', section: '3.D.2' },
    upaa: { topic: 'Length plus width', value: 'No more than 24.0 in (61.0 cm), edge guard and butt cap included', doc: 'upaaSpecs', section: '3.1.1' },
  },
  {
    topic: 'Length',
    usap: { topic: 'Length', value: 'No more than 17 in (43.18 cm)', doc: 'rulebook', section: '3.D.2' },
    upaa: { topic: 'Length', value: 'No more than 17.0 in (43.2 cm), tip to end of handle', doc: 'upaaSpecs', section: '3.1.2' },
  },
  {
    topic: 'Thickness',
    usap: { topic: 'Thickness', value: 'No limit', doc: 'rulebook', section: '3.D.2' },
    upaa: { topic: 'Thickness', value: 'More than 6 mm and less than 24 mm across the hitting area; one face may vary by no more than 1 mm', doc: 'upaaSpecs', section: '3.1.3' },
  },
  {
    topic: 'Weight',
    usap: { topic: 'Weight', value: 'No limit', doc: 'rulebook', section: '3.D.3' },
    upaa: { topic: 'Weight', value: 'No more than 10 oz (283.5 g), grip and any added weight included', doc: 'upaaSpecs', section: '3.1.4' },
  },
  {
    topic: 'Power limit',
    usap: { topic: 'Power limit', value: 'PBCoR (paddle/ball coefficient of restitution) no higher than 0.44 from Nov 1, 2024, reduced to 0.43 from Nov 1, 2025', doc: 'esm', section: '2.E.6.f' },
    upaa: { topic: 'Power limit', value: 'Paddle Efficiency Factor (PEF) no higher than 0.385 when new, and never above 0.405 after the lab break-in or over the paddle\'s useful life', doc: 'upaaSpecs', section: '1.1' },
  },
  {
    topic: 'Spin',
    usap: { topic: 'Spin', value: 'Surface roughness: Rz averaging no more than 30 µm (no single reading above 33) and Rt averaging no more than 40 µm (none above 44), six directions per face; kinetic friction coefficient no higher than 0.1875', doc: 'esm', section: '2.E.2.a.1–2' },
    upaa: { topic: 'Spin', value: 'Spin rate no higher than 2,100 RPM over the paddle\'s useful life', doc: 'upaaSpecs', section: '1.1', note: "UPA-A's Paddle Testing web page gives the spin pass mark as 2,200 RPM at any angle. The two UPA-A sources disagree; the PDF is the later-dated rules document." },
  },
  {
    topic: 'Glare',
    usap: { topic: 'Glare', value: 'Face and edge guard no glossier than 80 GU, measured at 60°', doc: 'esm', section: '2.E.2.b' },
    upaa: { topic: 'Glare', value: 'Reflective or visually distracting materials discouraged; limits on "Regulated Colors" covering the face', doc: 'upaaSpecs', section: '3.3' },
  },
  {
    topic: 'Marking',
    usap: { topic: 'Marking', value: 'Brand and model name or number on the paddle, plus the "USA Pickleball Approved" seal or text', doc: 'rulebook', section: '3.D.1' },
    upaa: { topic: 'Marking', value: 'Brand and model name on the face, model number under the UPA-A certification stamp', doc: 'upaaSpecs', section: '3.2.1' },
  },
];

export const ALTERATIONS: RefFact[] = [
  { topic: 'Allowed changes (USAP)', value: 'Edge guard tape, weighted tape, adding or removing weights in a maker\'s own weight system, maker-made replacement grips or faces, grip-size inserts, grip wrap, name decals, and handwritten identification or autographs. Nothing else.', doc: 'rulebook', section: '3.D.6' },
  { topic: 'Decals and tape (USAP)', value: 'No higher than 1 in above the top of the grip and no more than 0.5 in in from the edge or edge guard.', doc: 'rulebook', section: '3.D.7' },
  { topic: 'Banned surface features (USAP)', value: 'Holes, cracks or delamination through the skin, rough texture, sandpaper qualities, rubber, moving parts that add head momentum, anti-skid or gritty paint, anything else that adds excessive spin, and reflective finishes.', doc: 'rulebook', section: '3.D.5' },
  { topic: 'Added weight (UPA-A)', value: 'Flat weighted tape on the outer perimeter, or weight fixed securely to the handle or butt cap. No other weight changes.', doc: 'upaaSpecs', section: '3.1.5' },
  { topic: 'Face changes (UPA-A)', value: 'No grit, adhesive, paint, resin or other substance added to the face to increase spin or contact time.', doc: 'upaaSpecs', section: '3.1.6' },
];

// ── What approval means ─────────────────────────────────────────────────────
export const APPROVAL_FACTS: RefFact[] = [
  { topic: 'USAP: whose job it is', value: 'Players must confirm their paddle shows "Pass" on the USA Pickleball Approved Paddle List.', doc: 'esm', section: '2.F.3' },
  { topic: 'USAP: caught before the match', value: 'Switch to a listed paddle, no penalty.', doc: 'esm', section: '2.F.3.a.1' },
  { topic: 'USAP: caught during the match', value: 'The player or team forfeits that match only.', doc: 'esm', section: '2.F.3.a.2' },
  { topic: 'USAP: caught after the match', value: 'The result stands.', doc: 'esm', section: '2.F.3.a.3' },
  { topic: 'USAP: older paddles', value: 'A paddle made before the seal requirement must still be on the approved list for sanctioned play.', doc: 'rulebook', section: '3.D.1' },
  { topic: 'USAP: over its whole life', value: 'A paddle must stay within every requirement for its useful life, including any gain from break-in or wear.', doc: 'esm', section: '2.F.2.a' },
  { topic: 'UPA-A: what counts', value: 'Every paddle in UPA professional play must be an Approved Model on the UPA-A list. Each Approved Model has its own model number.', doc: 'upaaSpecs', section: '1.2' },
  { topic: 'UPA-A: shapes and colors', value: 'Thickness, shape, edge design and handle length are structural differences and need their own model number. Color versions share the model\'s number, and all are decertified together if one is.', doc: 'upaaSpecs', section: '1.2' },
  { topic: 'UPA-A: how long it lasts', value: 'A model\'s certification, color versions included, expires 24 months after it was first certified.', doc: 'upaaSpecs', section: '1.2' },
  { topic: 'UPA-A: blackout versions', value: 'Brands without a PPA/MLP broadcast and marketing license must make a "blackout" version with no cosmetics, only brand, model name and model number under the stamp.', doc: 'upaaSpecs', section: '3.2.2' },
  { topic: 'UPA-A: spot checks', value: 'UPA-A buys popular paddles for compliance testing. If one fails, it tests five more; two or more failures can get the model decertified and removed from the list.', doc: 'upaaSpecs', section: '2.1' },
  { topic: 'Which events use which list', value: 'UPA-A certification is required in all pro divisions at PPA and MLP events, including the PPA Challenger Series, PPA Pro Qualifiers, PPA Tour Asia and PPA and MLP events in Australia. Amateur divisions accept a paddle on the current USA Pickleball list.', doc: 'upaaTesting', section: 'heading "2026 UPA-A Certification"' },
];

// ── Court, net and ball ─────────────────────────────────────────────────────
export const COURT_FACTS: RefFact[] = [
  { topic: 'Court size', value: '20 ft wide by 44 ft long (6.10 m by 13.41 m), the same for singles and doubles', doc: 'rulebook', section: '3.A.1' },
  { topic: 'How it is measured', value: 'To the outside edge of the perimeter and non-volley zone lines', doc: 'rulebook', section: '3.A.2' },
  { topic: 'Non-volley zone (the kitchen)', value: '7 ft deep on each side of the net, across the full 20 ft width; its lines are part of the zone', doc: 'rulebook', section: '3.A.4.c' },
  { topic: 'Line width', value: '2 in (5.08 cm), all one color that contrasts with the surface', doc: 'rulebook', section: '3.A.4.e' },
  { topic: 'Smallest playing surface', value: '30 ft by 60 ft (9.14 m by 18.29 m)', doc: 'rulebook', section: '3.A.3' },
  { topic: 'Recommended surface: new courts and tournaments', value: '34 ft by 64 ft (10.36 m by 19.5 m)', doc: 'rulebook', section: '3.A.3' },
  { topic: 'Recommended surface: stadium court', value: '50 ft by 80 ft (15.24 m by 24.38 m)', doc: 'rulebook', section: '3.A.3' },
];

export const NET_FACTS: RefFact[] = [
  { topic: 'Height at the center', value: '34 in, plus or minus 0.25 in (86.36 cm)', doc: 'rulebook', section: '3.B.7' },
  { topic: 'Height at the sidelines', value: '36 in, plus or minus 0.25 in (91.44 cm)', doc: 'rulebook', section: '3.B.6' },
  { topic: 'Post spacing', value: '22 ft, plus or minus 1 in, inside to inside; posts no more than 3 in across', doc: 'rulebook', section: '3.B.2' },
  { topic: 'Net size', value: 'At least 21 ft 9 in long and at least 30 in from bottom to top', doc: 'rulebook', section: '3.B.3' },
  { topic: 'Top edge', value: 'A 2 in white tape binding over a cord or cable', doc: 'rulebook', section: '3.B.4' },
  { topic: 'Center strap', value: 'Allowed, at the center of the net, to set the center height', doc: 'rulebook', section: '3.B.5' },
];

export const BALL_FACTS: RefFact[] = [
  { topic: 'Diameter', value: '2.87 to 2.97 in (7.29 to 7.54 cm), out of round by no more than 0.020 in', doc: 'esm', section: '2.D.3' },
  { topic: 'Weight', value: '0.78 to 0.935 oz (22.1 to 26.5 g)', doc: 'esm', section: '2.D.4' },
  { topic: 'Bounce', value: '30 to 34 in to the top of the ball when dropped from 78 in onto a granite plate, at 70°F ± 5°F', doc: 'esm', section: '2.D.5' },
  { topic: 'Compression', value: 'Average under 43 lbf, tested per ASTM F1888-09', doc: 'esm', section: '2.D.6' },
  { topic: 'Holes', value: '26 to 40 round holes', doc: 'esm', section: '2.D.8' },
  { topic: 'Surface and color', value: 'Smooth, untextured, one color apart from markings; a slight seam ridge is allowed', doc: 'esm', section: '2.D.1' },
  { topic: 'Indoor or outdoor', value: 'Every approved ball is legal indoors and outdoors; larger-hole balls are customarily used indoors, smaller-hole balls outdoors', doc: 'rulebook', section: '3.C.1 and Figure 3-2' },
  { topic: 'Tournament ball', value: 'The tournament director picks it, and it must be on USA Pickleball\'s approved ball list', doc: 'esm', section: '2.D.2' },
];

export const refUrl = (f: RefFact) => DOCS[f.doc].url;
const SHORT: Record<string, string> = { rulebook: 'USAP Rulebook', esm: 'USAP Equipment Standards Manual', upaaSpecs: 'UPA-A Paddle Specifications', upaaTesting: 'UPA-A Paddle Testing page', usapList: 'USAP Approved Paddle List', upaaList: 'UPA-A Certified Paddles List', upaaDelisted: 'UPA-A De-Listed Paddles' };
/** "USAP Rulebook §3.D.2" — the short citation printed beside a fact. */
export const refCite = (f: RefFact) => `${SHORT[f.doc] ?? DOCS[f.doc].title}${/^\d/.test(f.section) ? ` §${f.section}` : `, ${f.section}`}`;

/** The documents a page cites, in order, without repeats. */
export const docsFor = (facts: (RefFact | null)[]) => [...new Set(facts.filter(Boolean).map((f) => (f as RefFact).doc))].map((k) => DOCS[k]);

/** JSON-LD citations for a page's documents. */
export const citations = (docs: RefDoc[]) => docs.map((d) => ({ '@type': 'CreativeWork', name: `${d.title} (${d.edition})`, url: d.url, publisher: { '@type': 'Organization', name: d.publisher } }));
