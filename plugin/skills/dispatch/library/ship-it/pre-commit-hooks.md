# Pre-commit hooks

How to add git hooks that format, lint, type check and test before each commit, and how to work with hooks a project already has.

Keywords: pre-commit, pre-commit hook, git hooks, husky, lint-staged, prettier, pre-push, commit-msg, core.hookspath, no-verify, pre-commit framework, staged files, format on commit, 커밋 훅, 깃 훅, 사전 커밋, 허스키, 린트, 포매팅, 커밋 전 검사

## When to open this

- Someone asks to add pre-commit hooks, set up Husky, lint-staged or the pre-commit framework.
- A commit failed because a hook rejected it.
- You are about to pass `--no-verify`. Do not, unless the user asked. Read the rules below first.

## What hooks are for

Hooks run the cheap checks at the moment of commit, so mistakes never reach a shared branch. They are a convenience, not a gate. Anyone can skip them, and a fresh clone does not have them until install runs. CI stays the real gate. See [ci-pipelines.md](ci-pipelines.md).

Keep the pre-commit hook fast, a few seconds. Formatting and linting of staged files belong there. A full test suite that takes minutes belongs in a pre-push hook or in CI, or people start skipping hooks.

## Rules for working with existing hooks

1. Never skip hooks with `--no-verify` or bypass signing unless the user asked for exactly that.
2. A failing hook is a real failure. Read its output, fix the cause, stage the fix, and make a new commit.
3. If a hook rewrote files (a formatter), review what changed, stage it, and commit again.
4. When a hook fails, the commit did not happen. Do not amend the previous commit to recover, since that changes a commit you did not mean to touch. Fix and commit again.
5. If a hook is broken itself (a missing tool, a wrong path), report it and fix the hook in its own commit, or ask. Do not route around it.

## Setting up hooks in a JavaScript project

The common stack is Husky for the hook wiring, lint-staged to run tools only on staged files, and Prettier for formatting. Checked here with husky 9.1.7, lint-staged 17.7.0 and prettier 3.10.2.

1. Detect the package manager from the lockfile. `package-lock.json` means npm, `pnpm-lock.yaml` means pnpm, `yarn.lock` means yarn, `bun.lockb` or `bun.lock` means bun. Default to npm when none is present.
2. Install the tools as dev dependencies.
   ```bash
   npm install --save-dev husky lint-staged prettier
   ```
3. Initialize Husky.
   ```bash
   npx husky init
   ```
   This creates the `.husky/` folder with a `pre-commit` file that runs `npm test`, adds `"prepare": "husky"` to `package.json` scripts, and sets git's `core.hooksPath` to `.husky/_`. The `prepare` script installs the hooks for everyone else on their next install.
4. Write `.husky/pre-commit`. Husky 9 needs no shebang line in hook files.
   ```
   npx lint-staged
   npm run typecheck
   npm run test
   ```
   Use the detected package manager in place of `npm`. Leave out the `typecheck` or `test` line when `package.json` has no such script, and say so in the report. If the tests are slow, move them to `.husky/pre-push` instead.
5. Write `.lintstagedrc`.
   ```json
   {
     "*": "prettier --ignore-unknown --write"
   }
   ```
   `--ignore-unknown` makes Prettier skip files it cannot parse, such as images. Add a linter per file type when the project has one, for example `"*.{js,ts,tsx}": ["eslint --fix", "prettier --write"]`.
6. Add a Prettier config only when the project has none. A neutral default.
   ```json
   {
     "useTabs": false,
     "tabWidth": 2,
     "printWidth": 80,
     "singleQuote": false,
     "trailingComma": "es5",
     "semi": true,
     "arrowParens": "always"
   }
   ```
   If the project already formats code some other way, follow that instead. A first run of a new formatter over a whole codebase belongs in its own commit, so real changes are not buried in it.
7. Verify.
   - `.husky/pre-commit` exists.
   - `.lintstagedrc` exists.
   - The `prepare` script is `husky`.
   - `git config core.hooksPath` prints `.husky/_`.
   - `npx lint-staged` runs without error.
8. Commit the setup, for example `chore: add pre-commit hooks with husky and lint-staged`. The commit runs through the new hook, which is a smoke test of the setup.

A slip to avoid. Running `npx husky` with an unknown argument (for example `npx husky --version`) treats the argument as the hooks folder and points `core.hooksPath` at it, which breaks every hook. If hooks stop running, check `git config core.hooksPath` and run `npx husky` with no argument to restore it. This was seen with husky 9.1.7 on this machine.

## Setting up hooks in a Python or mixed project

The pre-commit framework manages hooks from a YAML file. Checked here with pre-commit 4.7.0.

```yaml
# .pre-commit-config.yaml
repos:
  - repo: https://github.com/pre-commit/pre-commit-hooks
    rev: v5.0.0
    hooks:
      - id: trailing-whitespace
      - id: end-of-file-fixer
      - id: check-added-large-files
      - id: detect-private-key
```

1. Install it in the project's environment, `pip install pre-commit`, and add it to the dev dependencies.
2. `pre-commit install` writes the git hook.
3. `pre-commit run --all-files` runs every hook once over the whole repo. A hook that changed files exits with a failure and lists the files, so review and stage them.
4. `pre-commit autoupdate` moves each `rev` to the latest tag. Review that diff like a dependency bump.
5. Add the linters the project uses, such as Ruff or Black, as further repos in the same file.

## Hook types worth knowing

| Hook | Runs | Good for |
|---|---|---|
| `pre-commit` | before the commit is created | format and lint staged files, block secrets and large files |
| `commit-msg` | after the message is written | enforcing a message convention such as Conventional Commits |
| `pre-push` | before a push | slower tests, type checks of the whole project |
| `post-checkout`, `post-merge` | after switching or merging | reinstalling dependencies when the lockfile changed |

Hooks live in `.git/hooks` by default, which is not versioned. Tools like Husky set `core.hooksPath` to a committed folder so the whole team shares them.

## Common mistakes

- A pre-commit hook that runs the full test suite for minutes. People learn to skip it.
- Formatting the whole repo in the same commit as a feature.
- Hooks that pass locally only because of a tool installed globally. Install every tool as a project dependency.
- Treating hooks as the only gate. They can be skipped. CI must run the same checks.
- Line ending churn on Windows. Set `.gitattributes` (for example `* text=auto eol=lf`) so the formatter and git agree.

## Related

- [ci-pipelines.md](ci-pipelines.md) shares "quality gate". The checks that cannot be skipped.
- [commits-and-messages.md](commits-and-messages.md) shares "commit". Message conventions a commit-msg hook can enforce.
- [destructive-command-guardrails.md](destructive-command-guardrails.md) shares "hooks". Agent tool hooks that block risky commands.
- [verify-and-push.md](verify-and-push.md) shares "pre-push". Checks to run before pushing.
- [../code-review/security-review.md](../code-review/security-review.md) shares "secrets". Catching secrets before they are committed.
