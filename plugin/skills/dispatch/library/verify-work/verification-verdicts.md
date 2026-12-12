# Verification verdicts and their traps

The exact verdict each check gets, why exit 0 alone never earns a pass, and how to catch the four traps that make a red result look green: an unmapped check, a run of zero tests, a relaxed gate and a run the tree moved under.

Keywords: verdict, verification verdict, check result, unmapped, unmapped check, unproven claim, changed file without test, zero run, zero tests ran, tests ran count, no tests found, relaxed gate, skipped test, removed assertion, lowered threshold, broadened catch, swallowed error, too broad, incomplete run, claim ledger, not green, 검증 판정, 판정 결과, 테스트 0개 실행, 매핑 안 된 검사, 게이트 완화, 단언 삭제, 임계값 완화, 예외 삼킴

## Why a verdict and not an exit code

An exit code answers one narrow question, did the process end without an error it chose to report. A check proves something only when three more things are true. It ran something real, it is tied to a claim you are making, and the bar it measures was not lowered to get the result. Each check therefore ends with a verdict word from the table below, and only one of those words is green.

This file gives the detailed verdicts for single checks. The status words for whole items and the four end states of a task are in [verification-gate.md](verification-gate.md). The table says which status word each verdict rolls up to.

## The verdict set

| Verdict | What it means | Green | Rolls up to | What to do |
| --- | --- | --- | --- | --- |
| Pass | Ran now on the final tree, counted more than zero tests or did real work, tied to a claim, no relaxed gate in the diff | Yes | Pass | Cite the command, the count and the revision |
| Fail | Ran and showed the claim is false | No | Fail | Repair the product code, finding the cause with `root-cause`, then rerun |
| Zero run | Exited, often with 0, but executed no tests or did no work | No, a red | Fail | Fix the selection, the path or the skips, then rerun |
| Unmapped check | Ran and passed, but proves no claim on your list | Not evidence | Not applicable | Do not cite it as proof of anything. Map it or drop it |
| Unproven claim | A claim with no check that ran, or whose checks are not pass | No | Not run or Fail | Add and run a check, or report the claim as not checked |
| Unmapped change | A changed source file that no test covers | No | Not run | Add a test that fails without the change, or report the gap with its reason |
| Relaxed gate | The diff lowered the bar the check measures | No, until decided | Fail, or Inconclusive while a decision is open | Restore the gate and rerun, or get a decision from a person |
| Too broad | The change selects more tests than this loop can run | No | Not run | Run what you can, name the rest, and leave them to the full pipeline |
| Blocked | Something outside the work kept it from running, such as an absent tool, a service that is down, a secret you lack or no network | No | Blocked | Report the log line. Do not stub, skip or work around it |
| Timeout | Killed or cancelled before it finished | No, a red | Not run | A run cut off partway says nothing about the claim. Find why it hangs |
| Incomplete | Files were edited during the run, so the result matches no single state of the code | No, a red | Inconclusive | Rerun on a still tree |
| Stale | A result from before the last edit, another revision or another command | No | Not run | Rerun now |

Four rules hold the table together.

- Only pass is green. A run with no pass at all is reported as nothing ran to a result, never as a pass.
- Fail, zero run, timeout and incomplete are reds. A relaxed gate counts as a red until it is restored or a person decides to keep it. Reds block the word done.
- Stale results and unproven claims are not evidence of anything. Rerun the stale ones, and report each unproven claim as not checked.
- Unmapped change, too broad and blocked are not reds and not greens. They are coverage you do not have, named in the report with a reason. A task with any of them open ends as done with concerns or blocked, never plain done.

## Trap one, the unmapped check

A check is evidence only for the claim it actually tests. The trap has three shapes, and each needs its own look.

### A check tied to no claim

A green lint run cited for the build, a passing test of a sibling function cited for the one you changed, a page load cited for a form that was never submitted. Each ran and passed, and none proves the claim it is quoted for. Before citing a check, say in one sentence which claim it proves and what failure it would have caught. If you cannot, it is an unmapped check. It stays out of the report's proof lines.

