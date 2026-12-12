# Frontend tooling setup

How to set up linting, formatting, editor settings, type checking, git hooks and CI checks for a Next.js 16, React 19 and Tailwind v4 repo with the configs those tools expect today.

Keywords: eslint, eslint.config.mjs, flat config, typescript-eslint, eslint-config-next, prettier, prettier-plugin-tailwindcss, biome, oxlint, .vscode, settings.json, extensions.json, editorconfig, format on save, lint-staged, husky, lefthook, tsconfig, strict mode, 린트, 포맷터, 코드 포맷, 코드 스타일, 에디터 설정, 프리티어, 이에스린트, 린트 설정, 타입스크립트 설정

## When to open this

- You are starting a new Next.js or React repo, or `create-next-app` just ran and you want the rest of the tooling.
- You are upgrading to Next.js 16 and `next lint` or a `.eslintrc.*` file stopped working.
- You need to choose between ESLint with Prettier, Biome, or Oxlint in front of ESLint.
- You want to commit `.vscode` settings so the whole team formats the same way.
- You are working in a repo that already has tooling. Follow what is there instead, using [../lean-code/follow-project-tooling.md](../lean-code/follow-project-tooling.md).

Everything below was checked against the official docs of each tool in December 2026. Before copying a config, check the installed major versions in `package.json`. Option names change between majors.

## What changed recently

- Next.js 16 removed `next lint` and the `eslint` option in `next.config`. You run the ESLint CLI directly. A codemod exists to migrate from `next lint`.
- `eslint-config-next` now ships flat config. It supports ESLint 9 and ESLint 10.
- ESLint flat config (`eslint.config.mjs`) is the only format in ESLint 10. `defineConfig` and `globalIgnores` come from `eslint/config`.
- typescript-eslint recommends `projectService` over the older `project` option for typed linting.
- `eslint-plugin-react-hooks` puts the React Compiler checks (`purity`, `refs`, `immutability`, `set-state-in-effect` and others) in its recommended preset. They are useful even if the app does not use the compiler yet.
- `prettier-plugin-tailwindcss` needs a `tailwindStylesheet` option for Tailwind v4, because v4 keeps its theme in CSS instead of `tailwind.config.js`.
- Current VS Code names the workspace TypeScript setting `js/ts.tsdk.path`. The old `typescript.tsdk` key is deprecated.

## Pick one stack

| Stack | Choose it when | What it costs |
|---|---|---|
| ESLint with `eslint-config-next`, typescript-eslint and Prettier | The default for Next.js. You want the Next rules, the React Compiler checks and typed rules like `no-floating-promises`. | Two tools, more config, typed linting adds time. |
| Biome 2 | You want one fast tool for lint, format and import sorting, and its rule set covers what you need. | Not every ESLint plugin rule exists in Biome, and its formatter output is close to Prettier's but not identical. |
| Oxlint in front of ESLint | A large repo where ESLint is slow. Oxlint runs first and ESLint keeps only the rules Oxlint lacks. | Still two linters to configure. |

Pick one formatter. Prettier and the Biome formatter on the same files will fight over every save. Before moving to Biome, list the rules you depend on (Next rules, React Compiler checks, typed rules) and confirm Biome has them.

## ESLint with Next.js 16

Install.

```bash
pnpm add -D eslint eslint-config-next eslint-config-prettier
```

`eslint.config.mjs`

```js
import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'
import prettier from 'eslint-config-prettier/flat'

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // Typed rules. nextTs already loads the typescript-eslint parser and plugin.
    files: ['**/*.{ts,tsx,mts,cts}'],
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      '@typescript-eslint/no-floating-promises': 'error',
      '@typescript-eslint/no-misused-promises': 'error',
      '@typescript-eslint/await-thenable': 'error',
    },
  },
  prettier,
  globalIgnores(['.next/**', 'out/**', 'build/**', 'next-env.d.ts']),
])
```

What each part does.

