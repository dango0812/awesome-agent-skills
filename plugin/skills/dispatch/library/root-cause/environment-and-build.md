# Environment, dependency and build problems

How to debug failures that depend on where the code runs, such as works on my machine, a broken install, a stale build, a version mismatch, config that differs between environments, and build or type errors.

Keywords: works on my machine, environment difference, dependency, lockfile, node_modules, version mismatch, stale build, build error, build failure, type error, typescript error, module not found, import error, environment variable, config, line endings, crlf, case sensitive path, time zone, locale, encoding, 환경 차이, 내 컴퓨터에서는 됨, 빌드 오류, 빌드 실패, 타입 에러, 의존성 문제, 버전 차이, 모듈을 찾을 수 없음, 환경 변수

## First, compare the two environments

When it works in one place and fails in another, the cause is a difference. List the differences before reading code. Do not decide in advance that one cannot matter.

| Compare | How |
|---|---|
| Runtime version | `node -p "process.version"`, `python --version`, the version file the project pins (`.nvmrc`, `.python-version`, `engines` in `package.json`) |
| `OS` and architecture | `node -p "process.platform + ' ' + process.arch"` |
| Which interpreter runs | `python -c "import sys; print(sys.executable)"`, `where python` in PowerShell or `which python` in Git Bash |
| Installed dependency versions | `npm ls <name>`, `npm explain <name>` (why it is installed), `python -m pip show <name>`, `python -m pip check` |
| Lockfile | `git diff --stat good bad -- package-lock.json` and the same for other lockfiles |
| Environment variables | Names that are set, never their values. See `logging-and-probes.md` |
| Config files and their precedence | Print the final merged config the app actually uses |
| Data | Empty database versus real data, a migration not yet run, seed data |
| Locale, time zone, encoding | `Intl.DateTimeFormat().resolvedOptions()`, `TZ`, the default file encoding |
| File system | Case sensitivity, path separators, line endings, permissions |
| Network | Proxy, firewall, `localhost` resolving to `IPv6` or `IPv4`, `DNS` |

All the commands above were run when this was written with Node 24 and Python 3.12, except `where` and `which`, which are standard.

Then apply the differences one at a time, or half at a time, from the failing side to the working side until it breaks. See `bisecting.md`.

## Stale state hides the truth

Before reading code, rule out stale copies.

- A cached build. Delete the build output and build again. Most tools have a clean command. List what git ignores with `git status --ignored`, and preview what a clean would remove with `git clean -ndX` (the `-n` makes it a dry run, checked here). Never run a real clean without that preview, because it deletes untracked files.
- An old install. Reinstall from the lockfile with `npm ci` (removes `node_modules` and installs exactly the lockfile) or recreate the virtual environment.
- A memoized value or a long-lived process. Restart the dev server, the watcher and the test runner in watch mode.
- A browser or `CDN` copy. A hard reload, the disable cache box in DevTools, a new private window, a cache-busting query.
- An old container image or a layer cache.

If a clean rebuild fixes it, that is evidence, not the end. Find out why the stale state happened (a missing dependency in a build graph, a cache key that ignores a file) so it does not come back.

## Dependencies

- A transitive dependency changed under a range like `^1.2.0` when the lockfile was regenerated. Compare `npm ls <name>` on both sides.
- Two copies of one library loaded at once (two versions of React, two of a database driver) cause errors that make no sense, such as `instanceof` failing on an object of the right class. `npm ls <name>` shows the duplicates.
- Peer dependency mismatches. Read the install warnings. They are often the real message.
- Native modules built for another runtime version or architecture. Errors mention `NODE_MODULE_VERSION`, or the module fails to load. Rebuild them, or reinstall after switching the runtime.
- Python packages installed into a different interpreter than the one running. Use `python -m pip`, not a bare `pip`, so they match.
- A dependency released a breaking change in a minor version. Read its changelog for the versions between good and bad.

