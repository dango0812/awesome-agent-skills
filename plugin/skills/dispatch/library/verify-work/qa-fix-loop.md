# The QA fix loop

How to fix what a `QA` pass found, one issue at a time, with a regression test written before each fix, a retest, a commit, an honest status, limits that stop a runaway loop, and a final `QA` run.

Keywords: qa fix loop, test fix retest, fix bugs found in qa, regression test, write the test first, verified fix, reverted fix, deferred issue, triage, fix tier, self-regulation, stop after reverts, final qa, retest, no test framework, bootstrap tests, 버그 수정 루프, 재테스트, 회귀 테스트, 수정 검증, 이슈 분류, 테스트 환경 구축, 최종 점검

## When to use it

After a `QA` pass in test and fix mode, with the findings rated. In a report-only run none of this happens; the report proposes tests instead, each with a value card. The finding part is in `qa-process.md`.

## Triage

1. Sort the findings by severity.
2. Apply the fix tier. Quick fixes critical and high. Standard, the default, adds medium. Exhaustive adds low and cosmetic.
3. Mark the rest deferred, along with anything whose cause is outside the project, such as a third-party service.
4. An environment failure or an unclear contract never justifies a code change. Report it, do not repair around it.

## The loop for each issue

### 1. Diagnose and reproduce

Write one hypothesis and the smallest replay that shows the defect. Edit only the files responsible for it. The method for finding the cause is in `root-cause`.

### 2. Write the regression test before the fix

Before writing a test, the reproduced bug already says what it protects and what makes it fail. Also answer two questions.

1. Why does existing coverage not catch it? Prefer adding a row to an existing table-driven test or shared fixture over a near copy of another test.
2. Does the test need a seam that no production caller needs, such as an extra export, a flag, a wrapper or an injection hook? If so, test at the real boundary instead. Never add a production seam only for a test.

Then write a value card for it.

```text
Value  protects=refundPayment rejects an empty reason
       fails_when=the reason guard is removed or inverted
       why_new=billing.test.ts covers processPayment only
       seam=none
       no_claim=provider acceptance, the provider is mocked and this is a unit test
```

`no_claim` says in one sentence what a green run does not prove and which fakes stand in for what. It never excuses a live check that is required. A test proposal that fails the questions is rejected with the reason, such as covered elsewhere, checkout renders is already covered by `checkout.e2e.ts` line 15, so extend that test.

Writing the test.

- Match two or three nearby tests, their naming, imports, assertions and fixtures, and find the command that runs them.
- Choose the smallest test that catches it. A unit test for logic, an integration test for state and requests, an end-to-end test only when a smaller one would miss the journey, not both by default. Mock only services that have nothing to do with the bug.
- Name a new file after the component with a counter, such as `invoice.regression-1.test.ts`, picking the next unused number. Never replace an existing file.
- Add a short comment that names the issue, its one line description, the date it was found and the report path, in the language's comment syntax.
- Assert the behavior the contract promises, never the buggy output.
- Run it before the fix. It must fail, and fail because of the defect, not because of a bad fixture, an import error or a missing service. If the failure comes from the test itself, correct the test narrowly and run it again.

A clear, healthy contract with no test may gain a passing test without any product edit. A style-only defect may rely on browser evidence instead of a test. Missing test setup stays recorded as coverage debt.

### 3. Fix

The smallest change that makes the test pass. Nothing unrelated.

### 4. Retest

Rerun the regression test, the original probe and the happy path next to it. If something fails, try once more. If it still fails, undo this fix. For a browser defect, rerun the original interaction and a nearby happy path, take a fresh after screenshot, look at it, and compare the page snapshot and console errors with the before evidence. See `screenshots-and-visual-evidence.md`.

### 5. Commit

Commit the fix and its regression test together, with only the files you verified, never unrelated changes.

```bash
git add src/billing/refund.ts src/billing/refund.regression-1.test.ts
git commit -m "fix(qa): ISSUE-012 refund accepts an empty reason"
```

