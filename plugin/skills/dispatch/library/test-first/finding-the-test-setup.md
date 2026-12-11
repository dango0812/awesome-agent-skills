# Finding the test setup

How to learn the exact commands and conventions a repository uses for tests before writing one, and how to add a first small test setup when there is none.

Keywords: test runner, test command, test framework, test setup, bootstrap tests, no tests, package.json test script, pytest, unittest, node:test, vitest, jest, go test, cargo test, gradle, maven, rspec, phpunit, testing.md, ci workflow, 테스트 실행, 테스트 명령어, 테스트 프레임워크, 테스트 환경 구성, 테스트 없음, 테스트 설정

## Why this comes first

The loop in `tdd-loop.md` is the same in every language. The commands are not. A Gradle project, a pytest project and a Node monorepo each have their own way to run one test and the whole suite, and a guessed command can run nothing and still exit 0. So before the first test, find out how this repository tests, and use its commands for every red, every green and the final full run.

Never assume `npm test`. Never install a second framework beside one that already has tests.

## Step 1. Gather evidence

Look for these, in this order. Each one is evidence, not a guess.

1. Instruction files. The project instruction file (`CLAUDE.md`, `AGENTS.md` or similar), a `TESTING.md`, the contributing guide and the README. A documented test command wins over anything you infer.
2. The manifest and its scripts.

| File | Runtime | What to read |
|---|---|---|
| `package.json` | Node | the `test` script and any `test:*` scripts, the lockfile for the package manager (`package-lock.json` npm, `pnpm-lock.yaml` pnpm, `yarn.lock` yarn, `bun.lockb` or `bun.lock` bun) |
| `pyproject.toml`, `pytest.ini`, `tox.ini`, `setup.cfg`, `requirements*.txt` | Python | pytest settings, tox environments, markers |
| `manage.py` | Django | `python manage.py test`, or pytest with pytest-django |
| `go.mod` | Go | `go test ./...` |
| `Cargo.toml` | Rust | `cargo test`, and tests inside `src` under `#[cfg(test)]` |
| `pom.xml` | Java with Maven | `./mvnw test` or `mvn test` |
| `build.gradle`, `build.gradle.kts` | Java or Kotlin with Gradle | `./gradlew test` |
| `Gemfile`, `Rakefile`, `.rspec` | Ruby | `bundle exec rspec`, `bin/rails test`, `rake test` |
| `composer.json`, `phpunit.xml` | PHP | `composer test`, `./vendor/bin/phpunit` |
| `mix.exs` | Elixir | `mix test` |
| `Makefile` | any | a `test` or `check` target |

3. Checked-in wrappers. Prefer `./gradlew`, `./mvnw`, `make test` or a script in the repo over a tool installed on the machine. The wrapper pins the version the project expects.
4. Runner config. `jest.config.*`, `vitest.config.*`, `playwright.config.*`, `pytest.ini`, `phpunit.xml`, `.rspec`. These tell you where tests live, which environment they run in and what setup file runs first.
5. The CI workflow. `.github/workflows/`, `.gitlab-ci.yml`, `.circleci/`, `bitrise.yml`, `Jenkinsfile`. The command that gates a merge is the one that matters. Note the runtime version and any services CI starts, such as a database.
6. The test files themselves. Count them so you know whether tests exist even without a `tests/` folder.

```bash
git ls-files | grep -cE '(^|/)(tests?|spec|__tests__)/|(^|/)test_[^/]+\.py$|_test\.(go|py|rb|ts|js|exs)$|\.(test|spec)\.[jt]sx?$|_spec\.rb$|Test\.(java|kt)$'
```

## Step 2. Write down the two commands

Before writing a test, write these two lines in your notes.

- The focused command. Runs one file or one test by name, used during the loop.
- The full command. Runs the whole suite, used before you call anything done.

Common focused forms. Check them against the project's config, since a script may wrap the runner.

| Runner | One file | One test by name |
|---|---|---|
| `node:test` (Node 18 and later) | `node --test path/to/file.test.mjs` | `node --test --test-name-pattern="rejects" path/to/file.test.mjs` |
| Vitest | `npx vitest run path/to/file.test.ts` | `npx vitest run -t "rejects empty"` |
| Jest | `npx jest path/to/file.test.ts` | `npx jest -t "rejects empty"` |
| pytest | `python -m pytest tests/test_cart.py` | `python -m pytest tests/test_cart.py::test_total` or `-k "total and not slow"` |
| Python unittest | `python -m unittest tests.test_cart` | `python -m unittest -k empty tests.test_cart` |
| Go | `go test ./pkg/cart` | `go test ./pkg/cart -run TestTotal` |
| Rust | `cargo test --test name` | `cargo test clamps` (filters by name) |
| Playwright Test | `npx playwright test tests/login.spec.ts` | `npx playwright test -g "can log in"` |

Through an npm script, pass extra arguments after `--`, as in `npm test -- -t "rejects empty"`. Inside a monorepo, run the command from the package that owns the code, or use the workspace flag the repo uses.

Verified when this was written with Node 24, Vitest 5, pytest 9 and Playwright 1.65. Go was not installed and the Rust toolchain here could not run its test binary, so the Go and Rust rows are standard usage, not run here.

## Step 3. Learn the conventions

Read two or three tests next to the code you will change. Note these and match them.

