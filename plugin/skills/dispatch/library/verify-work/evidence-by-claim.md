# Evidence by claim

What counts as proof for each kind of claim, what looks like proof and is not, and how to keep an observation, an expectation and a guess apart in a report.

Keywords: evidence, proof, what counts as proof, claim types, tests pass, build passes, bug fixed, regression test red green, requirements met, subagent report, api works, cli works, migration safe, performance claim, ui works, observed vs expected, hypothesis, evidence tiers, 증거, 검증 기준, 입증, 버그 수정 확인, 회귀 테스트, 요구사항 충족, 근거

## The table

| Claim | Proof that counts | Looks like proof, is not |
| --- | --- | --- |
| Tests pass | The full suite run now, exit 0, with the counts read, and the number that ran is what you expect | An earlier run, one file, should pass, a green summary with 0 collected |
| Lint is clean | The linter run now, 0 errors, warnings read | A partial run on some files, the editor showing no squiggles |
| The build works | The build command exits 0 now, and the output it was meant to make exists | The linter passing, logs that look fine, a dev server that starts |
| Types are sound | The type checker exits 0 on the whole project | The editor, a build tool that strips types without checking them |
| A bug is fixed | The original symptom gone in the original reproduction, and a regression test that fails with the fix reverted | The code changed, the test passes once, a different input works |
| A regression test works | Seen red without the fix and green with it | Written and passing |
| Requirements are met | Each line of the request or spec checked one by one, with its own proof | The tests pass |
| A subagent finished | Its diff read by you and the checks run by you | Its success report |
| An `API` works | The request sent, the status and the body checked, and the lasting effect checked, such as the row written or the message queued | A 2xx status, which only means accepted |
| A `CLI` works | Exit code, stdout and stderr checked separately, and the files or state it was meant to change | It printed something reasonable |
| A job works | Enqueued, processed, the final effect present, and the retry and failure paths checked | The enqueue call returned |
| A file was produced | The file read back from disk and parsed by the program that will consume it | The write call returned, the file exists |
| It is faster | Measured before and after, the same machine, the same data, several runs, with the spread | One run, a feeling, a smaller bundle |
| A migration is safe | Applied and rolled back on a copy of realistic data, with row counts and a sample compared | It ran on an empty database |
| The docs are right | Their commands run as written and their links resolve | They read well |
| The `UI` works | Opened in a real browser, used through the flow, end state right, console and network clean | It compiles, a unit test of the component |
| It is accessible | Keyboard pass, a screen reader pass on the key flow, and an automated scan with its limits named | An automated scan alone |
| A config or flag change works | The running process shown to read the new value, and the behavior under both values | The file was edited |
| A dependency upgrade is safe | Lockfile diff read, full suite and build pass, the changelog's breaking changes checked against your usage | The install succeeded |
| A refactor changed no behavior | The same tests pass before and after without being edited, plus a characterization check where tests are thin | It looks the same |
| A flaky test is fixed | Many repeated runs green, and the cause named and removed | One green run |
| A security fix holds | The exploit input from the report now rejected, and the same input through every other entry point | The one path you patched |
| A deploy worked | The new version answering in the target, shown by a version endpoint or build id, and a smoke flow passing | The pipeline went green |
| An analysis is right | Recomputed from raw data by a second route, totals reconcile | The chart looks plausible |
| A mobile screen works | Run on a simulator or device at small and large sizes, with the platform's accessibility text size raised | It works in a desktop browser |

## How to prove each claim

### Tests pass

Run the project's own test command in full. Read the count of tests that ran and compare it with what you expect; a sudden drop means files are no longer found. Read skipped tests and why. Report the command, the revision and the numbers, such as 214 passed, 0 failed, 3 skipped.

### A bug is fixed

1. Rerun the original reproduction, the same input, the same steps, the same environment. The symptom is gone.
2. Run the regression test and see it pass.
3. Revert only the fix and run the test again. It must fail, and fail for the reason of the bug, not for an import error or a broken fixture.
4. Restore the fix and run it once more. Green.
5. Run the tests around the change and the full suite, since a fix can move the bug.

Checked when this was written with a small Git repository.

```bash
git stash push -- src/math.mjs   # set aside only the fix
npm test; echo "exit=$?"          # expect a failure here
git stash pop                     # bring the fix back
npm test; echo "exit=$?"          # expect 0
```

`git stash push -- <path>` stashes only that path, so the new test stays in place. If the fix is already committed, use `git revert --no-commit <sha>` on a scratch branch instead, then reset it.

### Requirements are met

Reread the request, the spec or the plan, not your memory of it. Write one line per requirement and per listed case, then mark each one.

