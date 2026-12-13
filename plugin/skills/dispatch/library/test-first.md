# test-first

Writes the test before the code, so every behavior and every bug fix is backed by a test that was seen failing first.

## Core

- Write one failing test for one behavior and watch it fail for the reason you expect.
- Before writing a test, name the change in the code that would make it fail. If there is none, the test guards nothing.
- Write the least code that makes it pass, then tidy with every test green.
- For a bug, the test that reproduces it comes first. For a component, the first test renders it and drives it the way a person would, by role and with user-event, before the component exists.
- Test behavior through the public interface, with expected values worked out by hand. Mock only what you do not own.
- Run the whole suite before calling it done, and name every failure you see.

## Topics

The full working detail lives in the topic files. The list with keywords is in [test-first/index.md](test-first/index.md).

- [finding-the-test-setup.md](test-first/finding-the-test-setup.md). Open before the first test in a repo, or when there is no test setup.
- [tdd-loop.md](test-first/tdd-loop.md). Open whenever you build or change behavior, for the loop with its gates and the excuses.
- [test-levels.md](test-first/test-levels.md). Open to decide unit, integration, contract, component or end to end.
- [writing-good-tests.md](test-first/writing-good-tests.md). Open when writing or changing any test.
- [test-doubles.md](test-first/test-doubles.md). Open before replacing any dependency with a fake, stub, spy or mock.
- [testing-anti-patterns.md](test-first/testing-anti-patterns.md). Open when reviewing tests or when a green run feels untrustworthy.
- [bug-regression-tests.md](test-first/bug-regression-tests.md). Open for any bug fix.
- [tests-for-existing-code.md](test-first/tests-for-existing-code.md). Open for legacy or untested code, characterization and golden master tests.
- [property-and-mutation.md](test-first/property-and-mutation.md). Open for risky logic, property tests, fuzzing and mutation testing.
- [flaky-tests.md](test-first/flaky-tests.md). Open when writing async, time or browser tests, or when a test flakes.
- [test-data-and-fixtures.md](test-first/test-data-and-fixtures.md). Open when a test needs data, a database, time, files or environment.
- [ui-and-e2e-tests.md](test-first/ui-and-e2e-tests.md). Open for component and browser end-to-end tests.
- [test-audit.md](test-first/test-audit.md). Open to judge, prune or find gaps in an existing suite.

## When to use

- Any new logic, a bug fix, a behavior change, edge case handling, adding tests to existing code, or judging the tests in a suite.
- The test plan step of the entry process for code. Each case on the list becomes a test here.
- Skip the loop only for throwaway prototypes, generated code, pure config and docs, and say that you skipped it.
- Not for finding why something fails. `root-cause` builds the repro, then hands the fix back to this loop.

## Before the first test

1. Find how this repo tests. Read the manifest (package.json, pyproject.toml, go.mod, Cargo.toml, a Gradle or Maven file, a Makefile), the checked-in wrapper scripts, the test config, the CI workflow and the contributing guide. Note the command that runs one test and the command that runs the full suite. Never assume a default command.
2. Read the tests next to the code you will touch. Where they live, how files are named, which helpers and fixtures exist. Match them.
3. No test setup at all? Add one small test file with the built-in runner of the language, such as `node:test`, Python `unittest`, `go test` or `cargo test`, unless the user said not to. Do not install a framework for it.
4. Pick the seams, the public boundaries where behavior can be observed. A return value, an HTTP response, a CLI exit code and its output, a rendered element found by its role. Write one line per seam on what it catches and what it misses. In an interactive session, confirm the seams when the choice matters. Otherwise pick and say which in the report.
5. Turn the case list into a test list, one sentence per behavior. Rejects an empty title. Rounds half a cent up. Returns 404 for another user's task. Order it from the simplest happy path to the edges and the failures.
6. Pick the level for each test. Pure logic gets small unit tests, which should be most of the suite. Anything crossing a database, an API or the file system gets an integration test. A critical user flow gets one end-to-end test, not ten.

## The loop

1. Red. Write one test for the next behavior on the list. Before the body, name the production change that would make it fail, and check that change would be a bug, not just a decision. Write the expected value as a literal or a fixture checked by hand.
2. Run it. It must fail, not crash. The message must match the reason, a missing feature, not a typo, an import error or a broken fixture. If it passes at once, it tests behavior that already exists or tests nothing, so fix the test. If it errors, fix the setup and run it again.
3. Green. Write the simplest code that passes. No extra options, no future cases, no changes to unrelated code.
4. Run it again with the rest of its file. The output stays clean, with no new warnings. If it fails, fix the code, not the test.
5. Tidy. Better names, less duplication, a helper where it reads better. Run the tests after each edit. Tidy adds no behavior.
6. Take the next behavior. One test and one slice at a time. Writing all the tests first and all the code after produces tests of a shape you imagined, not of what the code really has to do.
7. Commit at a green point when the workflow commits per slice. See `ship-it`.

## Code that already exists

