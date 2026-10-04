#!/usr/bin/env python3
"""Explicit, reproducible Codex installation. No global hooks or model calls."""
import argparse
import hashlib
import json
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
import zipfile

ROOT = Path(__file__).resolve().parents[1]
MARKET = 'prismora-private'


def run(args, *, cwd=None, capture=False):
    result = subprocess.run(args, cwd=cwd, text=True, capture_output=capture)
    if result.returncode:
        raise RuntimeError(f'{args[0]} failed ({result.returncode})' + (f': {result.stderr.strip()}' if capture else ''))
    return json.loads(result.stdout) if capture else None


def check_lock(root):
    for name, entry in json.loads((root / 'package-lock.json').read_text())['packages'].items():
        if not name:
            continue
        if not entry.get('resolved', '').startswith('https://registry.npmjs.org/') or not entry.get('integrity'):
            raise RuntimeError(f'Unreviewed dependency origin/integrity: {name}')


def verify_payload(source, installed):
    count = 0
    for path in source.rglob('*'):
        if path.is_file():
            other = installed / path.relative_to(source)
            if path.is_symlink() or other.is_symlink() or not other.is_file() or path.read_bytes() != other.read_bytes():
                raise RuntimeError(f'Installed payload mismatch: {path.relative_to(source)}')
            count += 1
    return count


def prepare_payload(root):
    version = json.loads((root / 'package.json').read_text())['version']
    if json.loads((root / '.codex-plugin/plugin.json').read_text())['version'] != version:
        raise RuntimeError('Plugin and package version mismatch')
    dist = root / 'dist'
    dist.mkdir(exist_ok=True)
    destination = dist / f'prismora-codex-{version}'
    with tempfile.TemporaryDirectory(dir=dist) as temp:
        archive = Path(temp) / 'payload.zip'
        run([sys.executable, str(root / 'scripts/prismora.py'), 'package', '--out', str(archive)])
        unpack = Path(temp) / 'unpack'
        with zipfile.ZipFile(archive) as z:
            for name in z.namelist():
                p = Path(name)
                if p.is_absolute() or '..' in p.parts:
                    raise RuntimeError('Unsafe archive entry')
            z.extractall(unpack)
        if destination.exists():
            verify_payload(unpack, destination)
            if {p.relative_to(unpack) for p in unpack.rglob('*') if p.is_file()} != {p.relative_to(destination) for p in destination.rglob('*') if p.is_file()}:
                raise RuntimeError('Immutable payload contains extra files; use a new version')
        else:
            shutil.move(str(unpack), destination)
    return version, destination


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--skills-only', action='store_true', help='Install only skills; skip dependencies, browser and engines (not runtime-ready)')
    args = parser.parse_args()
    if sys.version_info < (3, 11):
        raise RuntimeError('Python 3.11+ required')
    for tool in (['codex'] if args.skills_only else ['codex', 'node', 'npm']):
        if not shutil.which(tool):
            raise RuntimeError(f'Missing prerequisite: {tool}')
    if not args.skills_only:
        major = int(subprocess.check_output(['node', '--version'], text=True).strip().lstrip('v').split('.')[0])
        if major < 20:
            raise RuntimeError('Node 20+ required')
        check_lock(ROOT)
    markets = run(['codex', 'plugin', 'marketplace', 'list', '--json'], capture=True)['marketplaces']
    old = next((m for m in markets if m['name'] == MARKET), None)
    version, payload = prepare_payload(ROOT)
    different = old is not None and Path(old['root']).resolve() != payload.resolve()
    if different:
        # Rollback needs a recoverable source. Never remove an unknown registration.
        if not Path(old['root']).is_dir():
            raise RuntimeError('Previous marketplace source unavailable; repair it before updating')
        run(['codex', 'plugin', 'marketplace', 'remove', MARKET])
    if old is None or different:
        try:
            run(['codex', 'plugin', 'marketplace', 'add', str(payload), '--json'], capture=True)
        except Exception:
            if different:
                run(['codex', 'plugin', 'marketplace', 'add', old['root'], '--json'], capture=True)
            raise
    result = run(['codex', 'plugin', 'add', f'prismora@{MARKET}', '--json'], capture=True)
    installed = Path(result['installedPath'])
    if result['version'] != version or installed.is_symlink() or not installed.is_dir():
        raise RuntimeError('Unexpected installed version/path')
    files = verify_payload(payload, installed)
    if not args.skills_only:
        run(['npm', 'ci', '--omit=dev', '--ignore-scripts', '--no-audit', '--no-fund', '--registry=https://registry.npmjs.org'], cwd=installed)
        verify_payload(payload, installed)
        run(['node', str(installed / 'scripts/provision-runtime.mjs')])
        verify_payload(payload, installed)
    registry = run(['codex', 'plugin', 'list', '--marketplace', MARKET, '--json'], capture=True)
    if not any(p['version'] == version and p['enabled'] and p['installed'] for p in registry['installed']):
        raise RuntimeError('Plugin not enabled in host registry')
    print(json.dumps({'version': version, 'installedPath': str(installed), 'verifiedFiles': files,
                      'runtimeDependencies': not args.skills_only, 'browserAndEnginesVerified': not args.skills_only,
                      'globalHooksInstalled': False,
                      'reloadRequired': True}, indent=2))


if __name__ == '__main__':
    try:
        main()
    except (RuntimeError, OSError, ValueError, KeyError) as exc:
        print(f'Installation incomplete: {exc}', file=sys.stderr)
        sys.exit(1)
