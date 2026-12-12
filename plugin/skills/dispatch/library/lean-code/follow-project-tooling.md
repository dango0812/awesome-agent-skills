# Follow project tooling

How to find a repo's formatter, linter, type checker and editor settings before writing code, and run them on only the files you changed so your diff looks like the rest of the project.

Keywords: project tooling, eslint, prettier, biome, .vscode, settings.json, editorconfig, format on save, lint-staged, husky, tsconfig, formatter, linter, eslint-disable, ts-ignore, ruff, lockfile, code style, 린트, 포맷터, 코드 포맷, 코드 스타일, 에디터 설정, 프리티어, 이에스린트, 린트 규칙

## When to open this

- You are about to edit code in a repo you have not worked in yet, in any language.
- You are about to run a formatter or a `--fix` command and are not sure how much it will touch.
- Lint or type errors show up in a file you edited and you feel like silencing them.
- The editor settings and the CLI configs seem to ask for different things.
- You are setting up tooling for a new JS or TS front end. Open [../ui-quality/frontend-tooling-setup.md](../ui-quality/frontend-tooling-setup.md) for that.

## Why an agent needs this

A person on the team saves a file and the editor formats it, fixes lint problems and sorts imports. An agent has no editor, so none of that happens. Unless it runs the same tools by hand, its code drifts from the project's style, CI fails on formatting, and reviewers get noise.

The opposite failure is running the tools too widely. A formatter run over the whole repo turns a two-line fix into a diff across hundreds of files, and nobody can review it.

## Where the rules live

Look for these before writing code. Each one is a decision the team already made.

| File | What it tells you |
|---|---|
| `.editorconfig` | Indent style and size, line endings, final newline, trailing whitespace. Editors search upward from the file until one says `root = true`. Prettier also reads `indent_style`, `indent_size`, `end_of_line` and `max_line_length` from it unless a Prettier config overrides them. |
| `.vscode/settings.json` | The team's editor intent. `editor.defaultFormatter` names the tool that formats (for example `esbenp.prettier-vscode` or `biomejs.biome`). `editor.formatOnSave` and `editor.codeActionsOnSave` say what runs on save, such as `source.fixAll.eslint` or `source.organizeImports`. Blocks like `"[typescriptreact]": { ... }` override settings for one language. |
| `.vscode/extensions.json` | The `recommendations` list, ids like `dbaeumer.vscode-eslint`. Tells you which tools the team expects even when other config is thin. |
| `eslint.config.js`, `.mjs`, `.cjs`, `.ts`, `.mts`, `.cts` | ESLint flat config. A `.eslintrc.*` file instead means an older ESLint setup. |
| `.prettierrc`, `.prettierrc.json`, `.prettierrc.yaml`, `prettier.config.js`, `.mjs`, `.ts`, or a `"prettier"` key in `package.json` | Prettier options. `.prettierignore` lists what it must not touch. Prettier also follows `.gitignore` when run from the folder that holds it. |
| `biome.json`, `biome.jsonc` | Biome, which lints and formats in one tool. When it is present it usually replaces ESLint and Prettier. |
| `.oxlintrc.json`, `oxlint.config.ts` | Oxlint, often run before ESLint. |
| `tsconfig.json` | Compiler strictness. Flags like `strict`, `noUncheckedIndexedAccess` and `verbatimModuleSyntax` change what code compiles. With `verbatimModuleSyntax`, a type-only import needs `import type`. |
| `pyproject.toml` with `[tool.ruff]`, `ruff.toml`, `.ruff.toml` | Ruff lint and format settings for Python. |
| `.golangci.yml`, `.yaml`, `.toml`, `.json` | golangci-lint linters and formatters for Go. |
| `rustfmt.toml`, `.rustfmt.toml` | rustfmt settings for Rust. |
| `package.json` `scripts` | `lint`, `format`, `format:check`, `typecheck`, `check`, `test`. These are the exact commands and flags the team runs. Prefer them over your own guess. |
| `.husky/`, `.lintstagedrc*`, `lint-staged.config.*`, a `"lint-staged"` key, `lefthook.yml`, `.pre-commit-config.yaml` | What runs on commit. See [../ship-it/pre-commit-hooks.md](../ship-it/pre-commit-hooks.md). |
| `.github/workflows/*.yml` and other CI files | What actually blocks a merge. |
| The lockfile | Which package manager to call the tools through. |

