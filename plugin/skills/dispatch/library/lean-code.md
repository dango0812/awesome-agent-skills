# lean-code

Writes or changes code with the least new code that fully solves the task, and leaves nothing it broke behind.

## Core

- Touch only what the task needs. Every changed line traces back to the request.
- Before writing, list every place the change must reach. Callers, tests, fixtures, mocks, config, exports, docs.
- Take the first option that fully works. Need nothing, reuse the codebase, use the platform, use an installed dependency, and only then write new code. The ladder trims code, not the product. It never drops the framework, the design or the motion a new interface needs.
- No abstraction, option, config or error handling for a case that does not exist yet.
- Never cut validation at trust boundaries, security, data safety, accessibility, or anything the user asked for.
- Finish the job. Update what the change breaks and leave a test behind for new logic.

## Topics

Full detail lives in [lean-code/index.md](lean-code/index.md). Open only the files the task needs.

- [scope-and-reach](lean-code/scope-and-reach.md). Framing the change, the reach map, non-goals and surgical diffs. Open at the start of any change to existing code.
- [choosing-the-approach](lean-code/choosing-the-approach.md). The ladder, confirming APIs exist, dependency and technology choice. Open before new code or a new package.
- [worked-examples](lean-code/worked-examples.md). Tested before and after examples of lean rewrites and their traps. Open for a concrete model.
- [implementation-slices](lean-code/implementation-slices.md). Thin slices, keeping green, story size and feature flags. Open for work across several files or layers.
- [interfaces-and-contracts](lean-code/interfaces-and-contracts.md). Errors, pagination, versioning, breaking changes and idempotency. Open when touching a public surface.
- [refactoring-safely](lean-code/refactoring-safely.md). Behavior boundary, one move at a time, parallel change and codemods. Open for restructuring.
- [simplification](lean-code/simplification.md). Signals, traps, protected blocks and finding code worth sharing. Open to make working code easier to read.
- [module-design](lean-code/module-design.md). Deep modules, seams, design it twice, boundary checks and architecture choice. Open for new modules or an architecture review.
- [domain-modeling](lean-code/domain-modeling.md). Glossary, decision records and keeping docs true. Open for fuzzy terms or a hard-to-reverse decision.
- [migrations-and-deprecation](lean-code/migrations-and-deprecation.md). Deprecation, expand and contract, backfills, reconciliation and rollback. Open before removing or reshaping anything others use.
- [porting-and-modernizing](lean-code/porting-and-modernizing.md). Sliced ports with parity tests and stale pull requests. Open for a rewrite or an old PR.
- [prototyping](lean-code/prototyping.md). Throwaway logic demos and UI variants. Open when trying beats arguing.
- [debt-and-cost-audit](lean-code/debt-and-cost-audit.md). Repo audits, the shortcut ledger, stale flags and debt ranking. Open for audits and debt planning.
- [follow-project-tooling](lean-code/follow-project-tooling.md). Finding the repo's formatter, linter and editor settings and running them on changed files only. Open before editing code in a repo you haven't worked in.
- [backend-route-handlers-and-actions](lean-code/backend-route-handlers-and-actions.md). One pipeline for route handlers and server actions, limits, streaming and background work. Open when adding or changing an endpoint or server action.
- [backend-postgres-access](lean-code/backend-postgres-access.md). Pooled connections, parameterized and user-scoped queries, transactions, paging and migrations. Open when setting up a database client or writing a query.
- [backend-auth-and-sessions](lean-code/backend-auth-and-sessions.md). Password hashing, session tokens and cookies, CSRF, throttling and auth libraries. Open when building login or sessions.
- [backend-ai-features](lean-code/backend-ai-features.md). Server-side model calls with validated structured output, tool use limits, timeouts, streaming, cost and evals. Open when a feature sends data to an LLM and uses the reply.
- [backend-files-and-storage](lean-code/backend-files-and-storage.md). Private storage with an owning row, uploads, type checks, authorized downloads and deletion. Open when users upload, view or delete files.

## When to use

