#!/usr/bin/env bash
# Link skills from this repository into ~/.claude/skills so Claude Code can load them.
#
#   ./install.sh                     link every skill
#   ./install.sh autoresearch nanochat   link only the named skills
#   SKILLS_DIR=/path ./install.sh    link into another directory

set -euo pipefail

repo_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
target_dir="${SKILLS_DIR:-$HOME/.claude/skills}"
mkdir -p "$target_dir"

if [ "$#" -gt 0 ]; then
  names=("$@")
else
  names=()
  for dir in "$repo_dir"/skills/*/; do
    names+=("$(basename "$dir")")
  done
fi

for name in "${names[@]}"; do
  src="$repo_dir/skills/$name"
  dst="$target_dir/$name"
  if [ ! -f "$src/SKILL.md" ]; then
    echo "skip: $name has no SKILL.md" >&2
    continue
  fi
  if [ -e "$dst" ] && [ ! -L "$dst" ]; then
    echo "skip: $dst exists and is not a symlink" >&2
    continue
  fi
  ln -sfn "$src" "$dst"
  echo "linked $name -> $dst"
done