Configs can be nested. A monorepo may have a root config and one per package, and Ruff, Prettier and EditorConfig all use the nearest file to the one being checked. Ask the tool which config it will use instead of guessing.

## First two minutes in a repo

Run this before the first edit. Swap `pnpm exec` for the runner the lockfile asks for (see rule 1) and `src/app/page.tsx` for a file you will change.

```bash
# 1. Which tool configs exist?
git ls-files | grep -E '(^|/)(\.editorconfig|eslint\.config\.|\.eslintrc|\.prettierrc|prettier\.config\.|\.prettierignore|biome\.jsonc?|\.oxlintrc|oxlint\.config\.|tsconfig[^/]*\.json|ruff\.toml|\.ruff\.toml|pyproject\.toml|\.golangci\.|\.?rustfmt\.toml|lefthook\.ya?ml|\.pre-commit-config\.yaml|\.lintstagedrc|lint-staged\.config\.)'

# 2. What does the editor do on save, and which extensions are expected?
cat .vscode/settings.json .vscode/extensions.json 2>/dev/null

# 3. Which package manager?
ls package-lock.json pnpm-lock.yaml yarn.lock bun.lock bun.lockb 2>/dev/null

# 4. Which commands does the project define?
node -e "console.log(require('./package.json').scripts)"

# 5. What runs on commit and in CI?
cat .husky/pre-commit lefthook.yml .pre-commit-config.yaml 2>/dev/null
ls .github/workflows 2>/dev/null

# 6. Which config applies to the file you will edit?
pnpm exec eslint --print-config src/app/page.tsx | head -60
pnpm exec prettier --find-config-path src/app/page.tsx

# 7. Baseline: is that file clean before you touch it?
pnpm exec eslint src/app/page.tsx
pnpm exec prettier --check src/app/page.tsx
```

For Python, the baseline is `ruff check <file>` and `ruff format --check <file>`. For Go, `golangci-lint run ./path/to/pkg/...`. For Rust, `cargo fmt --all -- --check`.

Write the baseline down. Problems that existed before your change are not yours to fix in this change, but you need the list to tell which warnings you added.

## Rule 1. Run the tools yourself, on the files you changed

Format on save does not exist for you. After each edit, run the project's fixer and formatter on exactly the files you touched, then run them again in check mode to see what is left.

Call each tool through the package manager the lockfile names, so you get the project's pinned version and not a global one.

| Lockfile | Runner |
|---|---|
| `package-lock.json` | `npx` |
| `pnpm-lock.yaml` | `pnpm exec` |
| `yarn.lock` | `yarn` |
| `bun.lock`, `bun.lockb` | `bunx` |

Commands by tool, with `<files>` meaning the paths you changed.

| Project uses | Fix and format your files | Check only |
|---|---|---|
| ESLint and Prettier | `pnpm exec eslint --fix --no-warn-ignored <files>` then `pnpm exec prettier --write <files>` | `eslint <files>` and `prettier --check <files>` |
| Biome | `pnpm exec biome check --write <files>` | `biome check <files>` |
| Oxlint before ESLint | `pnpm exec oxlint --fix <files>` then the ESLint line above | `oxlint <files>` |
| Ruff | `ruff check --fix <files>` then `ruff format <files>` | `ruff check <files>` and `ruff format --check <files>` |
| golangci-lint | `golangci-lint fmt <files>` | `golangci-lint run ./path/to/pkg/...` |
| rustfmt | `rustfmt <files>` (see the edition note below) | `cargo fmt --all -- --check` |

