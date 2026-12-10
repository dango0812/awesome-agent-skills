# Code health checks

How to run every quality checker a project has, the type checker, the linter, the tests, dead code and shell lint, with full logs and true exit codes, score them honestly, show a dashboard, and track the trend over time without fixing anything.

Keywords: code health, quality dashboard, health check, health score, type check, tsc --noemit, lint, eslint, biome, ruff, mypy, dead code, unused exports, knip, vulture, shellcheck, test pass rate, build check, composite score, trend, quality regression, 코드 품질, 코드 건강도, 품질 대시보드, 정적 분석, 린트, 타입 검사, 데드 코드, 품질 추세

## What it is for

A read-only snapshot of how healthy a codebase is, with a number that can be compared over time. It is also how to answer is it green before a hand-off. It does not fix anything. Present the dashboard and recommendations; the owner decides what to act on. Making checks pass is the run, fix, run loop in `verification-gate.md`.

## 1. Find the checkers

The project's own declaration wins. Look in this order.

1. A health or checks section in the project's instructions, such as a list of commands under a heading like health stack. Use those commands exactly and do not second-guess them.
2. The scripts in `package.json`, `Makefile` targets, the `CI` workflow, `pyproject.toml`, `tox.ini` and similar.
3. Config files that show a tool is in use.

| Category | Signs | Typical command |
| --- | --- | --- |
| Type check | `tsconfig.json` | `npx tsc --noEmit` |
| | `mypy.ini`, `[tool.mypy]` | `mypy .` |
| | `pyrightconfig.json`, `[tool.pyright]` | `pyright` |
| Lint | `eslint.config.js`, `.eslintrc.*` | `npx eslint .` |
| | `biome.json` | `npx biome check .` |
| | `[tool.ruff]`, `ruff.toml` | `ruff check .` |
| | `go.mod` | `go vet ./...` |
| | `Cargo.toml` | `cargo clippy` |
| Tests | a test script or config | the project's test command |
| Dead code | `knip.json` or `knip` in dev dependencies | `npx knip` |
| | Python | `vulture .` |
| Shell lint | `*.sh` files in the repository | `shellcheck` on those files |

Before running a tool, check that it is installed, through the project's own command and local install. If it is truly missing, record that category as skipped with the reason. A checker that runs and returns 127 is a failure of the setup, not a reason to skip.

After detecting, show the list to the owner and offer to record it in the project's instructions so the next run uses the same commands. A headless run uses what it found, does not write the instructions, and lists the commands in the report.

## 2. Run each one with a full log

Run the tools one at a time, since some share lock files or caches. A failing checker must not stop the ones after it. For each tool, record the start time, run it with stdout and stderr in one private log, record its own exit code before anything else touches it, record the end time, count from the complete log, and show the last 50 lines.

Checked here in Git Bash.

```bash
# usage: bash health-run.sh <name> <pattern to count> -- <command and args>
name=$1; pattern=$2; shift 3
log=$(mktemp) || { echo "ERROR $name could not create a log"; exit 125; }
start=$(date +%s)
if "$@" >"$log" 2>&1; then status=0; else status=$?; fi
end=$(date +%s)
count=$(awk -v p="$pattern" '$0 ~ p { n++ } END { print n+0 }' "$log")
tail -50 "$log"
echo "TOOL $name exit=$status seconds=$((end-start)) matches=$count"
rm -f "$log"
exit "$status"
```

```bash
bash health-run.sh typecheck 'error TS' -- npx tsc --noEmit
```

Rules for reading the results.

- The status of `tail`, `awk` or any parser is never the checker's result.
- A count of zero cannot turn a non-zero exit into clean. A test run that crashed before printing a failure line still failed.
- If the log could not be created, written, parsed or shown, that category is an error, never clean and never skipped. Give the cause, give no score for it, and report the overall score as not available because capture failed.

How to count.

| Tool | Count |
| --- | --- |
| `tsc` | Lines containing `error TS` |
| ESLint, Biome, Ruff | The summary line when there is one, otherwise lines matching the error and warning pattern |
| Tests | Passed and failed counts from the runner's summary. If it only gives an exit code, 0 scores 10 and anything else scores 4 |
| Knip | Lines reporting unused files, exports or dependencies |
| ShellCheck | Distinct findings, the lines that start with `In` and name a file and line |

## 3. Score

Score each category from 0 to 10.

| Category | Weight | 10 | 7 | 4 | 0 |
| --- | --- | --- | --- | --- | --- |
| Type check | 25 | Exit 0 | Under 10 errors | Under 50 errors | 50 or more |
| Lint | 20 | Exit 0 | Under 5 warnings | Under 20 | 20 or more |
| Tests | 30 | All pass, exit 0 | Over 95% pass | Over 80% pass | 80% or less |
| Dead code | 15 | Exit 0 | Under 5 unused | Under 20 unused | 20 or more |
| Shell lint | 10 | Exit 0 | Under 5 issues | 5 or more | Skipped when there are no scripts |

