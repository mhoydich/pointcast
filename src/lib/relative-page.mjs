/**
 * Does this page need its trailing slash?
 *
 * A hand-built page in public/<name>/index.html often names its own files
 * beside it (href="style.css", src="./app.js"). Those only resolve from
 * /<name>/. Opened as /<name>, the browser looks for /style.css, finds
 * nothing, and shows bare text. The middleware asks this before it serves a
 * page at the slashless address, and redirects to the slash when it says yes,
 * so nobody has to remember to add a new page to a list.
 */
const BASE = /<base\s[^>]*href\s*=/i;
// A relative value starts with a letter, digit, dot or underscore and has no scheme.
const ATTRIBUTE = /<(?:link|script|img|source|video|audio|track|image|use|iframe|object|embed|a|area|form)\b[^>]*?\s(?:src|href|poster|data|action)\s*=\s*(["'])(?![a-z][a-z0-9+.-]*:)[a-z0-9._][^"']*\1/i;
const IN_SCRIPT = /(?:\bfetch\(|\bimport\s*\(|\bfrom\s+|\bimport\s+|new Worker\(|new Audio\()\s*(["'`])\.{1,2}\//;

export function needsTrailingSlash(html) {
  const page = String(html || '');
  if (BASE.test(page)) return false;
  return ATTRIBUTE.test(page) || IN_SCRIPT.test(page);
}