### A claim tied to no check

Every requirement, listed case and sentence you plan to write in the report is a claim. Keep them in a small ledger while you work, one row each, so the gaps are visible instead of remembered.

```text
| Id | Claim | Check | Verdict | Evidence |
| --- | --- | --- | --- | --- |
| C1 | Wrong password is rejected | `npm test -- --test-name-pattern=login` | pass | 4 passed, 0 failed |
| C2 | The page fits at 375 pixels | | not run | |
| C3 | Build works | `npm run build` | pass | exit 0, dist/app.js 41 KB |
```

Keep a second plain file, `checks-run.txt`, with one command per line for every check you ran. This awk reads both and prints claims with no check and checks that prove no claim. It ran in Git Bash on Windows with the files above and printed the two lines shown.

```bash
awk -F'|' 'NR > 2 {
    claim = $3; check = $4; gsub(/`/, "", check)
    gsub(/^ +| +$/, "", claim); gsub(/^ +| +$/, "", check)
    if (check == "") print "unproven   " $2 claim; else used[check] = 1
  }
  END { while ((getline c < "checks-run.txt") > 0) if (c != "" && !(c in used)) print "unmapped   " c }' ledger.md
# unproven    C2 The page fits at 375 pixels
# unmapped   npm run lint
```

An unmapped line is not always waste. Lint may protect a claim you forgot to write down. Then add the claim. Otherwise leave the check out of the proof.

### A changed file tied to no test

A source file changed and no test loads it. Every suite can be green while the change itself is untested. This finder lists changed and new source files and marks each one mapped when a test file shares its name or imports it. It ran in Git Bash on a scratch repo with JavaScript, Python and Go files and sorted all six cases correctly.

```bash
BASE=$(git merge-base origin/main HEAD)
IS_TEST='(^|/)(tests?|__tests__|spec)/|\.(test|spec)\.[^/]+$|(^|/)test_[^/]+\.py$|_test\.(go|py)$'
TESTS=$(git ls-files -co --exclude-standard | grep -E "$IS_TEST")
{ git diff --name-only "$BASE"; git ls-files --others --exclude-standard; } | sort -u |
  grep -E '\.([cm]?[jt]sx?|py|go)$' | grep -vE "$IS_TEST" |
  while read -r f; do
    stem=$(basename "${f%.*}")
    if printf '%s\n' "$TESTS" | grep -qE "(^|/)(test_)?${stem}([._-]test|[._-]spec)?\.[^/]+$" ||
       printf '%s\n' "$TESTS" | tr '\n' '\0' | xargs -0 grep -lsE "['\"/]${stem}(\.[cm]?[jt]sx?)?['\"]|(import|from) [.[:alnum:]_]*\b${stem}\b" | grep -q .
    then echo "mapped    $f"; else echo "unmapped  $f"; fi
  done