- Proven, by which check.
- Handled by reasoning, with the reasoning stated, when no check is possible.
- Failed, with the output.
- Not checked, with the reason.

A requirement with no line is a requirement nobody checked.

### A subagent or another person finished

Treat the report as a claim. Look at the diff with `git diff` or `git log -p`, run the checks yourself, and report the state you saw. A success report with no diff behind it is a failure to explain, not a success. See `../split-work.md` for how delegated work is reviewed.

### It is faster

Measure the same thing before and after, on the same machine, with the same data, warmed up, several times. Report the median and the spread, not the best run. A difference smaller than the run to run noise is no difference. See `../experiment-loop/web-page-benchmark.md` for page loads and `../experiment-loop.md` for the measuring loop.

### A migration is safe

Run it forward on a copy with realistic data, check row counts and a sample of rows, run the app against it, roll it back, check again, and time it on the realistic size. Look for locks on big tables. An empty database proves only that the syntax parses.

## Evidence tiers

Some claims can only be proven part of the way in the place you are working. Name the tier you reached.

| Tier | Example | What it proves |
| --- | --- | --- |
| Fixture-driven state | A fake payment provider returns success | Your code handles that answer |
| Provider screen reached | The real sign-in or payment screen opened | The hand-off to the provider works |
| Real external success | A real payment went through in a test account | The whole path works |

Report the tier. Never let a lower tier stand in for a higher one in the summary.

## Observed, expected and hypothesis

Every finding and every proof has three parts, and they stay apart.

- Observed. What the command or the screen actually showed. Quote it.
- Expected. The intended behavior, from the spec, the docs, a test or the owner, not just what the code happens to do.
- Hypothesis. A possible cause, kept in its own field and marked untested. Leave it out if it does not help the next step.

Rules that keep claims honest.

- A console error message proves that a message was logged, not that an exception stopped anything, that a request failed, or that a part of the page is missing.
- Text missing from a page text extract does not prove that an element or attribute is absent or unreachable. Check it with a probe meant for that, such as the accessibility tree.
- A string that looks like an exception in a log proves the string, not that the named operation ran.
- Seen once is not confirmed. Replay the exact same steps from the same starting state before calling a defect confirmed.
- One observation proves neither that it happens often nor that a check you did not run would pass.
- A test proposed to guard a defect must detect it on the channel where it was seen. A console-only error needs a test that captures console errors; a hook that catches only thrown exceptions would miss it.
- When the same finding is mentioned in several places, such as a summary, a top three list and the detail, use one careful sentence and reuse it. A stronger claim in the summary is not fixed by a caveat in the detail.

## When proof is impossible here

- The check needs something you do not have, a device, a paid account, production data. Mark it unavailable or blocked, say exactly what would be needed, and give the owner the exact command or steps to run it.
- The behavior can only be reasoned about, such as a race that needs exact timing. State the reasoning and mark it reasoned, not proven.
- Never fill a gap with an invented fact. An honest not checked beats a confident wrong pass.

## Related

- [verification-gate.md](verification-gate.md), fresh evidence, the gate every claim passes through.
- [verification-verdicts.md](verification-verdicts.md), claim types, tying each check to a claim and catching unmapped checks and unproven claims.
- [api-cli-and-job-checks.md](api-cli-and-job-checks.md), api works, the full checks for `APIs`, `CLIs`, jobs and data effects.
- [browser-checks.md](browser-checks.md), ui works, proving a screen in a real browser.
- [screenshots-and-visual-evidence.md](screenshots-and-visual-evidence.md), evidence, screenshots as proof of what a screen showed.
- [issue-taxonomy-and-reports.md](issue-taxonomy-and-reports.md), observed vs expected, the finding fields in a `QA` report.
- [mobile-qa.md](mobile-qa.md), evidence tiers, proving a mobile screen on a simulator or device.
- [../experiment-loop/web-page-benchmark.md](../experiment-loop/web-page-benchmark.md), performance claim, measuring page speed before and after.
- [../ui-quality/accessibility-testing-and-audit.md](../ui-quality/accessibility-testing-and-audit.md), accessibility, what scans catch and what needs a person.
- [../data-analysis/validating-an-analysis.md](../data-analysis/validating-an-analysis.md), analysis, checking numbers by a second route.
- [../code-review/correctness-and-edge-cases.md](../code-review/correctness-and-edge-cases.md), bug fixed, the inputs that show whether a fix holds.
- [../test-first/bug-regression-tests.md](../test-first/bug-regression-tests.md), regression test red green, proving a regression test can fail.
