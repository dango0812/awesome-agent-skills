# Issue taxonomy and QA reports

How to rate and file what `QA` finds, the checklist for each page, the health score for a site, and the report templates for browser and functional `QA`, with the checks to run before the report is written.

Keywords: bug report, issue report, qa report, severity, priority, critical, high, medium, low, bug category, health score, repro steps, steps to reproduce, expected vs actual, baseline, regression report, test report template, findings, top issues, 버그 리포트, 이슈 보고, 심각도, 우선순위, 재현 절차, 품질 보고서, 테스트 결과 보고서, 결함 분류

## Severity

Use the highest level that applies and record the impact and any workaround.

| Severity | Meaning | Examples |
| --- | --- | --- |
| Critical | Blocks a core flow, loses data, crashes, exposes private data or a security hole, or the app is unusable for everyone | Submitting a form shows an error page, checkout is broken, data deleted without a confirmation, another user's records visible |
| High | A major feature is broken or unusable and there is no workaround | Search returns wrong results, an upload fails silently, a sign-in redirect loop |
| Medium | It works with a noticeable problem, and a workaround exists | A page takes over 5 seconds, validation is missing but submit still works, layout broken on phones only |
| Low | Cosmetic, copy or small friction, and no task is lost | A typo in the footer, a 1 pixel misalignment, an inconsistent hover state |

Deduplicate. The same root cause on five pages is one issue, listed with the five places.

## Categories

Give each issue one primary category, the first that applies in this order, so nothing is counted twice.

1. Links. Broken links, 404s, wrong destinations, missing routes or anchors.
2. Accessibility. Missing alt text, unlabeled inputs, broken keyboard navigation, focus traps, wrong `ARIA`, low contrast, content a screen reader cannot reach. See `../ui-quality/accessibility-testing-and-audit.md`.
3. Functional. Dead buttons, wrong or missing validation, wrong redirects, state lost on refresh or back, double submit, stale data, wrong search results.
4. Performance. Pages slower than about 3 seconds, janky scrolling, layout shift after load, more than about 50 requests on one page, large unoptimized images, scripts that block the page. See `../experiment-loop/web-vitals-and-budgets.md`.
5. Visual. Overlap, clipped text, horizontal scroll, broken images, wrong stacking order, font and color mismatches, animation glitches, uneven spacing, dark mode problems.
6. Content. Typos, outdated or wrong text, placeholder text left in, text cut off with no ellipsis or more link, wrong labels, missing or unhelpful empty states.
7. User experience. No breadcrumbs or dead ends, no loading indicator, actions slower than about half a second with no feedback, vague errors such as something went wrong, no confirmation before destructive actions, patterns that differ between pages.
8. Console. Errors that remain after the above, uncaught exceptions, failed requests, deprecation warnings, `CORS` errors, mixed content, `CSP` violations.

## The checklist for each page

1. Look. Take a screenshot and scan for layout problems, broken images and misalignment.
2. Use every control. Each button, link and control does what its label says.
3. Forms. Fill and submit, empty, with invalid data, with long text and special characters. On a non-local target, get consent first; see `browser-safety.md`.
4. Navigation. Every way in and out, breadcrumbs, the back button, deep links, the mobile menu.
5. States. Empty, loading, error, full and overflowing.
6. Console. Read errors and failed requests after each interaction.
7. Widths. Phone and tablet widths where relevant.
8. Auth boundaries. Never sign out or switch accounts yourself. Ask the owner to switch if another role's view matters.

## The health score

A number from 0 to 100 that lets two `QA` runs of the same site be compared. It is for browser `QA` only; functional `QA` reports contract outcomes, never a score.

Score each category from 0 to 100.

- Console. Count unique reproducible errors and exceptions by message and source across pages, leaving out warnings, info and defects scored in another category. 0 errors gives 100, 1 to 3 gives 70, 4 to 10 gives 40, 11 or more gives 10.
- Links. Count unique broken destinations, including client-side routes, that repeat a 4xx or 5xx, are missing, or time out. Leave out expected sign-in redirects and requests for resources or `API` calls. Start at 100 and take 15 per broken link, down to 0.
- Every other category. Start at 100 and take 25 per critical issue, 15 per high, 8 per medium and 3 per low, down to 0.

Weights.

| Category | Weight |
| --- | --- |
| Console | 15% |
| Links | 10% |
| Visual | 10% |
| Functional | 20% |
| User experience | 15% |
| Performance | 10% |
| Content | 5% |
| Accessibility | 15% |

