# Constraint-driven development

How to write the project's quality bar down as a contract with numbers and commands, place each check where it is cheap enough to run, and stop agents from quietly lowering the bar.

Keywords: constraint-driven development, quality bar, quality gates, constraints.md, thresholds, coverage threshold, performance budget, accessibility gate, ratchet, sane defaults, exceptions, suppression comments, ts-ignore, eslint-disable, skipped tests, 품질 기준, 품질 게이트, 임계값, 커버리지 기준, 성능 예산, 래칫, 예외 관리, 테스트 건너뛰기

## Why write the bar down

Prose rules that say what good looks like are read, sometimes followed, and gone at the end of the session. An agent writes more in an afternoon than anyone will read that week, so judgment has to move out of a reader's head into checks that run near the work. Those checks need to exist, need numbers someone chose on purpose, and need to fire close enough to the edit that the agent fixes its own output.

A spec says what to build. Tests prove it works. Constraints say what good enough to ship means, decided once, before anyone argues about it in a pull request.

## When to use it

- A project or a significant feature starts and no quality bar is written down.
- Someone asks to set up constraints, add quality gates or define the standards.
- An agent produces more code than anyone reads line by line.
- CI has checks, but nobody can say which ones block a merge.
- Coverage, performance or accessibility numbers get argued per pull request.
- An autonomous loop is about to run and the only thing between it and the main branch is a test suite the agent also wrote.
- An agent keeps silencing checks or skipping tests to get to green.

Skip it when the project already has the file and nobody is changing it. Read it and follow it. Skip it for one-off scripts, spikes and throwaway prototypes. For very short-lived code, the floor below is still worth it and the rest is not.

## Headless runs

The intake needs a live person. In CI, a loop or any unattended run, do not interview. If no constraints exist, apply the floor, say that you did, and leave the rest flagged for a person.

## 1. Detect before you ask

Never ask what you can read. Gather these first.

| What | Where to look |
| --- | --- |
| Language and stack | `package.json`, `pyproject.toml`, `go.mod`, `Cargo.toml` |
| Test runner | dev dependencies, the test script, existing test files |
| Linters | `eslint.config.*`, `biome.json`, `ruff.toml` or `.ruff.toml` |
| Coverage today | an existing `coverage/` report, or run the suite once |
| CI | `.github/workflows/`, `.gitlab-ci.yml` |
| Agent setup | `.claude/`, `AGENTS.md`, other agent instruction folders |

Report what you found in two lines, then ask only what is left.

## 2. Four questions, each with a default

Ask one at a time. Every question has a default, so I do not know is a complete answer that still produces a working setup.

1. Beyond the floor, which dimensions should be enforced? Test coverage of new code, security scanning, performance budgets, accessibility, architecture boundaries. Say what each costs. Performance and accessibility need a running URL, architecture needs a rules file. Default, coverage and security.
2. When a check fails while the agent is mid-task, should it block or warn? Default, block on the floor and warn on everything else for the first two weeks. Unattended agents argue for block, since a warning nobody reads is not a warning.
3. Are there target numbers in mind, or should we measure today and hold that line? Default, measure and hold. Most teams have no number, and an invented one gets ignored. See ratchets below.
4. What is the slowest check you will tolerate before the agent hands work back? Default, about 90 seconds at task end, no limit in CI.

Stop at four. A long intake produces a setup nobody understands.

## 3. Write the constraints file

One file at the repo root, such as `CONSTRAINTS.md`. Any agent on any tool can read it, and a change to it shows up in review.

