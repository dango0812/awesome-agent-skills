# Bisecting commits, inputs, config and test order

How to find the change that broke something by halving the search space, with `git bisect run`, a timing check for slowdowns, halving input data or config, and finding the test that pollutes another.

Keywords: git bisect, bisect run, bisection, binary search, regression, first bad commit, which commit broke, git log -S, pickaxe, git blame, test order, test pollution, polluter, order dependent test, halving input, delta debugging, 이분 탐색, 이진 탐색, 깃 바이섹트, 회귀 버그, 어느 커밋, 테스트 순서, 테스트 오염

## When to bisect

When something worked at a known point and fails now, and the difference between the two points is too large to read. Commits, dependency versions, dataset versions, config sets, the list of tests that ran before a failing one. Each halving cuts the suspects in half, so a thousand commits take about ten checks.

Bisection needs a loop that tells good from bad without a person. Build that first (`feedback-loops.md`).

## Look before you bisect

A few cheap commands often find the change without a full bisect.

```bash
git log --oneline good-sha..bad-sha                 # what landed between the two points
git diff --stat good-sha bad-sha                    # which files changed, including lockfiles and config
git log -S"retryLimit" --oneline                    # commits that added or removed this exact text
git log -G"retry(Limit|Count)" --oneline -- src/    # commits whose diff matches a pattern
git log -L 40,60:src/retry.ts --oneline             # history of a line range
git blame -w -C -L 40,60 src/retry.ts               # who last changed each line, ignoring whitespace and moves
git reflog                                           # where your own branch pointed recently
```

`git log -S`, `git log -G` and `git log -L` were run on a toy repo here with git 2.55.

## Manual bisect

```bash
git bisect start
git bisect bad                  # the current commit is broken
git bisect good v2.3.0          # this one worked
# git checks out a commit in the middle. Test it, then mark it.
git bisect good                 # or: git bisect bad, or: git bisect skip if it cannot be tested
# repeat until git prints "<sha> is the first bad commit"
git bisect log > bisect.log     # keep the record, replay it later with git bisect replay bisect.log
git bisect reset                # return to where you started
```

## Automatic bisect with git bisect run

```bash
git bisect start HEAD v2.3.0    # bad first, then good
git bisect run node check.mjs
git bisect reset
```

The script's exit code is the verdict.

| Exit code | Meaning |
|---|---|
| 0 | Good |
| 1 to 127, except 125 | Bad |
| 125 | This commit cannot be tested, skip it |
| Anything else (128 and above) | Stop the bisect |

Verified when this was written with git 2.55 and Node 24 on a twenty commit toy repo. `git bisect run npm run check` also worked from Git Bash. When every commit near the break must be skipped, git says it cannot decide and lists the candidates, which is still a useful narrow range.

Rules that save a wasted bisect.

- Keep the check script outside the tracked files, or untracked. A tracked script changes as git checks out old commits, and may not exist at all in older ones.
- Make the script fail only for the symptom. A script that crashes for another reason (a bad import path, a missing build) exits non-zero and git reads it as bad. In the lab, a check whose import path was wrong marked every commit bad and blamed the second commit. Run the script by hand on the known good and known bad commits first, and confirm it returns 0 and 1.
- Return 125 when the commit cannot be built or set up, rather than bad.
- If dependencies change between commits, install inside the script (for example `npm ci --silent || exit 125`), or the old code runs against new packages.
- On a history with many merges, `git bisect start --first-parent` follows only the main line, so the answer is the merge that brought the change in.
- Use `git bisect start --term-old=fast --term-new=slow` (or `good` and `bad` the other way round) when you are hunting the commit that fixed something, or made it faster. Then mark with `git bisect fast` and `git bisect slow`. Checked with `git bisect terms`.

## Bisecting a slowdown

The check measures time and compares it with a budget. Take the median of several runs so noise does not flip the verdict. This script and bisect found the first slow commit in a sixteen commit toy repo here, where the good median was about 3 ms and the bad was over 300 ms.

```js
// perf-check.mjs, kept outside the repo. Run from the repo root.
// Usage: node ../perf-check.mjs <budget ms>. Exit 0 fast enough, 1 too slow, 125 cannot test.
import { pathToFileURL } from 'node:url';
const budget = Number(process.argv[2]);
let common;
try { ({ common } = await import(pathToFileURL(process.cwd() + '/lib.mjs').href)); } catch { process.exit(125); }
const xs = Array.from({ length: 20000 }, (_, i) => i), ys = Array.from({ length: 20000 }, (_, i) => i * 2);
const times = [];
for (let r = 0; r < 5; r++) { const t = performance.now(); common(xs, ys); times.push(performance.now() - t); }
times.sort((a, b) => a - b);
console.log(`median ${times[2].toFixed(1)} ms`);
process.exit(times[2] > budget ? 1 : 0);
```