## Build failures

| Kind | What to check |
|---|---|
| Type error | Read the first error at its file and line. Later errors are often caused by the first. Check the types at the cited location and what feeds them |
| Import or module error | The module is installed, the export name matches (default versus named), the path and its case are right, the file extension matches what the module system expects |
| Config error | Syntax and schema of the build config. A recent change to it. A plugin version that changed its options |
| Dependency error | The lockfile and `package.json` agree, install ran, peer dependency warnings |
| Environment error | Runtime version, `OS` differences, memory limit of the build machine |

For type errors.

- Run the type checker alone (`npx tsc --noEmit` in TypeScript) to separate type errors from bundler errors.
- An error that appeared after a dependency upgrade often comes from that package's new type definitions. Compare the versions of the `@types` packages too.
- Do not silence it with `any`, `@ts-ignore` or a cast to make the build pass. That hides a mismatch that will fail at runtime. Fix the type at its source, or report why it cannot be done now.

## Things that differ between Windows, macOS and Linux

- Case sensitivity. Windows and macOS file systems usually ignore case, Linux does not. In one test on Windows, a file written as `Case.txt` was found as `case.txt`. An import with the wrong case works locally and fails in a Linux `CI` or container.
- Line endings. Git on Windows may convert `LF` to `CRLF` on checkout (`core.autocrlf` was `true` here). Shell scripts with `CRLF` fail on Linux with odd errors such as `bad interpreter`. Snapshot tests and hashes differ. A `.gitattributes` file with `* text=auto eol=lf` or per type rules makes it consistent.
- Path separators and drive letters. Build paths with the platform's path functions, not string concatenation. A `C:/...` path is not a valid `ESM` import specifier in Node. Convert it with `pathToFileURL`.
- Shells. A script written for Bash may run under PowerShell or `cmd` on Windows. Environment variable syntax, quoting and globbing differ.
- Time zone in Git Bash. In one test on Windows, `TZ=America/New_York node ...` in Git Bash did not reach Node (it still used Seoul time), while `$env:TZ='America/New_York'` in PowerShell did. Set it in PowerShell, or inside the program before the first date call.
- Default text encoding. On this Korean Windows machine, Python's `open()` used `cp949` by default. `python -X utf8` or `PYTHONUTF8=1` switched it to `utf-8` (both checked). Always pass `encoding='utf-8'` when reading or writing text.
- Locale. Sorting, number formats and date formats follow the locale (`ko-KR` here). Tests that compare formatted strings break on machines with another locale. Pin the locale in tests.
- File locks. Windows does not let you delete or rename a file another process holds open, which causes `EBUSY` or `EPERM` during cleanup or reinstall.

## Environment variables and config

- A variable set in one shell is not set in another. Variables in a `.env` file are not loaded unless something loads them. Node 24 can load one with `node --env-file=.env app.js` (checked here). Many frameworks load their own `.env` files with their own precedence.
- `CI` systems inject their own variables and may not pass secrets to pull requests from forks.
- Print which config sources were read and which value won, without printing secrets.

## After the fix

- Pin what drifted. A runtime version file, an exact lockfile in the repo, `engines` in `package.json`.
- Make the difference fail loudly next time. A startup check that the runtime version is supported, that required variables are set, and that the database schema is at the expected version.
- Write down the environment detail in the report, since the next person will hit the same difference.

## Related

- [ci-failures.md](ci-failures.md): passes locally fails in ci, differences in the pipeline environment.
- [crashes-and-errors.md](crashes-and-errors.md): module not found, reading the error first.
- [bisecting.md](bisecting.md): config, halving the differences between environments.
- [wrong-output.md](wrong-output.md): time zone, locale and encoding bugs in results.
- [../handoff/agent-first-clis.md](../handoff/agent-first-clis.md): exit code, using tools reliably in scripts.
- [../ship-it.md](../ship-it.md): deploy, release and environment configuration.