- `eslint-config-next/core-web-vitals` is the base Next config (Next, React and React Hooks rules) with the rules that affect Core Web Vitals raised to errors. It is what `create-next-app` uses.
- `eslint-config-next/typescript` adds typescript-eslint's `recommended` rules. Those are not typed rules.
- The third block turns on typed linting with `projectService`, which asks TypeScript for type information using the nearest `tsconfig.json`, the same way the editor does. `tsconfigRootDir` is the fallback for setups where ESLint guesses the root wrong. Then it enables typed rules by name. Add more as the team agrees on them.
- `eslint-config-prettier/flat` turns off ESLint rules that clash with Prettier. It must come after the configs it overrides. Put your own rule blocks after it if they touch anything it disables.
- `globalIgnores` repeats the ignores `eslint-config-next` already has, so you can see and extend them.
- `eslint-config-next` already includes the `eslint-plugin-react-hooks` recommended rules. Do not add the plugin again.

Typed linting has a cost. TypeScript has to build the project before ESLint can lint, which takes seconds on a small app and longer on a big one. Editors cache this, so the cost shows up in full CLI runs. ESLint's `--cache` does not track dependencies between files, so typed rules can report stale results with it. Leave `--cache` off in CI.

TypeScript 7 note. `typescript-eslint` still needs the TypeScript 6 compiler API. Installing TypeScript 7 directly as `typescript` makes the ESLint config fail to load. The Next.js ESLint docs show a `package.json` alias that keeps TypeScript 6 for lint tools while `tsc` runs 7.

### Without Next.js (Vite or another React setup)

```bash
pnpm add -D eslint @eslint/js typescript-eslint eslint-plugin-react-hooks eslint-config-prettier
```

```js
// eslint.config.mjs
import js from '@eslint/js'
import { defineConfig, globalIgnores } from 'eslint/config'
import tseslint from 'typescript-eslint'
import reactHooks from 'eslint-plugin-react-hooks'
import prettier from 'eslint-config-prettier/flat'

export default defineConfig([
  globalIgnores(['dist/']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommendedTypeChecked,
      reactHooks.configs.flat.recommended,
    ],
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
  prettier,
])
```

typescript-eslint's presets are `recommended`, `strict` and `stylistic`, each with a `TypeChecked` version that adds typed rules. If you lint plain `.js` files with typed presets, add a block for `**/*.js` that extends `tseslint.configs.disableTypeChecked`. `reactHooks.configs.flat['recommended-latest']` turns on the newest experimental compiler rules.

To check that no ESLint rule fights Prettier, run `pnpm exec eslint-config-prettier src/app/page.tsx`. It exits 2 when it finds a conflict.

## Prettier 3 with Tailwind v4

```bash
pnpm add -D prettier prettier-plugin-tailwindcss
```

`.prettierrc.json`

```json
{
  "plugins": ["prettier-plugin-tailwindcss"],
  "tailwindStylesheet": "./src/app/globals.css",
  "tailwindFunctions": ["cn", "cva", "clsx"]
}
```

- Leave Prettier's style options at their defaults unless the team has a reason to change them. Each option is one more thing to argue about.
- `tailwindStylesheet` points at the CSS file that has `@import "tailwindcss"`. The path resolves from the Prettier config file. Without it, the plugin cannot read your v4 theme.
- `tailwindFunctions` sorts classes inside calls to those helpers too. Match it to the helpers the project really uses.
- The plugin must be the last entry in `plugins`. Recent versions need Prettier 3 and are ESM only.

`.prettierignore`

```gitignore
.next
out
build
coverage
next-env.d.ts
pnpm-lock.yaml
```

Prettier already skips `node_modules` and follows `.gitignore` when you run it from the folder that holds it.

## The Biome 2 alternative

```bash
pnpm add -D -E @biomejs/biome
pnpm biome init
```

`-E` pins the exact version, which matters because formatter output can shift between releases. `biome init` writes a `biome.json` with the schema URL for the installed version. Keep that URL and edit the rest.

`biome.json`

```json
{
  "$schema": "https://biomejs.dev/schemas/2.6.10/schema.json",
  "vcs": {
    "enabled": true,
    "clientKind": "git",
    "useIgnoreFile": true,
    "defaultBranch": "main"
  },
  "files": { "ignoreUnknown": false },
  "formatter": { "enabled": true, "indentStyle": "space" },
  "linter": {
    "enabled": true,
    "rules": { "preset": "recommended" }
  },
  "javascript": { "formatter": { "quoteStyle": "single" } },
  "css": { "parser": { "tailwindDirectives": true } },
  "assist": {
    "enabled": true,
    "actions": { "source": { "organizeImports": "on" } }
  }
}
```

