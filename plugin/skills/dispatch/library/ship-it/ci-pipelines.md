# CI pipelines

How to set up, change and audit a continuous integration pipeline so no change merges without passing the same checks every time.

Keywords: ci, cd, ci/cd, continuous integration, pipeline, github actions, workflow, quality gate, branch protection, required checks, dependabot, renovate, concurrency, cancel-in-progress, actions cache, matrix, runner minutes, ci cost, ci audit, 지속적 통합, 파이프라인, 깃허브 액션, 빌드 자동화, 배포 자동화, 품질 게이트

## When to open this

- A project has no pipeline, or a new check must be added to one.
- A workflow file is in the diff and needs review.
- CI is slow, costly, or runs the same work twice.
- Someone asks for an audit of the pipeline, its spend or its hygiene.

A red run on a PR is a different job. Open [fixing-ci.md](fixing-ci.md) for that.

## Principles

1. The pipeline enforces every other practice. Lint, types, tests and build run on every change, the same way, with no human memory involved.
2. Shift left. A problem caught by the linter costs a minute. The same problem caught in production costs hours. Put cheap static checks first, then tests, then staging, then production.
3. Small, frequent changes are safer than big rare ones. A deploy with three changes is easy to debug. A deploy with thirty is not.
4. No gate is optional. When lint fails, fix the code instead of disabling the rule. When a test fails, fix the code instead of skipping the test. A gate you turn off to get green is the gate that would have caught the next incident. See `code-review` topic [../code-review/test-gate-integrity.md](../code-review/test-gate-integrity.md).

## The gate order

Every pull request runs these, cheapest first. Leave out a stage only when the project has nothing it applies to, and say so in the PR.

| Order | Gate | Typical command (Node example) | Fails on |
|---|---|---|---|
| 1 | Format and lint | `npm run lint` | style and static errors |
| 2 | Type check | `npx tsc --noEmit` | type errors |
| 3 | Unit tests | `npm test` | broken logic |
| 4 | Build | `npm run build` | anything that stops a release artifact |
| 5 | Integration tests | `npm run test:integration` | broken wiring with a real database or service |
| 6 | End to end tests, when the project has them | `npx playwright test` | broken user flows |
| 7 | Dependency audit | `npm audit --audit-level=high` | known high or critical vulnerabilities |
| 8 | Size budget, for web bundles | the project's bundle size check | a bundle past its budget |

Use the project's own scripts. Read `package.json`, the `Makefile`, `pyproject.toml`, the existing workflows and the contributing guide before inventing a command. In other stacks the same gates map to, for example, `ruff check`, `mypy`, `pytest`, `go vet`, `go test ./...`, `cargo clippy`, `cargo test`.

## A baseline workflow for GitHub Actions

```yaml
# .github/workflows/ci.yml
name: CI

on:
  pull_request:
    branches: [main]
  push:
    branches: [main]

concurrency:
  group: ${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: ${{ github.event_name == 'pull_request' }}

permissions:
  contents: read

jobs:
  quality:
    runs-on: ubuntu-latest
    timeout-minutes: 20
    steps:
      - uses: actions/checkout@v6
      - uses: actions/setup-node@v6
        with:
          node-version: '22'
          cache: 'npm'
      - run: npm ci
      - run: npm run lint
      - run: npx tsc --noEmit
      - run: npm test -- --coverage
      - run: npm run build
      - run: npm audit --audit-level=high
```

Notes on the choices.

- `npm ci` installs exactly what the lockfile says and fails if the lockfile and `package.json` disagree. Never use `npm install` in CI.
- The `cache: 'npm'` option of `actions/setup-node` caches the npm download cache keyed on the lockfile. Cache the package manager cache, not `node_modules`.
- `concurrency` with `cancel-in-progress` stops older runs of the same PR when a new commit arrives. The expression above cancels only on pull requests, so every push to `main` still gets its own full run.
- `permissions: contents: read` gives the job token the least access it needs. Grant more per job, only where a step needs it.
- `timeout-minutes` stops a hung job from burning runner minutes. The default is 360 minutes.
- Action versions move. Check the current major version on each action's releases page before you copy one (not verified here for every action). For third-party actions, pin to a full commit SHA rather than a tag, since a tag can be moved.

### A job with a database

```yaml
  integration:
    runs-on: ubuntu-latest
    services:
      postgres:
        image: postgres:16
        env:
          POSTGRES_DB: testdb
          POSTGRES_USER: ci_user
          POSTGRES_PASSWORD: ${{ secrets.CI_DB_PASSWORD }}
        ports:
          - 5432:5432
        options: >-
          --health-cmd pg_isready
          --health-interval 10s
          --health-timeout 5s
          --health-retries 5
    env:
      DATABASE_URL: postgresql://ci_user:${{ secrets.CI_DB_PASSWORD }}@localhost:5432/testdb
    steps:
      - uses: actions/checkout@v6
      - uses: actions/setup-node@v6
        with: { node-version: '22', cache: 'npm' }
      - run: npm ci
      - run: npx prisma migrate deploy
      - run: npm run test:integration
```

