#!/usr/bin/env node
// The sister sites live in repositories of their own and go live from here, because the Cloudflare key is here.
// Each has a file in sister-sites/. How it works, in plain words: sister-sites/README.md.
//
//   node scripts/sister-sites.mjs which [before] [only]           the sites whose file changed since a commit
//   node scripts/sister-sites.mjs build <site> <folder>           fetch its commit, build it, look it over
//   node scripts/sister-sites.mjs ready <site> <folder>           look it over again and write its Cloudflare settings
//   node scripts/sister-sites.mjs still <site>                    stop if main says something else about it by now
//   node scripts/sister-sites.mjs project <site>                  ask Cloudflare what is live now (needs the key)
//   node scripts/sister-sites.mjs check <site> <folder> [address] compare an address with the folder, file by file
//
// Nothing here uploads. The workflow does that, in one line, with files that are already finished. "build" and "check"
// need no key, so anyone can run them anywhere.
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, lstatSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, relative, resolve, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const LIST = fileURLToPath(new URL('../sister-sites/', import.meta.url));
// The version PointCast itself is deployed with (cloudflare-pages.yml).
export const WRANGLER = 'wrangler@4.158.0';
const ACCOUNT = process.env.CLOUDFLARE_ACCOUNT_ID || '699061394cac705067bad6a7a4bd2db5';
// Cloudflare Pages: files in one deployment on this plan, and bytes in one file.
const MOST_FILES = 20000;
const MOST_BYTES = 25 * 1024 * 1024;
// Read by Cloudflare at upload, never served.
const NOT_SERVED = ['_headers', '_redirects', '_routes.json', '_worker.js'];

export const names = (list = LIST) => readdirSync(list).filter((f) => f.endsWith('.json')).map((f) => f.slice(0, -5)).sort();

/** What is wrong with a site's file. An empty list means it can be used. */
export function mistakes(site) {
  const wrong = [];
  const ask = (ok, words) => { if (!ok) wrong.push(words); };
  const inside = (path) => typeof path === 'string' && path !== '' && !path.startsWith('/') && !path.split('/').includes('..');
  ask(site.name, 'name is missing');
  ask(/^https:\/\/[a-z0-9.-]+$/.test(site.address || ''), 'address must be https://… with nothing after the name');
  ask(/^mhoydich\/[\w.-]+$/.test(site.repo || ''), 'repo must be one of mhoydich\'s');
  ask(/^[0-9a-f]{40}$/.test(site.commit || ''), 'commit must be the full 40-character hash, never a branch name');
  ask(inside(site.folder), 'folder must be inside the repository');
  ask(inside(site.output), 'output must be inside the folder');
  ask(typeof site.build === 'string' && site.build, 'build is missing');
  ask(/^[a-z0-9-]+$/.test(site.project || ''), 'project must be the name of the Cloudflare Pages project');
  ask(Number.isInteger(site.atLeast) && site.atLeast > 0, 'atLeast must say how many files the site has at least');
  ask(site.pages?.['/'], 'pages must say what the home page says');
  for (const [path, why] of Object.entries(site.leaveOut || {})) {
    ask(/^\/.+\/$/.test(path) && !path.includes('..') && typeof why === 'string' && why, `leaveOut ${path} must be a folder like /this/ with the reason`);
  }
  for (const [name, value] of Object.entries(site.settings || {})) {
    ask(/^[A-Z][A-Z0-9_]*$/.test(name) && typeof value === 'string', `setting ${name} must be a capital-letter name with text`);
    // This file and the site's scripts are public. A secret would be public too.
    ask(!/KEY|SECRET|TOKEN|PASSWORD|PRIVATE/.test(name), `setting ${name} looks like a secret; settings are public`);
  }
  return wrong;
}

export function read(name, list = LIST) {
  if (!names(list).includes(name)) throw new Error(`No sister-sites/${name}.json. There are: ${names(list).join(', ')}`);
  const site = JSON.parse(readFileSync(join(list, `${name}.json`), 'utf8'));
  const wrong = mistakes(site);
  if (wrong.length) throw new Error(`sister-sites/${name}.json: ${wrong.join('; ')}`);
  return site;
}

/** Which sites to do. On a pull request, a change to the machinery itself tries all of them. */
export function which({ before = '', only = '', pull = false, all = names(), changed }) {
  if (only && only !== 'all') {
    if (!all.includes(only)) throw new Error(`No site called ${only}. There are: ${all.join(', ')}`);
    return [only];
  }
  if (only === 'all' || !before) return all;
  const files = changed(before);
  if (!files) return all; // The commit isn't here to compare with. Doing one that didn't change is harmless.
  if (pull && files.some((f) => /^(scripts|\.github\/workflows)\/sister-sites\./.test(f))) return all;
  return all.filter((name) => files.includes(`sister-sites/${name}.json`));
}