```markdown
# Constraints

Last reviewed: <date> by <owner>

## Floor (always enforced, needs no setup)
- No new suppression comments: @ts-ignore, eslint-disable, # noqa, # type: ignore
- No unimplemented stubs: a throw saying not implemented, an empty catch block
- No skipped or deleted tests without a reason in the commit message
- No secrets in source
- This file is not weakened to make a change pass

## Enforced with numbers
| Dimension | Rule | Checked by | Runs at |
| --- | --- | --- | --- |
| Types | zero type errors | tsc --noEmit | every edit |
| Lint | zero errors from our config | eslint . | every edit |
| Secrets | none in source | gitleaks dir . --redact | every edit |
| Coverage | changed lines >= 80% covered | vitest run --coverage, compared with git diff | task end, CI |
| Security, code | nothing high or above | npm run check:security | CI |
| Security, dependencies | nothing high or above | osv-scanner scan source -r . | CI |
| Accessibility | zero critical or serious | npm run check:a11y | preview deploy |
| Performance | LCP <= 2500 ms, CLS <= 0.1 | lighthouse on the preview URL | preview deploy |

## Measured, not yet enforced
| Metric | Today | Direction |
| --- | --- | --- |
| Project coverage | 62.4% | must not fall |
| Main bundle size | 184 kB | must not grow |

## Exceptions
| ID | Rule | Path | Reason | Owner | Expires |
| --- | --- | --- | --- | --- | --- |
| W1 | no-explicit-any | src/legacy/** | rewrite tracked in ENG-441 | <owner> | <date within 90 days> |
```

Every enforced row names the command that gives the verdict. A number with no command is an aspiration, not a constraint. Then add one line to the agent instruction files, `AGENTS.md` or `CLAUDE.md`, telling agents to read the constraints file before writing code and never to weaken it to make a change pass. Show the person that line before adding it to a shared file.

## 4. Install what each dimension needs

Choosing a dimension means installing its checker. Never leave a number with no mechanism, and do not hand-roll a checker when a widely used one exists, because the team's existing config and the rest of the ecosystem target those tools.

| Dimension | Tool | Install | Run | Gate on |
| --- | --- | --- | --- | --- |
| Types, TypeScript | tsc | already there | `tsc --noEmit` | any error |
| Types, Python | mypy | `pip install mypy` | `mypy .` | any error |
| Lint | the existing config | already there | `eslint .`, `biome check`, `ruff check` | any error |
| Coverage, JavaScript | the test runner | Vitest needs `npm i -D @vitest/coverage-v8`, Jest has it built in | `vitest run --coverage`, `jest --coverage` | coverage of changed lines |
| Coverage, Python | pytest-cov | `pip install pytest-cov` | `pytest --cov --cov-report=lcov` | coverage of changed lines |
| Security, code | Semgrep or its fork Opengrep | `pipx install semgrep` | `semgrep scan --config p/default --json` | high or critical |
| Secrets | gitleaks | a release binary or the OS package manager | `gitleaks dir . --redact --no-banner` | any finding |
| Dependencies | osv-scanner | a release binary or the OS package manager | `osv-scanner scan source -r .` | high or above |
| Page performance | Lighthouse | `npm i -D lighthouse` | `lighthouse <url> --output=json --quiet` | LCP, CLS, score |
| Bundle size | size-limit | `npm i -D size-limit` plus its preset | `size-limit --json` | byte budget per entry |
| Accessibility | axe-core CLI | `npm i -D @axe-core/cli` | `axe <url> --tags wcag2a,wcag2aa,wcag21aa` | zero critical or serious |
| Architecture | dependency-cruiser | `npm i -D dependency-cruiser`, then `npx depcruise --init` | `depcruise src` | any violation |
| Assertion quality | Stryker | `npm i -D @stryker-mutator/core` | `stryker run --mutate <changed files>` | mutation score |

Five things that bite when skipped.

1. Always pass the redact flag to the secret scanner. Without it the matched secret lands in the agent's transcript and from there in a log, a summary or a commit message. Report the rule and the location, never the value.
2. Lighthouse and axe need a URL. They run against a live app, a preview deploy or a local server you start first. A CLI, a library or a desktop app has no URL, so drop those dimensions instead of inventing a check that cannot run.
3. Scope the expensive checks to the diff. Mutation testing on a whole repo takes hours and gets switched off. On the files one change touched it takes about a minute. Semgrep also accepts a list of paths.
4. Coverage needs no second test run. Read the lcov report the suite already writes and intersect it with the changed lines from `git diff`. A tool such as diff-cover does this for several report formats.
5. Some scanners exit 0 even with findings. Semgrep does unless you pass `--error`, and many report tools only write a file. Gate on the severity in the JSON output with a small script in the project, or use the tool's own fail flag, and keep the scanner before `&&` so a failed scan stops the chain.