Keep even throwaway test credentials in repository secrets. It builds the habit and stops test passwords from being reused somewhere real. The health options make the job wait until the database accepts connections, which removes a common source of flaky first tests.

### A browser test job that keeps its evidence

```yaml
  e2e:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v6
      - uses: actions/setup-node@v6
        with: { node-version: '22', cache: 'npm' }
      - run: npm ci
      - run: npx playwright install --with-deps chromium
      - run: npm run build
      - run: npx playwright test
      - uses: actions/upload-artifact@v6
        if: failure()
        with:
          name: playwright-report
          path: playwright-report/
```

Upload the report and traces only on failure. That is when someone needs them.

### Untrusted input in workflow scripts

Never put an expression such as `${{ github.event.pull_request.title }}` or `${{ inputs.version }}` straight inside a `run:` script. The value is pasted into the shell before it runs, so a crafted title becomes a command. Pass it through `env:` and quote the variable.

```yaml
      - name: Roll back
        env:
          VERSION: ${{ inputs.version }}
        run: ./scripts/rollback.sh "$VERSION"
```

Be careful with `pull_request_target`. It runs with the base repository's secrets and write token. Never check out and run the head branch's code under it.

## Secrets and environments

| File or store | Committed | Holds |
|---|---|---|
| `.env.example` | yes | every variable name, with fake values, as a template |
| `.env` | never | local development values |
| `.env.test` | yes, if it holds no real secret | test settings |
| CI secrets (repository or environment secrets, or a vault) | no | credentials for CI only |
| Production secrets (the deploy platform or a vault) | no | production credentials |

CI never holds production secrets. Use separate, low-privilege credentials for CI. Use GitHub environments with required reviewers to guard any job that deploys.

## Merge protection

Set these on the default branch, or check that they are set.

- Required status checks. The CI jobs must pass before merge.
- Required review. At least one approval.
- No force pushes and no deletion of the default branch.
- Optional auto-merge, which merges once checks and approval are in.

Without required checks, a red pipeline is only advice.

## Dependency updates

Automate update PRs so they arrive small and one at a time.

```yaml
# .github/dependabot.yml
version: 2
updates:
  - package-ecosystem: npm
    directory: /
    schedule:
      interval: weekly
    open-pull-requests-limit: 5
  - package-ecosystem: github-actions
    directory: /
    schedule:
      interval: weekly
```

Renovate is the common alternative with more grouping options. Review each update PR like any other change. Read the changelog, check the lockfile diff for new indirect packages, and keep one package per PR unless they must move together. See [../code-review/security-review.md](../code-review/security-review.md) for supply chain checks.

## Who keeps it green

Name an owner for a broken main branch, often called the build cop, on a rotation. When main breaks, the owner fixes it or reverts the change that broke it, rather than waiting for its author. This stops broken builds from piling up while everyone assumes someone else is on it. A revert is the default when the fix is not obvious within minutes.

## Feeding failures back

CI is a feedback loop for whoever wrote the change, human or agent. When it fails, hand over the exact error text and the failing step, fix locally, run the same check locally, then push. Patterns that cover most failures.

- Lint failure. Run the project's fix command, such as `npm run lint -- --fix`, review what it changed, commit.
- Type error. Open the reported file and line, fix the type, run the type check.
- Test failure. Debug it as a bug. See [fixing-ci.md](fixing-ci.md) and `root-cause`.
- Build failure. Check config, environment variables and dependency versions.

## Making a slow pipeline fast

When the pipeline takes more than about ten minutes, work down this list in order. The first items give the most for the least.

1. Cache the package manager download cache, keyed on the lockfile.
2. Split lint, type check, tests and build into parallel jobs.
3. Run only what changed. Use `paths` and `paths-ignore` filters so a docs-only PR skips the browser tests. Keep a required check that always reports, or path filtering can leave a required check pending forever.
4. Shard the test suite across a matrix of runners.
5. Move slow, low-value tests off the critical path into a scheduled run.
6. Use bigger runners only after the steps above, since they cost more per minute.

```yaml
jobs:
  test:
    runs-on: ubuntu-latest
    strategy:
      fail-fast: false
      matrix:
        shard: [1, 2, 3, 4]
    steps:
      - uses: actions/checkout@v6
      - uses: actions/setup-node@v6
        with: { node-version: '22', cache: 'npm' }
      - run: npm ci
      - run: npx playwright test --shard=${{ matrix.shard }}/4
```

## Auditing a pipeline for cost and hygiene

