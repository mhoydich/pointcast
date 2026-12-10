#!/usr/bin/env python3
"""List, and with --apply delete, GitHub branches whose work is already in main.

Standard library only. Needs git and an authenticated gh CLI.

  python3 scripts/prune-remote-branches.py                     # dry run: report, write delete.tsv and keep.tsv
  python3 scripts/prune-remote-branches.py --apply delete.tsv  # delete the branches in that file that still qualify
  python3 scripts/prune-remote-branches.py --self-test         # rehearse all of it on throwaway local repositories

A branch qualifies only when every one of these holds:
  - it is not the default branch, not protected, and no workflow file names it;
  - no open pull request uses it as its head or as its base;
  - either a pull request from it was merged into the default branch, nothing
    was pushed to it afterwards, that merge commit is still in the default
    branch's history and GitHub holds the branch's commit under
    refs/pull/<number>/head; or every commit on it is already in the default
    branch;
  - that merge, or that tip commit, is at least --min-age-days old by GitHub's
    clock, and the branch itself was not pushed, created or merged into on
    GitHub in that time.

Everything else is kept, with the reason written to keep.tsv. A run stops
when GitHub's answers are incomplete or wrong in a way it can see: the list of
pull requests lacks one that has a git ref, the activity feed ends before the
age window starts, the list of branches, of pull requests or of workflow files
is empty, a workflow file's text does not match the id its folder listing
gives, or a later look finds no open pull requests although there were some.

Deleting takes two steps. A dry run writes delete.tsv. --apply takes such a
file (read it first; remove a row to hold that branch) and deletes only the
branches it names that qualify again at that moment, at the same commit. A
branch that qualifies but is not in the file is left alone.

Each delete is a lease: GitHub refuses it if the branch moved after it was
read. Open pull requests are read again before every batch. restore.tsv gets
a row for every listed branch before its delete is sent, with the command
that brings the branch back, and is corrected against GitHub's own branch
list afterwards. A delete that was sent and not confirmed stays "unknown",
with its command, while the branch is still listed: it can go through later,
and the next run shows what became of it. GitHub keeps a merged pull
request's commits under refs/pull/<number>/head, and the other deleted tips
are commits of main. refs-before.tsv records every branch and pull request
ref as the run found it.
"""
import argparse
import contextlib
from datetime import datetime, timezone
from email.utils import format_datetime, parsedate_to_datetime
import hashlib
import io
import json
import os
from pathlib import Path
import re
import shlex
import subprocess
import sys
import tempfile
import traceback
from urllib.parse import quote

DEFAULT_REPO = 'mhoydich/pointcast'
BATCH = 50
DAY = 86400
MIN_AGE_DAYS = 7
PATIENCE = 300  # seconds to wait for one git or gh call
GONE = 'not on GitHub when this run started'
DELETE_COLUMNS = ('branch', 'commit', 'why it qualifies', 'where GitHub keeps the commit')
KEEP_COLUMNS = ('branch', 'commit', 'why it is kept')
RESTORE_COLUMNS = ('branch', 'commit', 'outcome', 'detail', 'command that brings it back')
# Variables that point git at another repository. A run must not inherit them from the shell that started it,
# nor the ones that make git write a trace into the output this script reads.
ELSEWHERE = ('GIT_DIR', 'GIT_WORK_TREE', 'GIT_INDEX_FILE', 'GIT_OBJECT_DIRECTORY', 'GIT_ALTERNATE_OBJECT_DIRECTORIES',
             'GIT_COMMON_DIR', 'GIT_GRAFT_FILE', 'GIT_SHALLOW_FILE', 'GIT_NAMESPACE', 'GIT_PREFIX',
             'GIT_REPLACE_REF_BASE')
NO_LOGIN = (r'terminal prompts disabled|Authentication failed|could not read Username|Permission denied|'
            r'Permission to \S+ denied|returned error: 403|publickey|Could not read from remote repository')


def without_login(text):
    """The text with the user:password@ part of any https URL removed, for the screen and the log."""
    return re.sub(r'(https?://)[^/@\s]*@', r'\1', text)


def surroundings(env=None):
    """The environment git and gh are run in."""
    settings = {name: value for name, value in os.environ.items()
                if name not in ELSEWHERE and not name.startswith(('GIT_TRACE', 'GIT_CURL_VERBOSE'))}
    # No terminal prompt: git fails at once when it has no saved login, instead of waiting unseen.
    # English messages and no forced colour: this script reads the output. SHA-1 for the repositories it makes.
    settings.update(GIT_TERMINAL_PROMPT='0', LC_ALL='C', CLICOLOR_FORCE='0', GIT_DEFAULT_HASH='sha1')
    settings.update(env or {})
    settings.pop('GH_FORCE_TTY', None)
    return settings


def run(cmd, check=True, cwd=None, env=None):
    """Run git or gh to the end and return the finished process."""
    try:
        proc = subprocess.run(cmd, cwd=cwd, env=surroundings(env), capture_output=True, encoding='utf-8',
                              errors='replace', timeout=PATIENCE)
    except FileNotFoundError:
        raise SystemExit(f'FAILED: {cmd[0]} is not installed, or not on PATH') from None
    except subprocess.TimeoutExpired:
        proc = subprocess.CompletedProcess(cmd, 124, '', f'fatal: no answer within {PATIENCE} seconds')
    except OSError as error:
        raise SystemExit(f'FAILED: could not start {cmd[0]}: {error.strerror or error}') from None
    if check and proc.returncode != 0:
        raise SystemExit(without_login(f"FAILED ({proc.returncode}): {' '.join(cmd)}\n{proc.stderr.strip()}"))
    return proc


def gh(path, *flags):
    """What `gh api` prints for one REST path."""
    return run(['gh', 'api'] + list(flags) + [path]).stdout


def parsed(text, what):
    """A JSON answer of GitHub's, or a plain stop when it is something else, such as a proxy's page."""
    try:
        return json.loads(text)
    except ValueError:
        raise SystemExit(f"FAILED: GitHub's answer for {what} is not JSON; run again") from None


def blob_id(text):
    """git's id for a file holding this text, the "sha" that GitHub's folder listing gives for it."""
    data = text.encode('utf-8')
    return hashlib.sha1(b'blob %d\0' % len(data) + data).hexdigest()


def split_headers(response):
    """One `gh api -i` response: the header lines and the body."""
    blank = re.search(r'\r?\n\r?\n', response)
    if not blank:
        raise SystemExit('FAILED: could not find the end of the headers in a gh api -i response')
    return response[:blank.start()], response[blank.end():]


def split_page(response):
    """One `gh api -i` response: the path of the next page (None on the last) and the items."""
    headers, body = split_headers(response)
    # Link: <url>; rel="next", <url>; rel="last". Other parameters may stand before rel, and the quotes may be missing.
    following = re.search(r'<https?://[^/>]+/([^>]+)>(?:\s*;\s*[^,;]*)*?\s*;\s*rel\s*=\s*"?next"?(?=[\s,;]|$)',
                          headers, re.I)
    items = parsed(body, 'a page of a list')
    if not isinstance(items, list):
        raise SystemExit('FAILED: a paged GitHub response did not hold a list')
    return (following.group(1) if following else None), items


def pages(path):
    """The pages of a REST list, one at a time. Follows GitHub's own link to the next page."""
    seen = set()
    while path:
        if path in seen:
            raise SystemExit('FAILED: GitHub sent the same page of a list twice; run again')
        seen.add(path)
        path, items = split_page(gh(path, '-i'))
        yield items


def gh_list(path):
    """Every item of a paged REST list, whatever size the pages are."""
    return [item for page in pages(f"{path}{'&' if '?' in path else '?'}per_page=100") for item in page]


def timestamp(iso):
    """Seconds since 1970 for one of GitHub's times, such as 2026-12-01T08:00:00Z."""
    try:  # fractions of a second are dropped; Z or an offset such as +01:00 says which zone
        return datetime.strptime(re.sub(r'\.\d+', '', iso), '%Y-%m-%dT%H:%M:%S%z').timestamp()
    except (TypeError, ValueError):
        raise SystemExit(f'FAILED: GitHub sent a time this script cannot read: {iso!r}') from None


def repository(repo):
    """The repository's settings and the time by GitHub's own clock, from one answer."""
    headers, body = split_headers(gh(f'repos/{repo}', '-i'))
    stamp = re.search(r'^date:[ \t]*([^\r\n]+)', headers, re.I | re.M)
    try:
        when = parsedate_to_datetime(stamp.group(1).strip())
    except (AttributeError, TypeError, ValueError):
        raise SystemExit("FAILED: GitHub's answer does not say what time it is, so the age rules cannot be "
                         'checked; run again') from None
    return parsed(body, 'the repository'), (when if when.tzinfo else when.replace(tzinfo=timezone.utc)).timestamp()


def slim_pull(pull):
    head_repo = (pull.get('head') or {}).get('repo') or {}
    return {
        'number': pull['number'],
        'open': pull['state'] == 'open',
        'merged_at': timestamp(pull['merged_at']) if pull.get('merged_at') else None,
        'merge_commit': pull.get('merge_commit_sha'),
        'base': pull['base']['ref'],
        'head': pull['head']['ref'],
        'head_sha': pull['head']['sha'],
        'head_repo': (head_repo.get('full_name') or '').lower(),
    }


def open_pull_refs(repo):
    """Every branch name an open pull request uses right now, as head or as base.

    Newest change first, so the pull requests opened or reopened a moment ago are on the first page.
    """
    pulls = [slim_pull(p) for p in gh_list(f'repos/{repo}/pulls?state=open&sort=updated&direction=desc')]
    return {p['head'] for p in pulls} | {p['base'] for p in pulls}, pulls


def remote_refs(remote, *patterns):
    """{ref: commit} for the refs on the remote that match the patterns."""
    refs = {}
    for line in run(['git', 'ls-remote', remote] + list(patterns)).stdout.split('\n'):
        if line:
            sha, ref = line.split('\t', 1)
            refs[ref] = sha
    return refs


def remote_heads(remote):
    """{branch: commit} for every branch on the remote."""
    return {ref[len('refs/heads/'):]: sha for ref, sha in remote_refs(remote, 'refs/heads/*').items()
            if ref.startswith('refs/heads/')}


def recent_activity(repo, since, created):
    """Branches whose ref changed on GitHub at or after `since`, with the time of the latest change.

    The activity feed lists pushes, force pushes, creations, deletions and merges
    into a branch, newest first. Reading stops a day past `since`. A feed that
    ends sooner was cut short, unless the repository itself is younger than that.
    """
    recent = {}
    for events in pages(f'repos/{repo}/activity?per_page=100'):
        for event in events:
            when = timestamp(event['timestamp'])
            if when >= since and event['ref'].startswith('refs/heads/'):
                branch = event['ref'][len('refs/heads/'):]
                recent[branch] = max(recent.get(branch, 0), when)
        if events and timestamp(events[-1]['timestamp']) < since - DAY:
            return recent
    if created is None or created < since - DAY:
        raise SystemExit('FAILED: the activity feed from GitHub ended before it reached the start of the age '
                         'window, so the "changed on GitHub" rule cannot be checked; run again')
    return recent