- Writing new code, changing behavior, adding a small feature or an integration, a refactor or a cleanup.
- With `root-cause` on a bug. That card finds the cause, this one shapes the fix. With `test-first` for the tests.
- With `ui-quality` on interface work. This card covers the code, that one the look, the states and access.
- Not for a bug whose cause is still unknown (`root-cause`) or for judging someone else's diff (`code-review`).

## Steps

### 1. Frame the change

1. Read the task, the code it touches and how neighboring code solves similar problems. Read the project instruction files, the contributing guide and the lint config for conventions.
2. Map the reach. Search for every caller and every use of each function, type, export, route, environment variable and config key you will change. Write the list. Callers, tests, fixtures, mocks, types, docs, serialized formats, migrations, other packages in the repo.
3. Ask what the change could break for users. Data it could destroy or expose, callers that stop working, behavior someone relies on. Assume any observable behavior has a user, including error text, ordering and timing.
4. State your assumptions. If the request reads two ways, write both, settle it from the context, and name the reading you took in the report. Ask only in an interactive session when a wrong guess is costly.
5. Turn the request into checks you can run. Add validation becomes these bad inputs are rejected with this message and these good ones pass. Refactor X becomes the same tests pass before and after, untouched. Fix the bug becomes this test that reproduces it now passes.
6. Write the non-goals. The features, options and cleanups you will deliberately not do.

### 2. Choose the approach

Walk this ladder and take the first rung that fully works.

1. Does it need to exist at all? Skip features, options and flexibility nobody asked for, and name what you skipped in one line. A vague request gets the smallest version that does the core job.
2. Is it already in this codebase? A helper, a component, a service, a pattern. Use it the way the surrounding code does. A house component beats a native widget.
3. Is it in the standard library or the platform? Use that, unless the project wraps it in its own helper.
4. Is it in a dependency that is already installed? Use that. Never add a dependency for a few lines. When a new one is truly needed, check its size, its maintenance, its license and its known vulnerabilities, and say why in the report.
5. Otherwise write the minimum code that works, in the layer that owns the behavior.

Tie breakers.

- Between two options of equal size, take the one that is correct on the edge cases.
- The smallest diff wins only once you know everything it must reach. A cramped patch that duplicates a guard, fixes one caller or puts logic in the wrong layer is not lean, it is debt.
- When the current structure blocks a clean fix, a focused refactor is part of the job. Do it first, in its own commit, then add the behavior.

### 3. Build in thin slices

1. Order the slices. Vertical slices by default, one complete path through every layer the feature needs. Riskiest piece first when one part is uncertain. Contract first when two sides are built in parallel.
2. For each slice, write it, run the focused tests, run the build or the type check, then move on. Never write more than about a hundred lines without running something.
3. Keep the project building and the existing tests green after every slice.
4. One logical change per slice. A refactor, a feature and a formatting pass never share a slice.
5. Work that must merge before it is finished goes behind a flag that defaults to off. New options default to the safe behavior.
6. Keep every slice easy to revert. A schema change gets its rollback.

### 4. Rules while writing

- Match the style that is there, even where you would do it differently. Quotes, naming, error handling, how deep the type annotations go.
- No drive-by edits. Do not reformat, rename, reorder imports, modernize syntax or rewrite comments you did not need to touch. Put them in the report as noticed but not touched.
- Clean up only your own mess. Remove the imports, variables and functions your change left unused. Mention older dead code, do not delete it.
- Code you move or merge keeps its validation and its error handling.
- Keep values in the form the platform hands you. No wrapper, type conversion or class that adds nothing.
- Three similar lines beat an early abstraction. Extract on the third real use, not the first imagined one.
- Clear beats clever. A one-liner the reader has to decode is not short. Prefer guard clauses and plain if and else over nested ternaries.
- Comment only the why the code cannot show. A known shortcut gets one line naming its limit and when to upgrade it.
- On a bug, search every caller of the function you touch and fix the cause once in the shared code, not in the one caller that reported it.

### 5. Interfaces and public surface

When the change adds or alters something other code calls, an endpoint, a module boundary, component props, a CLI.