Wrap the checks in project scripts so they run without an agent.

```json
{
  "scripts": {
    "check:fast": "tsc --noEmit && eslint . && gitleaks dir . --redact --no-banner",
    "check:task": "npm run check:fast && vitest run --coverage",
    "check:security": "semgrep scan --config p/default --error",
    "check:full": "npm run check:task && npm run check:security && osv-scanner scan source -r ."
  }
}
```

`check:fast` runs after an edit, `check:task` when the agent thinks it is done, `check:full` in CI. The constraints file is the source of truth and carries the reason for each command. The scripts mirror it, and when they drift, the file wins.

Before calling any row enforced, prove it. Run its real command against a deliberate violation and against a clean control. The violation must fail, the control must pass, and a scanner error must fail too. For a severity threshold, also check that a finding below the threshold passes. Generating a report is not enforcing a number.

## 5. Put each check where it is cheap enough

Running everything everywhere is the biggest mistake. A check that stalls the agent gets switched off, and a switched-off gate is worse than none because the bar still looks like it exists.

| Phase | What runs | Budget |
| --- | --- | --- |
| After each edit | types, lint, secrets, the floor, on changed files | under about 5 s |
| Task end | related tests, coverage of changed lines | under about 90 s |
| Review | everything, plus the guard checks in step 6 | minutes |
| Ship | direction checks, no regressions | CI |

- Scope to the diff. Coverage of changed lines is a number the agent can move. Project coverage is one it inherited.
- Cost decides placement. Anything slower than a few seconds leaves the edit loop.

## 6. Guard the bar itself

If the agent writes both the code and the checks, do the checks prove anything? Partly. Agents rarely craft clever loopholes. They hit a red check and take the cheapest road to green. Watch the diff for five moves at review time.

1. A threshold moved. A budget lowered, a severity dropped, a check taken out of the fast stage. Compare the constraints file with its state at the branch point.
2. A test got easier. A skip added, a test file deleted, assertions removed from a test that stayed.
3. A checker was silenced. A new `@ts-ignore` or `eslint-disable`. Four deserve special attention because they switch off checks you rely on. `istanbul ignore` hides code from coverage instead of testing it, `Stryker disable` hides a surviving mutant, `nosemgrep` and `gitleaks:allow` do the same for security findings.
4. Work is unfinished. A stub that throws, an empty catch that turns a failure into silence, a TODO where the code should be.
5. An exception appeared. A new row in the exceptions table that nobody discussed.

None of this needs more than `git diff`. Tightening the bar should be silent. Loosening it should be loud. The floor has no standard tool, so two agents asked to enforce it write two different checkers. A tested reference with a fixed contract is in `floor-guard.md`. Adapt it rather than writing a new one.

### How circular is each check?

Ask one question of each check. Could the agent make it pass with code that does not work?

- External checks. axe encodes the WCAG rules, osv-scanner reads a vulnerability database, Lighthouse measures a real browser. The agent cannot argue with them.
- Project checks. Your lint rules and layer boundaries. A person owns those files.
- Suite checks. Your own tests. The most useful kind and the only truly circular one.

A bar made only of suite checks is worth less than one with an outside opinion. Make sure at least one external check is present.

## 7. Ratchets, when there is no number

Set 80% coverage on a codebase at 62% and the build is red forever, then the team learns to ignore red builds. Instead, record where you are and refuse to get worse. Put the metric in the measured table with today's value and a direction. Every check compares against the recorded value, not an aspiration. When the number improves, update it. When it drops, that is the finding.

Models are rewarded for passing tests, which are checked in seconds. Architectural rot shows up over months. A ratchet is the missing penalty, written where the build can see it.

## Sane defaults

When the person has no opinion, use these. Most codebases can meet them on day one.

| Constraint | Default | Why |
| --- | --- | --- |
| Coverage of changed lines | 80% or more | forces a test, still allows an untested config line |
| Project coverage | today's value, must not fall | needs no argument to adopt |
| Mutation score, if used | 60% or more to start | typical for a suite never mutated before, 80% is mature |
| Dependency vulnerabilities | nothing high or above | lower severities are mostly noise |
| LCP | 2500 ms or less | the Core Web Vitals good threshold |
| CLS | 0.1 or less | same |
| Accessibility | zero critical or serious axe violations | moderate and minor are often debatable |
| Exception lifetime | 90 days | long enough to plan the fix, short enough to remember |
| Ratchet tolerance | 0.5 percentage points | absorbs drift when an unrelated file moves the number |