def branch_filters(text):
    """Every word that may be an entry of a `branches:` or `branches-ignore:` filter in one workflow file.

    No YAML is parsed. From each such key the words up to the next line that
    starts another key are taken, whatever the layout, and likewise the words
    after an anchor that such a filter refers to. Each word is taken as
    written, and as YAML reads it between quotes. That takes too much rather
    than too little: a word too many only ever keeps a branch.
    """
    lines = [re.sub(r'(^|[ \t])#.*', '', line.rstrip('\r')) for line in text.split('\n')]
    another_key = re.compile(r'[ \t-]*["\']?[\w.-]+["\']?[ \t]*:(?:[ \t]|$)')

    def after(at, column):
        """The words from one place up to the next line that starts another key."""
        window = [lines[at][column:]]
        for below in lines[at + 1:]:
            if another_key.match(below):
                break
            window.append(below)
        return ' '.join(window).split()

    def unescaped(word):
        """The word as YAML reads it between double quotes: \\x2a, \\u002a, and a backslash before \\ " or /."""
        def character(found):
            code = found.group(1)
            try:
                return chr(int(code[1:], 16)) if code[0] in 'xuU' else code
            except (ValueError, OverflowError):
                return found.group()
        return re.sub(r'\\(x[0-9a-fA-F]{2}|u[0-9a-fA-F]{4}|U[0-9a-fA-F]{8}|[\\"/])', character, word)

    anchors, waiting = {}, []
    for at, line in enumerate(lines):
        for found in re.finditer(r'&([^\s,\[\]{}]+)', line):
            anchors.setdefault(found.group(1), (at, found.end()))
        for found in re.finditer(r'(?<![\w-])branches(?:-ignore)?["\']?[ \t]*(?::|$)', line):
            waiting += after(at, found.end())
    entries, followed = set(), set()
    while waiting:
        for piece in waiting.pop().split(':'):  # no branch name holds a colon
            for part in [piece] + piece.split(','):
                lead = len(part) - len(part.lstrip('[{(\'"'))
                tail = len(part) - len(part.rstrip(']})\'",'))
                for start in range(lead + 1):  # every way of taking the brackets, quotes and commas off
                    for stop in range(tail + 1):
                        entry = part[start:len(part) - stop]
                        entries.update((entry, entry.replace("''", "'"), unescaped(entry)))
                        if entry[:1] == '*' and entry[1:] in anchors and entry[1:] not in followed:
                            followed.add(entry[1:])  # an alias: the filter is written where its anchor stands
                            waiting += after(*anchors[entry[1:]])
    return entries


def filter_regex(pattern):
    """A regular expression at least as wide as one GitHub branch filter, so the guard errs towards keeping."""
    body = pattern[1:] if pattern.startswith('!') else pattern  # a filter that excludes still names its branches
    atoms = []  # [expression, repeat]
    # A set of characters holds no bracket and no quote: `['a-[0-9]` is the start of a list, not one wide set.
    for found in re.finditer(r'''\\.|/?\*\*+/?|\*|\[[^\]\['"]*\]|.''', body):
        part = found.group()
        if part[0] == '\\' and len(part) == 2:  # an escaped character stands for itself
            atoms.append([re.escape(part[1]), ''])
        elif part[0] == '[' and len(part) > 1:  # [a-z0-9]: any one character will do
            atoms.append(['.', ''])
        elif '**' in part and part[0] == part[-1] == '/':  # a/**/b: any depth of folders, none included
            atoms.append(['(?:/(?:.*/)?)', ''])
        elif '**' in part and part[-1] == '/' and found.start() == 0:  # **/b
            atoms.append(['(?:(?:.*/)?)', ''])
        elif '**' in part and part[0] == '/' and found.end() == len(body):  # a/**
            atoms.append(['(?:(?:/.*)?)', ''])
        elif '*' in part:
            atoms.append(['.', '*'])
        elif part in '?+' and atoms:  # GitHub: zero or one, or one or more, of the character before
            if atoms[-1][1] != part:
                atoms[-1][1] = part if not atoms[-1][1] else '*'
        else:
            atoms.append([re.escape(part), ''])
    return re.compile(''.join(expression + repeat for expression, repeat in atoms))


def workflow_guard(texts):
    """Return a function saying whether any workflow file names a branch.

    It errs towards keeping. The name appearing anywhere in a workflow file
    counts (so refs/heads/<name>, origin/<name> and URLs do), and so does a
    match with a word of a `branches:` or `branches-ignore:` filter.
    """
    entries = set()
    for text in texts:
        entries |= branch_filters(text)
    # An entry that is only wildcards runs on every branch; it does not depend on one.
    wide = [filter_regex(entry) for entry in entries if entry.strip('*/!')]
    joined = '\n'.join(texts)

    def names(branch):
        return branch in joined or any(expression.fullmatch(branch) for expression in wide)

    return names


def classify(heads, default, protected, pulls, main_commits, names_in_workflow, recent, repo, now, min_age_days,
             refs=None):
    """Decide every branch.

    Returns {branch: (action, reason, source, tip)}. action is 'delete' or
    'keep'. For a delete, source says where GitHub still holds the tip commit
    afterwards: 'refs/pull/<number>/head', or the default branch's name. With
    refs, the remote's {ref: commit}, that pull request ref must hold the tip.
    """
    repo = repo.lower()
    min_age = min_age_days * DAY
    open_heads = {p['head'] for p in pulls if p['open']}  # a fork's branch of the same name counts too
    open_bases = {p['base'] for p in pulls if p['open']}
    by_head = {}
    for pull in pulls:
        if pull['head_repo'] == repo and not pull['open']:
            by_head.setdefault(pull['head'], []).append(pull)

    def keep(reason):
        return ('keep', reason, '')

    verdicts = {}
    for branch, tip in heads.items():
        own = by_head.get(branch, [])
        merged = [p for p in own if p['merged_at'] is not None]
        landed = [p for p in merged
                  if p['head_sha'] == tip and p['base'] == default and p['merge_commit'] in main_commits]
        held = [p for p in landed if refs is None or refs.get(f"refs/pull/{p['number']}/head") == tip]
        fresh = [p for p in merged if p['head_sha'] == tip and now - p['merged_at'] < min_age]
        if branch == default:
            verdict = keep('default branch')
        elif branch in protected:
            verdict = keep('protected branch')
        elif branch in open_heads:
            verdict = keep('has an open pull request')
        elif branch in open_bases:
            verdict = keep('base of an open pull request')
        elif names_in_workflow(branch):
            verdict = keep('named in a workflow file')
        elif now - recent.get(branch, 0) < min_age:
            verdict = keep(f'branch changed on GitHub less than {min_age_days} days ago')
        elif fresh:  # whatever it merged into, and whether or not that merge is still in the default branch
            verdict = keep(f'merged less than {min_age_days} days ago')
        elif held:
            newest = max(held, key=lambda p: p['merged_at'])
            verdict = ('delete', f"pull request #{newest['number']} merged into {default}; nothing pushed since",
                       f"refs/pull/{newest['number']}/head")
        elif tip in main_commits:
            if now - main_commits[tip] < min_age:
                verdict = keep(f'tip is a commit made on {default} less than {min_age_days} days ago')
            else:
                verdict = ('delete', f'every commit is already in {default}', default)
        elif landed:
            verdict = keep("GitHub does not hold this commit under the merged pull request's refs/pull/<number>/head")
        elif any(p['head_sha'] == tip and p['base'] != default for p in merged):
            verdict = keep(f'pull request merged into another branch, not {default}')
        elif any(p['head_sha'] == tip for p in merged):
            verdict = keep(f'merge commit is no longer in {default}')
        elif merged:
            verdict = keep('commits pushed after its pull request merged')
        elif own:
            verdict = keep('pull request closed without merging')
        else:
            verdict = keep(f'no pull request; has commits that are not in {default}')
        verdicts[branch] = verdict + (tip,)
    return verdicts


def read_reviewed(path):
    """{branch: (commit, where GitHub keeps it)} from a delete.tsv that an earlier dry run wrote."""
    try:
        text = Path(path).read_text(encoding='utf-8-sig')
    except (OSError, UnicodeError) as error:
        raise SystemExit(f'FAILED: cannot read {path}: {error}') from None
    rows = [(number, line.rstrip('\r')) for number, line in enumerate(text.split('\n'), 1) if line.strip()]
    if not rows or rows[0][1].rstrip().split('\t') != list(DELETE_COLUMNS):  # spaces after it are let pass
        raise SystemExit(f'FAILED: {path} does not start with the header line of a delete.tsv ('
                         f'{" <TAB> ".join(DELETE_COLUMNS)}); --apply takes the delete.tsv that a dry run wrote')
    listed = {}
    for number, line in rows[1:]:
        cells = line.split('\t')
        # no branch name is empty or holds a space or a control character
        if len(cells) < 2 or not re.fullmatch(r'[^\x00-\x20\x7f]+', cells[0]) or not re.fullmatch(r'[0-9a-f]{40}', cells[1]):
            raise SystemExit(f'FAILED: {path} line {number} is not a "branch<TAB>commit" row')
        if cells[0] in listed:
            raise SystemExit(f'FAILED: {path} line {number} names {cells[0]} a second time')
        listed[cells[0]] = (cells[1], cells[3] if len(cells) > 3 else '')
    return listed


def reviewed_only(doomed, verdicts, reviewed):
    """Hold today's delete list to a reviewed one.

    Returns (targets, skipped): the rows of `doomed` that the reviewed list
    names at the same commit, and (branch, commit, why) for every reviewed
    row that is left alone.
    """
    targets = [row for row in doomed if reviewed.get(row[0], ('',))[0] == row[1]]
    chosen = {row[0] for row in targets}
    skipped = []
    for branch, (sha, _) in sorted(reviewed.items()):
        if branch in chosen:
            continue
        if branch not in verdicts:
            why = GONE
        elif verdicts[branch][3] != sha:
            why = 'moved since the list was written'
        else:
            why = f'no longer qualifies: {verdicts[branch][1]}'
        skipped.append((branch, sha, why))
    return targets, skipped


def restore_command(remote, branch, sha, source):
    """The shell command that puts a deleted branch back at its commit. Run it inside a full clone."""
    return (f'git fetch {shlex.quote(remote)} {shlex.quote(source)} && '
            f"git push {shlex.quote(remote)} {sha}:{shlex.quote('refs/heads/' + branch)}")


def delete_batch(remote, items, git_dir, rehearse=False):
    """Lease-delete (branch, commit) pairs in one push. With rehearse, git only says what it would do.

    Returns ({branch: (deleted, what git said)}, failure). The dict holds only
    the branches git answered for: deleted, or refused with [rejected] or
    [remote rejected]. Any other line, such as "[remote failure] (remote failed
    to report status)", means git does not know what became of the delete, so
    that branch counts as unanswered. failure is git's complaint about the rest.
    """
    cmd = ['git', f'--git-dir={git_dir}', 'push', '--porcelain'] + (['--dry-run'] if rehearse else [])
    cmd += [f'--force-with-lease=refs/heads/{branch}:{sha}' for branch, sha in items]
    cmd += [remote] + [f':refs/heads/{branch}' for branch, _ in items]
    proc = run(cmd, check=False)
    answers, unsure = {}, []
    for line in proc.stdout.split('\n'):
        # "-<TAB>:refs/heads/x<TAB>[deleted]", or "!<TAB>(delete):refs/heads/x<TAB>[rejected] (stale info)"
        parts = line.split('\t')
        ref = parts[1].partition(':')[2] if len(parts) >= 3 else ''
        if not ref.startswith('refs/heads/'):
            continue
        if parts[0] == '-':
            answer = (True, parts[2])
        elif parts[0] != '!' or not parts[2].startswith(('[rejected]', '[remote rejected]')):
            unsure.append(parts[2])  # sent, perhaps, with no word on what became of it: no answer
            continue
        elif 'stale info' in parts[2]:
            answer = (False, 'it changed or went away on GitHub after it was read, so git refused the delete')
        else:
            answer = (False, f'the delete was refused: {parts[2]}')
        answers[ref[len('refs/heads/'):]] = answer
    said = [line.strip() for line in proc.stderr.split('\n') if line.strip()]
    if answers:  # git's own account of the push is on stdout; from stderr only its complaints are worth keeping
        said = [line for line in said if line.startswith(('fatal:', 'error:', 'remote:'))]
    failure = without_login(' / '.join(sorted(set(unsure)) + said) or 'git gave no answer')[:400]
    return answers, failure