Notes that matter.

- If the project's script accepts file paths (`pnpm run lint -- <files>`), use it, since it carries the team's flags.
- Run the fixer first and the formatter last, so the final bytes are the formatter's.
- `--no-warn-ignored` stops ESLint from warning when you pass a file its config ignores.
- ESLint exits 0 when there are only warnings. Read the output instead of trusting the exit code, or pass `--max-warnings=0` to make warnings fail.
- Type checking works on the whole project, not single files. Run the `typecheck` script, or `tsc --noEmit` when there is none.
- Plain `rustfmt` defaults to the 2015 edition unless `rustfmt.toml` sets `edition`, while `cargo fmt` reads the edition from `Cargo.toml`. If the repo has no `rustfmt.toml`, pass `--edition` with the value from `Cargo.toml`.
- Biome can also take `--staged` or `--changed` instead of a file list.

## Rule 2. Touch only what you changed

- Never run `prettier --write .`, `eslint --fix .`, `biome check --write .`, `ruff format .` or `cargo fmt` over the whole repo as part of a feature or fix. A repo-wide format is its own change, made only when the user asks, in its own commit.
- If the baseline showed a file was already unformatted, formatting it will rewrite lines you did not touch. When that churn is small, accept it. When it is large, leave the formatter off that file, match its style by hand, and say so in the report.
- Before you finish, run `git diff --stat`. Every file in it should be one you meant to change. Revert stray formatting in other files you touched by accident, but never run a checkout or reset over files that may hold the user's own uncommitted work.

## Rule 3. Fix the code, do not silence the rule

A lint or type error in your code means your code needs to change. Do not add a disable comment to make it go away.

Use a suppression only when fixing is impossible or wrong, such as a false positive, a bug in a third-party type, or generated code. Then use the narrowest form, on one line, with a reason a reviewer can check.

```ts
// eslint-disable-next-line no-console -- CLI entry point, printing to stdout is the job
console.log(summary)

// @ts-expect-error -- the SDK types omit `signal`, remove when the SDK is upgraded
client.fetch(url, { signal })

// biome-ignore lint/suspicious/noExplicitAny: payload comes from an untyped plugin API
function handle(payload: any) {}
```

```python
import side_effect_module  # noqa: F401  registers handlers on import
```

- ESLint takes the reason after two hyphens. Never add a file-wide `/* eslint-disable */`.
- Prefer `@ts-expect-error` to `@ts-ignore`. typescript-eslint's `ban-ts-comment` rule, in its recommended config, bans `@ts-ignore` and `@ts-nocheck` and allows `@ts-expect-error` only with a description. `@ts-expect-error` also becomes an error itself once the line no longer has a type error, so it cannot rot unnoticed.
- Biome requires the reason after the colon.
- In Python, always name the code, as in `# noqa: F401`. A bare `# noqa` hides every violation on the line. Ruff's `RUF100` rule finds `noqa` comments that no longer suppress anything.
- ESLint warns about disable comments that suppress nothing (`linterOptions.reportUnusedDisableDirectives` defaults to `"warn"`). If your fix made an old one unused, remove it.
- The same goes for `// prettier-ignore`. Use it only for a block whose layout carries meaning, such as an aligned matrix.
- List every suppression you added in your report, with its reason.

## Rule 4. Do not change shared config to make your code pass

Tool configs, ignore files, hooks and CI are shared by everyone. Changing them to get your change through hides the problem from reviewers. Do not do any of these in a feature or fix.

- Turn a rule off or down to `"warn"` in `eslint.config.*`, `biome.json` or Ruff settings.
- Loosen `strict` or another compiler flag in `tsconfig.json`.
- Add your file to `globalIgnores`, `.prettierignore`, `files.includes` exclusions or a Ruff `exclude`.
- Raise `--max-warnings`, add a `continue-on-error`, or remove a step from a hook or CI file.
- Record your new violations in an ESLint bulk suppressions file (`--suppress-all`, `--suppress-rule`, `eslint-suppressions.json`).

