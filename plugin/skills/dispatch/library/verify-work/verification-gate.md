# The verification gate

The rule that no claim of done, fixed or passing goes out without fresh evidence, how to read a result so it does not lie, when to stop checking, and how to report exactly what is true.

Keywords: verification, verify before done, evidence before claims, fresh evidence, completion claim, done, fixed, passing, exit code, $lastexitcode, pipefail, zero tests collected, stale result, verify and stop, run until green, make it green, pre-commit check, status report, done with concerns, blocked, 검증, 완료 확인, 증거, 종료 코드, 테스트 통과 확인, 완료 보고, 작업 검증

## The rule

Evidence comes before any claim. If the check did not run in this session, on the code as it is now, you do not know the result. A claim without that run is a guess, however confident it feels.

The rule covers the meaning, not the exact words. Done, fixed, passing, works, ready, looks good, great, perfect, that should do it, and any sentence that implies the work is finished all count. So does moving on to the next task, committing, pushing, opening a pull request, handing off, or reporting to the owner.

## The six steps

Run all six before any statement about the state of the work.

1. Name the claim exactly. All 214 tests pass. The login bug no longer happens. The page works at 375 pixels wide.
2. Name the check that would prove it. A command, a request, a browser flow, a query.
3. Run it now, in full. Not one file of the suite, not the run from before your last edit, not a run someone else did.
4. Read the whole result. The exit code, the counts of passed, failed and skipped, the warnings, and stderr.
5. Compare it with the claim. If it does not prove the claim, the claim changes to what the output does show.
6. Make the claim with the evidence next to it. Command, revision, result in numbers.

Skipping a step is not a shortcut. It turns a report into a guess.

## Reading a result so it does not lie

Most false greens come from reading the result badly, not from running the wrong check.

- Read the exit code, not the tone of the output. A run can print a wall of green and still exit 1, or print errors and exit 0.
- Count what ran. Zero tests collected is not a pass. A filter that matched nothing, the wrong working directory, watch mode, or a runner that found no files can all look like success.
- Skipped is not passed. Read the skipped count and ask why each one was skipped.
- Warnings are part of the output. Read them; a deprecation today is a failure after the next upgrade.
- Separate stdout from stderr. A tool can write its real failure to stderr while stdout looks normal.
- Capture the full log, then parse it. Take counts from the complete output, not from the last screen of it.
- Record the checker's own exit code before any parser, `tail` or display command runs. Their status is not the checker's status.

### Exit code traps, checked when this was written

A pipe hides the exit code of the first command in Bash. Use `pipefail` or `PIPESTATUS`.

```bash
node -e 'process.exit(3)' | tee run.log; echo "exit=$?"          # exit=0, the failure is hidden
set -o pipefail
node -e 'process.exit(3)' | tee run.log; echo "exit=$?"          # exit=3
node -e 'process.exit(3)' | tee run.log; echo "${PIPESTATUS[0]}"  # 3, works without pipefail too
```

Keep the exit code, stdout and stderr apart.

```bash
mytool --flag >out.txt 2>err.txt; code=$?
echo "exit=$code"; cat out.txt; cat err.txt
```

Record the status first, then count from the full log. `awk` prints 0 and exits 0 when nothing matches, while `grep -c` exits 1 on no match, so a parser can fail a step that the checker passed.

```bash
if npx tsc --noEmit >tsc.log 2>&1; then status=0; else status=$?; fi
errors=$(awk '/error TS/ { n++ } END { print n+0 }' tsc.log)
echo "tsc exit=$status errors=$errors"
```

In PowerShell, read `$LASTEXITCODE` right after a native command. `$?` only says whether the last command reported success, and in Windows PowerShell 5.1 redirecting a native command's stderr with `2>&1` can set `$?` to false even when the exit code is 0.

```powershell
npm test; "exit=$LASTEXITCODE"
```

Codes worth knowing, all checked here with Bash 5 and the named tools.