def snapshot(repo, remote, workdir, min_age_days):
    """Everything a run reads from GitHub, with the time by GitHub's clock."""
    info, now = repository(repo)
    default = info['default_branch']
    print(f'reading {repo} (default branch {default}); this takes about half a minute ...', flush=True)
    ahead = datetime.now(timezone.utc).timestamp() - now
    if abs(ahead) > 600:
        print(f"note: this computer's clock is {abs(ahead) / 3600:.1f} hours {'ahead of' if ahead > 0 else 'behind'} "
              "GitHub's; ages are measured by GitHub's clock")
    refs = remote_refs(remote, 'refs/heads/*', 'refs/pull/*/head')
    heads = {ref[len('refs/heads/'):]: sha for ref, sha in refs.items() if ref.startswith('refs/heads/')}
    numbered = {int(found.group(1)) for found in (re.fullmatch(r'refs/pull/(\d+)/head', ref) for ref in refs) if found}
    print(f'  {len(heads)} branches and {len(numbered)} pull request refs; now every pull request ...', flush=True)
    protected = {b['name'] for b in gh_list(f'repos/{repo}/branches?protected=true')}
    pulls = [slim_pull(p) for p in gh_list(f'repos/{repo}/pulls?state=all&sort=created&direction=asc')]
    if not heads or not pulls:
        raise SystemExit('FAILED: GitHub returned no branches or no pull requests; refusing to go on')
    missing = numbered - {p['number'] for p in pulls}
    if missing:  # every pull request has its git ref, so a list that lacks one is incomplete, wherever the gap is
        more = f' and {len(missing) - 1} more' if len(missing) > 1 else ''
        raise SystemExit(f"FAILED: GitHub's list of pull requests came back incomplete: it lacks #{min(missing)}{more} "
                         'that git holds refs for; run again')
    # Second pass, taken after the long listing, so a pull request opened meanwhile still guards its branch.
    by_number = {p['number']: p for p in pulls}
    still_open = open_pull_refs(repo)[1]
    if not still_open and any(p['open'] for p in pulls):
        raise SystemExit('FAILED: GitHub listed no open pull requests on a second look, though its full list has '
                         'some; run again')
    for pull in still_open:
        if pull['number'] in by_number:
            by_number[pull['number']]['open'] = True
        else:
            pulls.append(pull)
    recent = recent_activity(repo, now - min_age_days * DAY,
                             timestamp(info['created_at']) if info.get('created_at') else None)

    history = Path(workdir) / 'history.git'
    run(['git', 'clone', '--quiet', '--bare', '--filter=tree:0', '--single-branch', '--no-tags', '--branch', default,
         remote, str(history)])
    main_commits = {}
    for line in run(['git', f'--git-dir={history}', 'rev-list', '--timestamp',
                     f'refs/heads/{default}']).stdout.split('\n'):
        if line:
            when, sha = line.split()
            main_commits[sha] = int(when)
    if heads.get(default) not in main_commits:
        raise SystemExit(f'FAILED: the tip of {default} read a moment ago is no longer in its history; run again')

    try:
        listing = parsed(gh(f'repos/{repo}/contents/.github/workflows?ref={default}'), 'the list of workflow files')
    except SystemExit as stop:
        raise SystemExit(f'FAILED: could not list .github/workflows on {default}, so the workflow rule cannot be '
                         f'checked\n{stop}') from None
    if not isinstance(listing, list) or not listing:  # git keeps no empty folder, so an empty listing is incomplete
        raise SystemExit(f'FAILED: GitHub returned no list of files for .github/workflows on {default}, so the '
                         'workflow rule cannot be checked; run again')
    texts = []
    for entry in listing:
        if entry.get('type') != 'file':
            continue
        text = gh(f"repos/{repo}/contents/{quote(entry['path'])}?ref={default}", '-H', 'Accept: application/vnd.github.raw')
        # The text arrives with its line ends made \n, so a file kept with \r\n matches in that form.
        if entry.get('sha') not in (blob_id(text), blob_id(text.replace('\n', '\r\n'))):
            raise SystemExit(f"FAILED: GitHub's copy of {entry['path']} on {default} does not match its folder "
                             'listing, so the workflow rule cannot be checked; run again')
        texts.append(text)
    print(f'read {len(heads)} branches, {len(pulls)} pull requests, {len(main_commits)} commits of {default} '
          f'and {len(texts)} workflow files', flush=True)
    return {'default': default, 'refs': refs, 'heads': heads, 'protected': protected, 'pulls': pulls,
            'main_commits': main_commits, 'workflow_texts': texts, 'recent': recent, 'now': now,
            'auto_delete': info.get('delete_branch_on_merge')}


def default_remote(repo):
    """The origin of the checkout this runs in when that is the repository on github.com, else its https URL."""
    here = run(['git', 'remote', 'get-url', 'origin'], check=False)
    url = here.stdout.strip()
    # https://[login@]github.com/owner/name, ssh://[user@]github.com[:port]/owner/name, or [user@]github.com:owner/name
    github = r'(?:(?:https?|ssh|git)://(?:[^/@\s]+@)?github\.com(?::\d+)?/|(?:[^/@:\s]+@)?github\.com:)'
    if here.returncode == 0 and re.fullmatch(github + re.escape(repo) + r'(?:\.git)?/?', url, re.I):
        return url
    fallback = f'https://github.com/{repo}.git'
    if here.returncode == 0 and url:
        print(f'note: origin here is {without_login(url)}, so git will use {fallback} (--remote chooses another)')
    return fallback


def write_tsv(path, columns, rows):
    """Write the whole file beside the old one, then swap it in, so a stop midway never leaves half a file."""
    fresh = path.with_name(path.name + '.part')
    fresh.write_text(''.join('\t'.join(re.sub(r'[\t\r\n]+', ' ', str(cell)) for cell in row) + '\n'
                             for row in [columns] + list(rows)), encoding='utf-8')
    os.replace(fresh, path)


def apply_reviewed(args, snap, verdicts, doomed, reviewed, remote, out, workdir):
    """Delete the reviewed branches that still qualify, keeping restore.tsv true at every step."""
    shown, log_path = without_login(remote), out / 'restore.tsv'
    # Refuse outright if the rules ever produced something they must never produce.
    guard = {p['head'] for p in snap['pulls'] if p['open']} | {p['base'] for p in snap['pulls'] if p['open']}
    opened = any(p['open'] for p in snap['pulls'])
    for branch, _, _, _ in doomed:
        if branch == snap['default'] or branch in snap['protected'] or branch in guard:
            raise SystemExit(f'FAILED: refusing to run, {branch} must never be listed')
    targets, skipped = reviewed_only(doomed, verdicts, reviewed)
    tried = targets if args.limit is None else targets[:args.limit]
    absent = sum(why == GONE for _, _, why in skipped)
    print(f'\n{args.apply} lists {len(reviewed)} branches: {len(targets)} still qualify, {absent} are not on GitHub, '
          f'{len(skipped) - absent} moved or no longer qualify and are left alone')
    if len(doomed) > len(targets):
        print(f'qualifying now but not in that file, so left alone too: {len(doomed) - len(targets)}')
    if shown != remote:
        print('note: the remote URL holds a login; the log and its restore commands leave it out')

    def still_held(sha, source):
        """Whether GitHub holds the commit where the list says it does."""
        return (source == snap['default'] and sha in snap['main_commits']) or \
               (re.fullmatch(r'refs/pull/\d+/head', source) is not None and snap['refs'].get(source) == sha)

    command = {branch: restore_command(shown, branch, sha, source) for branch, sha, _, source in targets}
    for branch, sha, _ in skipped:  # none for a branch that stands at another commit: the list's commit is not its tip
        if snap['heads'].get(branch, sha) == sha and still_held(sha, reviewed[branch][1]):
            command[branch] = restore_command(shown, branch, sha, reviewed[branch][1])
    log = {}  # branch -> [branch, commit, outcome, detail, command]; every listed branch has a row from the start
    for branch, sha, why in skipped:
        log[branch] = [branch, sha, 'already gone', why, command.get(branch, '')] if why == GONE else \
                      [branch, sha, 'left alone', why, '']
    for place, (branch, sha, _, _) in enumerate(targets):
        waits = 'the run stopped before its batch' if place < len(tried) else f'beyond --limit {args.limit}'
        log[branch] = [branch, sha, 'left alone', f'not tried: {waits}', '']
    unconfirmed, back = {}, set()  # what git said in place of an answer; deleted branches seen on GitHub again

    def save():
        try:
            write_tsv(log_path, RESTORE_COLUMNS, log.values())
        except OSError as error:
            raise SystemExit(f'cannot write {log_path}: {error.strerror or error}') from None

    def settle(heads):
        """Make every row agree with the branches GitHub has now."""
        for row in log.values():
            branch = row[0]
            if row[2] == 'unknown' and branch not in heads:
                row[2:4] = ['deleted', f'gone from GitHub, though git did not confirm it ({unconfirmed[branch]})']
            elif row[2] == 'unknown':  # still listed, yet a delete that was sent can go through after this look
                row[3] = (f'the delete was sent and git did not confirm it ({unconfirmed[branch]}); the branch was '
                          'still on GitHub when last looked at, and may yet go')
            elif row[2] == 'left alone' and branch not in heads:
                row[2:] = ['already gone', f'not on GitHub at the end of the run, and not deleted by it ({row[3]})'
                           + ('' if branch in command else '; refs-before.tsv holds the commit it had'),
                           command.get(branch, '')]
            elif row[2] == 'deleted' and branch in heads and branch not in back:
                back.add(branch)
                row[3] += '; on GitHub again at the end of the run, pushed back by someone'

    write_tsv(out / 'refs-before.tsv', ('ref', 'commit'), sorted(snap['refs'].items()))
    print(f"every branch and pull request ref as it stood before this run: {out / 'refs-before.tsv'}")
    print(f'deleting {len(tried)} of them from {shown} ...', flush=True)
    pusher = Path(workdir) / 'pusher.git'
    stopped = None
    try:
        save()
        run(['git', 'init', '--quiet', '--bare', str(pusher)])
        if tried:  # git says what it would do with the first one, and sends nothing: a push that cannot start stops here
            answers, failure = delete_batch(remote, [tried[0][:2]], pusher, rehearse=True)
            if not answers:
                raise SystemExit(f'git cannot push to {shown}: {failure}')
        for start in range(0, len(tried), BATCH):
            batch = tried[start:start + BATCH]
            busy, still_open = open_pull_refs(args.repo)  # read again before every batch
            if opened and not still_open:
                raise SystemExit('GitHub listed no open pull requests, though there were some when this run started')
            clear = [(branch, sha) for branch, sha, _, _ in batch if branch not in busy]
            for branch, _, _, _ in batch:
                log[branch][2:] = ['left alone', 'an open pull request now uses this branch', ''] if branch in busy else \
                                  ['unknown', 'the delete was being sent when the run stopped', command[branch]]
                unconfirmed[branch] = 'the run stopped while the delete was being sent'
            try:
                save()  # on record, with the way back, before anything is sent
            except BaseException:  # stopped here, so nothing was sent
                for branch, _ in clear:
                    log[branch][2:] = ['left alone', 'not tried: the run stopped before its batch', '']
                raise
            answers, failure = delete_batch(remote, clear, pusher) if clear else ({}, '')
            silent = [branch for branch, _ in clear if branch not in answers]
            for branch, _ in clear:
                if branch in silent:
                    unconfirmed[branch] = failure
                    log[branch][3] = f'the delete was sent and git did not confirm it ({failure})'
                elif answers[branch][0]:
                    log[branch][2:4] = ['deleted', answers[branch][1]]
                else:
                    log[branch][2:] = ['left alone', answers[branch][1], '']
            save()
            if silent:  # git did not answer for every branch, so GitHub's own list decides what it can
                settle(remote_heads(remote))
                save()
            done = sum(row[2] == 'deleted' for row in log.values())
            print(f'  {min(start + BATCH, len(tried))}/{len(tried)} tried, {done} deleted', flush=True)
            if silent:
                raise SystemExit(f'the push to {shown} did not complete: {failure}')
    except KeyboardInterrupt:
        stopped = 'interrupted'
    except (SystemExit, OSError) as stop:
        stopped = str(stop)

    unread = None
    try:
        heads = remote_heads(remote)
        settle(heads)
    except KeyboardInterrupt:
        heads, unread = None, 'interrupted'
    except (SystemExit, OSError) as stop:
        heads, unread = None, str(stop)
    try:
        save()
    except SystemExit as stop:  # the log cannot be written: say here what it would hold
        stopped = stopped or str(stop)
        print(f'\n{stop}\nits rows for the branches that are gone, or may be:')
        for row in log.values():
            if row[2] in ('deleted', 'unknown'):
                print('  ' + ' | '.join(row))

    count, reasons = {}, {}
    for row in log.values():
        count[row[2]] = count.get(row[2], 0) + 1
        if row[2] == 'left alone':
            reasons[row[3]] = reasons.get(row[3], 0) + 1
    unknown = count.get('unknown', 0)
    print(f"\ndeleted {count.get('deleted', 0)}; left alone {count.get('left alone', 0)}; "
          f"already gone {count.get('already gone', 0)}; outcome unknown {unknown}"
          + (f'; {len(heads)} branches remain on GitHub' if heads is not None else ''))
    for detail, number in sorted(reasons.items(), key=lambda item: -item[1]):
        print(f'{number:6d}  left alone: {detail}')
    if back:
        print(f'WARNING: {len(back)} deleted branches are on GitHub again, pushed back by someone: {sorted(back)[:5]}')
    print(f'every listed branch, what happened to it, and the command that brings it back: {log_path}')
    print('run such a command inside a full clone of the repository')
    shown_kinds = set()  # one example for each place GitHub keeps a deleted commit
    for branch, _, _, source in targets:
        kind = 'in ' + source if source == snap['default'] else 'under its pull request'
        if log[branch][2] == 'deleted' and branch not in back and kind not in shown_kinds:
            shown_kinds.add(kind)
            print(f'for example, this brings back {branch}, whose commit GitHub keeps {kind}:\n  {log[branch][4]}')
    if stopped is None and unread is None and not unknown:
        return 0
    if stopped is not None:
        print(f'\nSTOPPED EARLY: {stopped}')
    if unread is not None:
        print(f"\nNOT CHECKED AT THE END: GitHub's branch list could not be read ({unread}), so the log holds what "
              'git answered and nothing more')
    if unknown:
        print(f'{unknown} deletes were sent and not confirmed. The log marks them unknown and holds the command that '
              'brings each one back. They can still go through, so wait a minute before the next run: its log shows '
              'each of them as already gone if it went.')
    if re.search(NO_LOGIN, f'{stopped} {unread}'):
        print('if git could not log in: the push does not run inside your clone, so a login kept only in that '
              "clone's own git config is not used. Let git use the gh login with: gh auth setup-git   (with an ssh "
              f'remote, also pass --remote https://github.com/{args.repo}.git)')
    if args.limit is None or not count.get('deleted', 0) + unknown:
        print('running the same command again is safe: it reads everything afresh and deletes only listed branches '
              'that still qualify')
    else:  # run as it is, the same command would delete the next ones as well
        print(f'running the same command again deletes up to {args.limit} more listed branches. To see what became of '
              f"this run's deletes and delete nothing, run it with --limit 0 in place of --limit {args.limit}.")
    return 130 if 'interrupted' in (stopped, unread) else 1


