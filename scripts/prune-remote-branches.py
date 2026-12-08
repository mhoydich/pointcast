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
    was pushed to it afterwards, and that merge commit is still in the default
    branch's history; or every commit on it is already in the default branch;
  - that merge, or that tip commit, is at least --min-age-days old, and the
    branch itself was not pushed, created or merged into on GitHub in that time.

Everything else is kept, with the reason written to keep.tsv.

Deleting takes two steps. A dry run writes delete.tsv. --apply takes such a
file (read it first; remove a row to hold that branch) and deletes only the
branches it names that qualify again at that moment, at the same commit. A
branch that qualifies but is not in the file is left alone.

Each delete is a lease: GitHub refuses it if the branch moved after it was
read. Open pull requests are read again before every batch. restore.tsv gets
a row for every listed branch before its delete is sent and is corrected
against GitHub's own branch list afterwards, so it stays true when a push is
cut off or the run is stopped. The row of a branch that is gone carries the
command that brings it back: GitHub keeps a merged pull request's commits
under refs/pull/<number>/head, and the other deleted tips are commits of main.
refs-before.tsv records every branch and pull request ref as the run found it.
"""
import argparse
import contextlib
from datetime import datetime, timezone
import io
import json
import os
from pathlib import Path
import re
import shlex
import subprocess
import sys
import tempfile
from urllib.parse import quote

DEFAULT_REPO = 'mhoydich/pointcast'
BATCH = 50
DAY = 86400
PATIENCE = 300  # seconds to wait for one git or gh call
GONE = 'not on GitHub when this run started'
DELETE_COLUMNS = ('branch', 'commit', 'why it qualifies', 'where GitHub keeps the commit')
KEEP_COLUMNS = ('branch', 'commit', 'why it is kept')
RESTORE_COLUMNS = ('branch', 'commit', 'outcome', 'detail', 'command that brings it back')


def without_login(text):
    """The text with the user:password@ part of any https URL removed, for the screen and the log."""
    return re.sub(r'(https?://)[^/@\s]*@', r'\1', text)


def run(cmd, check=True, cwd=None, env=None):
    """Run git or gh to the end and return the finished process."""
    settings = dict(os.environ)
    # No terminal prompt: git fails at once when it has no saved login, instead of waiting unseen.
    # English messages and no forced colour: this script reads the output.
    settings.update(GIT_TERMINAL_PROMPT='0', LC_ALL='C', CLICOLOR_FORCE='0')
    settings.update(env or {})
    settings.pop('GH_FORCE_TTY', None)
    try:
        proc = subprocess.run(cmd, cwd=cwd, env=settings, capture_output=True, encoding='utf-8', errors='replace',
                              timeout=PATIENCE)
    except FileNotFoundError:
        raise SystemExit(f'FAILED: {cmd[0]} is not installed, or not on PATH') from None
    except subprocess.TimeoutExpired:
        proc = subprocess.CompletedProcess(cmd, 124, '', f'fatal: no answer within {PATIENCE} seconds')
    if check and proc.returncode != 0:
        raise SystemExit(without_login(f"FAILED ({proc.returncode}): {' '.join(cmd)}\n{proc.stderr.strip()}"))
    return proc


def gh(path, *flags):
    """What `gh api` prints for one REST path."""
    return run(['gh', 'api'] + list(flags) + [path]).stdout


def split_page(response):
    """One `gh api -i` response: the path of the next page (None on the last) and the items."""
    blank = re.search(r'\r?\n\r?\n', response)
    if not blank:
        raise SystemExit('FAILED: could not find the end of the headers in a gh api -i response')
    following = re.search(r'<https?://[^/>]+/([^>]+)>;\s*rel="next"', response[:blank.start()])
    items = json.loads(response[blank.end():])
    if not isinstance(items, list):
        raise SystemExit('FAILED: a paged GitHub response did not hold a list')
    return (following.group(1) if following else None), items


def gh_list(path):
    """Every item of a paged REST list. Follows GitHub's own link to the next page, whatever size the pages are."""
    items, path = [], f"{path}{'&' if '?' in path else '?'}per_page=100"
    while path:
        path, page = split_page(gh(path, '-i'))
        items.extend(page)
    return items