Set the budget well between the good and bad medians. If the two are close, read `../experiment-loop/noise-and-baselines.md` first, because a budget inside the noise makes bisect wander.

## Bisecting dependency versions

When an upgrade broke it and the lockfile changed many packages at once, restore the old lockfile, then move packages forward one at a time, or half at a time, rerunning the loop each time. For one package with many releases, install versions in the middle of the range (`npm install some-lib@4.6.0`, `pip install some-lib==4.6.0`) and halve. Read the changelog of the first bad version.

## Bisecting input

When a large input fails and a small one does not, cut the input in half and keep the half that still fails. Repeat. If neither half fails alone, the failure needs parts from both, so try removing quarters instead, one at a time. This is the idea behind delta debugging. Stop when removing any remaining piece makes it pass. The result is the minimal repro and the start of a regression test.

The same works for rows of a data file, lines of a config, items in a request body, and steps in a recorded session.

## Bisecting config and flags

When one environment fails and another works, list every difference in config, environment variables and feature flags. Apply half of the differences from the bad side to the good side. If it breaks, the cause is in that half. Halve again.

## Finding a polluting test

A test passes alone and fails in the full suite. Another test leaves state behind (a global, a singleton, a file, a database row, an environment variable, a mocked module that was not restored). Find the polluter by running each candidate before the victim.

First check whether the runner isolates files. Node's built-in runner runs each test file in its own process by default, so in-memory pollution crosses files only with `--test-isolation=none`. In the lab, the victim passed in the default suite run and failed with isolation off. Jest also isolates module state per file by default, so a polluter there usually lives in the same file or leaks through the filesystem, a database or the environment.

A linear search, run here with Node 24.

```sh
#!/bin/sh
# usage: sh find-polluter.sh <victim test file> <candidate files...>
victim=$1; shift
for f in "$@"; do
  [ "$f" = "$victim" ] && continue
  if ! node --test --test-isolation=none "$f" "$victim" >/dev/null 2>&1; then
    echo "polluter: $f"; exit 1
  fi
done
echo "no single polluter found"
```

A halving search for large suites, also run here. Keep the candidates in the order the suite runs them.

```bash
#!/usr/bin/env bash
# usage: bash halve-polluter.sh <victim> <candidates in suite order...>
victim=$1; shift
cands=("$@")
fails() { node --test --test-isolation=none "$@" "$victim" >/dev/null 2>&1 && return 1 || return 0; }
fails "${cands[@]}" || { echo "victim passes after all candidates"; exit 0; }
while [ ${#cands[@]} -gt 1 ]; do
  half=$(( ${#cands[@]} / 2 ))
  first=("${cands[@]:0:half}")
  if fails "${first[@]}"; then cands=("${first[@]}"); else cands=("${cands[@]:half}"); fi
done
echo "polluter: ${cands[0]}"
```

Swap the `node --test` line for the project's runner. For a polluter that leaves a file behind instead of failing a test, check for the artifact after each candidate (for example `[ -e .git ]` in a folder where it should not exist).

If no single polluter is found, two tests together may be needed, or the victim depends on something a test sets up rather than something one breaks. Check the reverse case, a victim that passes only when another test runs first. Running the suite in a random order (a shuffle plugin or the runner's random order option, when it has one) exposes these dependencies early.

The fix is in the polluter. Restore what it changed in its teardown, or stop it from touching shared state. Do not fix it by ordering the tests.

## Related

- [feedback-loops.md](feedback-loops.md): bisection harness, the check bisect needs.
- [performance.md](performance.md): regression, debugging a slowdown once bisect names the commit.
- [flaky-and-timing.md](flaky-and-timing.md): order dependent test, flakes caused by shared state.
- [tracing-backward.md](tracing-backward.md): which test, tracing a stray artifact to the test that made it.
- [../experiment-loop/noise-and-baselines.md](../experiment-loop/noise-and-baselines.md): noise, setting a timing budget that noise cannot flip.
- [../handoff/agent-first-clis.md](../handoff/agent-first-clis.md): git log, stable git output for scripts.