The score is the sum of each tested category's score times its weight, divided by the sum of the tested weights. Round only the final number, with .5 rounding up. Leave untested categories out, and label a score with untested categories as provisional, naming what was covered. With nothing tested, write not scored. Compare two scores only when the same categories were tested.

Compute it in code, not by hand. Checked here with Node 24.

```js
const weights = { console: 0.15, links: 0.10, visual: 0.10, functional: 0.20, ux: 0.15, performance: 0.10, content: 0.05, accessibility: 0.15 };
const scores  = { console: 70, links: 85, visual: 92, functional: 77, ux: 100, performance: null, content: 97, accessibility: 85 };
const tested = Object.keys(weights).filter((k) => scores[k] !== null);
const sum = tested.reduce((t, k) => t + weights[k], 0);
console.log(Math.round(tested.reduce((t, k) => t + scores[k] * weights[k], 0) / sum)); // 85, provisional, performance not tested
```

## Writing a finding

Give each finding one id, such as `ISSUE-007`, and fill the facts first.

```text
ISSUE-007  Saving a profile with a 60 character name shows a blank page
Severity    High, the profile cannot be saved and there is no workaround
Category    Functional
Where       http://localhost:3000/settings/profile
Observed    After Save, the page goes blank. Console shows "TypeError: cannot read properties of undefined (reading 'slice')"
Expected    The name is saved, or a message says the limit is 50 characters (docs/profile.md)
Steps       1. Open /settings/profile  2. Enter a 60 character name  3. Click Save
Evidence    screenshots/issue-007-step-1.png, screenshots/issue-007-result.png, console log above
Confirmed   Replayed once from a fresh page with the same input, same result
Hypothesis  Untested. The name is truncated on the client before the length check
```

- Observed, expected, evidence and confirmation come first. A possible cause goes in its own hypothesis line, marked untested, or is left out.
- Expected comes from the intended behavior, a spec, docs, a test or the owner, not from what the code does today.
- Interactive bugs get a screenshot before and after the action, linked in the steps. Static bugs, such as copy or layout, get one annotated screenshot.
- Functional findings record the working directory, the setup and reset, environment variable names only, the exact command or method, path, headers and body with synthetic values, the exit code or status, stdout, stderr, and the stored state before and after.
- Classify functional findings as a product defect, a setup problem or inconclusive.
- Credentials appear as `[REDACTED]`.

## Before you write the report

Write it from the evidence you kept, without running new probes. Missing evidence stays unknown, and an expired time limit stays expired.

1. Each finding is stated once. Build the headline, the top three, the summary and the closing line from its observed and confirmation fields, never from its hypothesis. Pick one careful sentence per finding and reuse it word for word.
2. Every mention of every finding matches its evidence. Remove claims that the evidence does not support from every section, not only the detail.
3. Every proposed regression test detects the defect on the channel where it was seen.
4. Claims of frequency and of checks run match the actual commands. One observation proves neither that it recurs nor that an unrun check passes.
5. Refused, unstarted and blocked probes and untested categories are listed by name.
6. Timing is honest. Give the time budget you set and the measured time of the commands you ran. A deadline window is not the total run time. Leave total session time as unmeasured rather than guessing it.
7. After writing, answer briefly with the report path and the verified coverage and limits. Do not add new findings in the answer.

## Browser QA report template