If a rule really is wrong for the project, stop, explain why, and propose the config change as a separate step for the user to approve. [../code-review/test-gate-integrity.md](../code-review/test-gate-integrity.md) covers how reviewers catch weakened gates.

## Rule 5. Match what no tool enforces

Formatters decide whitespace, wrapping and sometimes quotes. They do not decide most of what makes code look native to a repo. Before writing, read two or three neighboring files and copy what they do.

- Import order and grouping, and whether imports use an alias like `@/` or relative paths.
- Quote style and semicolons, when no formatter sets them.
- File names (kebab-case, camelCase or PascalCase) and where tests live.
- Named or default exports, `function` declarations or arrow functions for components.
- How errors are handled and logged, how types are declared (`type` or `interface`).

Do not bring in a new pattern during a feature change, even one you think is better. If you think the convention should change, say so separately.

## Rule 6. No formatter? Match the file

When a repo has no formatter config, the surrounding file is the style guide. Keep its indentation, quotes, semicolons, trailing commas and line width. Follow `.editorconfig` if there is one.

Keep the file's line endings. On Windows, a diff where every line changed usually means line endings flipped between LF and CRLF. Check `.gitattributes` and the editor's `files.eol`, and undo the flip before going on.

Do not add a formatter config as part of a feature. Suggest it as its own change.

## Rule 7. When editor settings and CLI configs disagree

The CLI configs and CI win. What fails a build is what the scripts and the pipeline run, while `.vscode/settings.json` only shows what someone's editor does.

- `editor.codeActionsOnSave` turns on `source.organizeImports`, but ESLint has an import order rule that wants a different order. Follow the ESLint rule.
- `editor.defaultFormatter` is Prettier, but `biome.json` exists and CI runs `biome ci`. Biome is the formatter.
- The editor formats with tabs, but `.prettierrc` says spaces. Prettier's config wins for files Prettier formats.

Mention the mismatch in your report. Do not fix the editor settings unless the user asks.

## Rule 8. Report what you ran

End with a short tooling section in the report.

- The commands you ran and what they returned.
- Warnings or errors your change added, compared with the baseline. A new warning counts even when the exit code was 0.
- Problems that were already there and that you left alone.
- Every suppression you added, with its reason.
- Any check you could not run, and why (a missing tool, no script, a broken config).

## Check

- [ ] Read `.editorconfig`, `.vscode/settings.json`, the lint and format configs, `tsconfig.json`, `package.json` scripts, hooks and CI before the first edit.
- [ ] Recorded a baseline for the files you planned to change.
- [ ] Called every tool through the runner the lockfile names.
- [ ] Ran the fixer and formatter on changed files only, then the check commands and the type check.
- [ ] `git diff --stat` shows no file you did not mean to change.
- [ ] No new disable comment, or each one is on one line with a reason and fixing was not possible.
- [ ] No config, ignore file, hook or CI file was loosened to make the change pass.
- [ ] Imports, names, exports and quotes match the neighboring files.
- [ ] The report lists commands, new warnings, old problems left alone and suppressions.

## Related

- [../ship-it/pre-commit-hooks.md](../ship-it/pre-commit-hooks.md), git hooks and lint-staged, what runs on commit and how to work with hooks a repo already has.
- [../verify-work/code-health-checks.md](../verify-work/code-health-checks.md), lint and type check commands, running every checker with true exit codes.
- [../code-review/test-gate-integrity.md](../code-review/test-gate-integrity.md), weakened gates and suppression comments, why loosening a check is a finding.
- [scope-and-reach.md](scope-and-reach.md), surgical diffs, keeping a change to the files it needs.
- [simplification.md](simplification.md), readable code, cleanups that stay inside the change.
- [../ui-quality/frontend-tooling-setup.md](../ui-quality/frontend-tooling-setup.md), new project setup, current lint, format and editor configs for a JS or TS front end.