- `vcs.useIgnoreFile` makes Biome skip what `.gitignore` skips. It is off by default.
- Linter domains turn on rule groups for frameworks found in your dependencies, such as `next` and `react`. Set them under `linter.domains` only to change that.
- `css.parser.tailwindDirectives` lets Biome parse Tailwind v4 directives like `@theme` and `@apply`.
- Tailwind class sorting is the `useTailwindSortedClasses` rule. It is still in the nursery group, so enable it by name if you want it.
- Commands. `biome check` runs format, lint and import sorting. `biome check --write` applies safe fixes. `biome check --write --staged` does that for staged files only. `biome ci` is the CI form, with no write mode and GitHub annotations.
- Moving from an existing setup, `biome migrate eslint --write` and `biome migrate prettier --write` copy what they can. Rules from ESLint plugins are not carried over, so recheck that list by hand.

## Oxlint in front of ESLint

```bash
pnpm add -D oxlint eslint-plugin-oxlint
pnpm exec oxlint --init
```

`oxlint --init` writes `.oxlintrc.json`. Then make ESLint skip the rules Oxlint already checks, by adding this as the last entry of `eslint.config.mjs`.

```js
import oxlint from 'eslint-plugin-oxlint'

export default defineConfig([
  // ...the configs above
  ...(await oxlint.buildFromConfigFile('./.oxlintrc.json')),
])
```

And run Oxlint first in the script, so the fast linter fails fast.

```json
{ "scripts": { "lint": "oxlint && eslint ." } }
```

The Oxlint docs also offer `@oxlint/migrate` to convert an ESLint config and replace ESLint entirely. For most Next.js apps, keeping ESLint for the Next and React Compiler rules is the safer start.

## .editorconfig

```ini
root = true

[*]
charset = utf-8
end_of_line = lf
indent_style = space
indent_size = 2
insert_final_newline = true
trim_trailing_whitespace = true

[*.md]
trim_trailing_whitespace = false
```

This covers files no formatter touches and editors other than VS Code. Prettier reads `end_of_line`, `indent_style`, `indent_size` and `max_line_length` from it, and a Prettier config overrides them. Markdown keeps trailing spaces because two of them mean a line break there. VS Code needs the EditorConfig extension to read this file.

Add `.gitattributes` with `* text=auto eol=lf` as well, so git and the formatter agree on line endings on Windows.

## Committed .vscode settings

Commit two files so every teammate gets the same save behavior.

`.vscode/settings.json` for the ESLint and Prettier stack.

```json
{
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": "explicit"
  },
  "files.eol": "\n",
  "files.insertFinalNewline": true,
  "files.trimTrailingWhitespace": true,
  "js/ts.tsdk.path": "node_modules/typescript/lib",
  "files.associations": { "*.css": "tailwindcss" },
  "editor.quickSuggestions": { "strings": "on" },
  "tailwindCSS.classFunctions": ["cn", "cva", "clsx"]
}
```

`.vscode/extensions.json`

```json
{
  "recommendations": [
    "dbaeumer.vscode-eslint",
    "esbenp.prettier-vscode",
    "bradlc.vscode-tailwindcss",
    "editorconfig.editorconfig"
  ]
}
```

What the settings do.

- `editor.defaultFormatter` with `editor.formatOnSave` makes Prettier format on save. For a single language, put the setting in a block such as `"[typescriptreact]": { "editor.defaultFormatter": "esbenp.prettier-vscode" }`.
- `source.fixAll.eslint` set to `"explicit"` applies ESLint fixes when you save by hand, not on auto save. `"always"` also runs on auto save.
- Leave out `source.organizeImports` when ESLint or Prettier owns import order. The TypeScript action and the lint rule will reorder each other's work.
- `js/ts.tsdk.path` tells VS Code where the project's TypeScript is. Each person still has to run "TypeScript: Select TypeScript Version" and pick "Use Workspace Version" once. That also turns on the Next.js TypeScript plugin. Older VS Code releases read `typescript.tsdk` instead.
- `files.associations` opens CSS in the Tailwind language mode, and `editor.quickSuggestions` for strings gives class completion inside JSX attributes. `tailwindCSS.classFunctions` adds completion inside helper calls.
- With Biome instead, use `"editor.defaultFormatter": "biomejs.biome"` and `"source.fixAll.biome"` plus `"source.organizeImports.biome"` in `codeActionsOnSave`, and recommend `biomejs.biome` instead of the ESLint and Prettier extensions.