- Write the contract before the code. Inputs, outputs, errors, what is safe to retry.
- Add rather than modify. New fields are optional. Never change a field type or remove a field without a version or a deprecation path.
- One error shape everywhere. Do not mix throwing, returning null and returning error objects across the same surface.
- Validate where outside data enters. Request handlers, form handlers, environment loading, third party responses and model output. Code behind that line trusts the parsed, typed value.
- List endpoints paginate from day one.
- A state-changing call that can be retried needs an idempotency key derived from the intent, never from the attempt. Claim it with a unique constraint, never a check followed by an insert. The same key with a different payload fails loudly.
- A timeout is an unknown outcome, not a failure. Record the intent before calling out so a crash leaves evidence.

### 6. Refactors and simplification

- Fix the behavior boundary first. Outputs, errors, side effects, ordering and the public interface stay identical. Run the tests before you start, and they must be green.
- Find out why the code exists before removing it. Read the history and the callers. A fence you do not understand stays until you do.
- One move at a time, tests after each, revert on red.
- The tests should pass without edits. Needing to change a test means you changed behavior.
- Simplify for the reader, not the line count. Real signals are nesting three levels deep, a function over about fifty lines doing several jobs, boolean flag parameters, the same condition repeated in several places, and vague names. Do not inline a helper that names a concept, and do not merge two simple functions into one complicated one.
- A mechanical change across hundreds of sites goes through a codemod or a script, not hand edits.

## Cases to cover

- Callers. Every caller of a changed signature, return value, default or error, including dynamic ones like string dispatch, re-exports, generated code and other packages, plus the tests and mocks that stub it.
- Empty and missing. Empty string, empty list, null, undefined, a missing key, whitespace only, leading and trailing spaces.
- Size. Zero, one, many, the maximum, one past the maximum, duplicates.
- Text. Accents, emoji, right-to-left scripts, combining characters, very long values with no break points.
- Numbers. Rounding, money in floats (use integer cents or a decimal type), negatives, NaN, division by zero, overflow, off by one at both ends of a range.
- Time. Server in UTC and user in another zone, daylight saving changes, the boundary of today, leap days, seconds against milliseconds.
- Failure. Network error, timeout, a write that stops halfway, a retry that creates a duplicate, an error swallowed on the way up.
- Concurrency. Two requests at once, a double click, the same job on several processes, per-process memory that should be shared, like a cache or a rate limiter.
- Data already stored. Old records in the old shape, a new enum value every switch, filter, allowlist and serializer must handle, config missing in one environment.
- Trust boundaries. Input that reaches SQL, a shell, HTML, a file path or a URL the server fetches. Secrets in code or logs.
- Compatibility. Old clients, saved files, cached responses, bookmarked URLs, Windows paths and line endings, case-insensitive file systems.

## Red flags

- I will tidy this while I am here. Write it under noticed but not touched and leave it.
- This might be needed later. Delete it. Add it when the need is real.
- I will make it configurable. Hard-code the one value in use until a second one exists.
- I will wrap it in a try block to be safe. Handle the failures you can name, and let the rest reach the code that owns them.
- I will patch it in this caller. Fix the shared function, then check the other callers.
- Removing this check makes it cleaner. Validation, authorization and data-loss guards stay.
- I will write it all, then run the tests. Run something after every slice.
- I will pull in a small package for this. Check the codebase, the standard library and the installed dependencies first.
- The refactor broke a test, so I will update the test. The behavior changed. Find out why before touching the test.
- Both readings are fine, I will take the one I like. Take the one the context supports and say so.

## Check

1. Read the whole diff once more. Every line traces to the request or to a place on the reach list. Remove the rest.
2. Search for the old names and signatures. No stale caller, import or mock remains.
3. Run the focused tests, then the full suite, the build, the type check and the linter with the project commands, and read the output. See `verify-work`.
4. New logic that branches, loops, parses, or touches money, security or stored data has a test that fails without it. When the project has no tests, add a small file using the built-in runner of the language, unless the user said not to. See `test-first`.
5. Walk the case list. Each case is tested, handled by reasoning you can state, or named as out of scope.
6. Report in a few lines. What changed, what you skipped and why, what you noticed but did not touch, and what you did not check.
