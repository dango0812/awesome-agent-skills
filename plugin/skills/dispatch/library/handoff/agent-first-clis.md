# Command line tools an agent can rely on

How to judge whether a command line tool is safe to build an agent workflow on, and how to call search, git, GitHub and analyzers so their output is small, stable and honest about failure.

Keywords: agent-first cli, command line tool, non-interactive, machine-readable output, exit code, ripgrep, rg --json, git status --porcelain, git diff --numstat, no pager, gh --json, jq, sarif, preflight, fallback, 커맨드라인 도구, 명령줄 도구, 종료 코드, 비대화형, 기계 판독 출력, 자동화 도구, 검색 명령

## When a tool can be the default

A tool can be the documented default in a workflow only when all six hold.

1. Non-interactive. It finishes with no prompt, no terminal, no pager and no input.
2. Parseable. It has a documented structured or stable machine-readable format, and colors, progress bars and decoration can be turned off.
3. Clear exit codes. Success, an empty result and an execution error can be told apart without reading prose.
4. Deterministic. The same input gives the same order and fields, or you can ask for or apply a stable sort.
5. Safe to probe. A read-only, dry-run or idempotent mode exists for discovery before anything changes.
6. Maintained and compatible. The project is active, its license fits, and the flags you document work on the oldest version you support.

If one is missing, treat the tool as an optional extra. Check for it first, give a portable fallback, and never make the workflow depend on it.

## What to record with a recommendation

Next to the recommendation, or in the change that adds it, note these.

- The upstream documentation link and the date you reviewed it.
- The minimum tested version, when a flag depends on the version.
- The exact non-interactive and machine-readable flags.
- What each exit code means, including the one for an empty result.
- The read-only or dry-run mode, the permissions needed, and the fallback command.

Never add a dependency only to make output prettier. Use the repo's installed tools, the standard library and the platform's own commands first.

## Search

- `rg --json` gives one JSON event per line (begin, match, end, summary) for a script to parse. For an agent reading results directly, plain `rg -n` costs less context than the event stream.
- `rg` exits 0 when it found a match, 1 when nothing matched, and 2 on an error. Treat 1 as data, not a crash, and never treat 2 as "no matches".
- Bound every search with a path or `--glob`. Skip generated output and dependency trees unless the task needs them.

Checked when this was written with ripgrep 14.1.1.

```bash
rg -n zzz notes.txt;  echo $?   # 1, no match
rg -n alpha notes.txt; echo $?  # 0, match
rg -n alpha missing.txt; echo $? # 2, error
```

## Git

- When another command consumes the output, use a stable format. `git status --porcelain=v1`, `git diff --numstat`, or `git log --format=<format>`.
- Turn off presentation in captured output. `git --no-pager <command>`, and `--no-color` on commands that color their output.
- Read before you change. A parseable status does not authorize `add`, `commit`, `push` or a history rewrite.

Checked when this was written with git 2.55. `git status --porcelain=v1` printed ` M a` for a modified file and `git --no-pager diff --numstat --no-color` printed added, removed and path separated by tabs.

## GitHub

- Ask for only the fields you need with `gh <command> --json <fields>`, and filter locally with `--jq` or `--template`.
- Run `gh auth status` before a workflow that needs a signed-in account.
- In automation, pass the repo and branch explicitly. Never depend on an interactive repo picker.

The GitHub CLI was not available when this was written, so these flags come from its manual and were not run here.

## Static analysis and builds

- Use the analyzer the repo already configures. Prefer its documented JSON, JSON Lines or `SARIF` output when another tool reads the results.
- Keep the analyzer's exit code and its error output. Never turn a failed analysis into an empty list of findings.
- If it has no structured mode, keep the plain text output and note its limits. Do not write a parser for prose that may change.

## Preflight for an optional tool

Check that it is installed and actually runs before using it, and fall back when it is not.

```bash
if command -v rg >/dev/null 2>&1 && rg --version >/dev/null 2>&1; then
  rg -n --glob '!node_modules' "pattern" src
else
  grep -rn --exclude-dir=node_modules "pattern" src
fi
```

Fill in only commands and flags you verified for the case at hand. Never invent a binary name, a flag or a fallback from this pattern.

## Review checklist

- The command runs without prompts where the workflow runs.
- Structured output and exit codes come from the upstream docs.
- An empty result stays distinguishable from a failure.
- Commands that change things sit behind an explicit approval or confirmation.
- Optional tools have a preflight and a documented fallback.
- The recommendation records the version and the date it was checked.

## Related

- [context-loading.md](context-loading.md) bounded search, source files. Collecting task context without flooding.
- [context-budget.md](context-budget.md) tool output. Keeping long output out of the main context.
- [restore-note.md](restore-note.md) git status, staleness. Reading repo state on resume.
- [rebuild-from-transcripts.md](rebuild-from-transcripts.md) git log, gh pr list. Sweeping history when no note exists.
- [../verify-work.md](../verify-work.md) exit code. Reporting pass, fail or could not run exactly.
- [../ship-it.md](../ship-it.md) git, gh. Commits, pushes and pull requests.
- [../code-review.md](../code-review.md) static analysis. Linter and analyzer results in a review.