- Do not bend a test to fit code you already wrote. Write it from the requirement.
- Prove it can fail. Stash or revert the change, or stub the function, run the test and watch it go red. Restore the change and watch it go green. A test you never saw red has not shown it can catch anything.
- If you wrote production code before its test, set it aside, write the test, watch it fail without your code, then bring the code back and keep only what the tests demand.

## Bug fixes

1. Write a test that shows the exact symptom the user reported, at a seam where the real pattern of the bug happens. When the bug needs two callers or a chain of calls, a single-call unit test is too shallow and gives false comfort.
2. Run it and see the symptom as the failure.
3. Fix the code and watch the test pass.
4. Prove the test guards the fix. Revert the fix and the test must fail. Restore it and the test must pass.
5. Run the full suite.

If no seam can reproduce the bug, say so in the report. That is a finding about the design, not a reason to skip the test.

## What a good test looks like

- Its name states the behavior. Unit, what it does, under which condition. An and in the name means two tests.
- Arrange, act, assert. One concept per test. Several assertions are fine when they describe one behavior.
- Each test tells its whole story. The reader sees the input and the expected result without chasing shared helpers. Some repetition in tests is fine.
- The expected value comes from outside the code under test. A literal, a worked example, the spec. Never compute it with the same logic or the same helper.
- It checks outcomes through the interface, not which internal methods were called. Create a user, then fetch it through the API, rather than reading the database table behind the code.
- It is deterministic. Pin the clock, seed randomness, use a temp folder, keep the network out. Wait for a condition, never a fixed sleep. A fixed delay is allowed only when the timing itself is the behavior, with a comment saying why.
- It is isolated. It sets up and cleans up its own state, and passes alone and in any order.
- UI elements are found by role and label, not by test IDs or CSS classes. Async assertions are awaited.

## Mocks and doubles

- Prefer the real thing, then a fake, then a stub, then a mock. Mock only at boundaries you do not own, never your own modules.
- Learn a method's side effects before replacing it, mirror the full real data shape, and never assert on the mock itself.
- Assert a call only when the call is the contract, with exact arguments and count. Test-only cleanup lives in test utilities, not production code.
- Crash and rollback need the real boundary. Hard to test means hard to use, so pass dependencies in.
- The full rules, examples and the built-in mock tools per runner are in [test-doubles.md](test-first/test-doubles.md).

## The mutation check

Before finishing, change the production code in your head, and for risky logic for real from a copy. At least one test must fail for a wrong constant or argument, a flipped condition, the wrong branch, a missing state change or side effect, an empty or default return, and a missing guard for zero, empty, null, unauthorized or malformed input. A mutation nothing catches marks unprotected behavior. Tools and a worked example are in [property-and-mutation.md](test-first/property-and-mutation.md).

## Judging an existing suite

Keep a test only when you can say what it protects, which believable regression fails it, and why no other test already catches that. Always keep tests that enforce a public contract, a format, a migration, a security rule, a default or generated output. Removing tests or test-only code needs evidence and, unless the user asked you to delete, approval. The value bar, the low-value catalog and the retirement procedure are in [test-audit.md](test-first/test-audit.md).

## Cases to cover

- For each unit, the happy path, then empty, null and missing, then zero, negative, one, many and the maximum, then each boundary and one step past it.
- One test per input rule, breaking only that rule. Format, range, length, allowed characters, required fields.
- Unicode, emoji, right-to-left text, very long strings, leading and trailing spaces.
- Each error path. Every throw, rejected promise, guard clause and early return.
- Permission denied, the wrong owner, a missing or expired session.
- Time. Time zones, daylight saving, month and year ends, a pinned clock.
- Concurrency and repeats. A double submit, the same request twice, a retry after a timeout.
- Partial failure. Three of five writes done, then an error.
- A renamed or removed value. A standing test that asserts the old value is absent now passes forever. Update it to the new value.
- Flaky signals. Order dependence, shared state, timing assumptions, snapshots nobody reads.

## Red flags

- Too simple to test. Simple code breaks too, and the test takes a minute.
- I will add the tests after. Tests written after pass at once and prove nothing. Write the test first.
- It passed on the first run. Find out why. It may test the wrong thing.
- I already tried it by hand. A manual check leaves nothing to rerun. Put it in a test.
- I will mock it to be safe. Mock only what you do not own.
- The test is red, so I will loosen the assertion, raise the timeout or skip it. That hides the failure. Find the cause with `root-cause`.
- Coverage has to go up. One test that catches a real regression beats ten that cannot fail.
- My new file passes, so we are done. Run the whole suite.
- I will compute the expected value the same way the code does. Then the test can never disagree. Use a literal.
- Let me run it again to be sure. On unchanged code a second run adds nothing. Run again after an edit.

## Check

1. Every behavior on the test list has a test, each one seen red for the right reason and then green.
2. A bug fix shows the guard working. Red with the fix reverted, green with it restored.
3. The full suite ran with the project command. Report the count, zero failures, no new skipped or disabled tests and clean output. Name every failure, even one you did not cause.
4. The mutation check ran for risky logic.
5. The report lists the tests added by name, the command and its result, and any behavior left without a test, with the reason.