def timestamp(iso):
    return datetime.strptime(iso, '%Y-%m-%dT%H:%M:%SZ').replace(tzinfo=timezone.utc).timestamp()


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
    """Every branch name an open pull request uses right now, as head or as base."""
    pulls = [slim_pull(p) for p in gh_list(f'repos/{repo}/pulls?state=open&sort=created&direction=asc')]
    return {p['head'] for p in pulls} | {p['base'] for p in pulls}, pulls


def remote_refs(remote, *patterns):
    """{ref: commit} for the refs on the remote that match the patterns."""
    refs = {}
    for line in run(['git', 'ls-remote', remote] + list(patterns)).stdout.splitlines():
        sha, ref = line.split('\t', 1)
        refs[ref] = sha
    return refs


def remote_heads(remote):
    """{branch: commit} for every branch on the remote."""
    return {ref[len('refs/heads/'):]: sha for ref, sha in remote_refs(remote, 'refs/heads/*').items()
            if ref.startswith('refs/heads/')}


def recent_activity(repo, since):
    """Branches whose ref changed on GitHub at or after `since`, with the time of the latest change.

    The activity feed lists pushes, force pushes, creations, deletions and merges
    into a branch, newest first. Reading stops a day past `since`.
    """
    recent, path = {}, f'repos/{repo}/activity?per_page=100'
    while path:
        path, events = split_page(gh(path, '-i'))
        for event in events:
            when = timestamp(event['timestamp'])
            if when >= since and event['ref'].startswith('refs/heads/'):
                branch = event['ref'][len('refs/heads/'):]
                recent[branch] = max(recent.get(branch, 0), when)
        if not events or timestamp(events[-1]['timestamp']) < since - DAY:
            break
    return recent


def branch_filters(text):
    """Every entry of a `branches:` or `branches-ignore:` filter in one workflow file, in any YAML layout."""
    def bare(line):
        return re.sub(r'(^|[ \t])#.*', '', line).strip()

    entries, lines = [], text.splitlines()
    for at, line in enumerate(lines):
        key = re.match(r'[ \t-]*["\']?branches(?:-ignore)?["\']?[ \t]*:(.*)', line)
        if not key:
            continue
        value = bare(key.group(1))
        if value.startswith('['):  # a list in brackets, which may run over several lines
            for below in lines[at + 1:]:
                if ']' in value:
                    break
                value += ' ' + bare(below)
            entries += value[1:].rsplit(']', 1)[0].split(',')
        elif value:  # a single pattern
            entries.append(value)
        else:  # one entry per line; blank lines and comments may sit between them
            for below in lines[at + 1:]:
                item = re.match(r'[ \t]*-[ \t]*(.*)', below)
                if item:
                    entries.append(bare(item.group(1)))
                elif bare(below):
                    break
    return {entry.strip().strip('\'"') for entry in entries}


def filter_regex(pattern):
    """A regular expression at least as wide as one GitHub branch filter, so the guard errs towards keeping."""
    atoms = []  # [expression, repeat]
    for part in re.findall(r'\*+|\[[^\]]*\]|.', pattern.lstrip('!')):
        if part[0] == '*':
            atoms.append(['.', '*'])
        elif part in '?+' and atoms:  # GitHub: zero or one, or one or more, of the character before
            if atoms[-1][1] != part:
                atoms[-1][1] = part if not atoms[-1][1] else '*'
        elif len(part) > 1:  # [a-z0-9]: any one character will do
            atoms.append(['.', ''])
        else:
            atoms.append([re.escape(part), ''])
    return re.compile(''.join(expression + repeat for expression, repeat in atoms))


