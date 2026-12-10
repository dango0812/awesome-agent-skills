# Refactoring safely

How to change the structure of code without changing what it does, by fixing the behavior boundary first, moving one step at a time, and using tools for changes too large to make by hand.

Keywords: refactor, refactoring, behavior preserving, characterization test, golden master, one move at a time, extract function, inline, rename, codemod, AST transform, jscodeshift, ts-morph, branch by abstraction, parallel change, large-scale change, rule of 500, 리팩터링, 리팩토링, 동작 보존, 구조 개선, 코드모드, 대규모 변경, 안전한 리팩터링

## When to open this

Open it when the task is "restructure", "clean up", "extract", "rename across the codebase", "split this module", or when a feature cannot be added cleanly until the structure changes. For reading-level cleanups inside one function (naming, nesting, dead branches), [simplification](simplification.md) is the shorter path. For reshaping module boundaries, read [module-design](module-design.md) first to decide the target shape.

## The one rule

A refactor changes how the code is built and nothing that a caller can observe. Outputs, errors and error types, side effects and their order, the public interface, performance characteristics callers rely on, and compatibility with stored data all stay identical, unless the owner explicitly scoped one of them into the change.

A feature change and a refactor never share a commit or a pull request. Mixed changes are harder to review, harder to revert, and they hide which half caused a regression.

## 1. Fix the behavior boundary

Before the first edit:

1. **Name what must not change.** Write it down. "`calculateInvoice` returns the same totals, throws the same errors for the same bad inputs, and writes the same audit rows."
2. **Run the existing tests and see them green.** If they are red before you start, stop and report; you cannot tell your breakage from what was already broken.
3. **Check that the tests actually cover the boundary.** Read them. If the code you will move has no tests, write characterization tests first: call the code with a spread of real and edge inputs and record what it does today, including its odd behavior. Those recordings are the contract. How to write them is in [tests-for-existing-code](../test-first/tests-for-existing-code.md).
4. **Find out why the code is shaped this way.** Read the history (`git log -L :functionName:path/to/file`, `git blame`) and the callers. A guard or an odd branch you do not understand stays until you do. Code that looks pointless is often a fix for a bug nobody wrote down.

`git log -L` takes a function name after the first colon and follows that function's history; it was run on a scratch repo here.

## 2. Move one step at a time

Each step is one named move: rename, extract function, inline, move file, change a signature with a forwarding shim, split a module, replace a conditional with a lookup. After each:

1. Build and run the focused tests.
2. Green: commit or continue to the next move.
3. Red: revert the move and think again. Do not debug forward from a red refactor step; the step was supposed to be trivially safe, so a failure means your model of the code is wrong.

Keep every intermediate state buildable and testable. If a move cannot be made in one green step, break it into smaller moves, or use the parallel-change pattern below.

**Tests should pass without edits.** If a test needs changing, you changed behavior. Find out why before touching the test. The exception is a test that reaches into internals you are deliberately restructuring; replace it with a test at the public interface rather than patching it (see "Replace, do not layer" below).

**Do not grow dependencies or config during a refactor** unless correctness needs it. A refactor that adds a library is two changes.

**Move one ownership boundary at a time.** If logic moves from the controller to the service and the service is also split in two, that is two refactors.

## 3. Changing a signature many callers use

Use parallel change, also called expand and contract, inside the codebase:

1. **Expand.** Add the new function or parameter next to the old one. Make the old one forward to the new one. Everything still passes.
2. **Migrate.** Move callers to the new form, in batches small enough to review. Each batch is green.
3. **Contract.** When no caller uses the old form (search for it, including dynamic uses, re-exports, mocks and other packages), delete it.

For the same pattern across services, schemas and teams, see [migrations-and-deprecation](migrations-and-deprecation.md). For splitting a wide refactor into tickets, see [tickets-and-vertical-slices](../write-plan/tickets-and-vertical-slices.md).

### Branch by abstraction

When you must replace an implementation that many callers use and cannot do it in one step:

