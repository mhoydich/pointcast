#!/usr/bin/env python3
"""List, and with --apply delete, GitHub branches whose work is already in main.

Standard library only. Needs git and an authenticated gh CLI.

  python3 scripts/prune-remote-branches.py              # dry run: report and write the lists
  python3 scripts/prune-remote-branches.py --apply      # delete what the dry run lists
  python3 scripts/prune-remote-branches.py --self-test  # check the rules and the delete path offline

A branch is deleted only when every one of these holds:
  - it is not the default branch, not protected, and no workflow file names it;
  - no open pull request uses it as its head or as its base;
  - either a pull request from it was merged into the default branch, nothing
    was pushed to it afterwards, and that merge commit is still in the default
    branch's history; or every commit on it is already in the default branch;
  - that merge, or that tip commit, is at least --min-age-days old.

Everything else is kept, with the reason written to keep.tsv. Each delete is a
lease: GitHub refuses it if the branch moved after it was listed. Every deleted
branch and the commit it pointed at go to restore.tsv; to bring one back:
  git push <remote> <sha>:refs/heads/<branch>
"""
import argparse
from datetime import datetime, timezone
import fnmatch
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import tempfile

DEFAULT_REPO = 'mhoydich/pointcast'
BATCH = 50
DAY = 86400


def run(cmd, check=True, cwd=None):
    proc = subprocess.run(cmd, cwd=cwd, text=True, capture_output=True)
    if check and proc.returncode != 0:
        raise SystemExit(f"FAILED ({proc.returncode}): {' '.join(cmd)}\n{proc.stderr.strip()}")
    return proc


def gh_json(path):
    return json.loads(run(['gh', 'api', path]).stdout)


def gh_list(path):
    """Every item of a paged REST list. Stops at the first short page."""
    items, page = [], 1
    while True:
        batch = gh_json(f"{path}{'&' if '?' in path else '?'}per_page=100&page={page}")
        if not isinstance(batch, list):
            raise SystemExit(f'FAILED: {path} page {page} did not return a list')
        items.extend(batch)
        if len(batch) < 100:
            return items
        page += 1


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


def remote_heads(remote):
    heads = {}
    for line in run(['git', 'ls-remote', '--heads', remote]).stdout.splitlines():
        sha, ref = line.split('\t', 1)
        heads[ref[len('refs/heads/'):]] = sha
    return heads


def workflow_guard(texts):
    """Return a function saying whether any workflow file names a branch.

    Two checks: the name appears as a whole word anywhere in a workflow file,
    or it matches a pattern in a `branches:` / `branches-ignore:` list.
    """
    patterns = set()
    for text in texts:
        for inline in re.findall(r'branches(?:-ignore)?:[ \t]*\[([^\]]*)\]', text):
            patterns.update(part.strip().strip('\'"') for part in inline.split(','))
        for block in re.findall(r'branches(?:-ignore)?:[ \t]*\n((?:[ \t]*-[ \t]*\S.*\n?)+)', text):
            patterns.update(re.sub(r'^[ \t]*-[ \t]*', '', line).split(' #')[0].strip().strip('\'"')
                            for line in block.splitlines())
    # A pattern that is only wildcards runs on every branch; it does not depend on one.
    patterns = {p for p in patterns if p and p.strip('*/!')}
    joined = '\n'.join(texts)

    def names(branch):
        if any(fnmatch.fnmatchcase(branch, p.lstrip('!')) for p in patterns):
            return True
        return branch in joined and re.search(
            r'(?<![\w./-])' + re.escape(branch) + r'(?![\w./-])', joined) is not None

    return names