What not to commit.

- Personal taste, such as theme, font, zoom, minimap and keybindings.
- Absolute paths or anything tied to one machine.
- Tokens, API keys or URLs with credentials, including inside `launch.json`.
- `git.path` and `terminal.external.*`. VS Code ignores these in workspace settings anyway.

To commit only the shared files, add this to `.gitignore`.

```gitignore
.vscode/*
!.vscode/settings.json
!.vscode/extensions.json
```

## tsconfig strict options

Keep what `create-next-app` generated, including the `next` plugin, `paths` and `include`, and make sure `compilerOptions` has these.

```json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitOverride": true,
    "verbatimModuleSyntax": true,
    "module": "esnext",
    "moduleResolution": "bundler"
  }
}
```

| Option | What it buys | What it costs |
|---|---|---|
| `strict` | Turns on the whole strict family, including `strictNullChecks`, `noImplicitAny` and `useUnknownInCatchVariables`. Future TypeScript versions may add checks under it. | Many errors when switched on in old code. Free in a new repo. The tsconfig reference now lists it as on by default, but writing it out keeps the intent visible. |
| `noUncheckedIndexedAccess` | Reads from arrays and index signatures include `undefined`, so `items[0]` and `record[key]` must be checked. Catches real out-of-range bugs. Not part of `strict`. | More narrowing code. Every `arr[i]` needs a guard or a non-empty type. |
| `noImplicitOverride` | A subclass method that overrides a parent method must say `override`, so renaming the parent breaks loudly. | Little in a React app, which has few classes. |
| `verbatimModuleSyntax` | Imports and exports without `type` are kept and those with `type` are removed, so what you write is what ships. It also turns on `isolatedModules`. | Type-only imports must say `import type`. Existing code needs a sweep, and typescript-eslint's `consistent-type-imports` rule can find them. |
| `moduleResolution: "bundler"` | Resolves like Next.js and Vite do, supports `package.json` `exports` and `imports`, and needs no file extensions on relative imports. | Must be paired with `module` set to `esnext` or `preserve`. Scripts that Node runs directly, without a bundler, need their own config. |

`exactOptionalPropertyTypes` is stricter still. It forbids assigning `undefined` to an optional property that was not declared to accept it, and often clashes with library types. Turn it on only if the team wants it.

## Git hooks on staged files

Hooks keep unformatted code out of commits. The rules for working with hooks, and why CI stays the real gate, are in [../ship-it/pre-commit-hooks.md](../ship-it/pre-commit-hooks.md). The setup for this stack follows.

### Husky and lint-staged

```bash
pnpm add -D husky lint-staged
pnpm exec husky init
```

`husky init` creates `.husky/pre-commit` and sets the `prepare` script. Replace the hook body with one line.

```sh
pnpm exec lint-staged
```

`lint-staged.config.mjs`

```js
export default {
  '*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}': [
    'eslint --fix --max-warnings=0 --no-warn-ignored',
    'prettier --write',
  ],
  '*.{json,jsonc,css,md,mdx,yml,yaml}': 'prettier --write',
}
```

- lint-staged appends the staged file paths to each command and stages the fixes it makes.
- `--no-warn-ignored` keeps ESLint quiet about staged files its config ignores, which would otherwise trip `--max-warnings=0`.
- Type checking needs the whole project, so never pass file names to `tsc`. If you want it in the hook, use a function that ignores the file list, `'*.{ts,tsx}': () => 'tsc --noEmit'`. It is usually better in pre-push or CI, since it is slow.
- With Biome, the hook line is `pnpm exec biome check --write --staged` and lint-staged is not needed.

### Lefthook instead

```bash
pnpm add -D lefthook
pnpm exec lefthook install
```

`lefthook.yml`

```yaml
pre-commit:
  jobs:
    - name: eslint
      glob:
        - "*.js"
        - "*.jsx"
        - "*.ts"
        - "*.tsx"
      run: pnpm exec eslint --fix --no-warn-ignored {staged_files}
      stage_fixed: true

    - name: prettier
      run: pnpm exec prettier --write --ignore-unknown {staged_files}
      stage_fixed: true
```

`stage_fixed` stages what the tool changed. Do not add `parallel: true` here, because both jobs write the same files.