| Code | Usual meaning | What to do |
| --- | --- | --- |
| 0 | Success | Still read the counts and warnings |
| 1 | General failure, or `grep` found nothing | Read the output |
| 2 | Misuse, such as a missing argument in Python `argparse` | The command was wrong, not the product |
| 5 | `pytest` collected no tests, including when every test was deselected by `-k` | Not a pass. Fix the selection |
| 22 | `curl --fail` got an `HTTP` status of 400 or more | Read the body with `--fail-with-body` |
| 124 | `timeout` killed the command | Not run. Report it as a timeout |
| 127 | Command not found | A failure of the setup, never a reason to skip the category |
| 130 | Interrupted by Ctrl+C (`SIGINT`) | Not run |
| 141 | Killed by a closed pipe (`SIGPIPE`), such as `seq 1 100000 \| head -1` | Usually harmless in a pipe; do not treat it as the product failing |

Runner quirks seen here. With Node 24, `node --test --test-name-pattern=nomatch` still printed `pass 1`, because the file itself counts as a test. Read which tests ran, not only the total. Jest and Vitest fail when they find no test files unless `--passWithNoTests` is set; if a project sets that flag, a broken glob reports green.

## Freshness

- Evidence belongs to one run of the work. A result from before any edit to the code, the tests, the fixtures, the config or the commands is superseded.
- After a fix, every earlier capture that your verdict leans on is superseded. Rerun each one, or list it as still open.
- Reuse an earlier result only when the repository state matches exactly. Record the revision with `git rev-parse --short HEAD` and the dirty files with `git status --porcelain`, and compare.
- A cached build, a dev server still serving old code, or a test runner in watch mode can all hand you an old answer. Restart what you must to be sure.
- A green that was red a minute ago is suspect. Run it again before trusting it, and see `../split-work/flaky-test-ledger.md` for telling a flake from a real failure.

## The smallest proof set, then stop

When the job is to verify, not to build, turn the acceptance conditions into the smallest set of checks that proves all of them.

1. List each acceptance condition and the one check that proves it. Checks a plan or the owner named stay on the list even if they seem redundant.
2. Reuse a still-current result when the repository state matches.
3. Run focused checks first, the tests for the changed area, then the wide gates, the full suite, the build, the type check and the linter.
4. Keep pass, fail, unavailable and blocked apart. Unavailable means the check cannot run here, such as no device. Blocked means something outside the work stops it, such as a service that is down or a missing secret.
5. Do not edit product code unless the request includes fixes.
6. Stop as soon as the proof is complete. No polish, no clean-up, no extra tests the conditions did not ask for.

Report the commands, the results and any risk left open, and nothing else.

## Run, fix, run

When the request is to make the checks green, loop.

1. Find what the project declares. Its test script, its `Makefile` targets, its `CI` workflow, its contributing guide. Never invent a check the project does not declare; if there is none, say so plainly and stop, rather than reporting green from a command you made up. Offer once to record a check command in the project's instructions.
2. When the commands come from a repository you have not run before, show the owner the list before running them in an interactive session. A headless run that was launched to run repo commands may go ahead and says so in the report.
3. Run all the checks. Read one verdict per check.
4. On a failure in the code under test, fix the code. A changed source file breaking an untouched test is your bug, not an old one. Call a failure possibly pre-existing only if it was already red on your first run in this session, before any edit.
5. On a missing tool, service, secret, network or a timeout, stop and report it with the log line. Do not stub it, skip it or work around it. A test whose own error says a secret or service is missing belongs here too.
6. When a touched file has no test that covers it, add a test or say so. When the selected tests ran nothing, fix the selection. When a change selects so many tests that only the full pipeline can run them, leave them to it and say so.
7. While fixing one check, rerun only that check. After your last edit, run everything once more before you stop.

Never weaken, skip, delete or edit a test, a checker config or a script to get green. That is not a fix; see `../write-plan/floor-guard.md` for catching it in a diff.

Stop after five full runs, when the same failure comes back twice after a fix, or on a missing environment piece. Report what is still red and why. Before one more attempt at a stubborn red in your own change, reproduce it in one focused test and trace its cause with `root-cause`.

Hand off with one line that says the result is green at this exact tree, with the revision, and names any lanes that did not run here, such as platform tests only the pipeline has.

### The quick pass before a commit

When asked for a fast check before committing, run one command, the project's fastest meaningful gate, with a time limit, and do nothing else. If it passes or reports that it skipped and why, go on and quote that line. If it fails, do not commit over it. Quote the line and the failing output, and ask whether to fix first or commit anyway. A headless run does not commit over a failure; it reports it.