def next_command(args, listed):
    """The command that deletes what a dry run listed, with the options that dry run was given."""
    words = ['python3', sys.argv[0], '--apply', str(listed)]
    words += ['--repo', args.repo] if args.repo != DEFAULT_REPO else []
    words += ['--remote', without_login(args.remote)] if args.remote else []
    words += ['--min-age-days', str(args.min_age_days)] if args.min_age_days != MIN_AGE_DAYS else []
    return ' '.join(shlex.quote(word) for word in words)


def whole(text):
    """A plain whole number for an option. Python's own int() would also take ' 2', '+2' and '2_0'."""
    if not re.fullmatch(r'[0-9]{1,9}', text):
        raise argparse.ArgumentTypeError(f'{text!r} is not a whole number')
    return int(text)


def main(argv=None):
    """Run, with one line in place of a traceback when Ctrl-C or a file error reaches this far."""
    try:
        return prune(argv)
    except KeyboardInterrupt:
        print('\nstopped by Ctrl-C; if deletes were being sent, restore.tsv in the output folder says which')
        return 130
    except OSError as error:
        print(f'FAILED: {error}')
        return 1


def prune(argv):
    parser = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    parser.add_argument('--apply', metavar='DELETE_TSV',
                        help='delete the branches listed in this file, a delete.tsv from an earlier dry run, '
                             'that still qualify (default: dry run)')
    parser.add_argument('--repo', default=DEFAULT_REPO, help=f'owner/name on github.com (default: {DEFAULT_REPO})')
    parser.add_argument('--remote', help='git URL to push deletes to (default: origin of this checkout, else https)')
    parser.add_argument('--min-age-days', type=whole, default=MIN_AGE_DAYS,
                        help=f'leave newer merges, tips and branch changes alone (default: {MIN_AGE_DAYS})')
    parser.add_argument('--limit', type=whole, help='delete at most this many (for a first small run)')
    parser.add_argument('--out', help='folder for delete.tsv and keep.tsv, or with --apply for restore.tsv and '
                                      'refs-before.tsv (default: ~/.pointcast/branch-prune/<UTC time>)')
    parser.add_argument('--self-test', action='store_true', help='rehearse on throwaway local repositories and exit')
    args = parser.parse_args(argv)
    if args.self_test:
        return self_test()
    reviewed = read_reviewed(args.apply) if args.apply is not None else None
    started = datetime.now(timezone.utc)

    remote = args.remote or default_remote(args.repo)
    out = Path(args.out) if args.out else Path.home() / '.pointcast' / 'branch-prune' / started.strftime('%Y%m%dT%H%M%SZ')
    out = out.resolve()
    if reviewed is not None and (out / 'restore.tsv').exists():
        parser.error(f'{out} already holds the restore log of an earlier run; pass another --out, or none')
    try:
        out.mkdir(parents=True, exist_ok=True)
    except OSError as error:
        raise SystemExit(f'FAILED: cannot create {out}: {error.strerror}') from None

    with tempfile.TemporaryDirectory(prefix='branch-prune-') as workdir:
        try:
            snap = snapshot(args.repo, remote, workdir, args.min_age_days)
            verdicts = classify(snap['heads'], snap['default'], snap['protected'], snap['pulls'], snap['main_commits'],
                                workflow_guard(snap['workflow_texts']), snap['recent'], args.repo, snap['now'],
                                args.min_age_days, snap['refs'])
            doomed = sorted((b, v[3], v[1], v[2]) for b, v in verdicts.items() if v[0] == 'delete')
            kept = sorted((b, v[3], v[1]) for b, v in verdicts.items() if v[0] == 'keep')
            tally = {}
            for _, _, reason in kept:
                tally[reason] = tally.get(reason, 0) + 1
            print(f"\n{len(snap['heads'])} branches on GitHub")
            print(f'{len(doomed):6d}  safe to delete')
            for reason, number in sorted(tally.items(), key=lambda item: -item[1]):
                print(f'{number:6d}  keep: {reason}')
            if snap['auto_delete'] is False:
                print('note: "Automatically delete head branches" is off in the repository settings (General, Pull '
                      'Requests), so every merged pull request leaves its branch behind')
            if reviewed is None:
                write_tsv(out / 'delete.tsv', DELETE_COLUMNS, doomed)
                write_tsv(out / 'keep.tsv', KEEP_COLUMNS, kept)
                print(f'lists written to {out}')
                print('dry run: nothing was deleted. Read delete.tsv there, remove the row of any branch to hold, '
                      'then run:')
                print('  ' + next_command(args, out / 'delete.tsv'))
                if args.remote and without_login(args.remote) != args.remote:
                    print('note: the remote URL holds a login, which that line leaves out')
                return 0
        except KeyboardInterrupt:
            print('\nstopped by Ctrl-C while reading; nothing was deleted')
            return 130
        return apply_reviewed(args, snap, verdicts, doomed, reviewed, remote, out, workdir)