An audit reports. It changes no workflow, script or provider setting until the owner approves the fixes.

### Modes

- Static audit. Read every file in `.github/workflows/` and the CI scripts. Needs no credentials.
- Runtime audit. Pull run history with `gh run list --limit 200 --json databaseId,workflowName,event,conclusion,createdAt,updatedAt,headBranch` and job timings with `gh api repos/{owner}/{repo}/actions/runs/{run_id}/jobs` (not verified here, since `gh` is not installed on this machine). Compare a recent week against the median of the previous four.
- Billing reconciliation. When the owner gives a billing export, match its minutes and cost to repositories and workflows. Every line lands in a repository, an unallocated pool, or an adjustment, and the three sum to the account total.
- Pre-merge diff. Run the static audit on the base and on the branch and report only what the branch adds, so a PR cannot quietly approve its own exceptions.

### The checks

| Check | Flag it when |
|---|---|
| Spend jump | weekly runner minutes or cost rise 25 percent or more over the median of the last four weeks |
| Premium runners | a job asks for a large or premium runner label (for example 32 vCPU or more) with no reason, or the effective cost per minute is well above the list rate |
| Duplicate runs | the same full workflow runs more than about 1.5 times per merged PR, for example on both `push` and `pull_request` for the same commit (judge only with at least five PRs of data) |
| Cache reuse | the cache hit rate is under about 70 percent, the cache is near the repository limit (10 GB by default) and churning, or cache keys include something that changes every run such as a timestamp or commit SHA |
| Paid waiting | `sleep`, soak loops or unbounded polling on a large paid runner |
| Free runner eligible | a public repository pays for runners when the standard hosted runners would do (standard hosted runners are free for public repositories; larger runners never are) |
| No cancel on PRs | PR workflows lack `concurrency` with `cancel-in-progress`, or run history shows overlapping runs of the same PR that were not cancelled |
| Waste | more than about 15 percent of runner minutes go to failed or cancelled runs. Separate real failures from avoidable cancels and reruns |
| Silent scripts | CI or billing scripts that cap pagination without saying so, or swallow errors and report zero |
| Leftover machines | ephemeral VMs or self-hosted runners without a time to live or cleanup, and no billing alert in place |

### Reporting the audit

- State the window, the data you had, and what you could not see. Mark estimates as estimates. A number from minutes alone is not a cost.
- Never print a total of zero because a call failed or a list was cut short. Say the data is incomplete and which limit cut it.
- List critical and high findings first, each with the workflow and job, the evidence, and the saving. Never count the same saving twice, and never claim a saving larger than the observed total.
- End with the fixes you propose and wait for approval before editing.

## Red flags

- The project has no pipeline at all. Set one up before the next feature, not after.
- CI failures are ignored, or a check is not required so red PRs merge anyway.
- Tests are disabled, skipped or marked optional in CI to get green.
- The flaky test is rerun until it passes. Flaky tests hide real bugs. See [../split-work/flaky-test-ledger.md](../split-work/flaky-test-ledger.md) and `test-first`.
- Production deploys with no staging check and no rollback path. See [canary-and-rollback.md](canary-and-rollback.md).
- Secrets written in workflow files, scripts or logs.
- A pipeline past ten minutes that nobody has tried to speed up.
- This change is trivial, skip CI. Trivial changes break builds too, and CI is quick for them anyway.
- We will add CI later. Projects without it collect broken states quickly. Add it on day one.

## Check after setting up or changing CI

1. Lint, types, tests, build and the dependency audit all run, in that rough order.
2. The pipeline runs on every PR and every push to the default branch.
3. A failure blocks merge, through required status checks.
4. Secrets live in the secret store, never in files. The job token has the least permissions it needs.
5. Untrusted event values reach scripts only through `env:`.
6. PR runs cancel superseded runs, and every job has a timeout.
7. Any deploy job has a rollback path.
8. The test stage finishes in about ten minutes or less, or there is a plan to get there.

## Related

- [fixing-ci.md](fixing-ci.md) shares "github actions". How to read and fix a red run.
- [pre-commit-hooks.md](pre-commit-hooks.md) shares "quality gate". The same checks, run before the commit.
- [canary-and-rollback.md](canary-and-rollback.md) shares "rollback". What happens after the pipeline deploys.
- [feature-flags-and-rollout.md](feature-flags-and-rollout.md) shares "deploy". Separating deploy from release.
- [../code-review/test-gate-integrity.md](../code-review/test-gate-integrity.md) shares "quality gate". Spotting a weakened gate in a diff.
- [../code-review/security-review.md](../code-review/security-review.md) shares "dependabot". Dependency and supply chain review.
- [../split-work/flaky-test-ledger.md](../split-work/flaky-test-ledger.md) shares "flaky". Tracking flaky tests across agents.