def workflow_guard(texts):
    """Return a function saying whether any workflow file names a branch.

    It errs towards keeping. The name appearing anywhere in a workflow file
    counts (so refs/heads/<name>, origin/<name> and URLs do), and so does a
    match with an entry of a `branches:` or `branches-ignore:` filter.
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


def classify(heads, default, protected, pulls, main_commits, names_in_workflow, recent, repo, now, min_age_days):
    """Decide every branch.

    Returns {branch: (action, reason, source, tip)}. action is 'delete' or
    'keep'. For a delete, source says where GitHub still holds the tip commit
    afterwards: 'refs/pull/<number>/head', or the default branch's name.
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
        elif landed:
            newest = max(landed, key=lambda p: p['merged_at'])
            if now - newest['merged_at'] < min_age:
                verdict = keep(f'merged less than {min_age_days} days ago')
            else:
                verdict = ('delete', f"pull request #{newest['number']} merged into {default}; nothing pushed since",
                           f"refs/pull/{newest['number']}/head")
        elif tip in main_commits:
            if now - main_commits[tip] < min_age:
                verdict = keep(f'tip is a commit made on {default} less than {min_age_days} days ago')
            else:
                verdict = ('delete', f'every commit is already in {default}', default)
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
        lines = Path(path).read_text(encoding='utf-8').splitlines()
    except (OSError, UnicodeError) as error:
        raise SystemExit(f'FAILED: cannot read {path}: {error}') from None
    listed = {}
    for number, line in enumerate(lines, 1):
        cells = line.split('\t')
        if not line.strip() or cells[:2] == list(DELETE_COLUMNS[:2]):
            continue
        if len(cells) < 2 or not re.fullmatch(r'[0-9a-f]{40}', cells[1]):
            raise SystemExit(f'FAILED: {path} line {number} is not a "branch<TAB>commit" row')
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
    the branches git answered for; failure is git's complaint about the rest.
    """
    cmd = ['git', '-C', str(git_dir), 'push', '--porcelain'] + (['--dry-run'] if rehearse else [])
    cmd += [f'--force-with-lease=refs/heads/{branch}:{sha}' for branch, sha in items]
    cmd += [remote] + [f':refs/heads/{branch}' for branch, _ in items]
    proc = run(cmd, check=False)
    answers = {}
    for line in proc.stdout.splitlines():
        # "-<TAB>:refs/heads/x<TAB>[deleted]", or "!<TAB>(delete):refs/heads/x<TAB>[rejected] (stale info)"
        parts = line.split('\t')
        ref = parts[1].partition(':')[2] if len(parts) >= 3 else ''
        if not ref.startswith('refs/heads/'):
            continue
        if parts[0] == '-':
            answer = (True, parts[2])
        elif 'stale info' in parts[2]:
            answer = (False, 'it changed or went away on GitHub after it was read, so git refused the delete')
        else:
            answer = (False, f'the delete was refused: {parts[2]}')
        answers[ref[len('refs/heads/'):]] = answer
    said = [line.strip() for line in proc.stderr.splitlines() if line.startswith(('fatal:', 'error:', 'remote:'))]
    failure = without_login(' / '.join(said) or ' '.join(proc.stderr.split()) or 'git gave no answer')[:300]
    return answers, failure


def snapshot(repo, remote, workdir, since):
    info = json.loads(gh(f'repos/{repo}'))
    default = info['default_branch']
    print(f'reading {repo} (default branch {default}) ...', flush=True)
    refs = remote_refs(remote, 'refs/heads/*', 'refs/pull/*/head')
    heads = {ref[len('refs/heads/'):]: sha for ref, sha in refs.items() if ref.startswith('refs/heads/')}
    numbered = {int(found.group(1)) for found in (re.fullmatch(r'refs/pull/(\d+)/head', ref) for ref in refs) if found}
    protected = {b['name'] for b in gh_list(f'repos/{repo}/branches?protected=true')}
    pulls = [slim_pull(p) for p in gh_list(f'repos/{repo}/pulls?state=all&sort=created&direction=asc')]
    # Second pass, taken after the long listing, so a pull request opened meanwhile still guards its branch.
    by_number = {p['number']: p for p in pulls}
    for pull in open_pull_refs(repo)[1]:
        if pull['number'] in by_number:
            by_number[pull['number']]['open'] = True
        else:
            pulls.append(pull)
    if not heads or not pulls:
        raise SystemExit('FAILED: GitHub returned no branches or no pull requests; refusing to go on')
    recent = recent_activity(repo, since)

    history = Path(workdir) / 'history.git'
    run(['git', 'clone', '--quiet', '--bare', '--filter=tree:0', '--single-branch', '--branch', default,
         remote, str(history)])
    main_commits = {}
    for line in run(['git', '-C', str(history), 'rev-list', '--timestamp', default]).stdout.splitlines():
        when, sha = line.split()
        main_commits[sha] = int(when)
    if heads.get(default) not in main_commits:
        raise SystemExit(f'FAILED: the tip of {default} read a moment ago is no longer in its history; run again')

    try:
        listing = json.loads(gh(f'repos/{repo}/contents/.github/workflows?ref={default}'))
    except SystemExit as stop:
        raise SystemExit(f'FAILED: could not list .github/workflows on {default}, so the workflow rule cannot be '
                         f'checked\n{stop}') from None
    texts = [gh(f"repos/{repo}/contents/{quote(entry['path'])}?ref={default}", '-H', 'Accept: application/vnd.github.raw')
             for entry in listing if entry.get('type') == 'file']
    print(f'read {len(heads)} branches, {len(pulls)} pull requests, {len(main_commits)} commits of {default} '
          f'and {len(texts)} workflow files', flush=True)
    unlisted = numbered - {p['number'] for p in pulls}
    if unlisted:
        print(f'note: {len(unlisted)} pull requests have git refs but are missing from the list GitHub returned '
              f'(such as #{min(unlisted)}); a branch of theirs is kept unless every commit on it is in {default}')
    return {'default': default, 'refs': refs, 'heads': heads, 'protected': protected, 'pulls': pulls,
            'main_commits': main_commits, 'workflow_texts': texts, 'recent': recent,
            'auto_delete': info.get('delete_branch_on_merge')}


def default_remote(repo):
    """The origin of the checkout this runs in when that is the repository on github.com, else its https URL."""
    here = run(['git', 'remote', 'get-url', 'origin'], check=False)
    url = here.stdout.strip()
    if here.returncode == 0 and re.search(r'github\.com[:/]' + re.escape(repo) + r'(\.git)?/?$', url, re.I):
        return url
    fallback = f'https://github.com/{repo}.git'
    if here.returncode == 0 and url:
        print(f'note: origin here is {without_login(url)}, so git will use {fallback} (--remote chooses another)')
    return fallback


def write_tsv(path, columns, rows):
    """Write the whole file beside the old one, then swap it in, so a stop midway never leaves half a file."""
    fresh = path.with_name(path.name + '.part')
    fresh.write_text(''.join('\t'.join(str(cell) for cell in row) + '\n' for row in [columns] + list(rows)),
                     encoding='utf-8')
    os.replace(fresh, path)


def apply_reviewed(args, snap, verdicts, doomed, reviewed, remote, out, workdir):
    """Delete the reviewed branches that still qualify, keeping restore.tsv true at every step."""
    shown, log_path = without_login(remote), out / 'restore.tsv'
    # Refuse outright if the rules ever produced something they must never produce.
    guard = {p['head'] for p in snap['pulls'] if p['open']} | {p['base'] for p in snap['pulls'] if p['open']}
    for branch, _, _, _ in doomed:
        if branch == snap['default'] or branch in snap['protected'] or branch in guard:
            raise SystemExit(f'FAILED: refusing to run, {branch} must never be listed')
    targets, skipped = reviewed_only(doomed, verdicts, reviewed)
    tried = targets if args.limit is None else targets[:args.limit]
    print(f'\n{args.apply} lists {len(reviewed)} branches: {len(targets)} still qualify, '
          f'{len(skipped)} do not and are left alone')
    if len(doomed) > len(targets):
        print(f'qualifying now but not in that file, so left alone too: {len(doomed) - len(targets)}')

    command = {branch: restore_command(shown, branch, sha, source) for branch, sha, _, source in targets}
    for branch, (sha, source) in reviewed.items():
        if branch not in command and (source == snap['default'] or re.fullmatch(r'refs/pull/\d+/head', source)):
            command[branch] = restore_command(shown, branch, sha, source)
    log = {}  # branch -> [branch, commit, outcome, detail, command]; every listed branch has a row from the start
    for branch, sha, why in skipped:
        log[branch] = [branch, sha, 'already gone', why, command.get(branch, '')] if why == GONE else \
                      [branch, sha, 'left alone', why, '']
    for place, (branch, sha, _, _) in enumerate(targets):
        waits = 'the run stopped before its batch' if place < len(tried) else f'beyond --limit {args.limit}'
        log[branch] = [branch, sha, 'left alone', f'not tried: {waits}', '']

    def save():
        write_tsv(log_path, RESTORE_COLUMNS, log.values())

    def settle(heads):
        """Make every row agree with the branches GitHub has now."""
        for row in log.values():
            if row[2] == 'unknown' and row[0] not in heads:
                row[2:4] = ['deleted', f'gone from GitHub, though git did not confirm it ({row[3]})']
            elif row[2] == 'unknown':
                row[2:] = ['left alone', f'still on GitHub ({row[3]})', '']
            elif row[2] == 'left alone' and row[0] not in heads:
                row[2:] = ['already gone', f'not on GitHub at the end of the run, and not deleted by it ({row[3]})',
                           command.get(row[0], '')]

    write_tsv(out / 'refs-before.tsv', ('ref', 'commit'), sorted(snap['refs'].items()))
    print(f"every branch and pull request ref as it stood before this run: {out / 'refs-before.tsv'}")
    print(f'deleting {len(tried)} of them from {shown} ...', flush=True)
    save()
    pusher = Path(workdir) / 'pusher.git'
    stopped = None
    try:
        run(['git', 'init', '--quiet', '--bare', str(pusher)])
        if tried:  # git says what it would do with the first one, and sends nothing: a push that cannot start stops here
            answers, failure = delete_batch(remote, [tried[0][:2]], pusher, rehearse=True)
            if not answers:
                raise SystemExit(f'git cannot push to {shown}: {failure}')
        for start in range(0, len(tried), BATCH):
            batch = tried[start:start + BATCH]
            busy = open_pull_refs(args.repo)[0]  # read again before every batch
            clear = [(branch, sha) for branch, sha, _, _ in batch if branch not in busy]
            for branch, _, _, _ in batch:
                log[branch][2:] = ['left alone', 'an open pull request now uses this branch', ''] if branch in busy else \
                                  ['unknown', 'the delete was being sent when the run stopped', command[branch]]
            save()  # on record before anything is sent
            answers, failure = delete_batch(remote, clear, pusher) if clear else ({}, '')
            for branch, _ in clear:
                if branch not in answers:
                    log[branch][3] = failure
                elif answers[branch][0]:
                    log[branch][2:4] = ['deleted', answers[branch][1]]
                else:
                    log[branch][2:] = ['left alone', answers[branch][1], '']
            save()
            if len(answers) < len(clear):  # git did not answer for every branch, so GitHub's own list decides
                settle(remote_heads(remote))
                save()
            done = sum(row[2] == 'deleted' for row in log.values())
            print(f'  {min(start + BATCH, len(tried))}/{len(tried)} tried, {done} deleted', flush=True)
            if clear and not answers:
                raise SystemExit(f'the push to {shown} did not complete: {failure}')
    except KeyboardInterrupt:
        stopped = 'interrupted'
    except SystemExit as stop:
        stopped = str(stop)

    try:
        heads = remote_heads(remote)
        settle(heads)
        save()
    except (KeyboardInterrupt, SystemExit) as stop:
        heads, stopped = None, stopped or str(stop) or 'interrupted'

    count, reasons = {}, {}
    for row in log.values():
        count[row[2]] = count.get(row[2], 0) + 1
        if row[2] == 'left alone':
            reasons[row[3]] = reasons.get(row[3], 0) + 1
    print(f"\ndeleted {count.get('deleted', 0)}; left alone {count.get('left alone', 0)}; "
          f"already gone {count.get('already gone', 0)}; outcome unknown {count.get('unknown', 0)}"
          + (f'; {len(heads)} branches remain on GitHub' if heads is not None else ''))
    for detail, number in sorted(reasons.items(), key=lambda item: -item[1]):
        print(f'{number:6d}  left alone: {detail}')
    again = [row[0] for row in log.values() if row[2] == 'deleted' and heads is not None and row[0] in heads]
    if again:
        print(f'WARNING: {len(again)} deleted branches are on GitHub again, pushed back by someone: {again[:5]}')
    print(f'every listed branch, what happened to it, and the command that brings it back: {log_path}')
    print('run such a command inside a full clone of the repository')
    if stopped is None:
        return 0
    print(f'\nSTOPPED EARLY: {stopped}')
    if count.get('unknown'):
        print(f"{count['unknown']} deletes were sent and GitHub could not be read afterwards; the log marks them "
              "unknown. Run the same command again: its log shows them as already gone if they went through.")
    if re.search(r'terminal prompts disabled|Authentication failed|could not read Username|Permission denied', stopped):
        print('git has no working login for that remote. Run this inside your clone of the repository, pass '
              '--remote, or let git use the gh login with: gh auth setup-git')
    print('running the same command again is safe: it reads everything afresh and deletes only listed branches '
          'that still qualify')
    return 130 if stopped == 'interrupted' else 1


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    parser.add_argument('--apply', metavar='DELETE_TSV',
                        help='delete the branches listed in this file, a delete.tsv from an earlier dry run, '
                             'that still qualify (default: dry run)')
    parser.add_argument('--repo', default=DEFAULT_REPO, help='owner/name on github.com')
    parser.add_argument('--remote', help='git URL to push deletes to (default: origin of this checkout, else https)')
    parser.add_argument('--min-age-days', type=int, default=7, help='leave newer merges, tips and branch changes alone')
    parser.add_argument('--limit', type=int, help='delete at most this many (for a first small run)')
    parser.add_argument('--out', help='folder for delete.tsv and keep.tsv, or with --apply for restore.tsv and '
                                      'refs-before.tsv')
    parser.add_argument('--self-test', action='store_true', help='rehearse on throwaway local repositories and exit')
    args = parser.parse_args(argv)
    if args.self_test:
        return self_test()
    if args.min_age_days < 0 or (args.limit is not None and args.limit < 0):
        parser.error('--min-age-days and --limit cannot be negative')
    reviewed = read_reviewed(args.apply) if args.apply is not None else None
    started = datetime.now(timezone.utc)
    now = started.timestamp()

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
        snap = snapshot(args.repo, remote, workdir, now - args.min_age_days * DAY)
        verdicts = classify(snap['heads'], snap['default'], snap['protected'], snap['pulls'], snap['main_commits'],
                            workflow_guard(snap['workflow_texts']), snap['recent'], args.repo, now, args.min_age_days)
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
        if reviewed is not None:
            return apply_reviewed(args, snap, verdicts, doomed, reviewed, remote, out, workdir)
        write_tsv(out / 'delete.tsv', DELETE_COLUMNS, doomed)
        write_tsv(out / 'keep.tsv', KEEP_COLUMNS, kept)
        print(f'lists written to {out}')
        print('dry run: nothing was deleted. Read delete.tsv there, remove the row of any branch to hold, then run:')
        print(f"  python3 {shlex.quote(sys.argv[0])} --apply {shlex.quote(str(out / 'delete.tsv'))}")
    return 0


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
    ]
    main_commits = {'m1': old, 'c1': old, 'c2': old, 'c3': old, 'c8': new, 'c9': old}
    recent = {'merged-repushed': new, 'contained-new-branch': new, 'merged-clean': old}
    guard = workflow_guard(["on:\n  push:\n    branches: [main, 'wf/named']\n",
                            'on:\n  push:\n    branches:\n      - "release/*"\n      - "**"\n'])
    got = classify(heads, 'main', {'guarded'}, pulls, main_commits, guard, recent, repo, now, 7)
    want = {
        'main': 'keep', 'guarded': 'keep', 'open-head': 'keep', 'stack-base': 'keep', 'wf/named': 'keep',
        'release/1': 'keep', 'merged-clean': 'delete', 'merged-recent': 'keep', 'merged-moved': 'keep',
        'merged-elsewhere': 'keep', 'merged-dropped': 'keep', 'contained': 'delete', 'contained-recent': 'keep',
        'closed': 'keep', 'no-pr': 'keep', 'fork-twin': 'keep', 'reopened': 'keep',
        'merged-then-contained': 'delete', 'merged-repushed': 'keep', 'contained-new-branch': 'keep',
        'fork-open-twin': 'keep', 'merged-twice': 'keep', 'closed-odd': 'keep',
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
    later = classify(heads, 'main', {'guarded'}, pulls, main_commits, guard, recent, repo, now + 30 * DAY, 7)
    assert {b for b in later if later[b][0] != got[b][0]} == {
        'merged-recent', 'contained-recent', 'merged-repushed', 'contained-new-branch', 'merged-twice'}, 'age rule'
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

    page = ('HTTP/2.0 200 OK\r\nLink: <https://api.github.com/repos/o/r/activity?per_page=100&after=abc>; rel="next"'
            '\r\n\r\n[{"a": 1}]')
    assert split_page(page) == ('repos/o/r/activity?per_page=100&after=abc', [{'a': 1}]), split_page(page)
    assert split_page('HTTP/1.1 200 OK\nLink: <https://api.github.com/x?before=q>; rel="prev"\n\n[]') == (None, [])

    doomed = sorted((b, v[3], v[1], v[2]) for b, v in got.items() if v[0] == 'delete')
    listed = {'merged-clean': ('a1', ''), 'contained': ('older-tip', ''), 'open-head': ('x2', ''),
              'deleted-meanwhile': ('d1', '')}
    targets, skipped = reviewed_only(doomed, got, listed)
    assert [row[0] for row in targets] == ['merged-clean'], targets
    assert skipped == [('contained', 'older-tip', 'moved since the list was written'),
                       ('deleted-meanwhile', 'd1', GONE),
                       ('open-head', 'x2', 'no longer qualifies: has an open pull request')], skipped
    odd = restore_command('https://example.invalid/r.git', "a$(b);c'd", 'abc', 'refs/pull/7/head')
    assert shlex.split(odd)[-1] == "abc:refs/heads/a$(b);c'd" and odd.count('&&') == 1, odd
    assert without_login('git push https://me:secret@github.com/o/r.git') == 'git push https://github.com/o/r.git'
    assert without_login('git@github.com:o/r.git') == 'git@github.com:o/r.git'
    return 'rules: ok (23 branches, age and activity rules, workflow files, paging, reviewed list, restore command)'


def test_leases(tmp, git):
    """Real lease deletes against a throwaway local repository."""
    origin, work, pusher = tmp / 'origin.git', tmp / 'work', tmp / 'pusher.git'
    run(git + ['init', '--quiet', '--bare', str(origin)])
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
    listing.write_text('gone-a\tnot-a-commit\n', encoding='utf-8')
    try:
        read_reviewed(listing)
        raise AssertionError('a row without a commit must stop the run')
    except SystemExit:
        pass
    before = remote_heads(str(origin))
    would, _ = delete_batch(str(origin), [('spared', first), ('moved', first)], pusher, rehearse=True)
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
                   capture_output=True)
    assert remote_heads(str(origin)).get('gone-a') == first, 'restore command'
    return 'lease deletes: ok (2 deleted, a moved branch and a missing one refused, a rehearsal deletes nothing)'


def test_runs(tmp, git):
    """Whole runs of main() against a throwaway repository, with canned answers in place of the GitHub API."""
    now = datetime.now(timezone.utc).timestamp()
    origin, work, restorer = tmp / 'hub.git', tmp / 'work', tmp / 'restorer'
    for folder in (origin, work, restorer):
        run(git + ['init', '--quiet'] + (['--bare'] if folder == origin else []) + [str(folder)])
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
    pulls += [pull(5, 'draft', tips['draft'], state='open'),
              pull(6, 'recent-merge', tips['recent-merge'], merged=2, merge=m2)]
    late = pull(7, 'squashed-3', tips['squashed-3'], state='open')
    for branch, sha in tips.items():
        put(sha, f'refs/heads/{branch}')
    state = {'open_reads': 0, 'late': False, 'lose': None, 'then_dark': False, 'dark': False, 'interrupt': False,
             'no_push': False, 'log': None, 'shift': None, 'vanish': None, 'shifted': None}

    def canned(path, *flags):
        def paged(items, size):
            at = int(dict(part.split('=') for part in path.split('?')[1].split('&')).get('page', 1))
            onward = f'Link: <https://api.github.com/{path.split("&page=")[0]}&page={at + 1}>; rel="next"\r\n'
            return (f'HTTP/2.0 200 OK\r\n{onward if at * size < len(items) else ""}\r\n'
                    + json.dumps(items[(at - 1) * size:at * size]))

        if path == 'repos/Owner/Repo':
            return json.dumps({'default_branch': 'main', 'delete_branch_on_merge': False})
        if '/branches?' in path:
            return paged([{'name': 'shielded'}], 100)
        if '/pulls?state=open' in path:
            state['open_reads'] += 1
            also = [late] if state['late'] and state['open_reads'] > 1 else []
            return paged([p for p in pulls if p['state'] == 'open'] + also, 100)
        if '/pulls?state=all' in path:
            return paged(pulls, 4)  # pages far shorter than the 100 asked for, as GitHub may send
        if '/activity?' in path:
            return paged([{'ref': 'refs/heads/fresh', 'timestamp': iso(1)},
                          {'ref': 'refs/heads/wip', 'timestamp': iso(20)}], 100)
        if path.endswith('/contents/.github/workflows?ref=main'):
            return json.dumps([{'type': 'file', 'path': '.github/workflows/deploy.yml'}])
        if path.endswith('/contents/.github/workflows/deploy.yml?ref=main'):
            return "on:\n  push:\n    branches: [main]\njobs:\n  go:\n    if: github.ref == 'refs/heads/named'\n"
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
        if f":refs/heads/{state['lose']}" in cmd and deleting:
            real['run'](cmd, check=False, cwd=cwd, env=env)  # the delete reaches the repository, the answer is lost
            if state['interrupt']:
                raise KeyboardInterrupt
            state['dark'] = state['then_dark']
            return subprocess.CompletedProcess(cmd, 128, '', 'fatal: the remote end hung up unexpectedly\n')
        if state['dark'] and 'ls-remote' in cmd:
            raise SystemExit('FAILED (128): git ls-remote\nfatal: Could not resolve host')
        return real['run'](cmd, check=check, cwd=cwd, env=env)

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
                           capture_output=True)

    real = {'run': run, 'gh': gh, 'BATCH': BATCH}
    globals().update(run=unreliable, gh=canned)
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
            'wip': 'no pull request'}, kept
        reviewed = tmp / 'dry' / 'delete.tsv'

        code, said = go('--apply', reviewed, '--limit', 1, '--out', tmp / 'one')
        assert code == 0 and sorted(set(tips) - set(remote_heads(str(origin)))) == ['pointer'], said
        first = table(tmp / 'one' / 'restore.tsv')
        assert first['pointer'][1] == 'deleted' and first['pointer'][3].startswith('git fetch'), first
        assert first['squashed'][1:] == ['left alone', 'not tried: beyond --limit 1', ''], first
        assert sorted(path.name for path in (tmp / 'one').iterdir()) == ['refs-before.tsv', 'restore.tsv'], 'files'
        before = table(tmp / 'one' / 'refs-before.tsv')
        assert before['refs/heads/pointer'] == [m0] and before['refs/pull/2/head'] == [tips['squashed-2']], before
        code, said = go('--apply', reviewed, '--out', tmp / 'one')
        assert code == 2 and 'already holds the restore log' in said, said

        moved = commit('more work', 0, tips['squashed'])
        put(moved, 'refs/heads/squashed')
        run(git + ['push', '--quiet', str(origin), ':refs/heads/squashed-2'], cwd=work)
        state['late'] = True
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
        state.update(late=False, lose='squashed-2')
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

        state.update(no_push=True)
        code, said = go('--apply', reviewed, '--out', tmp / 'seven')
        assert code == 1 and 'git cannot push' in said and 'gh auth setup-git' in said, said
        assert {cells[2] for cells in table(tmp / 'seven' / 'restore.tsv').values()} == {
            'moved since the list was written', 'not tried: the run stopped before its batch'}, said
        assert remote_heads(str(origin)) == dict(tips, squashed=moved), 'a remote that refuses pushes'

        state.update(no_push=False, shift='squashed-3', vanish='squashed-2')
        code, said = go('--apply', reviewed, '--out', tmp / 'eight')
        eighth = table(tmp / 'eight' / 'restore.tsv')
        assert code == 0 and {b: cells[1] for b, cells in eighth.items()} == {
            'pointer': 'deleted', 'squashed': 'left alone', 'squashed-2': 'already gone', 'squashed-3': 'left alone',
            'squashed-4': 'deleted'}, said
        assert 'changed or went away' in eighth['squashed-3'][2] and not eighth['squashed-3'][3], eighth
        assert remote_heads(str(origin)).get('squashed-3') == state['shifted'], 'a branch pushed to just before its delete'
        bring_back(tmp / 'eight', 'pointer', 'squashed-2', 'squashed-4')
        assert remote_heads(str(origin)) == dict(tips, squashed=moved, **{'squashed-3': state['shifted']}), 'restore'
    finally:
        globals().update(real)
    return ('whole runs: ok (dry run, --limit, a moved branch, a late pull request, a lost answer, GitHub out of '
            'reach, an interrupt, a refused login, a push and a delete by someone else mid-run; every restore command '
            'worked)')


def self_test():
    """Offline: nothing here reaches GitHub. Everything runs against repositories in a temporary folder."""
    git = ['git', '-c', 'user.name=t', '-c', 'user.email=t@example.invalid', '-c', 'commit.gpgsign=false',
           '-c', 'init.defaultBranch=main']
    print(test_rules())
    with tempfile.TemporaryDirectory(prefix='branch-prune-test-') as tmp:
        print(test_leases(Path(tmp).resolve(), git))
        print(test_runs(Path(tmp).resolve(), git))
    print(f'self-test passed with {run(["git", "--version"]).stdout.strip()} and Python {sys.version.split()[0]}')
    return 0


if __name__ == '__main__':
    sys.exit(main())