```markdown
# QA report, {app name}

| Field | Value |
| --- | --- |
| Date | {YYYY-MM-DD} |
| Target | {URL} |
| Branch and commit | {branch}, {short sha} ({commit date}) |
| Pull request | {number and link, or none} |
| Mode and fix tier | {quick, full or regression}, {quick, standard or exhaustive} |
| Scope | {pages and flows, or full app} |
| Time budget and measured command time | {limit} / {sum of measured spans} |
| Pages visited, screenshots | {n}, {n} |
| Framework | {detected, or unknown} |
| Phone widths | {emulated profiles, or none}; real device still needed for {what, or nothing} |

## Charters
{The charters written before the first probe, unchanged}

## Health score, {score}/100 {provisional, if not all categories tested}

| Category | Score |
| --- | --- |
| Console | {0 to 100} |
| Links | |
| Visual | |
| Functional | |
| User experience | |
| Performance | |
| Content | |
| Accessibility | |

## Top three to fix
1. ISSUE-{n}, {title}, {one line}
2.
3.

## Console health
| Error | Count | First seen |
| --- | --- | --- |

## Summary
| Severity | Count |
| --- | --- |
| Critical | |
| High | |
| Medium | |
| Low | |
| Total | |

## Issues
{One block per finding, as above, with screenshots inline}

## Fixes applied
| Issue | Status | Commit | Files |
| --- | --- | --- | --- |
{Status is verified, best effort, reverted or deferred. Before and after screenshots for each}

## Regression tests
| Issue | Test file | Status | What it guards |
| --- | --- | --- | --- |
{For each deferred test, the precondition, the action, the expected result and why it was deferred}

## Ready to ship
| Measure | Value |
| --- | --- |
| Health score | {before} to {after} ({change}) |
| Issues found | |
| Fixes | {n} (verified {x}, best effort {y}, reverted {z}) |
| Deferred | |

Pull request line. QA found {n} issues, fixed {m}, health score {x} to {y}.

## Regression, if a baseline was given
| Measure | Baseline | Now | Change |
| --- | --- | --- | --- |
Fixed since the baseline. {list}
New since the baseline. {list}

## Limits
{Pages and flows not reached, blocked probes, untested categories}
```

Save a baseline next to the report for the next regression run, as `baseline.json`, with the date, the target, the score, the category scores, and each issue's id, title, severity and category. In regression mode, fixed means in the baseline only and new means in this run only.

## Functional QA report template

```markdown
# Functional QA report, {target}

| Field | Value |
| --- | --- |
| Date, branch, revision | {date}, {branch}, {sha} and uncommitted inputs |
| Mode and allowed writes | {report only or test and fix}, {what may be written}, {bound} |
| Surfaces and scope | {API, CLI, job, worker, webhook}, {changed and neighboring contracts} |
| Runtime and tools | {versions, project commands used} |
| Fixtures and destinations | {isolated root, stores, downstream targets} |
| Budget, measured command time, stop reason | {limit} / {sum} / {complete, limit reached or blocker} |

## Contract outcomes
| Contract and its source | Probe and evidence | Expected, then observed | Outcome |
| --- | --- | --- | --- |
{Outcome is pass, fail, blocked, not run, inconclusive, or not applicable with a reason}

## Findings
{One block per finding with classification, intended contract and source, reproduction, observed, evidence, and diagnosis or next step, with no speculative fix}

## Discoveries and tests
{Each note written during the probe loop, linked in order. Superseded notes stay as history, not as passing evidence}

| Discovery | Test, kind and path, or proposal | Red before the fix | Green after, plus original and neighbors | Decision |
| --- | --- | --- | --- | --- |

## Coverage limits and clean-up
{Charters not run, missing prerequisites, refused effects, unclear contracts, incomplete observations, remaining risk. Processes and state cleaned, anything left behind, and whether later changes made any evidence stale. In a report-only run, proposals are listed apart from tests actually created}
```

No score appears in a functional report. In a mixed report, keep a browser section and a functional section under one shared header, and never combine their scores or outcomes.

## A short outcome note

When the project keeps a history of `QA` runs, also write a short outcome note named by user, branch and time in `UTC`, never overwriting an earlier one. It holds the totals, verified, best effort and reverted fixes, deferred issues, the score change for browser `QA`, and for functional `QA` the passing, failing, blocked and not run contracts, the permanent regression tests added and the risks left.

## Related

- [qa-process.md](qa-process.md), qa report, the run that produces these findings.
- [qa-fix-loop.md](qa-fix-loop.md), fixes applied, the fix statuses and the regression test record.
- [evidence-by-claim.md](evidence-by-claim.md), expected vs actual, keeping observation, expectation and hypothesis apart.
- [screenshots-and-visual-evidence.md](screenshots-and-visual-evidence.md), repro steps, the screenshots that go into a finding.
- [api-cli-and-job-checks.md](api-cli-and-job-checks.md), findings, what a functional finding records.
- [../ui-quality/accessibility-testing-and-audit.md](../ui-quality/accessibility-testing-and-audit.md), severity, rating accessibility findings.
- [../experiment-loop/web-vitals-and-budgets.md](../experiment-loop/web-vitals-and-budgets.md), performance, the thresholds behind a slow page finding.
- [../code-review.md](../code-review.md), severity, how review findings are rated and said once.