def classify(heads, default, protected, pulls, main_commits, names_in_workflow, repo, now, min_age_days):
    """Decide every branch. Returns {branch: ('delete' | 'keep', reason, tip)}."""
    repo = repo.lower()
    min_age = min_age_days * DAY
    open_heads = {p['head'] for p in pulls if p['open'] and p['head_repo'] == repo}
    open_bases = {p['base'] for p in pulls if p['open']}
    by_head = {}
    for pull in pulls:
        if pull['head_repo'] == repo and not pull['open']:
            by_head.setdefault(pull['head'], []).append(pull)

    verdicts = {}
    for branch, tip in heads.items():
        own = by_head.get(branch, [])
        merged = [p for p in own if p['merged_at'] is not None]
        landed = [p for p in merged
                  if p['head_sha'] == tip and p['base'] == default and p['merge_commit'] in main_commits]
        if branch == default:
            verdict = ('keep', 'default branch')
        elif branch in protected:
            verdict = ('keep', 'protected branch')
        elif branch in open_heads:
            verdict = ('keep', 'has an open pull request')
        elif branch in open_bases:
            verdict = ('keep', 'base of an open pull request')
        elif names_in_workflow(branch):
            verdict = ('keep', 'named in a workflow file')
        elif landed:
            newest = max(landed, key=lambda p: p['merged_at'])
            if now - newest['merged_at'] < min_age:
                verdict = ('keep', f'merged less than {min_age_days} days ago')
            else:
                verdict = ('delete', f"pull request #{newest['number']} merged into {default}; nothing pushed since")
        elif tip in main_commits:
            if now - main_commits[tip] < min_age:
                verdict = ('keep', f'tip is a commit made on {default} less than {min_age_days} days ago')
            else:
                verdict = ('delete', f'every commit is already in {default}')
        elif any(p['head_sha'] == tip and p['base'] != default for p in merged):
            verdict = ('keep', f'pull request merged into another branch, not {default}')
        elif any(p['head_sha'] == tip for p in merged):
            verdict = ('keep', f'merge commit is no longer in {default}')
        elif merged:
            verdict = ('keep', 'commits pushed after its pull request merged')
        elif own:
            verdict = ('keep', 'pull request closed without merging')
        else:
            verdict = ('keep', f'no pull request; has commits that are not in {default}')
        verdicts[branch] = verdict + (tip,)
    return verdicts


def delete_batch(remote, items, git_dir):
    """Lease-delete (branch, sha) pairs in one push. Returns {branch: (deleted, detail)}."""
    cmd = ['git', '-C', str(git_dir), 'push', '--porcelain']
    cmd += [f'--force-with-lease=refs/heads/{branch}:{sha}' for branch, sha in items]
    cmd += [remote] + [f':refs/heads/{branch}' for branch, _ in items]
    proc = run(cmd, check=False)
    results = {}
    for line in proc.stdout.splitlines():
        parts = line.split('\t')
        if len(parts) >= 3 and parts[1].startswith(':refs/heads/'):
            results[parts[1][len(':refs/heads/'):]] = (parts[0] == '-', parts[2])
    failure = (proc.stderr.strip().splitlines() or ['git reported no result for this branch'])[-1]
    for branch, _ in items:
        results.setdefault(branch, (False, failure))
    return results


def snapshot(repo, remote, workdir):
    info = gh_json(f'repos/{repo}')
    default = info['default_branch']
    print(f'reading {repo} (default branch {default}) ...', flush=True)
    heads = remote_heads(remote)
    protected = {b['name'] for b in gh_list(f'repos/{repo}/branches?protected=true')}
    pulls = [slim_pull(p) for p in gh_list(f'repos/{repo}/pulls?state=all&sort=created&direction=asc')]
    # Second pass, taken after the long listing, so a pull request opened meanwhile still guards its branch.
    seen = {p['number'] for p in pulls}
    late = [slim_pull(p) for p in gh_list(f'repos/{repo}/pulls?state=open&sort=created&direction=asc')]
    for pull in late:
        if pull['number'] in seen:
            next(p for p in pulls if p['number'] == pull['number'])['open'] = True
        else:
            pulls.append(pull)
    if not heads or not pulls:
        raise SystemExit('FAILED: GitHub returned no branches or no pull requests; refusing to go on')

    history = Path(workdir) / 'history.git'
    run(['git', 'clone', '--quiet', '--bare', '--filter=tree:0', '--single-branch', '--branch', default,
         remote, str(history)])
    main_commits = {}
    for line in run(['git', '-C', str(history), 'log', '--format=%H %ct', default]).stdout.splitlines():
        sha, when = line.split()
        main_commits[sha] = int(when)
    if heads.get(default) not in main_commits:
        raise SystemExit(f'FAILED: {default} moved while reading; run again')

    texts = []
    listing = run(['gh', 'api', f'repos/{repo}/contents/.github/workflows?ref={default}'], check=False)
    if listing.returncode == 0:
        for entry in json.loads(listing.stdout):
            if entry.get('type') == 'file':
                blob = run(['gh', 'api', '-H', 'Accept: application/vnd.github.raw', entry['url'].split('api.github.com/')[1]])
                texts.append(blob.stdout)
    elif 'Not Found' not in listing.stderr + listing.stdout:
        raise SystemExit(f'FAILED: could not read workflow files\n{listing.stderr.strip()}')
    return {'default': default, 'heads': heads, 'protected': protected, 'pulls': pulls,
            'main_commits': main_commits, 'workflow_texts': texts,
            'auto_delete': info.get('delete_branch_on_merge')}


def default_remote(repo):
    here = run(['git', 'remote', 'get-url', 'origin'], check=False)
    url = here.stdout.strip()
    if here.returncode == 0 and re.search(r'github\.com[:/]' + re.escape(repo) + r'(\.git)?/?$', url, re.I):
        return url
    return f'https://github.com/{repo}.git'