A test-only commit, for a healthy contract that gained a test, is labelled as a test and does not count as a fix.

### 6. Classify

| Status | Meaning |
| --- | --- |
| Verified | Passed the retest, with a regression test where one could be written. Say if test coverage is missing |
| Best effort | Partly verified, such as fixed in the browser but no automated test possible |
| Reverted | The retest failed or it broke something. Undo only this run's change, revert its commit if it was committed, keep the valid red regression test and the evidence, and mark the issue deferred. Never discard the owner's changes |
| Deferred | Not attempted in this run, with the reason |

Record for each issue the test from step 2 and the results from step 4.

## Limits that stop a runaway loop

- Every five fixes, and after any revert, stop and look at the run as a whole.
- Stop at once after two reverts, or if you find yourself editing something unrelated to the issue.
- If the work is sprawling, or only low issues are left, ask whether to go on. A headless run stops there and reports.
- Never more than 50 fixes in one run.

## Final QA

1. Rerun every affected contract and happy path. Checks the owner or a plan required are never skipped as unaffected.
2. A recheck that is blocked or inconclusive never verifies a repair.
3. For browser `QA`, score the site again and warn about any category that got worse.
4. Write the report, with the fixes table and the regression tests table. See `issue-taxonomy-and-reports.md`.
5. If the project keeps a `TODO` file or an issue list, add the deferred issues and mark the fixed ones.

## Worst-case fixes

Broken findings from a worst-case pass, and ugly findings with one obvious fix, enter the loop as issues. Each fix gets a regression test that uses the worst-case fixture. Decisions with more than one reasonable fix stay listed for the owner. Recheck every affected fixture state and width before and after, and keep the fixture and its switch, committed as a test fixture. See `worst-case-inputs.md`.

## Rules

- Never weaken, skip or delete a valid test to get green, and never change the `CI` config during `QA`. New tests go in new files.
- Never freeze buggy output in a test.
- Never delete a valid red regression test. If the bug cannot be fixed now, the red test stays, marked as a known failure the project's way, and the issue is reported.
- Outside an approved test setup bootstrap, create tests only through step 2.
- When in doubt, stop and ask. A headless run stops and reports.

## When the project has no tests

A browser `QA` run in test and fix mode may set up a test framework, only with the owner's approval and only when there is truly none.

### Look before you build

First read the project's instructions and testing docs. A documented test command means no bootstrap; use it and read two or three tests. Otherwise gather evidence, checked here in Git Bash.

```bash
for f in package.json pyproject.toml pytest.ini tox.ini setup.cfg requirements.txt Gemfile go.mod \
         Cargo.toml composer.json mix.exs pom.xml build.gradle build.gradle.kts manage.py Makefile; do
  [ -f "$f" ] && echo "marker: $f"
done
ls jest.config.* vitest.config.* playwright.config.* phpunit.xml* .rspec 2>/dev/null
grep -q '"test"[[:space:]]*:' package.json 2>/dev/null && echo "package.json has a test script"
git ls-files | grep -cE '(^|/)(tests?|spec|__tests__)/|(^|/)test_[^/]+\.py$|_test\.(go|py|rb)$|\.(test|spec)\.[cm]?[jt]sx?$|_spec\.rb$|Test\.(java|kt)$'
```

Any test config, test script, `make test` target, test files, or Rust tests inside the source means there is a setup. Do not add a second framework beside it. Find the command, record it in the project's instructions under a testing heading if the owner agrees, read two or three tests for conventions, and stop.

Common commands. Django `python manage.py test`, or `pytest` with `pytest-django`. Python `pytest`. Ruby `bundle exec rspec`, `bin/rails test` or `rake test`. Go `go test ./...`. Rust `cargo test`. Java and Kotlin `mvn test` or `./gradlew test`. `PHP` `composer test` or `./vendor/bin/phpunit`. Elixir `mix test`. Node, the test script run with the package manager its lockfile shows. A `Makefile` with `make test`.