/** Every file under a folder. A link is refused: it could point at something outside the site. */
export function filesIn(folder, start = folder) {
  return readdirSync(folder).sort().flatMap((name) => {
    const path = join(folder, name);
    const kind = lstatSync(path);
    if (kind.isDirectory()) return filesIn(path, start);
    if (!kind.isFile()) throw new Error(`${relative(start, path)} is a link, not a file`);
    return [relative(start, path).split(sep).join('/')];
  });
}

/** /two-bells/ → two-bells/index.html, and back again. */
export const fileFor = (path) => (path.endsWith('/') ? `${path.slice(1)}index.html` : path.slice(1));
export function pathFor(file) {
  if (file === 'index.html') return '/';
  const page = file.endsWith('/index.html') ? file.slice(0, -10) : file.endsWith('.html') ? file.slice(0, -5) : file;
  return `/${page.split('/').map(encodeURIComponent).join('/')}`;
}

/** The home page's own script, where a built site keeps its settings. */
export function mainScript(html) {
  return [...html.matchAll(/<script\b[^>]*\bsrc="([^"]+)"/g)].map((m) => m[1]).find((src) => src.startsWith('/') || src.startsWith('./'))?.replace(/^\.?\//, '');
}

/**
 * Takes out the pages that are merged but not okayed for the real address, and their lines in the sitemap. If one was up
 * before, Cloudflare can go on serving its files from some places for a week. A redirect to the folder above comes before
 * those old copies, everywhere at once.
 */
export function leaveOut(site, folder) {
  const paths = Object.keys(site.leaveOut || {});
  if (!paths.length) return;
  for (const path of paths) {
    const at = join(folder, path);
    if (!existsSync(at)) throw new Error(`leaveOut names ${path}, but the site has no such folder. Take it off the list.`);
    rmSync(at, { recursive: true });
  }
  const rules = join(folder, '_redirects');
  const lines = paths.flatMap((path) => { const above = path.replace(/[^/]+\/$/, ''); return [`${path.slice(0, -1)} ${above} 302`, `${path}* ${above} 302`]; });
  writeFileSync(rules, `${lines.join('\n')}\n${existsSync(rules) ? readFileSync(rules, 'utf8') : ''}`);
  const map = join(folder, 'sitemap.xml');
  if (existsSync(map)) {
    const gone = paths.map((path) => `<loc>${site.address}${path}`);
    writeFileSync(map, readFileSync(map, 'utf8').replace(/\s*<url>[\s\S]*?<\/url>/g, (one) => (gone.some((loc) => one.includes(loc)) ? '' : one)));
  }
}