1. Put an interface in front of the current implementation and route all callers through it.
2. Build the new implementation behind the same interface, off by default.
3. Switch callers to the new one gradually (by flag, by caller, by percentage), with the old one still there.
4. Delete the old implementation and, if it no longer earns its place, the interface.

This keeps the main branch releasable for the whole replacement. If the interface has only one real implementation once you are done, inline it again; one adapter is a hypothetical seam (see [module-design](module-design.md)).

### Running old and new side by side

For risky replacements, run both implementations on the same inputs, serve the old result, and log every difference. Switch only after differences are zero or explained. This is the in-process cousin of the parallel run described in [migrations-and-deprecation](migrations-and-deprecation.md).

## 4. Changes too big to make by hand

If a refactor would touch more than about 500 lines or a very large number of call sites, stop editing by hand and automate. Hand edits at that scale are slow, inconsistent and hard to review. The 500 figure is a rule of thumb.

| Tool | Good for |
|---|---|
| Your editor's or language server's rename and move | symbol renames, moving files with import updates |
| `jscodeshift`, `ts-morph` | JavaScript and TypeScript transforms that understand syntax |
| `comby`, `ast-grep` | structural search and replace across many languages |
| `libcst`, `bowler` (Python), `gofmt -r` and `gopls` (Go), OpenRewrite (Java) | language-specific rewrites |
| `sed` or a short script | truly textual changes such as a config key, after a dry run |

How to run a codemod safely:

1. Write the transform and run it on a few representative files. Read the output.
2. Run it on everything, then read a sample of the diff and grep for patterns it should have caught but did not (dynamic access, string-built names, comments, docs).
3. Keep the codemod output in its own commit, separate from any hand fixes, so reviewers can trust the mechanical part and read the manual part closely.
4. Run the full build and test suite.
5. Keep the transform script with the change description (not in the shipped plugin or product), so the change can be replayed on branches that land later.

These tools are named from their documentation; none was run here.

## 5. Replace, do not layer

When a refactor deepens a module (many small pieces behind one interface, see [module-design](module-design.md)), the old unit tests on the shallow pieces often stop making sense. Write tests at the new interface, then delete the old tests that only exercised internals. Keeping both doubles the upkeep and pins the old structure in place.

## 6. Finish and check

- Search for the old names and signatures across the repo, including strings, docs, config, generated code and other packages. Nothing stale should remain.
- Run the full suite, the build, the type check and the linter.
- Compare before and after as a reader would. Is the new shape genuinely easier to understand and change? If not, revert. Not every refactor attempt succeeds, and a reverted attempt that taught you the code is still useful.
- Report the moves made, what was verified, and anything noticed but left alone.

## When the refactor is part of a feature

The ladder in [choosing-the-approach](choosing-the-approach.md) has a refactor rung: when the current structure blocks a clean fix, restructuring is part of the job. Do it as the first commit, with no behavior change and all tests green, then add the feature in the next commit. Say in the report why the refactor was needed.

## Red flags

- "The refactor broke a test, so I'll update the test."
- "While I'm in here I'll also fix this bug." The bug fix is its own commit, with its own test.
- A refactor commit that adds a dependency or a config option.
- A thousand-line hand-made diff with renames, moves and logic changes mixed together.
- Refactoring code you have not run and do not understand.
- Starting from red tests.

## Related

- [simplification](simplification.md) for small-scale refactors, the signals and the per-change questions.
- [module-design](module-design.md) for target shape, deep modules and seams.
- [tests-for-existing-code](../test-first/tests-for-existing-code.md) for characterization tests, pinning behavior before a refactor.
- [migrations-and-deprecation](migrations-and-deprecation.md) for expand and contract across services and schemas.
- [tickets-and-vertical-slices](../write-plan/tickets-and-vertical-slices.md) for wide refactors, splitting them into tickets.
- [maintainability-and-simplification](../code-review/maintainability-and-simplification.md) for reviewing refactors, the reviewer's side of the same change.