def test_rules():
    """The rules, the workflow guard, paging and the reviewed-list filter, on made-up data."""
    now, old, new = 1_000_000_000, 1_000_000_000 - 30 * DAY, 1_000_000_000 - DAY
    repo = 'Owner/Repo'

    def pull(number, head, sha, state='merged', base='main', merge='m1', when=old, head_repo='owner/repo'):
        return {'number': number, 'open': state == 'open', 'merged_at': when if state == 'merged' else None,
                'merge_commit': merge if state == 'merged' else None, 'base': base, 'head': head,
                'head_sha': sha, 'head_repo': head_repo}

    heads = {
        'main': 'c9', 'guarded': 'x1', 'open-head': 'x2', 'stack-base': 'x3', 'wf/named': 'x4', 'release/1': 'x5',
        'merged-clean': 'a1', 'merged-recent': 'a2', 'merged-moved': 'a3', 'merged-elsewhere': 'a4',
        'merged-dropped': 'a5', 'contained': 'c1', 'contained-recent': 'c8', 'closed': 'a6', 'no-pr': 'a7',
        'fork-twin': 'a8', 'reopened': 'a9', 'merged-then-contained': 'c2', 'merged-repushed': 'b1',
        'contained-new-branch': 'c3', 'fork-open-twin': 'b2', 'merged-twice': 'b3', 'closed-odd': 'b4',
        'merged-unheld': 'b5', 'merged-aside-recent': 'c4', 'merged-week-less': 'd1', 'merged-week': 'd2',
    }
    pulls = [
        pull(1, 'open-head', 'x2', state='open'),
        pull(2, 'child', 'zz', state='open', base='stack-base'),
        pull(3, 'stack-base', 'x3'),
        pull(4, 'merged-clean', 'a1'),
        pull(5, 'merged-recent', 'a2', when=new),
        pull(6, 'merged-moved', 'old-tip'),
        pull(7, 'merged-elsewhere', 'a4', base='stack-base'),
        pull(8, 'merged-dropped', 'a5', merge='gone'),
        pull(9, 'closed', 'a6', state='closed'),
        pull(10, 'fork-twin', 'a8', head_repo='someone/repo'),
        pull(11, 'reopened', 'a9'),
        pull(12, 'reopened', 'a9', state='open'),
        pull(13, 'guarded', 'x1'),
        pull(14, 'wf/named', 'x4'),
        pull(15, 'release/1', 'x5'),
        pull(16, 'merged-then-contained', 'old-tip'),
        pull(17, 'merged-repushed', 'b1'),
        pull(18, 'fork-open-twin', 'b2'),
        pull(19, 'fork-open-twin', 'zz', state='open', head_repo='someone/repo'),
        pull(20, 'merged-twice', 'b3'),
        pull(21, 'merged-twice', 'b3', when=new),
        dict(pull(22, 'closed-odd', 'b4', state='closed'), merge_commit='m1'),
        pull(23, 'merged-unheld', 'b5'),
        pull(24, 'merged-aside-recent', 'c4', base='stack-base', when=new),
        pull(25, 'merged-week-less', 'd1', when=now - 7 * DAY + 60),
        pull(26, 'merged-week', 'd2', when=now - 7 * DAY),
    ]
    refs = {f"refs/pull/{p['number']}/head": p['head_sha'] for p in pulls}
    refs['refs/pull/23/head'] = 'another-commit'
    main_commits = {'m1': old, 'c1': old, 'c2': old, 'c3': old, 'c4': old, 'c8': new, 'c9': old}
    recent = {'merged-repushed': new, 'contained-new-branch': new, 'merged-clean': old}
    guard = workflow_guard(["on:\n  push:\n    branches: [main, 'wf/named']\n",
                            'on:\n  push:\n    branches:\n      - "release/*"\n      - "**"\n'])
    got = classify(heads, 'main', {'guarded'}, pulls, main_commits, guard, recent, repo, now, 7, refs)
    want = {
        'main': 'keep', 'guarded': 'keep', 'open-head': 'keep', 'stack-base': 'keep', 'wf/named': 'keep',
        'release/1': 'keep', 'merged-clean': 'delete', 'merged-recent': 'keep', 'merged-moved': 'keep',
        'merged-elsewhere': 'keep', 'merged-dropped': 'keep', 'contained': 'delete', 'contained-recent': 'keep',
        'closed': 'keep', 'no-pr': 'keep', 'fork-twin': 'keep', 'reopened': 'keep',
        'merged-then-contained': 'delete', 'merged-repushed': 'keep', 'contained-new-branch': 'keep',
        'fork-open-twin': 'keep', 'merged-twice': 'keep', 'closed-odd': 'keep', 'merged-unheld': 'keep',
        'merged-aside-recent': 'keep', 'merged-week-less': 'keep', 'merged-week': 'delete',
    }
    wrong = {b: (got[b][0], got[b][1]) for b in want if got[b][0] != want[b]}
    assert not wrong and set(got) == set(want), f'rules: {wrong}'
    assert got['main'][1] == 'default branch', got['main']
    assert got['merged-clean'][1].startswith('pull request #4 merged'), got['merged-clean']
    assert got['merged-clean'][2:] == ('refs/pull/4/head', 'a1'), got['merged-clean']
    assert got['contained'][2:] == ('main', 'c1'), got['contained']
    assert got['fork-twin'][1].startswith('no pull request'), got['fork-twin']
    assert got['closed'][1] == got['closed-odd'][1] == 'pull request closed without merging', got['closed']
    assert got['merged-twice'][1] == 'merged less than 7 days ago', got['merged-twice']
    assert got['merged-repushed'][1] == got['contained-new-branch'][1] == 'branch changed on GitHub less than 7 days ago'
    assert got['merged-aside-recent'][1] == 'merged less than 7 days ago', got['merged-aside-recent']
    assert got['merged-unheld'][1].startswith('GitHub does not hold this commit'), got['merged-unheld']
    unchecked = classify(heads, 'main', {'guarded'}, pulls, main_commits, guard, recent, repo, now, 7)
    assert {b for b in got if unchecked[b] != got[b]} == {'merged-unheld'}, 'the pull request ref rule'
    later = classify(heads, 'main', {'guarded'}, pulls, main_commits, guard, recent, repo, now + 30 * DAY, 7, refs)
    assert {b for b in later if later[b][0] != got[b][0]} == {
        'merged-recent', 'contained-recent', 'merged-repushed', 'contained-new-branch', 'merged-twice',
        'merged-aside-recent', 'merged-week-less'}, 'age rule'
    assert later['merged-twice'][2] == 'refs/pull/21/head', later['merged-twice']

    real = slim_pull({'number': 7, 'state': 'closed', 'merged_at': '2001-09-09T01:46:40Z', 'merge_commit_sha': 'mm',
                      'base': {'ref': 'main', 'sha': 'bb'},
                      'head': {'ref': 'feat', 'sha': 'hh', 'repo': {'full_name': 'O/R'}}})
    assert real == {'number': 7, 'open': False, 'merged_at': 1_000_000_000, 'merge_commit': 'mm', 'base': 'main',
                    'head': 'feat', 'head_sha': 'hh', 'head_repo': 'o/r'}, real
    unmerged = slim_pull({'number': 8, 'state': 'open', 'merged_at': None, 'merge_commit_sha': None,
                          'base': {'ref': 'b'}, 'head': {'ref': 'h', 'sha': 's', 'repo': None}})
    assert unmerged['open'] is True and unmerged['merged_at'] is None and unmerged['head_repo'] == '', unmerged

    named = workflow_guard(['ref: refs/heads/codex/foo-1\n', "if: github.ref == 'refs/heads/feat/a'\n",
                            'git diff origin/feat/b...HEAD\n', 'curl https://example.invalid/o/r/feat/c/x.sh\n'])
    assert all(named(b) for b in ('codex/foo-1', 'feat/a', 'feat/b', 'feat/c', 'foo-1')), 'workflow guard'
    assert not guard('mainline') and not guard('wf/named-2') and guard('release/2') and guard('named'), 'workflow guard'
    forms = workflow_guard([
        "on:\n  push:\n    branches:\n      - main\n      # trains\n\n      - 'release/**'\n",
        "on:\n  push:\n    branches: 'staging-*'  # one pattern\n",
        "on:\n  push:\n    branches: ['hotfix-[0-9]*', 'rel?/v[0-9]+']\n",
        'on:\n  push:\n    "branches" : [\n      pinned,  # why\n      \'train/*\',\n    ]\n',
        "on:\n  push:\n    branches-ignore: # all but\n      - '!wip/**'\n      - '**'\n"])
    for branch in ('release/2026-12', 'staging-eu', 'hotfix-7', 'rel/v12', 're/v1', 'pinned', 'train/a', 'wip/x'):
        assert forms(branch), f'workflow guard misses {branch}'
    for branch in ('anything', 'other/x', 'rel/x', 'trainee'):
        assert not forms(branch), f'workflow guard holds {branch}'
    odd = workflow_guard([
        "on: {push: {branches: [main, 'rc/*'], paths: ['src/**']}, pull_request: {}}\n",
        "x-lines: &lines\n  - 'line/**'\n  - stable\non:\n  push:\n    branches: *lines\n",
        "on:\n  push:\n    ? branches\n    : ['hot/*']\n",
        "on:\n  push:\n    branches:\n      -\n        'late/*'\n      - '**/nightly'\n      - 'a,b*'\n      - '!!bang'\n",
        "on:\n  push:\n    branches: >-\n      folded/*\n",
        "on:\n  push:\n    branches: [\n      'deep/**/end', \"v[0-9]+.x\"]\r\n    tags: ['t*']\n",
        'on:\n  push:\n    branches:\n      - "esc/\\x2a\\u002a"\n      - "c\\\\+\\\\+/*"\n      - "sl\\/x*"\n',
        "on:\n  push:\n    branches: [main,tight/*,'it''s/*']\n"])
    for branch in ('rc/1', 'line/a/b', 'line', 'stable', 'hot/x', 'late/1', 'nightly', 'x/nightly', 'a,b1', '!bang',
                   'folded/1', 'deep/end', 'deep/a/b/end', 'v12.x', 'esc/a/b', 'c++/fix', 'sl/x1', 'tight/1', "it's/x"):
        assert odd(branch), f'workflow guard misses {branch}'
    for branch in ('rcx', 'liner', 'hotter', 'later', 'folder', 'deepend', 'v.x', 'tx', 'escape', 'c/fix', 'slx1',
                   'tighter', 'its/x'):
        assert not odd(branch), f'workflow guard holds {branch}'

    page = ('HTTP/2.0 200 OK\r\nLink: <https://api.github.com/repos/o/r/activity?per_page=100&after=abc>; rel="next"'
            '\r\n\r\n[{"a": 1}]')
    assert split_page(page) == ('repos/o/r/activity?per_page=100&after=abc', [{'a': 1}]), split_page(page)
    assert split_page('HTTP/1.1 200 OK\nLink: <https://api.github.com/x?before=q>; rel="prev"\n\n[]') == (None, [])
    loose = 'HTTP/2.0 200 OK\nlink: <https://h/x?page=1>; rel="prev", <https://h/x?page=3>; title="t"; rel=next\n\n[]'
    assert split_page(loose) == ('x?page=3', []), split_page(loose)
    try:
        split_page('HTTP/2.0 200 OK\n\n<html>sign in to the network</html>')
        raise AssertionError('an answer that is not JSON must stop the run')
    except SystemExit as stop:
        assert 'not JSON' in str(stop), stop
    try:
        split_page('HTTP/2.0 200 OK\n\n{"message": "Not Found"}')
        raise AssertionError('an answer that is not a list must stop the run')
    except SystemExit as stop:
        assert 'did not hold a list' in str(stop), stop

    doomed = sorted((b, v[3], v[1], v[2]) for b, v in got.items() if v[0] == 'delete')
    listed = {'merged-clean': ('a1', ''), 'contained': ('older-tip', ''), 'open-head': ('x2', ''),
              'deleted-meanwhile': ('d1', '')}
    targets, skipped = reviewed_only(doomed, got, listed)
    assert [row[0] for row in targets] == ['merged-clean'], targets
    assert skipped == [('contained', 'older-tip', 'moved since the list was written'),
                       ('deleted-meanwhile', 'd1', GONE),
                       ('open-head', 'x2', 'no longer qualifies: has an open pull request')], skipped
    for branch in ('main', 'guarded', 'open-head', 'stack-base'):  # the last refusal, should the rules ever slip
        try:
            apply_reviewed(None, {'pulls': pulls, 'default': 'main', 'protected': {'guarded'}}, got,
                           [(branch, heads[branch], 'x', 'main')], {}, 'nowhere', Path('nowhere'), 'nowhere')
            raise AssertionError(f'{branch} must never be deleted')
        except SystemExit as stop:
            assert 'must never be listed' in str(stop), stop
    carried = {name: os.environ.get(name) for name in ('GIT_DIR', 'GIT_TERMINAL_PROMPT', 'GIT_TRACE')}
    os.environ.update(GIT_DIR='somewhere-else/.git', GIT_TERMINAL_PROMPT='1', GIT_TRACE='1')  # as a shell may export them
    try:
        settings = surroundings({'EXTRA': '1'})
    finally:
        for name, value in carried.items():
            os.environ.pop(name)
            if value is not None:
                os.environ[name] = value
    assert 'GIT_DIR' not in settings and 'GIT_TRACE' not in settings, settings
    assert settings['GIT_TERMINAL_PROMPT'] == '0' and settings['EXTRA'] == '1', settings
    odd = restore_command('https://example.invalid/r.git', "a$(b);c'd", 'abc', 'refs/pull/7/head')
    assert shlex.split(odd)[-1] == "abc:refs/heads/a$(b);c'd" and odd.count('&&') == 1, odd
    assert without_login('git push https://me:secret@github.com/o/r.git') == 'git push https://github.com/o/r.git'
    assert without_login('git@github.com:o/r.git') == 'git@github.com:o/r.git'
    plain = argparse.Namespace(repo=DEFAULT_REPO, remote=None, min_age_days=MIN_AGE_DAYS)
    assert next_command(plain, 'a b/delete.tsv').endswith(" --apply 'a b/delete.tsv'"), next_command(plain, 'a b/delete.tsv')
    given = argparse.Namespace(repo='o/r', remote='https://me:secret@github.com/o/r.git', min_age_days=14)
    assert next_command(given, 'delete.tsv').endswith(
        ' --apply delete.tsv --repo o/r --remote https://github.com/o/r.git --min-age-days 14'), next_command(given, 'x')
    assert timestamp('2026-12-01T08:00:00Z') == timestamp('2026-12-01T08:00:00.123Z') == 1796112000, 'a time'
    assert timestamp('2026-12-01T09:30:00+01:30') == 1796112000, 'a time with an offset'
    for unreadable in ('yesterday', '2026-12-01 08:00:00', '2026-12-01T08:00:00', None):
        try:
            timestamp(unreadable)
            raise AssertionError(f'{unreadable!r} must not pass for a time')
        except SystemExit as stop:
            assert 'cannot read' in str(stop), stop
    for good, bad in (('0', '-1'), ('50', '+5'), ('007', ' 7'), ('999999999', '1_0'), ('7', '7.0')):
        assert whole(good) == int(good), good
        try:
            whole(bad)
            raise AssertionError(f'{bad!r} must not pass for a number')
        except argparse.ArgumentTypeError:
            pass
    return 'rules: ok (27 branches, age and activity rules, workflow files, paging, reviewed list, restore command)'


def lenient(git, bare):
    """Let a throwaway repository take deletes, rewinds and push options, whatever this computer's git settings say."""
    for setting, value in (('receive.denyDeletes', 'false'), ('receive.denyNonFastForwards', 'false'),
                           ('receive.advertisePushOptions', 'true')):
        run(git + [f'--git-dir={bare}', 'config', setting, value])