def write_tsv(path, rows):
    path.write_text(''.join('\t'.join(str(cell) for cell in row) + '\n' for row in rows))


def main():
    parser = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    parser.add_argument('--apply', action='store_true', help='delete the listed branches (default: dry run)')
    parser.add_argument('--repo', default=DEFAULT_REPO, help='owner/name on github.com')
    parser.add_argument('--remote', help='git URL to push deletes to (default: origin of this checkout, else https)')
    parser.add_argument('--min-age-days', type=int, default=7, help='leave newer merges and tips alone')
    parser.add_argument('--limit', type=int, help='delete at most this many (for a first small run)')
    parser.add_argument('--out', help='folder for delete.tsv, keep.tsv and restore.tsv')
    parser.add_argument('--enable-auto-delete', action='store_true',
                        help='also turn on "Automatically delete head branches" for the repository')
    parser.add_argument('--self-test', action='store_true', help='run the offline checks and exit')
    args = parser.parse_args()
    if args.self_test:
        return self_test()
    if args.min_age_days < 0:
        parser.error('--min-age-days cannot be negative')

    remote = args.remote or default_remote(args.repo)
    stamp = datetime.now(timezone.utc).strftime('%Y%m%dT%H%M%SZ')
    out = Path(args.out) if args.out else Path.home() / '.pointcast' / 'branch-prune' / stamp
    out.mkdir(parents=True, exist_ok=True)

    with tempfile.TemporaryDirectory(prefix='branch-prune-') as workdir:
        snap = snapshot(args.repo, remote, workdir)
        now = datetime.now(timezone.utc).timestamp()
        verdicts = classify(snap['heads'], snap['default'], snap['protected'], snap['pulls'], snap['main_commits'],
                            workflow_guard(snap['workflow_texts']), args.repo, now, args.min_age_days)
        doomed = sorted((b, v[2], v[1]) for b, v in verdicts.items() if v[0] == 'delete')
        kept = sorted((b, v[2], v[1]) for b, v in verdicts.items() if v[0] == 'keep')
        write_tsv(out / 'delete.tsv', doomed)
        write_tsv(out / 'keep.tsv', kept)

        tally = {}
        for _, _, reason in kept:
            reason = re.sub(r'#\d+', '#N', reason)
            tally[reason] = tally.get(reason, 0) + 1
        print(f"\n{len(snap['heads'])} branches on GitHub")
        print(f'{len(doomed):6d}  safe to delete')
        for reason, count in sorted(tally.items(), key=lambda item: -item[1]):
            print(f'{count:6d}  keep: {reason}')
        print(f'lists written to {out}')

        if args.apply:
            # Refuse outright if the rules ever produced something they must never produce.
            guard_heads = {p['head'] for p in snap['pulls'] if p['open']}
            guard_bases = {p['base'] for p in snap['pulls'] if p['open']}
            for branch, _, _ in doomed:
                if branch == snap['default'] or branch in snap['protected'] or branch in guard_heads | guard_bases:
                    raise SystemExit(f'FAILED: refusing to run, {branch} must never be listed')
            targets = doomed[:args.limit] if args.limit is not None else doomed
            # One more look at open pull requests, right before anything is deleted.
            fresh = [slim_pull(p) for p in gh_list(f'repos/{args.repo}/pulls?state=open&sort=created&direction=asc')]
            busy = {p['head'] for p in fresh} | {p['base'] for p in fresh}
            targets = [t for t in targets if t[0] not in busy]
            print(f'\ndeleting {len(targets)} branches from {remote} ...', flush=True)
            pusher = Path(workdir) / 'pusher.git'
            run(['git', 'init', '--quiet', '--bare', str(pusher)])
            log, done = [], 0
            for start in range(0, len(targets), BATCH):
                batch = targets[start:start + BATCH]
                results = delete_batch(remote, [(b, sha) for b, sha, _ in batch], pusher)
                for branch, sha, _ in batch:
                    deleted, detail = results[branch]
                    done += deleted
                    log.append((branch, sha, 'deleted' if deleted else 'left alone', detail))
                write_tsv(out / 'restore.tsv', log)
                print(f'  {min(start + BATCH, len(targets))}/{len(targets)} tried, {done} deleted', flush=True)
            after = remote_heads(remote)
            survivors = [row[0] for row in log if row[2] == 'deleted' and row[0] in after]
            left = [row for row in log if row[2] != 'deleted']
            print(f'\ndeleted {done}; left alone {len(left)}; {len(after)} branches remain on GitHub')
            for branch, _, _, detail in left[:20]:
                print(f'  left alone: {branch}  {detail}')
            if survivors:
                print(f'WARNING: {len(survivors)} branches were reported deleted but still exist: {survivors[:5]}')
            print(f'restore log: {out / "restore.tsv"}')
            print(f'to bring one back: git push {remote} <sha>:refs/heads/<branch>')
        else:
            print('dry run: nothing was deleted. Add --apply to delete the branches in delete.tsv.')

        if args.enable_auto_delete:
            if not args.apply:
                print('auto-delete setting left as it is (dry run); it is currently '
                      + ('on' if snap['auto_delete'] else 'off'))
            else:
                patched = run(['gh', 'api', '-X', 'PATCH', f'repos/{args.repo}', '-F', 'delete_branch_on_merge=true',
                               '--jq', '.delete_branch_on_merge'], check=False)
                if patched.returncode == 0 and patched.stdout.strip() == 'true':
                    print('"Automatically delete head branches" is now on')
                else:
                    print('could not turn on "Automatically delete head branches"; set it by hand in the '
                          f'repository settings under General, Pull Requests\n{patched.stderr.strip()}')
    return 0