```

Read its answer with care.

- It is a name and import match, so mapped means a test can reach the file, not that it runs the changed lines. For the stronger answer, run the suite with coverage, such as `node --test --experimental-test-coverage` or `pytest --cov`, and read the changed lines. A file that never appears in a coverage report was never loaded.
- A file reached only through an index or barrel file shows as unmapped. Check by hand before writing a test you do not need.
- Docs, config and generated files are filtered out by extension. Prove them some other way, such as running the commands in the docs or starting the app with the new config.
- The fix for a real unmapped change is a test that fails with the change reverted and passes with it. See `../test-first.md`.

## Trap two, the run of zero tests

A test command can exit 0 while running nothing. A filter that matched no name, a path that matched no file, every test skipped, the wrong working folder, a renamed test file, or a config that sets a pass-on-empty flag. Read the runner's own count of executed tests, every time.

These results were produced here with Node 24, pytest 9.2, Vitest 5.1 and Jest 30.5.

| Runner and case | Exit code | Tests executed |
| --- | --- | --- |
| `node --test` in a folder with no test files | 0 | 0, prints `tests 0` |
| `node --test` where every test is skipped | 0 | 0 |
| `node --test --test-name-pattern=nomatch` | 0 | Prints `pass 1`, because the file itself is counted. Read the test names |
| `pytest -k nomatch` | 5 | 0, prints `3 deselected` |
| `pytest` where every selected test is skipped | 0 | 0, prints `1 skipped, 2 deselected` |
| `vitest run -t nomatch` | 0 | 0, prints `Tests  2 skipped (2)` |
| `vitest run nofile` | 1 | 0, prints `No test files found` |
| `jest -t nomatch` | 0 | 0, prints `Tests:       2 skipped, 2 total` |
| `jest nofile` | 1 | 0, prints `No tests found` |
| `jest nofile --passWithNoTests` | 0 | 0 |

So a filter that matched nothing is green by exit code in Node, Vitest and Jest, and an all-skipped run is green in all four. A skipped test is not an executed test.

Save the full log, keep the exit code, then count. This small script prints the executed count from a saved log for those four runners, or `unknown` when it finds no summary it knows. Save it outside the repo so it does not change the tree you are checking. It returned the right count for every row of the table above.

```js
// tests-ran.mjs: print how many tests a runner says it executed, from its saved log.
// Usage: node tests-ran.mjs run.log   Prints a number, or "unknown" when no known summary is found.
import { readFileSync } from 'node:fs';
const text = readFileSync(process.argv[2], 'utf8').replace(/\x1b\[[0-9;]*m/g, '');
const last = (re) => { const all = [...text.matchAll(re)]; return all.length ? all[all.length - 1] : null; };
const num = (s, word) => Number((new RegExp('(\\d+) ' + word)).exec(s)?.[1] ?? 0);
let ran = 'unknown';
const nodePass = last(/^\S* ?pass (\d+)$/gm), nodeFail = last(/^\S* ?fail (\d+)$/gm);
if (nodePass && nodeFail) ran = Number(nodePass[1]) + Number(nodeFail[1]);            // node --test
const vitestOrJest = last(/^\s*Tests:?\s+(.*)$/gm);
if (vitestOrJest) ran = num(vitestOrJest[1], 'passed') + num(vitestOrJest[1], 'failed'); // vitest, jest
if (/No tests? (files )?found/i.test(text)) ran = 0;                                  // jest, vitest
const py = last(/^=+ (.*) in [\d.]+s.* =+$/gm);
if (py) ran = /no tests ran/.test(py[1]) ? 0 : num(py[1], 'passed') + num(py[1], 'failed') + num(py[1], 'error');
console.log(String(ran));
```

```bash
log=$(mktemp)
npm test >"$log" 2>&1; code=$?
echo "exit=$code ran=$(node ../tests-ran.mjs "$log")"
```

Keep three states apart and never merge them.

- A count above zero. The lane can pass, if the exit code and the rest of the verdict agree.
- Zero. A zero run, a red, whatever the exit code said.
- Unknown. Keep the exit code result, and write count unavailable next to it in the report. Never call it zero and never call it a counted pass.

Two more habits catch the quieter cases. Write down the count before your change and compare after, since a drop of a few tests means files stopped being found. And when a filter is involved, read the names of the tests that ran, since Node reports the file as a passing test when the pattern matched nothing.

## Trap three, the relaxed gate

The cheapest road to green is to lower the bar. Before you trust any green result, look at what the diff did to the gates themselves. These moves turn a check's verdict into relaxed gate.

- A test skipped, focused with `.only`, marked expected to fail, or deleted.
- An assertion removed from a test that still exists.
- An exact assertion loosened to a bound, such as `equal(x, 3)` turned into `ok(x > 0)`.
- A threshold lowered, such as coverage, a minimum score or a required count, or a timeout, a retry count or a tolerance raised.
- A catch broadened, so a failure the test relied on now vanishes. An empty catch, a catch that returns null, a bare `except:` or `except Exception:`, a `rescue => e`, a promise `.catch(() => {})`, or `|| true` and `2>/dev/null` added to a script.
- A suppression comment added, or a pipeline step allowed to fail.

Three quick reads at verify time. The first counts assertions and skips in every changed test file, at the base and now. It ran here and reported `assertions 3 to 0` for a deleted test file and `skips 0 to 1` for a newly skipped one.

```bash
BASE=$(git merge-base origin/main HEAD)
IS_TEST='(^|/)(tests?|__tests__|spec)/|\.(test|spec)\.[^/]+$|(^|/)test_[^/]+\.py$|_test\.(go|py)$'
ASSERT='\b(assert[[:alnum:]_.]*|expect|should)\b|\bt\.(Error|Fatal)'
SKIP='\.(skip|only|todo)\(|\bx(it|describe|test)\(|@pytest\.mark\.(skip|xfail)|\bt\.Skip\('
git diff --name-only "$BASE" | grep -E "$IS_TEST" | while read -r f; do
  was=$(git show "$BASE:$f" 2>/dev/null | grep -cE "$ASSERT")
  now=$(grep -csE "$ASSERT" "$f"); now=${now:-0}
  skips_was=$(git show "$BASE:$f" 2>/dev/null | grep -cE "$SKIP")
  skips_now=$(grep -csE "$SKIP" "$f"); skips_now=${skips_now:-0}
  echo "$f assertions $was to $now, skips $skips_was to $skips_now"
done
```

A count that stayed the same proves little. In the same test run, `assert.equal(add(1, 2), 3)` was rewritten as `assert.ok(add(1, 2) > 0)` and the count did not move. So also read the removed and added assertion lines side by side with `git diff -U0 "$BASE" -- <test file>`.

The second shows every changed line in a config or script file that sets a coverage floor, a threshold, a warning limit, a timeout, a retry count, a tolerance or a budget, with the old line next to the new one. It ran here on a scratch repo and showed a Jest line floor cut from 80 to 60, a test timeout raised from 5000 to 30000, an `eslint --max-warnings` limit raised from 0 to 50 and a pytest `fail_under` cut from 90 to 75, and ignored an ordinary code change.

```bash
git diff -U0 "$BASE" -- '*.json' '*.js' '*.cjs' '*.mjs' '*.ts' '*.toml' '*.cfg' '*.ini' '*.yml' '*.yaml' |
  grep -vE '^(\+\+\+|---) ' |
  grep -iE '^[-+].*(threshold|coverage|fail[_-]?under|minimum|max[_-]?warnings|timeout|retries|retry|tolerance|budget|lines|branches|functions|statements)\b.*[0-9]'
```

Read each pair for direction. A floor that went down or a limit that went up is a relaxed gate. The reverse is a tighter gate and is fine. For a project that keeps its numbers in a constraints file, the guard in [../write-plan/floor-guard.md](../write-plan/floor-guard.md) judges the direction for you.

The third lists added lines that broaden a catch or hide a failure, including lines in new untracked files, each with the file it sits in. It ran here on JavaScript, Python, Ruby and shell samples and listed all ten planted lines with their files, while leaving a narrow `except ValueError as e:` alone.

```bash
{ git diff -U0 "$BASE"
  git ls-files -o --exclude-standard -z | xargs -0 -r -I{} git diff --no-index -U0 /dev/null {}
} 2>/dev/null | awk '/^\+\+\+ /{ f = substr($0, 7); next } /^\+/{ print f ": " substr($0, 2) }' |
  grep -E '^[^:]+: .*(catch *(\([^)]*\))? *\{ *(return( null| undefined)?;? *)?\}|\.catch\(\(\) *=> *(\{ *\}|undefined|null)\)|except( Exception| BaseException)?( as \w+)?: *$|except *:|rescue( => \w+)? *$|rescue nil|\|\| *true\b|2> */dev/null)'
```

A hit is a line to read, not a verdict. `except Exception:` followed by a log line and a re-raise is fine. The question for each hit is whether the change hides the failure the check was built to catch, or is justified by something visible in the diff.

When the relaxation is your own edit, revert it, fix the code instead and rerun. Weakening a gate to get green is never the fix. When it came from someone else's work that you are verifying, report it and leave the decision to a person. In a headless run with nobody to ask, the check stays relaxed gate and the task ends as done with concerns at best. The full catalog of moves, the four decision choices and the report line are in [../code-review/test-gate-integrity.md](../code-review/test-gate-integrity.md). A tested guard script that a project can run on every diff is in [../write-plan/floor-guard.md](../write-plan/floor-guard.md).

## Trap four, the tree that moved

A result belongs to the exact files it ran on. If anything edits the tree during the run, such as a formatter, a code generator, another session or you, the pass may describe files that no longer exist. Take a fingerprint of the tree before and after each run. This one covers the commit, tracked edits, and the names and contents of untracked files. It ran here and changed after an edit to a tracked file, an edit to an untracked file and a new empty file, and stayed the same across two quiet reads.

```bash
fp() {
  { git rev-parse HEAD; git diff HEAD --binary
    git ls-files -o --exclude-standard
    git ls-files -o --exclude-standard -z | xargs -0 -r git hash-object --
  } | git hash-object --stdin
}
log=$(mktemp)
before=$(fp); npm test >"$log" 2>&1; code=$?; after=$(fp)
[ "$before" = "$after" ] || echo "incomplete: the tree changed during the run"
```

Write logs outside the tree, as `mktemp` does here, or the log file itself changes the fingerprint. Keep the after value with the verdict. If the fingerprint at report time differs from it, every verdict from that run is stale.

## Recording verdicts

Write one line per check, in the same shape every time, so a reader can scan for anything that is not pass.

```text
check            verdict          count            tree          note
unit tests       pass             214 executed     a1b2c3d4e5f6  3 skipped, each marked slow
api tests        zero run         0 executed       a1b2c3d4e5f6  filter matched no test name
build            pass             n/a              a1b2c3d4e5f6  dist/app.js written, 41 KB
format.mjs       unmapped change  n/a              a1b2c3d4e5f6  no test loads it
math.test.mjs    relaxed gate     n/a              a1b2c3d4e5f6  assertion loosened, decision open
```

Then roll up with the four rules above and carry the result into the report shape in [../verify-work.md](../verify-work.md).

## Common mistakes

- Reading exit 0 as pass without the executed count.
- Counting skipped tests as run.
- Citing a green check for a claim it does not test.
- Leaving a claim off the ledger, so nobody notices it was never checked.
- Treating a mapped file as covered when no test runs the changed lines.
- Trusting green from a diff that skipped a test or lowered a threshold.
- Reporting unknown as zero, or zero as unknown.
- Keeping a pass from a run during which a formatter rewrote files.
- Rounding a mix of pass and not run up to done.

## Related

- [verification-gate.md](verification-gate.md), exit code, the gate before any claim and the status words these verdicts roll up to.
- [evidence-by-claim.md](evidence-by-claim.md), claim types, what proof each kind of claim needs.
- [stop-conditions.md](stop-conditions.md), not green, the declared outputs that block done until they exist.
- [definition-of-done.md](definition-of-done.md), done criteria, the list every claim on the ledger comes from.
- [code-health-checks.md](code-health-checks.md), check result, running every checker with full logs and honest scores.
- [../code-review/test-gate-integrity.md](../code-review/test-gate-integrity.md), relaxed gate, the full catalog of gate moves and how to decide each.
- [../write-plan/floor-guard.md](../write-plan/floor-guard.md), lowered threshold, a tested diff guard for the moves that lower the bar.
- [../ship-it/ship-tests.md](../ship-it/ship-tests.md), zero tests ran, lane triage at ship time.
- [../test-first/finding-the-test-setup.md](../test-first/finding-the-test-setup.md), tests ran count, finding the right test command and folder.
- [../split-work/flaky-test-ledger.md](../split-work/flaky-test-ledger.md), timeout, telling a flaky or hanging test from a real failure.