def test_leases(tmp, git):
    """Real lease deletes against a throwaway local repository."""
    origin, work, pusher = tmp / 'origin.git', tmp / 'work', tmp / 'pusher.git'
    run(git + ['init', '--quiet', '--bare', str(origin)])
    lenient(git, origin)
    run(git + ['init', '--quiet', '--bare', str(pusher)])
    run(git + ['init', '--quiet', str(work)])
    run(git + ['commit', '--quiet', '--allow-empty', '-m', 'one'], cwd=work)
    first = run(git + ['rev-parse', 'HEAD'], cwd=work).stdout.strip()
    for branch in ('main', 'gone-a', 'feat/gone-b', 'moved', 'spared'):
        run(git + ['push', '--quiet', str(origin), f'HEAD:refs/heads/{branch}'], cwd=work)
    run(git + ['commit', '--quiet', '--allow-empty', '-m', 'two'], cwd=work)
    run(git + ['push', '--quiet', str(origin), 'HEAD:refs/heads/moved'], cwd=work)
    listing = tmp / 'delete.tsv'
    write_tsv(listing, DELETE_COLUMNS, [('gone-a', first, 'reason', 'main'), ('feat/gone-b', first)])
    assert read_reviewed(listing) == {'gone-a': (first, 'main'), 'feat/gone-b': (first, '')}, 'reviewed list'
    header = '\t'.join(DELETE_COLUMNS)
    listing.write_text(f'\ufeff{header} \t\r\n\r\ngone-a\t{first}\tr\tmain\r\n', encoding='utf-8')
    assert read_reviewed(listing) == {'gone-a': (first, 'main')}, 'a list saved with a byte-order mark and CRLF'
    for label, body in (('a row without a commit', f'{header}\ngone-a\tnot-a-commit\n'),
                        ('a name with a space', f'{header}\ngone-a \t{first}\n'),
                        ('a name with a control character', f'{header}\ngone\x00-a\t{first}\n'),
                        ('a row without a name', f'{header}\n\t{first}\n'),
                        ('a list without its header', f'gone-a\t{first}\n'),
                        ('a keep.tsv in place of the list', '\t'.join(KEEP_COLUMNS) + f'\ngone-a\t{first}\twhy\n'),
                        ('a branch named twice', f'{header}\ngone-a\t{first}\ngone-a\t{first}\n'),
                        ('an empty file', '')):
        listing.write_text(body, encoding='utf-8')
        try:
            read_reviewed(listing)
            raise AssertionError(f'{label} must stop the run')
        except SystemExit as stop:
            assert str(stop).startswith('FAILED'), stop
    before = remote_heads(str(origin))
    would, why = delete_batch(str(origin), [('spared', first), ('moved', first)], pusher, rehearse=True)
    assert set(would) == {'spared', 'moved'}, f'git cannot push from this computer as it is set up: {why}'
    assert would['spared'][0] and not would['moved'][0] and remote_heads(str(origin)) == before, would
    answers, _ = delete_batch(str(origin), [('gone-a', first), ('feat/gone-b', first), ('moved', first),
                                            ('never-existed', first)], pusher)
    assert set(answers) == {'gone-a', 'feat/gone-b', 'moved', 'never-existed'}, answers
    assert answers['gone-a'][0] and answers['feat/gone-b'][0], answers
    assert not answers['moved'][0] and 'changed or went away' in answers['moved'][1], answers
    assert not answers['never-existed'][0], answers
    assert sorted(remote_heads(str(origin))) == ['main', 'moved', 'spared'], remote_heads(str(origin))
    nothing, failure = delete_batch(str(tmp / 'unreachable.git'), [('moved', first)], pusher)
    assert nothing == {} and failure.startswith('fatal:'), (nothing, failure)
    subprocess.run(restore_command(str(origin), 'gone-a', first, 'main'), shell=True, cwd=work, check=True,
                   capture_output=True, env=surroundings())
    assert remote_heads(str(origin)).get('gone-a') == first, 'restore command'
    return 'lease deletes: ok (2 deleted, a moved branch and a missing one refused, a rehearsal deletes nothing)'