def self_test():
    """Offline: the rules on made-up data, then real lease deletes against a throwaway local repository."""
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
        'fork-twin': 'a8', 'reopened': 'a9', 'merged-then-contained': 'c2',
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
    ]
    main_commits = {'m1': old, 'c1': old, 'c2': old, 'c8': new, 'c9': new}
    guard = workflow_guard(["on:\n  push:\n    branches: [main, 'wf/named']\n",
                            'on:\n  push:\n    branches:\n      - "release/*"\n      - "**"\n'])
    got = classify(heads, 'main', {'guarded'}, pulls, main_commits, guard, repo, now, 7)
    want = {
        'main': 'keep', 'guarded': 'keep', 'open-head': 'keep', 'stack-base': 'keep', 'wf/named': 'keep',
        'release/1': 'keep', 'merged-clean': 'delete', 'merged-recent': 'keep', 'merged-moved': 'keep',
        'merged-elsewhere': 'keep', 'merged-dropped': 'keep', 'contained': 'delete', 'contained-recent': 'keep',
        'closed': 'keep', 'no-pr': 'keep', 'fork-twin': 'keep', 'reopened': 'keep',
        'merged-then-contained': 'delete',
    }
    wrong = {b: (got[b][0], got[b][1]) for b in want if got[b][0] != want[b]}
    assert not wrong and set(got) == set(want), f'rules: {wrong}'
    assert got['merged-clean'][1].startswith('pull request #4 merged'), got['merged-clean']
    assert got['fork-twin'][1].startswith('no pull request'), got['fork-twin']
    assert not guard('mainline') and not guard('wf/named-2') and guard('release/2'), 'workflow guard'
    print('rules: ok (18 cases)')

    with tempfile.TemporaryDirectory(prefix='branch-prune-test-') as tmp:
        origin, work, pusher = Path(tmp) / 'origin.git', Path(tmp) / 'work', Path(tmp) / 'pusher.git'
        git = ['git', '-c', 'user.name=t', '-c', 'user.email=t@example.invalid', '-c', 'commit.gpgsign=false',
               '-c', 'init.defaultBranch=main']
        run(git + ['init', '--quiet', '--bare', str(origin)])
        run(git + ['init', '--quiet', '--bare', str(pusher)])
        run(git + ['init', '--quiet', str(work)])
        run(git + ['commit', '--quiet', '--allow-empty', '-m', 'one'], cwd=work)
        first = run(git + ['rev-parse', 'HEAD'], cwd=work).stdout.strip()
        for branch in ('main', 'gone-a', 'feat/gone-b', 'moved'):
            run(git + ['push', '--quiet', str(origin), f'HEAD:refs/heads/{branch}'], cwd=work)
        run(git + ['commit', '--quiet', '--allow-empty', '-m', 'two'], cwd=work)
        run(git + ['push', '--quiet', str(origin), 'HEAD:refs/heads/moved'], cwd=work)
        results = delete_batch(str(origin), [('gone-a', first), ('feat/gone-b', first), ('moved', first),
                                             ('never-existed', first)], pusher)
        left = remote_heads(str(origin))
        assert results['gone-a'][0] and results['feat/gone-b'][0], results
        assert not results['moved'][0] and not results['never-existed'][0], results
        assert sorted(left) == ['main', 'moved'], left
        nothing = delete_batch(str(origin), [('moved', first)], pusher)
        assert not nothing['moved'][0] and 'moved' in remote_heads(str(origin)), nothing
    print('lease deletes: ok (2 deleted, a moved branch and a missing one refused)')
    print(f'self-test passed with {run(["git", "--version"]).stdout.strip()}')
    return 0


if __name__ == '__main__':
    sys.exit(main())