Tests weigh most and shell lint least; tune the weights to the project once, then keep them fixed so scores stay comparable.

The composite is the weighted average over the categories that were scored. Skipped categories pass `null`, and their weight is spread over the rest. Compute it in code. Checked here with Node 24.

```js
const weights = { typecheck: 25, lint: 20, tests: 30, deadcode: 15, shell: 10 };
const scores  = { typecheck: 10, lint: 7, tests: 10, deadcode: null, shell: null };
const scored = Object.keys(weights).filter((k) => scores[k] !== null);
const total = scored.reduce((t, k) => t + weights[k], 0);
console.log(scored.length
  ? 'composite ' + (scored.reduce((t, k) => t + scores[k] * weights[k], 0) / total).toFixed(1) + ', ' + scored.length + ' of 5 checked'
  : 'composite not available, no checks ran');
// composite 9.2, 3 of 5 checked
```

Always report coverage. List the categories checked and the ones unavailable, with reasons. A composite with skipped categories is labelled partial coverage. With zero checks run, the composite is not available, never 10 out of 10.

Be honest. A codebase with 100 type errors and all tests passing is not healthy, and the score must show that.

## 4. The dashboard

```text
Code health, {project}, {branch}, {date}

Category     Tool              Score  Status      Time   Details
Type check   npx tsc --noEmit  10/10  clean       3s     0 errors
Lint         npx biome check .  7/10  warning     2s     3 warnings
Tests        npm test          10/10  clean       12s    47 of 47 passed
Dead code    npx knip           7/10  warning     5s     4 unused exports
Shell lint   shellcheck        10/10  clean       1s     0 issues

Composite 8.9 / 10
Coverage 5 of 5 checked. Unavailable, none.
Total time 23s
```

Status by score. 10 is clean, 7 to 9 is warning, 4 to 6 is needs work, 0 to 3 is critical. A missing tool is skipped with no score. A capture failure is error with no score.

For any category under 7, show the top findings from the tool's own output, with file and line, so the owner can act without rerunning.

## 5. History and trend

When a numeric composite exists, append one line to a history file the project keeps, such as `.health/history.jsonl`. Runs with no checks or with a capture error leave the history unchanged.

```json
{"ts":"2026-12-10T14:30:00Z","branch":"main","score":8.9,"typecheck":10,"lint":7,"tests":10,"deadcode":7,"shell":10,"duration_s":23}
```

A skipped category is `null`, and a missing field is read as `null`.

Compare only runs with the same set of scored categories. If the set changed, say coverage changed and scores are not comparable, and do not call it better or worse. On the first scored run, say there is no trend yet.

When the score dropped against a comparable run, name the categories that fell, the change in each, and the new errors behind it.

```text
Regressions since the last comparable run
  Lint 9 to 6, 12 new warnings, most of them noForEach (7)
  Tests 10 to 9, 2 failures
    FAIL src/auth.test.ts, should validate token expiry
    FAIL src/auth.test.ts, should reject a malformed token
```

## 6. Recommendations

Rank categories below 10 by weight times the gap, `weight * (10 - score)`, largest first, and give each one the command that shows or fixes it. Leave the decision to the owner.

```text
1. High    Fix 2 failing tests (Tests 9/10, weight 30)            npm test
2. Medium  Fix 3 lint warnings (Lint 7/10, weight 20)              npx biome check . --write
3. Medium  Remove 4 unused exports (Dead code 7/10, weight 15)     npx knip --fix, after reading what it would remove
```

## Rules

1. Wrap, do not replace. Run the project's own tools; never substitute your own reading of the code for what a tool reports.
2. Read only. No fixes during a health check.
3. The project's declared commands win.
4. Skipped is not failed, and failed is not skipped. Check availability before skipping.
5. Show the raw output of failures.
6. Trends need comparable history.
7. Do not run fixers such as `--fix` or `--write` without the owner's say; they change files.

## Related

- [verification-gate.md](verification-gate.md), build check, reading exit codes and the run, fix, run loop.
- [definition-of-done.md](definition-of-done.md), quality gate, the lint, type and test items of the done list.
- [evidence-by-claim.md](evidence-by-claim.md), type check, why lint passing does not prove the build.
- [../write-plan/constraint-driven-development.md](../write-plan/constraint-driven-development.md), quality gate, writing the thresholds down as the project's bar.
- [../write-plan/floor-guard.md](../write-plan/floor-guard.md), quality regression, catching a diff that loosens a checker.
- [../code-review.md](../code-review.md), lint, what review leaves to the linter.
- [../lean-code.md](../lean-code.md), dead code, removing what is not used.