def test_runs(tmp, git):
    """Whole runs of main() against a throwaway repository, with canned answers in place of the GitHub API."""
    now = datetime.now(timezone.utc).timestamp()
    origin, work, restorer = tmp / 'hub.git', tmp / 'work', tmp / 'restorer'
    for folder in (origin, work, restorer):
        run(git + ['init', '--quiet'] + (['--bare'] if folder == origin else []) + [str(folder)])
    lenient(git, origin)
    tree = run(git + ['write-tree'], cwd=work).stdout.strip()

    def iso(days):
        return datetime.fromtimestamp(now - days * DAY, timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')

    def commit(message, days, parent=None):
        stamp = f'@{int(now - days * DAY)} +0000'
        made = run(git + ['commit-tree', tree, '-m', message] + (['-p', parent] if parent else []), cwd=work,
                   env={'GIT_AUTHOR_DATE': stamp, 'GIT_COMMITTER_DATE': stamp})
        return made.stdout.strip()

    def put(sha, ref):
        run(git + ['push', '--quiet', '--force', str(origin), f'{sha}:{ref}'], cwd=work)

    def pull(number, head, sha, state='closed', merged=None, merge=None):
        return {'number': number, 'state': state, 'merged_at': iso(merged) if merged else None,
                'merge_commit_sha': merge, 'base': {'ref': 'main'},
                'head': {'ref': head, 'sha': sha, 'repo': {'full_name': 'Owner/Repo'}}}

    m0 = commit('first', 40)
    m1 = commit('second', 35, m0)
    m2 = commit('third', 30, m1)
    tips = {'main': m2, 'pointer': m0, 'named': m0, 'fresh': m0, 'shielded': m0, 'wip': commit('wip', 20, m0),
            'draft': commit('draft', 20, m0), 'recent-merge': commit('recent', 3, m0)}
    pulls = []
    for number, branch in enumerate(('squashed', 'squashed-2', 'squashed-3', 'squashed-4'), 1):
        tips[branch] = commit(branch, 33, m0)
        pulls.append(pull(number, branch, tips[branch], merged=30, merge=m1))
        put(tips[branch], f'refs/pull/{number}/head')
    tips['unheld'] = commit('unheld', 33, m0)  # merged, yet GitHub's pull request ref holds another commit
    pulls += [pull(5, 'draft', tips['draft'], state='open'),
              pull(6, 'recent-merge', tips['recent-merge'], merged=2, merge=m2),
              pull(8, 'unheld', tips['unheld'], merged=30, merge=m1)]
    put(tips['draft'], 'refs/pull/5/head')
    put(tips['recent-merge'], 'refs/pull/6/head')
    put(m0, 'refs/pull/8/head')
    for branch, sha in tips.items():
        put(sha, f'refs/heads/{branch}')
    # Two workflow files as GitHub keeps them, one with \r\n line ends. Their ids come from git itself.
    flows = {'deploy.yml': "on:\n  push:\n    branches: [main]\njobs:\n  go:\n    if: github.ref == 'refs/heads/named'\n",
             'lint.yml': 'on: [pull_request]\r\njobs: {}\r\n'}
    flow_ids = {}
    for name, text in flows.items():
        (tmp / name).write_bytes(text.encode('utf-8'))
        flow_ids[name] = run(git + ['hash-object', '--no-filters', str(tmp / name)]).stdout.strip()
    # late: a branch that gets an open pull request once open pull requests have been read late_after times
    # (late_base: one that becomes the base of an open pull request); pulls_down and no_open: the reads of open pull
    # requests after that many fail or come back empty; gap: a pull request missing from the middle of the full list
    state = {'open_reads': 0, 'late': None, 'late_after': 1, 'lose': None, 'then_dark': False, 'dark': False,
             'interrupt': False, 'no_push': False, 'log': None, 'shift': None, 'vanish': None, 'shifted': None,
             'hold': None, 'drop': None, 'reject': None, 'clock': 0, 'cut_pulls': False, 'cut_feed': False, 'jam': None,
             'no_pulls': False, 'no_date': False, 'loops': 0, 'revive': None, 'mute': None, 'late_base': None,
             'pulls_down': None, 'no_open': None, 'gap': None, 'no_workflows': False, 'bad_flow': None, 'reopen': None}

    def canned(path, *flags):
        def paged(items, size, cut=False):
            at = int(dict(part.split('=') for part in path.split('?')[1].split('&')).get('page', 1))
            onward = f'Link: <https://api.github.com/{path.split("&page=")[0]}&page={at + 1}>; rel="next"\r\n'
            return (f'HTTP/2.0 200 OK\r\n{onward if at * size < len(items) and not cut else ""}\r\n'
                    + json.dumps(items[(at - 1) * size:at * size]))

        if path == 'repos/Owner/Repo':
            clock = format_datetime(datetime.fromtimestamp(now + state['clock'], timezone.utc), usegmt=True)
            return f"HTTP/2.0 200 OK\r\n{'' if state['no_date'] else f'Date: {clock}'}\r\n\r\n" + json.dumps({
                'default_branch': 'main', 'delete_branch_on_merge': False, 'created_at': iso(400)})
        if '/loop?' in path:  # a page whose link to the next page is the page itself
            state['loops'] += 1
            assert state['loops'] < 5, 'a page that links to itself is read again and again'
            return f'HTTP/2.0 200 OK\r\nLink: <https://api.github.com/{path}>; rel="next"\r\n\r\n[]'
        if '/branches?' in path:
            return paged([{'name': 'shielded'}], 100)
        if '/pulls?state=open' in path:
            state['open_reads'] += 1
            if state['pulls_down'] is not None and state['open_reads'] > state['pulls_down']:
                raise SystemExit('FAILED (1): gh api repos/Owner/Repo/pulls?state=open\nHTTP 502')
            if state['no_open'] is not None and state['open_reads'] > state['no_open']:
                return paged([], 100)
            also = [pull(7, state['late'], tips[state['late']], state='open')] \
                if state['late'] and state['open_reads'] > state['late_after'] else []
            if state['late_base'] and state['open_reads'] > state['late_after']:
                also.append(dict(pull(9, 'wip', tips['wip'], state='open'), base={'ref': state['late_base']}))
            also += [dict(p, state='open') for p in pulls if p['number'] == state['reopen']]
            return paged([] if state['no_pulls'] else [p for p in pulls if p['state'] == 'open'] + also, 100)
        if '/pulls?state=all' in path:  # pages far shorter than the 100 asked for, as GitHub may send
            return paged([] if state['no_pulls'] else [p for p in pulls if p['number'] != state['gap']], 4,
                         cut=state['cut_pulls'])
        if '/activity?' in path:
            return paged([{'ref': 'refs/heads/fresh', 'timestamp': iso(1)}] + ([] if state['cut_feed'] else [
                {'ref': 'refs/heads/wip', 'timestamp': iso(20)}, {'ref': 'refs/heads/main', 'timestamp': iso(90)}]), 100)
        if path.endswith('/contents/.github/workflows?ref=main'):
            return '[]' if state['no_workflows'] else json.dumps(
                [{'type': 'file', 'path': f'.github/workflows/{name}', 'sha': flow_ids[name]} for name in flows])
        if '/contents/.github/workflows/' in path:  # as gh's output reaches this script: line ends made \n
            name = path.split('/contents/.github/workflows/')[1].split('?')[0]
            return flows[name].replace('\r\n', '\n') if state['bad_flow'] is None else state['bad_flow']
        raise AssertionError(f'the rehearsal has no answer for gh api {path}')

    def unreliable(cmd, check=True, cwd=None, env=None):
        deleting = '--porcelain' in cmd and '--dry-run' not in cmd
        if state['no_push'] and '--porcelain' in cmd:
            return subprocess.CompletedProcess(cmd, 128, '', "fatal: could not read Username for 'https://github.com': "
                                                             'terminal prompts disabled\n')
        if deleting:  # every delete must be on record, with its way back, before it is sent
            on_record = table(state['log'])
            for branch in (arg[len(':refs/heads/'):] for arg in cmd if arg.startswith(':refs/heads/')):
                assert on_record[branch][1] == 'unknown' and on_record[branch][3].startswith('git fetch'), on_record
        if f":refs/heads/{state['shift']}" in cmd and deleting:  # someone pushes to it just before the delete
            state['shifted'] = commit('pushed meanwhile', 0, tips[state['shift']])
            put(state['shifted'], f"refs/heads/{state['shift']}")
        if f":refs/heads/{state['vanish']}" in cmd and deleting:  # someone else deletes it just before
            real['run'](git + ['push', '--quiet', str(origin), f":refs/heads/{state['vanish']}"], cwd=work)
        if state['revive'] and f":refs/heads/{state['revive'][0]}" in cmd and deleting:  # a deleted branch is pushed back
            put(tips[state['revive'][1]], f"refs/heads/{state['revive'][1]}")
        if state['drop'] and deleting:  # someone deletes a branch that this run leaves alone
            real['run'](git + ['push', '--quiet', str(origin), f":refs/heads/{state.pop('drop')}"], cwd=work)
            state['drop'] = None
        if f":refs/heads/{state['hold']}" in cmd and deleting:  # stopped in mid-push: the delete is still on its way
            raise KeyboardInterrupt
        if f":refs/heads/{state['reject']}" in cmd and deleting:
            return subprocess.CompletedProcess(cmd, 1, f"To {origin}\n!\t:refs/heads/{state['reject']}\t[remote rejected] "
                                                       '(pre-receive hook declined)\nDone\n', 'error: failed to push\n')
        if f":refs/heads/{state['mute']}" in cmd and deleting:  # the delete is made; the report leaves it out
            real['run'](cmd, check=False, cwd=cwd, env=env)
            return subprocess.CompletedProcess(cmd, 1, f"To {origin}\n!\t:refs/heads/{state['mute']}\t[remote failure] "
                                                       '(remote failed to report status)\nDone\n',
                                               'remote: Internal Server Error\nerror: failed to push some refs\n')
        if f":refs/heads/{state['lose']}" in cmd and deleting:
            real['run'](cmd, check=False, cwd=cwd, env=env)  # the delete reaches the repository, the answer is lost
            if state['interrupt']:
                raise KeyboardInterrupt
            state['dark'] = state['then_dark']
            return subprocess.CompletedProcess(cmd, 128, '', 'fatal: the remote end hung up unexpectedly\n')
        if state['dark'] and 'ls-remote' in cmd:
            raise SystemExit('FAILED (128): git ls-remote\nfatal: Could not resolve host')
        return real['run'](cmd, check=check, cwd=cwd, env=env)

    def jammed(path, columns, rows):
        if path.name == 'restore.tsv' and state['jam'] is not None:  # the disk fills up after `jam` saves of the log
            state['jam'] -= 1
            if state['jam'] < 0:
                raise OSError(28, 'No space left on device')
        return real['write_tsv'](path, columns, rows)

    def go(*argv):
        state.update(open_reads=0, log=Path(argv[argv.index('--out') + 1]) / 'restore.tsv')
        said = io.StringIO()
        with contextlib.redirect_stdout(said), contextlib.redirect_stderr(said):
            try:
                code = main(['--repo', 'Owner/Repo', '--remote', str(origin)] + [str(arg) for arg in argv])
            except SystemExit as stop:
                code = stop.code
        return code, said.getvalue()

    def table(path):
        rows = [line.split('\t') for line in Path(path).read_text(encoding='utf-8').splitlines()]
        return {cells[0]: cells[1:] for cells in rows[1:]}

    def outcomes(folder):
        return {branch: cells[1] for branch, cells in table(folder / 'restore.tsv').items()}

    def bring_back(folder, *branches):
        for branch in branches:
            subprocess.run(table(folder / 'restore.tsv')[branch][3], shell=True, cwd=restorer, check=True,
                           capture_output=True, env=surroundings())

    real = {'run': run, 'gh': gh, 'BATCH': BATCH, 'write_tsv': write_tsv}
    globals().update(run=unreliable, gh=canned, write_tsv=jammed)
    try:
        code, said = go('--out', tmp / 'dry')
        listed, kept = table(tmp / 'dry' / 'delete.tsv'), table(tmp / 'dry' / 'keep.tsv')
        assert code == 0 and sorted(listed) == ['pointer', 'squashed', 'squashed-2', 'squashed-3', 'squashed-4'], said
        assert listed['pointer'] == [m0, 'every commit is already in main', 'main'], listed
        assert listed['squashed-2'][2] == 'refs/pull/2/head' and remote_heads(str(origin)) == tips, listed
        assert {b: kept[b][1].split(';')[0] for b in kept} == {
            'main': 'default branch', 'named': 'named in a workflow file', 'draft': 'has an open pull request',
            'shielded': 'protected branch',
            'fresh': 'branch changed on GitHub less than 7 days ago', 'recent-merge': 'merged less than 7 days ago',
            'unheld': "GitHub does not hold this commit under the merged pull request's refs/pull/<number>/head",
            'wip': 'no pull request'}, kept
        reviewed = tmp / 'dry' / 'delete.tsv'
        assert f"--apply {shlex.quote(str(reviewed))} --repo Owner/Repo --remote {shlex.quote(str(origin))}\n" in said, said

        state.update(clock=-30 * DAY)  # this computer's clock a month ahead: ages go by GitHub's clock all the same
        code, said = go('--out', tmp / 'clock')
        assert code == 0 and sorted(table(tmp / 'clock' / 'delete.tsv')) == ['pointer'] and 'ahead of GitHub' in said, said
        for late, reopen in (('squashed-4', None), (None, 4)):  # a pull request opened, or reopened, during the listing
            state.update(clock=0, late=late, late_after=0, reopen=reopen)
            code, said = go('--out', tmp / 'meanwhile')
            assert code == 0 and table(tmp / 'meanwhile' / 'keep.tsv')['squashed-4'][1].startswith(
                'has an open pull request'), said
        state.update(late=None, late_after=1, reopen=None)
        state.update(clock=0, cut_pulls=True)  # each list cut short stops the run
        code, said = go('--out', tmp / 'cut')
        assert str(code).startswith("FAILED: GitHub's list of pull requests came back incomplete: it lacks #5 and 2 more "
                                    'that git holds refs for'), (code, said)
        state.update(cut_pulls=False, gap=2)  # so does one pull request missing from the middle of it
        code, said = go('--out', tmp / 'cut')
        assert str(code).startswith("FAILED: GitHub's list of pull requests came back incomplete: it lacks #2 that"), code
        state.update(gap=None, no_open=0)  # and a second look at the open pull requests that finds none
        code, said = go('--out', tmp / 'cut')
        assert str(code).startswith('FAILED: GitHub listed no open pull requests on a second look'), (code, said)
        state.update(no_open=None, no_workflows=True)
        code, said = go('--out', tmp / 'cut')
        assert str(code).startswith('FAILED: GitHub returned no list of files for .github/workflows'), (code, said)
        state.update(no_workflows=False)
        for wrong in ('', '{"message": "Not Found"}', '<!DOCTYPE html><html><body>Sign in</body></html>'):
            state.update(bad_flow=wrong)  # a workflow file whose text arrives empty or as something else
            code, said = go('--out', tmp / 'cut')
            assert str(code).startswith("FAILED: GitHub's copy of .github/workflows/deploy.yml on main does not "
                                        'match its folder listing'), (code, said)
        state.update(bad_flow=None, cut_feed=True)
        code, said = go('--out', tmp / 'cut')
        assert str(code).startswith('FAILED: the activity feed from GitHub ended'), (code, said)
        assert list(recent_activity('Owner/Repo', now - 7 * DAY, now - 2 * DAY)) == ['fresh'], 'a young repository'
        state.update(cut_feed=False, no_pulls=True)
        code, said = go('--out', tmp / 'cut')
        assert str(code).startswith('FAILED: GitHub returned no branches or no pull requests'), (code, said)
        state.update(no_pulls=False, no_date=True)
        code, said = go('--out', tmp / 'cut')
        assert str(code).startswith("FAILED: GitHub's answer does not say what time it is"), (code, said)
        state.update(no_date=False)
        assert not (tmp / 'cut' / 'delete.tsv').exists(), 'a stopped run must not write a list'
        try:
            gh_list('repos/Owner/Repo/loop?x=1')
            raise AssertionError('a page that links to itself must stop the run')
        except SystemExit as stop:
            assert 'same page' in str(stop), stop

        code, said = go('--apply', reviewed, '--limit', 0, '--out', tmp / 'zero')
        assert code == 0 and remote_heads(str(origin)) == tips, said
        assert set(outcomes(tmp / 'zero').values()) == {'left alone'}, said
        code, said = go('--apply', reviewed, '--limit', 1, '--out', tmp / 'one')
        assert code == 0 and sorted(set(tips) - set(remote_heads(str(origin)))) == ['pointer'], said
        first = table(tmp / 'one' / 'restore.tsv')
        assert first['pointer'][1] == 'deleted' and first['pointer'][3].startswith('git fetch'), first
        assert first['squashed'][1:] == ['left alone', 'not tried: beyond --limit 1', ''], first
        assert said.count('for example, this brings back') == 1, said
        assert f"this brings back pointer, whose commit GitHub keeps in main:\n  {first['pointer'][3]}\n" in said, said
        assert sorted(path.name for path in (tmp / 'one').iterdir()) == ['refs-before.tsv', 'restore.tsv'], 'files'
        before = table(tmp / 'one' / 'refs-before.tsv')
        assert before['refs/heads/pointer'] == [m0] and before['refs/pull/2/head'] == [tips['squashed-2']], before
        code, said = go('--apply', reviewed, '--out', tmp / 'one')
        assert code == 2 and 'already holds the restore log' in said, said

        moved = commit('more work', 0, tips['squashed'])
        put(moved, 'refs/heads/squashed')
        run(git + ['push', '--quiet', str(origin), ':refs/heads/squashed-2'], cwd=work)
        state['late'] = 'squashed-3'
        code, said = go('--apply', reviewed, '--out', tmp / 'dry')  # the dry run's own folder: its lists must survive
        assert table(reviewed) == listed and table(tmp / 'dry' / 'keep.tsv') == kept, 'the reviewed list was rewritten'
        assert code == 0 and outcomes(tmp / 'dry') == {
            'pointer': 'already gone', 'squashed': 'left alone', 'squashed-2': 'already gone',
            'squashed-3': 'left alone', 'squashed-4': 'deleted'}, said
        second = table(tmp / 'dry' / 'restore.tsv')
        assert second['squashed'][2] == 'moved since the list was written', second
        assert second['squashed-3'][2] == 'an open pull request now uses this branch', second
        assert remote_heads(str(origin)).get('squashed-3') == tips['squashed-3'], said
        bring_back(tmp / 'dry', 'pointer', 'squashed-2', 'squashed-4')
        assert remote_heads(str(origin)) == dict(tips, squashed=moved), 'the restore commands'

        globals().update(BATCH=1)
        state.update(late=None, lose='squashed-2')
        code, said = go('--apply', reviewed, '--out', tmp / 'three')
        assert code == 1 and 'STOPPED EARLY' in said and outcomes(tmp / 'three') == {
            'pointer': 'deleted', 'squashed': 'left alone', 'squashed-2': 'deleted', 'squashed-3': 'left alone',
            'squashed-4': 'left alone'}, said
        third = table(tmp / 'three' / 'restore.tsv')
        assert third['squashed-2'][2].startswith('gone from GitHub') and third['squashed-2'][3], third
        assert third['squashed-4'][2] == 'not tried: the run stopped before its batch', third

        state.update(lose='squashed-3', then_dark=True)
        code, said = go('--apply', reviewed, '--out', tmp / 'four')
        fourth = table(tmp / 'four' / 'restore.tsv')
        assert code == 1 and fourth['squashed-3'][1] == 'unknown' and fourth['squashed-3'][3].startswith('git fetch'), said
        assert 'squashed-3' not in real['run'](['git', 'ls-remote', str(origin)]).stdout, 'the lost delete'

        state.update(lose=None, then_dark=False, dark=False)
        code, said = go('--apply', reviewed, '--out', tmp / 'five')
        assert code == 0 and outcomes(tmp / 'five') == {
            'pointer': 'already gone', 'squashed': 'left alone', 'squashed-2': 'already gone',
            'squashed-3': 'already gone', 'squashed-4': 'deleted'}, said
        bring_back(tmp / 'five', 'squashed-4')

        state.update(lose='squashed-4', interrupt=True)
        code, said = go('--apply', reviewed, '--out', tmp / 'six')
        assert code == 130 and outcomes(tmp / 'six')['squashed-4'] == 'deleted', said
        state.update(lose=None, interrupt=False)
        bring_back(tmp / 'six', 'pointer', 'squashed-2', 'squashed-3', 'squashed-4')
        assert remote_heads(str(origin)) == dict(tips, squashed=moved), 'every restore command'

        state.update(mute='squashed-2')  # the delete is made, and git's report says it does not know
        code, said = go('--apply', reviewed, '--out', tmp / 'mute')
        muted = table(tmp / 'mute' / 'restore.tsv')
        assert code == 1 and 'STOPPED EARLY' in said and muted['squashed-2'][1] == 'deleted', said
        assert muted['squashed-2'][2].startswith('gone from GitHub, though git did not confirm it'), muted
        assert 'remote failed to report status' in muted['squashed-2'][2], muted
        assert muted['squashed-2'][3].startswith('git fetch'), muted
        assert muted['squashed-3'][1:] == ['left alone', 'not tried: the run stopped before its batch', ''], muted
        assert 'running the same command again is safe' in said and '--limit 0' not in said, said
        state.update(mute=None)
        bring_back(tmp / 'mute', 'pointer', 'squashed-2')
        assert remote_heads(str(origin)) == dict(tips, squashed=moved), 'a delete that git could not confirm'

        state.update(late_base='squashed-3', late_after=2)  # before batch two, a pull request into squashed-3 opens
        code, said = go('--apply', reviewed, '--out', tmp / 'base')
        assert code == 0 and outcomes(tmp / 'base') == {
            'pointer': 'deleted', 'squashed': 'left alone', 'squashed-2': 'deleted', 'squashed-3': 'left alone',
            'squashed-4': 'deleted'}, said
        assert table(tmp / 'base' / 'restore.tsv')['squashed-3'][2] == 'an open pull request now uses this branch', said
        state.update(late_base=None, late_after=1)
        bring_back(tmp / 'base', 'pointer', 'squashed-2', 'squashed-4')
        assert remote_heads(str(origin)) == dict(tips, squashed=moved), 'the base of a pull request opened mid-run'

        for trouble in ('pulls_down', 'no_open'):  # before batch two the open pull requests cannot be read, or none are
            state[trouble] = 2
            code, said = go('--apply', reviewed, '--limit', 3, '--out', tmp / trouble)
            assert code == 1 and 'STOPPED EARLY' in said and outcomes(tmp / trouble) == {
                'pointer': 'deleted', 'squashed': 'left alone', 'squashed-2': 'left alone', 'squashed-3': 'left alone',
                'squashed-4': 'left alone'}, said
            rows = table(tmp / trouble / 'restore.tsv')
            assert rows['squashed-2'][2] == 'not tried: the run stopped before its batch', rows
            assert rows['squashed-4'][2] == 'not tried: beyond --limit 3', rows
            assert 'run it with --limit 0 in place of --limit 3' in said and 'again is safe' not in said, said
            state[trouble] = None
            bring_back(tmp / trouble, 'pointer')
            assert remote_heads(str(origin)) == dict(tips, squashed=moved), f'a run stopped by {trouble}'

        state.update(no_push=True)
        code, said = go('--apply', reviewed, '--out', tmp / 'seven')
        assert code == 1 and 'git cannot push' in said and 'gh auth setup-git' in said, said
        assert {cells[2] for cells in table(tmp / 'seven' / 'restore.tsv').values()} == {
            'moved since the list was written', 'not tried: the run stopped before its batch'}, said
        assert remote_heads(str(origin)) == dict(tips, squashed=moved), 'a remote that refuses pushes'
        code, said = go('--apply', reviewed, '--limit', 2, '--out', tmp / 'seven-limit')  # nothing went: no warning
        assert code == 1 and 'again is safe' in said and '--limit 0' not in said, said

        state.update(no_push=False, shift='squashed-3', vanish='squashed-2')
        code, said = go('--apply', reviewed, '--out', tmp / 'eight')
        eighth = table(tmp / 'eight' / 'restore.tsv')
        assert code == 0 and {b: cells[1] for b, cells in eighth.items()} == {
            'pointer': 'deleted', 'squashed': 'left alone', 'squashed-2': 'already gone', 'squashed-3': 'left alone',
            'squashed-4': 'deleted'}, said
        assert 'changed or went away' in eighth['squashed-3'][2] and not eighth['squashed-3'][3], eighth
        for branch, place in (('pointer', 'in main'), ('squashed-4', 'under its pull request')):  # one example of each
            assert f'this brings back {branch}, whose commit GitHub keeps {place}:\n  {eighth[branch][3]}\n' in said, said
        assert said.count('for example, this brings back') == 2, said
        assert remote_heads(str(origin)).get('squashed-3') == state['shifted'], 'a branch pushed to just before its delete'
        bring_back(tmp / 'eight', 'pointer', 'squashed-2', 'squashed-4')
        assert remote_heads(str(origin)) == dict(tips, squashed=moved, **{'squashed-3': state['shifted']}), 'restore'

        put(tips['squashed-3'], 'refs/heads/squashed-3')
        state.update(shift=None, vanish=None, hold='squashed-2')  # stopped in mid-push; the delete lands afterwards
        code, said = go('--apply', reviewed, '--out', tmp / 'nine')
        ninth = table(tmp / 'nine' / 'restore.tsv')
        assert code == 130 and '1 deletes were sent and not confirmed' in said, said
        assert ninth['squashed-2'][1] == 'unknown' and 'may yet go' in ninth['squashed-2'][2], ninth
        assert ninth['squashed-2'][3].startswith('git fetch') and ninth['pointer'][1] == 'deleted', ninth
        assert ninth['squashed-3'][1:] == ['left alone', 'not tried: the run stopped before its batch', ''], ninth
        real['run'](git + ['push', '--quiet', str(origin), ':refs/heads/squashed-2'], cwd=work)

        state.update(hold=None, late='squashed-4', late_after=2, drop='squashed')  # a pull request before batch two
        code, said = go('--apply', reviewed, '--out', tmp / 'ten')
        tenth = table(tmp / 'ten' / 'restore.tsv')
        assert code == 0 and {b: cells[1] for b, cells in tenth.items()} == {
            'pointer': 'already gone', 'squashed': 'already gone', 'squashed-2': 'already gone',
            'squashed-3': 'deleted', 'squashed-4': 'left alone'}, said
        assert tenth['squashed-4'][2] == 'an open pull request now uses this branch', tenth
        assert 'refs-before.tsv' in tenth['squashed'][2] and not tenth['squashed'][3], tenth
        assert tenth['squashed-2'][3] == ninth['squashed-2'][3], 'the unknown row already held the way back'
        bring_back(tmp / 'nine', 'pointer', 'squashed-2')
        bring_back(tmp / 'ten', 'squashed-3')
        put(moved, 'refs/heads/squashed')
        assert remote_heads(str(origin)) == dict(tips, squashed=moved), 'the restore commands of a stopped run'

        state.update(late=None, late_after=1, reject='squashed-4')
        code, said = go('--apply', reviewed, '--out', tmp / 'eleven')
        eleventh = table(tmp / 'eleven' / 'restore.tsv')
        assert code == 0 and eleventh['squashed-4'][1:] == [
            'left alone', 'the delete was refused: [remote rejected] (pre-receive hook declined)', ''], said
        bring_back(tmp / 'eleven', 'pointer', 'squashed-2', 'squashed-3')

        state.update(reject=None, jam=3)  # the log cannot be saved before batch two: that batch is not sent
        code, said = go('--apply', reviewed, '--out', tmp / 'twelve')
        twelfth = table(tmp / 'twelve' / 'restore.tsv')
        assert code == 1 and 'No space left on device' in said and 'not confirmed' not in said, said
        assert f'  pointer | {m0} | deleted | ' in said, 'the rows a full disk kept out of the log are printed'
        assert twelfth['pointer'][1] == 'deleted' and twelfth['squashed-2'][1:] == [
            'left alone', 'not tried: the run stopped before its batch', ''], twelfth
        assert sorted(set(tips) - set(remote_heads(str(origin)))) == ['pointer'], 'a batch sent without its record'
        state.update(jam=None)
        bring_back(tmp / 'twelve', 'pointer')

        state.update(revive=('squashed-2', 'pointer'))  # someone pushes pointer back while the run goes on
        code, said = go('--apply', reviewed, '--out', tmp / 'thirteen')
        thirteenth = table(tmp / 'thirteen' / 'restore.tsv')
        assert code == 0 and {b: cells[1] for b, cells in thirteenth.items()} == {
            'pointer': 'deleted', 'squashed': 'left alone', 'squashed-2': 'deleted', 'squashed-3': 'deleted',
            'squashed-4': 'deleted'}, said
        assert 'on GitHub again' in thirteenth['pointer'][2] and "again, pushed back by someone: ['pointer']" in said, said
        assert said.count('for example, this brings back') == 1 and 'this brings back squashed-2,' in said, said
        state.update(revive=None)
        bring_back(tmp / 'thirteen', 'squashed-2', 'squashed-3', 'squashed-4')
        assert remote_heads(str(origin)) == dict(tips, squashed=moved), 'a branch pushed back mid-run'

        ghosts = tmp / 'ghosts.tsv'  # rows nobody reviewed: no command is written unless GitHub holds the commit there
        write_tsv(ghosts, DELETE_COLUMNS, [
            ('ghost-a', m0, 'x', f'main; touch {tmp}/planted'), ('ghost-b', m0, 'x', 'main'),
            ('ghost-c', tips['wip'], 'x', 'main'), ('ghost-d', tips['squashed'], 'x', 'refs/pull/9/head'),
            ('ghost-e', tips['squashed-2'], 'x', 'refs/pull/2/head'),
            ('squashed', tips['squashed'], 'x', 'refs/pull/1/head')])
        code, said = go('--apply', ghosts, '--out', tmp / 'ghosts')
        rows = table(tmp / 'ghosts' / 'restore.tsv')
        assert code == 0 and remote_heads(str(origin)) == dict(tips, squashed=moved), said
        assert [bool(rows[b][3]) for b in ('ghost-a', 'ghost-b', 'ghost-c', 'ghost-d', 'ghost-e', 'squashed')] == [
            False, True, False, False, True, False], rows
        assert rows['squashed'][1] == 'left alone' and {rows[b][1] for b in rows if b != 'squashed'} == {'already gone'}
    finally:
        globals().update(real)
    return ('whole runs: ok (dry run, GitHub\'s clock, a pull request opened or reopened while the lists are read, '
            'lists cut short, with a gap or empty, a workflow file that arrives wrong, --limit 0 and 1, a moved branch, '
            'a late pull request on a branch or into one, a lost answer, a delete git could not confirm, GitHub out of '
            'reach, open pull requests unreadable or missing mid-run, an interrupt, a delete that lands after the run, '
            'a refused login, a refused delete, a log that cannot be written, a push, a delete and a restore by '
            'someone else mid-run, rows nobody reviewed; every restore command worked)')


def self_test():
    """Offline: nothing here reaches GitHub. Everything runs against repositories in a temporary folder."""
    git = ['git', '-c', 'user.name=t', '-c', 'user.email=t@example.invalid', '-c', 'commit.gpgsign=false',
           '-c', 'init.defaultBranch=main', '-c', 'core.hooksPath=/dev/null']
    try:
        print(test_rules())
        with tempfile.TemporaryDirectory(prefix='branch-prune-test-') as tmp:
            print(test_leases(Path(tmp).resolve(), git))
            print(test_runs(Path(tmp).resolve(), git))
    except KeyboardInterrupt:
        print('\nself-test stopped by Ctrl-C; nothing on GitHub was touched')
        return 130
    except (Exception, SystemExit) as problem:  # two plain lines in place of a traceback
        lines = ' > '.join(str(frame.lineno) for frame in traceback.extract_tb(problem.__traceback__)
                           if Path(frame.filename).name == Path(__file__).name)
        print(f'self-test FAILED (lines {lines} of this script): {type(problem).__name__}: {problem}')
        print('The self-test works on throwaway local repositories: nothing on GitHub was touched. '
              'Do not use --apply from this computer until it passes.')
        return 1
    print(f'self-test passed with {run(["git", "--version"]).stdout.strip()} and Python {sys.version.split()[0]}')
    return 0


if __name__ == '__main__':
    sys.exit(main())
