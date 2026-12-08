'''Copies the skills in this package into the skills folder of each agent on this machine.'''

from __future__ import annotations

import argparse
import shutil
import sys
from pathlib import Path

HOME = Path.home()
AGENTS = {
    'claude-code': HOME / '.claude' / 'skills',
    'codex': HOME / '.codex' / 'skills',
    'cursor': HOME / '.cursor' / 'skills',
    'opencode': HOME / '.config' / 'opencode' / 'skills',
    'gemini-cli': HOME / '.gemini' / 'skills',
    'github-copilot': HOME / '.copilot' / 'skills',
    'goose': HOME / '.config' / 'goose' / 'skills',
}

# Installed from a wheel the skills sit inside the package. In a checkout they sit at the repository root.
SRC = Path(__file__).parent / 'skills'
if not SRC.exists():
    SRC = Path(__file__).parent.parent / 'plugin' / 'skills'


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(prog='awesome-agent-skills', description=__doc__)
    parser.add_argument('skills', nargs='*', help='skill names to install (default: all)')
    parser.add_argument('-a', '--agent', action='append', choices=sorted(AGENTS), help='install for one agent')
    parser.add_argument('-d', '--dir', action='append', type=Path, help='install into a folder of your choice')
    parser.add_argument('-l', '--list', action='store_true', help='show the skills and stop')
    args = parser.parse_args(argv)

    available = sorted(p.name for p in SRC.iterdir() if (p / 'SKILL.md').exists())
    if args.list:
        for name in available:
            print(name)
        return 0

    skills = args.skills or available
    for name in skills:
        if name not in available:
            sys.exit('awesome-agent-skills: no skill named ' + name + '. Available: ' + ', '.join(available))

    targets = [AGENTS[a] for a in (args.agent or [])] + [d.resolve() for d in (args.dir or [])]
    if not targets:
        targets = [d for d in AGENTS.values() if d.parent.exists()]
    if not targets:
        sys.exit('awesome-agent-skills: no agent folder found under your home. Use --agent <name> or --dir <path>.')

    for target in targets:
        target.mkdir(parents=True, exist_ok=True)
        for name in skills:
            dst = target / name
            if dst.is_symlink() or dst.is_file():
                dst.unlink()
            elif dst.exists():
                shutil.rmtree(dst)
            shutil.copytree(SRC / name, dst)
        print(str(len(skills)) + ' skills -> ' + str(target))
    return 0