Write the number and its reason together. A threshold with no reason gets deleted by the next person it blocks.

## Levels of teeth

Start at the first and move up only when needed.

1. Written only. The file exists and agents read it. Costs nothing, catches honest mistakes, relies on compliance.
2. Scripted. One check command that runs the fast checks, wired into the agent's post-edit hook and into CI. Deterministic and needs no new dependency.
3. Tool-backed. A dedicated runner for diff scoping, budgets, ratchets and guard checks, for when the shell scripts pass about thirty lines.

Most projects should stop at level two. A first run can be floor-only. The floor guard needs no installs, so the first commit is protected on day one and numbered dimensions are added as each tool is installed. Tools that install machine-wide, such as gitleaks and osv-scanner, can run in CI only if people prefer clean laptops. Say where each runs in the runs-at column.

## Rationalizations

| Excuse | Reality |
| --- | --- |
| We will add constraints once the code settles | Code settles around whatever was allowed while it moved. |
| The tests are the constraints | Your tests show you agree with yourself. They say nothing about coverage of new code, dependency risk or bundle growth. |
| We cannot hit 80% | Then do not set 80%. Set today's number and hold it. |
| This will slow the agent down | Only if slow checks sit in the fast loop. That is a placement error. |
| I will remember the standards | The agent will not, and it writes most of the code. |
| Constraints will block shipping | An exception with an owner and a date unblocks you. Deleting the constraint unblocks everyone forever. |

## Red flags

- The intake ran past four questions, or the person cannot explain the result.
- A budget the codebase fails today, with no plan to reach it.
- A number in the file with no tool behind it.
- A hand-rolled checker where a standard one exists.
- Every constraint is checked by the project's own tests.
- The constraints file changed in the same commit as the feature that was failing.
- An exception with no owner, or an expiry more than a year away.
- The agent proposes relaxing a threshold instead of fixing the code.
- Slow checks in the edit loop, and people have started skipping hooks.
- Nobody has opened the file since it was written.

## Check

- The file exists and every number in it has a reason.
- The floor is enforced and passes on the current code without changes.
- Every chosen dimension has a tool installed and a command that runs today.
- Each constraint says where it runs, and the fast stage stays within a few seconds.
- At least one constraint is external.
- Measured metrics record today's value and a direction.
- Every exception has an owner and an expiry.
- The agent instruction file points at the constraints file.
- A trial run on the current branch produces no failure the person disagrees with.
- Each enforced command fails on a deliberate violation and on a scanner error, passes a clean control, and keeps the agreed severity threshold.

## Related

- [floor-guard.md](floor-guard.md), floor guard, the tested checker for the five moves that lower the bar.
- [definition-of-done.md](definition-of-done.md), quality bar, the human-readable standard these checks enforce.
- [spec-quality-gate.md](spec-quality-gate.md), secret scan, scanning a spec before it is published.
- [../experiment-loop.md](../experiment-loop.md), guardrail, never editing the metric or the guard mid-run.
- [../test-first.md](../test-first.md), skipped tests, the suite that coverage and mutation checks measure.
- [../code-review.md](../code-review.md), threshold change, what a reviewer flags when a bar moves.
- [../retro.md](../retro.md), check over rule, fixing a repeated mistake at the strongest level.
- [../ui-quality.md](../ui-quality.md), accessibility, what the accessibility dimension protects.
- [../experiment-loop/web-vitals-and-budgets.md](../experiment-loop/web-vitals-and-budgets.md), performance budget, the published thresholds and CI budgets.
- [../ui-quality/accessibility-testing-and-audit.md](../ui-quality/accessibility-testing-and-audit.md), accessibility gate, which tools to run and what they miss.
- [../retro/fix-levels.md](../retro/fix-levels.md), check over rule, choosing a check before an instruction line.