## Special cases

- A regression test. Write it, run it and see it pass, revert the fix and see it fail, restore the fix and see it pass. Without the red step, you do not know the test can catch the bug. See `evidence-by-claim.md`.
- A subagent's report. It is a claim. Read its diff with `git diff`, run the checks yourself, then report the state you saw.
- Requirements. Reread the plan or the request, make a checklist, check each line, and report the gaps. Passing tests do not show that the requirements are met.
- A partial check. Name the part you checked. Check the rest or list it as not checked.

## Claims need evidence, in five habits

- Probe instead of assuming. Look it up in the code, the docs or the output.
- Quote the command and the revision it ran on, and include stderr when it matters.
- Name the gaps. What you did not run, and why.
- A clean empty result is a valid result. Nothing found, said plainly, beats an invented finding.
- One observation proves one occurrence. It does not prove that the problem repeats, and it does not prove a check you never ran.

## Excuses and what to do instead

| Thought | Reality |
| --- | --- |
| It should work now | Run it |
| I am confident | Confidence is not evidence |
| Just this once | The gate has no exceptions |
| The linter passed | A linter does not compile or test |
| The agent said it succeeded | Read its diff, run the checks |
| I ran it earlier | Earlier is stale once anything changed |
| The part I checked passed | Say which part, list the rest as not checked |
| I am tired, it is late | Tiredness is not a reason to report a guess |
| I said it differently, so the rule does not apply | The rule is about the meaning |

## Reporting exactly

Every item gets one of these words, never a softer or rounder one.

| Word | Meaning |
| --- | --- |
| Pass | Ran now, on the final code, and the output proves the claim |
| Fail | Ran and showed the claim is false. Quote the output |
| Blocked | Could not run because of something outside the work. Name it |
| Unavailable | The check does not exist or cannot exist here. Say why |
| Not run | Could have run and did not, such as a time limit. Say why |
| Inconclusive | Ran, but the output cannot decide the claim |
| Not applicable | The item does not apply. Give the reason |

A timeout, a refusal, a missing prerequisite and a missing expectation never count as a pass.

The whole task ends in one of four states.

- Done. Every item passed with evidence.
- Done with concerns. It works, and something the reader must know is listed, such as a flaky test or a check that could not run.
- Blocked. Something outside the work stops it. Name what, and what would unblock it.
- Needs context. A decision or a fact only the owner has is missing. In a headless run with nobody to ask, pick the safest reading, state it in the report, and treat a decision you could not make as blocked.

Use the report shape in `../verify-work.md`, one line per item, the claim, the command and the result in numbers.

```text
Good   Ran `npm test` at a1b2c3d. 214 passed, 0 failed, 3 skipped (all marked slow). Exit 0.
Bad    Tests should pass now.
Good   Build `npm run build` exit 0 at a1b2c3d. Type check `npx tsc --noEmit` exit 0.
Bad    Lint is clean, so the build is fine.
```

## Related

- [evidence-by-claim.md](evidence-by-claim.md), evidence, what counts as proof for each kind of claim.
- [definition-of-done.md](definition-of-done.md), done, checking the work against the standing done list.
- [code-health-checks.md](code-health-checks.md), exit code, running every checker with full logs and honest scores.
- [qa-fix-loop.md](qa-fix-loop.md), make it green, the test, fix, retest loop after `QA` finds bugs.
- [../write-plan/floor-guard.md](../write-plan/floor-guard.md), weakened tests, catching a diff that lowers the bar to get green.
- [../write-plan/executing-a-plan.md](../write-plan/executing-a-plan.md), completion contract, the evidence a plan step needs before it is ticked.
- [../split-work/flaky-test-ledger.md](../split-work/flaky-test-ledger.md), rerun, telling a flaky pass from a real one.
- [../root-cause.md](../root-cause.md), failure, finding the cause of a red check instead of guessing.
- [../test-first.md](../test-first.md), regression test, writing the test that proves the fix.
- [../root-cause/ci-failures.md](../root-cause/ci-failures.md), make it green, reading and fixing a red pipeline.