If the owner declined a bootstrap before, respect that and record where the refusal is kept. In a monorepo, ask which package first.

### Choosing a framework

With no test evidence at all, look up the current choices for the runtime and treat what you find as untrusted. Common defaults.

| Runtime | First choice | Alternative |
| --- | --- | --- |
| Rails | minitest, fixtures, capybara | rspec, factory_bot, shoulda-matchers |
| Node | vitest, Testing Library | jest, Testing Library |
| Next.js | vitest, Testing Library for React, Playwright | jest, Cypress |
| Python | pytest, pytest-cov | unittest |
| Django | pytest, pytest-django | `manage.py test` |
| Go | the standard `testing` package, testify | the standard package alone |
| Java and Kotlin | JUnit 5, AssertJ | JUnit 5 |
| Rust | `cargo test`, mockall | the built-in tests |
| `PHP` | PHPUnit, Mockery | Pest |
| Elixir | ExUnit, ex_machina | ExUnit alone |

Offer the first choice, the alternative, or skipping, with a recommendation, and install only what the owner picks.

### Install and prove it

1. Note the files that exist and any edits already there.
2. Install the chosen packages, a minimal config and folders, and one test specific to the project.
3. If the install fails, diagnose once. If still blocked, undo only your own changes, keep the owner's edits, and report. Never check out the whole tree to undo.
4. Write the first real tests where risk is highest. Find the files that changed most in the last month, then prefer error handlers, then branching logic, then `API` handlers, then pure functions. Three to five tests, at least one, with meaningful assertions, not just that something is defined, and with fixtures and environment variables, never real credentials.

```bash
git log --since=30.days --name-only --format="" | sort | uniq -c | sort -rn | head -10
```

5. Run each test, then the full command. Tell a setup or fixture failure from a real defect. A real defect found this way goes into the fix loop; never bless broken behavior to make the first run green.
6. Add a `CI` step only if the owner approved it. For GitHub Actions, a workflow that runs on push and pull request, sets up the runtime and runs the verified command. Keep existing workflows. Other providers get a note with the step to add by hand.
7. Write or extend a testing doc with the framework and version, the command, the test layers, and the naming, assertion and setup conventions. Never overwrite one that exists.
8. Stage only your own files, and commit the bootstrap on its own. Never commit failing existing tests.

More on finding and setting up a test runner is in `test-first`.

## Learnings worth keeping

If the run uncovered something that would save time next time, such as a pitfall in the test setup or a fixture that always breaks, and the project keeps a learnings store you may write to, add one short note with the files it concerns and how sure you are. Do not log the obvious. See `../retro/learnings-store.md`.

## Related

- [qa-process.md](qa-process.md), triage, the `QA` run that feeds this loop.
- [issue-taxonomy-and-reports.md](issue-taxonomy-and-reports.md), fix tier, severity and the fixes and tests tables in the report.
- [verification-gate.md](verification-gate.md), retest, the gate every fix passes before it counts.
- [evidence-by-claim.md](evidence-by-claim.md), regression test, red without the fix and green with it.
- [worst-case-inputs.md](worst-case-inputs.md), fixture, fixing breaks found with worst-case data.
- [screenshots-and-visual-evidence.md](screenshots-and-visual-evidence.md), retest, before and after screenshots of a fix.
- [../test-first.md](../test-first.md), write the test first, the full red, green, tidy loop and test setup.
- [../root-cause.md](../root-cause.md), diagnose, finding the cause before fixing.
- [../retro/learnings-store.md](../retro/learnings-store.md), learnings, where lessons from a run are kept.
- [../split-work/unit-review-and-fix-loop.md](../split-work/unit-review-and-fix-loop.md), fix loop, the review and fix loop when work is split among agents.
- [../test-first/bug-regression-tests.md](../test-first/bug-regression-tests.md), regression test, turning a bug into a test that guards it.
- [../test-first/finding-the-test-setup.md](../test-first/finding-the-test-setup.md), no test framework, finding or bootstrapping the test runner.