## package.json scripts

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint .",
    "lint:fix": "eslint . --fix",
    "format": "prettier . --write",
    "format:check": "prettier . --check",
    "typecheck": "next typegen && tsc --noEmit",
    "test": "vitest run",
    "check": "pnpm format:check && pnpm lint && pnpm typecheck && pnpm test",
    "prepare": "husky"
  }
}
```

- `next typegen` writes the route type helpers (`PageProps`, `LayoutProps`, `RouteContext`) and `next-env.d.ts`. A fresh CI checkout has neither, so `tsc` alone would fail there.
- `check` is the one command a person or an agent runs before pushing. Swap `vitest run` for the project's test runner.
- With Biome, `check` becomes `biome check && pnpm typecheck && pnpm test`, and a `fix` script runs `biome check --write`.
- Do not keep `next lint` in scripts. It is gone in Next.js 16.

## CI order

Run the cheapest checks first, so a formatting slip fails in seconds instead of after a full build.

```yaml
      - run: pnpm install --frozen-lockfile
      - run: pnpm format:check
      - run: pnpm lint
      - run: pnpm typecheck
      - run: pnpm test
      - run: pnpm build
```

- With Biome, `pnpm exec biome ci .` replaces the first two check steps.
- `next build` also fails on type errors by default. The separate `typecheck` step gives a clearer and earlier failure. Never set `typescript.ignoreBuildErrors` unless type checks run somewhere else in the pipeline.
- The pipeline structure, caching and branch protection are in [../ship-it/ci-pipelines.md](../ship-it/ci-pipelines.md).

## Common mistakes

- Keeping `next lint`, a `.eslintrc.*` file or the `eslint` key in `next.config` after moving to Next.js 16.
- Importing `eslint-config-prettier` without `/flat`, or placing it before the configs it should switch off.
- Adding `eslint-plugin-react-hooks` on top of `eslint-config-next`, which already includes it.
- Leaving out `tailwindStylesheet` on Tailwind v4, or listing the Tailwind plugin before other Prettier plugins.
- Running Prettier and the Biome formatter on the same files.
- Committing personal editor settings, or leaving `source.organizeImports` on when a lint rule owns import order.
- Passing staged file names to `tsc`, or putting a slow full type check in pre-commit.
- Installing TypeScript 7 as `typescript` while typescript-eslint still needs the TypeScript 6 API.
- Formatting the whole repo in the same commit as the tooling change and a feature. Land the tooling, then the one-time format, each in its own commit.

## Check

- [ ] One linter setup and one formatter, chosen on purpose.
- [ ] `eslint.config.mjs` uses `defineConfig`, spreads the Next configs, sets `projectService` for typed rules and ends with `eslint-config-prettier/flat` (or the Oxlint block after it).
- [ ] No `next lint`, `.eslintrc.*` or duplicate React Hooks plugin remains.
- [ ] `.prettierrc.json` lists `prettier-plugin-tailwindcss` last and sets `tailwindStylesheet` to the CSS entry.
- [ ] `.editorconfig` and `.gitattributes` agree on LF.
- [ ] `.vscode/settings.json` and `.vscode/extensions.json` are committed and hold nothing personal or secret.
- [ ] `tsconfig.json` has `strict`, `noUncheckedIndexedAccess`, `noImplicitOverride`, `verbatimModuleSyntax` and `moduleResolution: "bundler"`, or the team decided against one with a reason.
- [ ] The pre-commit hook runs only on staged files and finishes in seconds.
- [ ] `lint`, `format`, `format:check`, `typecheck` and `check` scripts exist and pass on a clean checkout.
- [ ] CI runs format check, lint, typecheck, test and build in that order.

## Related

- [../lean-code/follow-project-tooling.md](../lean-code/follow-project-tooling.md), existing repo tooling, how to find and obey the configs once they exist.
- [../ship-it/pre-commit-hooks.md](../ship-it/pre-commit-hooks.md), husky and lint-staged, rules for working with hooks and the Python pre-commit framework.
- [../ship-it/ci-pipelines.md](../ship-it/ci-pipelines.md), quality gate, the pipeline that runs these scripts on every change.
- [frontend-project-structure.md](frontend-project-structure.md), folders and path aliases, where the code these tools check lives.
- [frontend-engineering.md](frontend-engineering.md), front-end architecture, the decisions this tooling supports.
- [frontend-naming-and-types.md](frontend-naming-and-types.md), names and types, conventions no linter enforces.
