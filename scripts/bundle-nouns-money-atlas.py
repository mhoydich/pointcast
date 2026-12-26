#!/usr/bin/env python3
"""Embed the verified Many Worlds Atlas source faces and proof image patches in a single HTML viewer."""
import argparse
import base64
import hashlib
from html.parser import HTMLParser
import json
from pathlib import Path
import re

DEFAULT_VIEWER = Path(__file__).resolve().parents[1] / 'public/nouns-money/atlas-proof/index.html'
PROOF_PREFIX = '/nouns-money/atlas-proof/'
DATA_TAG = '<script id="offline-atlas" type="application/json">'


class Scripts(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=False)
        self.main = []
        self.offline_present = False

    def handle_starttag(self, tag, attrs):
        if tag != 'script':
            return
        a = dict(attrs)
        if a.get('id') == 'offline-atlas':
            self.offline_present = True
        if 'src' not in a and a.get('type', '').lower() in ('', 'text/javascript', 'module'):
            self.main.append(self.getpos())


def embedded_files(public, entries, proofs):
    by_id = {p['id']: p for p in proofs}
    if len(entries) != 24 or len(proofs) != 24 or len(by_id) != 24 or set(by_id) != {e['id'] for e in entries}:
        raise ValueError('Catalog and proof manifest must agree on the 24 atlas editions.')
    files = {}
    hashes = {}
    for entry in entries:
        for side, field in [('front', 'image'), ('back', 'back')]:
            face = by_id[entry['id']][side]
            source, patch = face['source'], face['patch']
            if source != entry[field] or not re.fullmatch(r'/nouns-money/collected/atlas/[a-z0-9-]+\.webp', source):
                raise ValueError(f'Unexpected catalog source for {entry["id"]}, {side}')
            if not re.fullmatch(r'patches/[a-z0-9-]+\.png', patch):
                raise ValueError(f'Unexpected proof patch path {patch}')
            for url, mime, want in [(source, 'image/webp', face['sourceSha256']),
                                    (PROOF_PREFIX + patch, 'image/png', face['patchSha256'])]:
                if url in files:
                    raise ValueError(f'Duplicate asset URL {url}')
                raw = (public / url.lstrip('/')).read_bytes()
                if hashlib.sha256(raw).hexdigest() != want:
                    raise ValueError(f'SHA-256 mismatch for {url}')
                files[url] = f'data:{mime};base64,' + base64.b64encode(raw).decode('ascii')
                hashes[url] = want
    if len(files) != 96:
        raise ValueError('Expected 96 verified source and patch files')
    return files, hashes


def main():
    args = argparse.ArgumentParser(description=__doc__)
    args.add_argument('output', type=Path)
    args.add_argument('--viewer', type=Path, default=DEFAULT_VIEWER)
    options = args.parse_args()
    viewer = options.viewer.resolve()
    output = options.output.resolve()
    if output == viewer:
        raise ValueError('Output must be a new standalone file. Choose a path distinct from the input viewer.')
    public = viewer.parents[2]
    text = viewer.read_text(encoding='utf-8')
    scripts = Scripts()
    scripts.feed(text)
    if scripts.offline_present or len(scripts.main) != 1:
        raise ValueError('Expected a single inline app script and no existing offline atlas data block.')
    line, col = scripts.main[0]
    offset = sum(len(row) for row in text.splitlines(keepends=True)[:line - 1]) + col
    entries = [e for e in json.loads((public / 'nouns-money/collected/manifest.json').read_bytes())['entries']
               if e['collection'] == 'many-worlds-atlas']
    proofs = [{key: value for key, value in p.items() if key != 'pdf'}
              for p in json.loads((viewer.parent / 'proofs.json').read_bytes())['editions']]
    files, hashes = embedded_files(public, entries, proofs)
    obj = {'catalog': {'entries': entries}, 'proofs': {'editions': proofs}, 'files': files}
    # JSON is raw text inside script tags. Escape HTML delimiters rather than HTML-entity encoding.
    data = json.dumps(obj, ensure_ascii=True, separators=(',', ':')).translate(
        {ord('<'): r'\u003c', ord('>'): r'\u003e', ord('&'): r'\u0026'})
    result = text[:offset] + DATA_TAG + data + '</script>\n  ' + text[offset:]
    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_text(result, encoding='utf-8')
    persisted = output.read_text(encoding='utf-8')
    embedded = json.loads(persisted.split(DATA_TAG, 1)[1].split('</script>', 1)[0])
    for url, encoded in embedded['files'].items():
        actual = hashlib.sha256(base64.b64decode(encoded.split(',', 1)[1], validate=True)).hexdigest()
        if actual != hashes[url]:
            raise ValueError(f'Embedded file failed SHA-256 verification {url}')
    print(f'{output}: {output.stat().st_size:,} bytes; {len(entries)} editions; {len(hashes)} assets passed SHA-256 readback.')


if __name__ == '__main__':
    main()