/** What is wrong with a finished site. An empty list means it can go up. */
export function lookOver(site, folder) {
  const files = filesIn(folder);
  const served = files.filter((f) => !NOT_SERVED.includes(f.split('/')[0]));
  const wrong = [];
  if (served.length < site.atLeast) wrong.push(`only ${served.length} files; there should be at least ${site.atLeast}`);
  if (served.length > MOST_FILES) wrong.push(`${served.length} files; Cloudflare takes ${MOST_FILES}`);
  for (const file of served) if (lstatSync(join(folder, file)).size > MOST_BYTES) wrong.push(`${file} is over 25 MB`);
  const text = (file) => (files.includes(file) ? readFileSync(join(folder, file), 'utf8') : null);
  for (const [path, says] of Object.entries(site.pages)) {
    const page = text(fileFor(path));
    if (page === null) wrong.push(`${path} is missing`);
    else if (!page.includes(says)) wrong.push(`${path} doesn't say "${says}"`);
  }
  if (site.script) {
    const script = text(mainScript(text('index.html') || '') || '');
    if (script === null) wrong.push('the home page\'s script is missing');
    else {
      for (const says of site.script.says || []) if (!script.includes(says)) wrong.push(`the script doesn't have ${says}`);
      for (const never of site.script.never || []) if (script.includes(never)) wrong.push(`the script has ${never}`);
    }
  }
  for (const path of Object.keys(site.leaveOut || {})) if (files.some((f) => `/${f}`.startsWith(path))) wrong.push(`${path} should have been left out`);
  // A sitemap that sends search engines to a page that isn't there.
  for (const [, path] of (text('sitemap.xml') || '').matchAll(/<loc>https?:\/\/[^/<]+([^<?#]*)/g)) {
    const file = fileFor(decodeURIComponent(path || '/'));
    if (![file, `${file}.html`, `${file}/index.html`].some((f) => files.includes(f))) wrong.push(`the sitemap names ${path}, which isn't there`);
  }
  // Only a site we gave a server side may have one, and only as the single file we compiled.
  if (site.wrangler && !files.includes('_worker.js')) wrong.push('the server side is missing');
  if (!site.wrangler && files.includes('_worker.js')) wrong.push('it has a server side nobody asked for');
  if (files.some((f) => f.startsWith('_worker.js/'))) wrong.push('its server side is a folder, not one file');
  return wrong;
}

/** JSON with comments, as wrangler.jsonc is. Text in quotes is left alone. */
export const plain = (jsonc) => JSON.parse(jsonc.replace(/("(?:\\.|[^"\\])*")|\/\/[^\n]*|\/\*[\s\S]*?\*\//g, (_, quoted) => quoted || '').replace(/,(\s*[}\]])/g, '$1'));

const sorted = (value) => (Array.isArray(value) ? value.map(sorted) : value && typeof value === 'object'
  ? Object.fromEntries(Object.keys(value).filter((k) => k !== '$schema').sort().map((k) => [k, sorted(value[k])])) : value);
export const same = (a, b) => JSON.stringify(sorted(a)) === JSON.stringify(sorted(b));

const run = (command, args, options = {}) => execFileSync(command, args, { stdio: ['ignore', 'inherit', 'inherit'], ...options });
const tell = (command, args) => execFileSync(command, args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();

/** Fetch the commit, build it and leave the finished files in folder/public. Runs the site's code, so never with a key. */
function build(name, folder) {
  if (process.env.CLOUDFLARE_API_TOKEN) throw new Error('There is a Cloudflare key here. Building runs the site\'s code, so build where there is none.');
  const site = read(name);
  const work = mkdtempSync(join(tmpdir(), `${name}-`));
  try {
    // Only its main branch is fetched. GitHub would hand over any commit by its hash, a stranger's fork included.
    run('git', ['clone', '-q', '--filter=blob:none', '--no-checkout', '--single-branch', `https://github.com/${site.repo}`, work]);
    try { tell('git', ['-C', work, 'merge-base', '--is-ancestor', site.commit, 'HEAD']); } catch {
      throw new Error(`${site.commit.slice(0, 8)} isn't on the main branch of ${site.repo}. Merge it there first.`);
    }
    run('git', ['-C', work, 'checkout', '-q', '--detach', site.commit]);
    const home = join(work, site.folder);
    // Packages are unpacked, never allowed to run something of their own while they're installed.
    run('npm', ['ci', '--ignore-scripts', '--no-audit', '--no-fund'], { cwd: home });
    run('bash', ['-euo', 'pipefail', '-c', site.build], { cwd: home, env: { ...process.env, ...site.settings } });
    const out = join(resolve(folder), 'public');
    rmSync(resolve(folder), { recursive: true, force: true });
    mkdirSync(out, { recursive: true });
    cpSync(join(home, site.output), out, { recursive: true, verbatimSymlinks: true });
    leaveOut(site, out);
    if (site.wrangler) {
      const own = ['wrangler.jsonc', 'wrangler.json'].map((f) => join(home, f)).find(existsSync);
      if (!own || !same(plain(readFileSync(own, 'utf8')), site.wrangler)) {
        throw new Error(`The Cloudflare settings in ${site.repo} and in sister-sites/${name}.json differ. If the change is meant, make it here too.`);
      }
      const worker = join(work, '.sister-worker');
      run('npx', ['--yes', WRANGLER, 'pages', 'functions', 'build', 'functions', '--outdir', worker,
        '--output-routes-path', join(out, '_routes.json'), '--build-output-directory', out,
        '--compatibility-date', site.wrangler.compatibility_date,
        ...(site.wrangler.compatibility_flags || []).flatMap((flag) => ['--compatibility-flags', flag])], { cwd: home });
      cpSync(join(worker, 'index.js'), join(out, '_worker.js'));
    }
    const wrong = lookOver(site, out);
    if (wrong.length) throw new Error(`${site.name} isn't right: ${wrong.join('; ')}`);
    console.log(`${site.name}: ${filesIn(out).length} files from ${site.repo} at ${site.commit.slice(0, 8)}, looked over`);
  } finally {
    rmSync(work, { recursive: true, force: true });
  }
}

/** Before the key comes near: only finished files, and the settings written from our own list, not from the build. */
export function ready(name, folder, list = LIST) {
  const site = read(name, list);
  const beside = readdirSync(folder).filter((f) => f !== 'public');
  if (beside.length) throw new Error(`Only public/ should be here, but there is also ${beside.join(', ')}`);
  const wrong = lookOver(site, join(folder, 'public'));
  if (wrong.length) throw new Error(`${site.name} isn't right: ${wrong.join('; ')}`);
  if (site.wrangler) writeFileSync(join(folder, 'wrangler.json'), `${JSON.stringify(site.wrangler, null, 2)}\n`);
  return site;
}

/** Two changes merged close together: the older one must not go up last. The newer one has a run of its own. */
export function still(name, site, now) {
  if (!same(now, site)) throw new Error(`main says something newer about ${site.name} by now, so this one stops here. The newer change has a run of its own.`);
}
const onMain = (name) => {
  run('git', ['fetch', '-q', '--depth', '1', 'origin', 'main']);
  return JSON.parse(tell('git', ['show', `FETCH_HEAD:sister-sites/${name}.json`]));
};

/** What Cloudflare has for this project. Its answer holds the project's settings, so only two facts are ever printed. */
async function project(name) {
  const site = read(name);
  const reply = await fetch(`https://api.cloudflare.com/client/v4/accounts/${ACCOUNT}/pages/projects/${site.project}`,
    { headers: { authorization: `Bearer ${process.env.CLOUDFLARE_API_TOKEN}` } });
  if (!reply.ok) throw new Error(`Cloudflare answered ${reply.status} for ${site.project}: the key may not be allowed on it, or it has another name`);
  const { result } = await reply.json();
  if (result.production_branch !== 'main') throw new Error(`${site.project} goes live from the branch "${result.production_branch}", not main`);
  return String(result.canonical_deployment?.deployment_trigger?.metadata?.commit_hash || '').slice(0, 8) || 'unknown';
}

const pause = (ms) => new Promise((done) => setTimeout(done, ms));

/**
 * Every file at an address against the folder, and what the server side answers. A new version takes a moment to reach
 * everyone, so whatever is wrong is asked again, for two minutes at most.
 */
export async function check(site, folder, address = site.address, { get = fetch, wait = pause, tries = 12 } = {}) {
  const files = filesIn(folder).filter((f) => !NOT_SERVED.includes(f));
  const sameAs = (file) => (reply, body) => (reply.status !== 200 ? `answered ${reply.status}`
    : body.equals(readFileSync(join(folder, file))) ? null : 'is not the file we built');
  const right = ({ status = 200, type, says }) => (reply, body) => {
    const kind = reply.headers.get('content-type') || 'nothing';
    if (reply.status !== status) return `answered ${reply.status}, not ${status}`;
    if (type && !kind.startsWith(type)) return `is ${kind}, not ${type}`;
    return says && !body.toString('utf8').includes(says) ? `doesn't say ${says}` : null;
  };
  let asked = [...files.map((file) => ({ path: pathFor(file), judge: sameAs(file) })),
    ...(site.answers || []).map((answer) => ({ path: answer.path, judge: right(answer) }))];
  for (let round = 1; ; round += 1) {
    const wrong = [];
    const queue = [...asked];
    await Promise.all(Array.from({ length: 6 }, async () => {
      for (let one = queue.shift(); one; one = queue.shift()) {
        try {
          const reply = await get(`${address}${one.path}`, { headers: { 'cache-control': 'no-cache' }, redirect: 'manual', signal: AbortSignal.timeout(30000) });
          one.words = one.judge(reply, Buffer.from(await reply.arrayBuffer()));
        } catch (error) { one.words = `gave no answer (${error.cause?.code || error.name})`; }
        if (one.words) wrong.push(one);
      }
    }));
    if (!wrong.length || round >= tries) return { files: files.length, wrong: wrong.map((one) => `${one.path} ${one.words}`).sort() };
    asked = wrong;
    await wait(10000);
  }
}

async function main([command, name, folder, address]) {
  if (command === 'which') {
    const changed = (before) => { try { return tell('git', ['diff', '--no-renames', '--name-only', before, 'HEAD']).split('\n'); } catch { return null; } };
    console.log(`sites=${JSON.stringify(which({ before: name, only: folder, pull: process.env.GITHUB_EVENT_NAME === 'pull_request', changed }))}`);
  } else if (command === 'build') build(name, folder);
  else if (command === 'ready') {
    const site = ready(name, folder);
    console.log(`project=${site.project}\ncommit=${site.commit}\naddress=${site.address}\nname=${site.name}`);
  } else if (command === 'still') {
    still(name, read(name), onMain(name));
    console.log('main still says the same');
  } else if (command === 'project') console.log(`was=${await project(name)}`);
  else if (command === 'check') {
    const site = read(name);
    const { files, wrong } = await check(site, join(folder, 'public'), address);
    if (wrong.length) throw new Error(`${address || site.address}: ${wrong.length} of ${files} wrong\n${wrong.slice(0, 20).join('\n')}`);
    console.log(`${address || site.address}: all ${files} files are the ones we built${site.answers ? `, and ${site.answers.length} answers are right` : ''}`);
  } else throw new Error('Say which, build, ready, still, project or check. The top of this file explains them.');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main(process.argv.slice(2)).catch((error) => { console.error(`::error title=Sister sites::${error.message.replace(/\n/g, '%0A')}`); process.exit(1); });
}