- Where tests live. Beside the code (`cart.test.ts`), in a mirror tree (`tests/cart/test_total.py`), or in the same file (Rust).
- How files and tests are named. `describe` and `it`, `test_` functions, `TestXxx` methods.
- The assertion style. `expect`, `assert`, `assert_eq!`, AssertJ.
- The helpers and fixtures already there. Factories, builders, a test database, a fake clock, a server started once per run. Reuse them before writing new ones. See `test-data-and-fixtures.md`.
- How setup and teardown work. Hooks per test, per file, or a global setup.
- The domain words. If the project keeps a glossary or decision records, use their terms in test names. See `../lean-code/domain-modeling.md`.

## Step 4. Confirm the runner works before you rely on it

Run the full command once at the start, before you change anything.

- It runs and reports a count. Zero tests collected means a wrong path, a filter that matched nothing or the wrong working folder.
- Note the failures that already exist. You will report them by name at the end, separately from anything you cause.
- Note how long it takes. A slow suite still runs at the end, and the focused command carries the loop.

## When there is no test setup at all

Decide from the evidence above. Any test config, any test script or make target, any test file, or Rust tests inside `src` means tests exist. Do not bootstrap. Use what is there.

When there truly is nothing, the default depends on who is asking.

- Headless, or the owner did not ask for a test framework. Add one small test file with the built-in runner of the language, no install. `node:test` with `node:assert/strict` for Node, `unittest` for Python, `go test` for Go, `cargo test` for Rust. Say so in the report.
- The owner asked for a proper setup, or the project clearly needs one (a web app with components). Pick the common choice for the stack and install only that.

The sources disagree here. One installs a full framework after asking, the other never installs one for a single test. This file follows the second when nobody asked, because a new dependency is a decision the owner should make, and follows the first when the owner wants a setup.

Common picks when a framework is wanted.

| Stack | Usual choice | Alternative |
|---|---|---|
| Node or TypeScript library | Vitest | Jest, or plain `node:test` |
| React or another component framework | Vitest with Testing Library | Jest with Testing Library |
| Next.js or another full web app | Vitest with Testing Library, plus Playwright for a few flows | Jest plus Cypress |
| Python | pytest (with pytest-cov for coverage) | unittest |
| Django | pytest with pytest-django | `manage.py test` |
| Rails | minitest with fixtures and Capybara | RSpec with factory_bot |
| Go | the standard `testing` package | plus testify for assertions |
| Java or Kotlin | JUnit 5 with AssertJ | JUnit 5 alone |
| Rust | `cargo test` | plus mockall for boundaries |
| PHP | PHPUnit | Pest |
| Elixir | ExUnit | plus ex_machina for factories |

### Bootstrapping in order

1. Record what exists first, so you can undo only your own changes if something fails.
2. Install the chosen packages, add the smallest config and folder, and nothing more.
3. Write the first real tests. Find where the risk is with recent churn.

```bash
git log --since=30.days --name-only --format="" | sort | uniq -c | sort -rn | head -10
```

   Prioritize by risk. Error handlers first, then conditional logic, then `API` handlers, then pure functions. Aim for three to five tests, at least one. Each has a real assertion, never only "is defined". Use fixtures and environment variables, never real credentials.
4. Run each new test, then the full command.
5. Tell a setup failure from a real defect. A broken fixture or a missing environment variable is a setup problem. Repair it once. If setup still fails, undo only the files you added and report it. A test that fails because the product is wrong is a finding. Keep it red, report it and route it to `root-cause`. Never delete a valid red test to get a green run, and never change an assertion to bless broken behavior.
6. Wire it into CI if the repo has CI. Extend the existing workflow, keep other workflows as they are. For GitHub Actions with no workflow yet, a minimal `.github/workflows/test.yml` runs on push and pull request, sets up the runtime and runs the verified command. For another provider, report the step to add.
7. Document it. Add or update `TESTING.md` with the framework and version, the commands, the layers (unit, integration, end to end) and the conventions. If the instruction file has no testing section, add one with the command and a link. Never overwrite what is there.
8. Never commit with existing tests failing unless the owner knows. Stage only the files you own.

A monorepo with several runtimes gets one setup per package, starting with the one the task touches.

## Declined or blocked

If the owner says no tests are wanted, respect it and say in the report that the change has no automated proof. If the setup cannot run when this was written (a missing toolchain, a service you cannot start), say what you tried and what would unblock it. Do not fake a run.

## Common mistakes

- Running a guessed command that matches no tests and reading exit 0 as a pass.
- Installing Jest in a repo that already runs Vitest, or pytest beside a working unittest suite.
- Writing tests in a style the neighbors do not use.
- Skipping the baseline run, then blaming your change for a failure that was already there.
- Treating the instruction file's test command as optional.

## Related

- [tdd-loop.md](tdd-loop.md) shares "test command". The loop that uses the two commands found here.
- [test-levels.md](test-levels.md) shares "unit test, integration test". Which layers a new setup should have.
- [test-data-and-fixtures.md](test-data-and-fixtures.md) shares "fixtures". Reuse the helpers you find in step 3.
- [../write-plan/review-eng-tests-and-failure-modes.md](../write-plan/review-eng-tests-and-failure-modes.md) shares "test framework detection". The same discovery during a plan review.
- [../verify-work/code-health-checks.md](../verify-work/code-health-checks.md) shares "ci workflow". Finding the lint, type and build commands beside the test command.
