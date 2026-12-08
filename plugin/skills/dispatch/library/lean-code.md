# lean-code

Solves the task with the least new code.

## Core

- Touch only what the task needs. Every changed line traces back to the request.
- Take the first option that fully works. Skip it, reuse what the codebase has, use the platform, use an installed dependency, and only then write new code.
- No abstraction, option or error handling for a case that does not exist yet.
- Never cut validation at trust boundaries, security, accessibility, or anything the user asked for.
- Finish the job. Update the callers, tests and fixtures the change breaks.

## Before you write

- Read the task and the code it touches. List every place the change has to reach. Callers, tests, fixtures, config, exports.
- State your assumptions. If the request can be read two ways, show both instead of picking one silently.
- Turn the task into a check you can run. Add validation becomes these invalid inputs are rejected.

## Take the first option that fully works

1. Does it need to exist? Skip features, options and flexibility nobody asked for, and name what you skipped.
2. Is it already in this codebase? Use the existing helper, component or pattern the way the code around it does.
3. Is it in the standard library or the platform? Use that.
4. Is it in a dependency that is already installed? Use that. Do not add a dependency for a few lines.
5. Otherwise write the minimum that works.

## While you write

- Every changed line traces back to the request. Do not improve, reformat or rename the code nearby.
- Match the style that is already there, even where you would do it differently.
- No abstraction for a single use. No config, wrapper or hook for later. No error handling for cases that cannot happen.
- Clean up only your own mess. Remove the imports and variables your change made unused. Mention other dead code, do not delete it.
- For a bug, grep every caller of what you touch and fix the cause once, in the shared place.
- Comment only the why that the code cannot show.
- Work in thin slices and keep the project running after each one.

## Never cut

Validation at trust boundaries, error handling that prevents data loss, security, accessibility, and anything the user asked for. Lean applies to the solution, never to finishing the job. Update the callers, tests and fixtures your change breaks.

## Finish

New logic that branches, loops, parses or handles money or security leaves one small test behind. See `test-first`. End your reply with a line or two on what you skipped or did not check.
