# test-first

A failing test first, then just enough code.

## Core

- Write one failing test for one behavior and watch it fail for the reason you expect.
- Write the least code that makes it pass, then tidy with the tests green.
- For a bug, the test that reproduces it comes first.
- Test behavior through the public interface. Mock only what you do not own.

## The loop

1. Red. Write one test for one behavior and run it. It has to fail, and for the reason you expect.
2. Green. Write the least code that makes it pass. Run it.
3. Tidy. With the tests green, clean up names and duplication. Run again.
4. Commit, then take the next behavior.

For a bug, write the test that reproduces it first. The fix is done when that test passes.

## A good test

- Checks behavior through the public interface, so it survives a rewrite of the internals.
- Reads like a sentence about what the user can do.
- Runs real code. Mock only what you do not own or cannot run, such as the network, the clock or a payment provider.
- Has one reason to fail.

## Smells

- Tied to the implementation. It mocks internal helpers, tests private methods, and breaks on a refactor that changed no behavior.
- Tautology. The assertion works out the answer the same way the code does.
- All the tests first and all the code after. You end up testing a shape you imagined. Go one slice at a time.
- A test that cannot fail, or that passes before the code exists.
- Coverage for its own sake. One test that would catch a real regression beats ten that would not.

## When the code is already written

Do not bend the test to fit it. Write the test from the requirement, watch it fail against a stub or a reverted change, then bring the code back.

## Skip the loop for

Throwaway prototypes, generated code and config files. Say that you skipped it.
