# Tests for existing code

How to add tests to code that already exists or has none, pin its current behavior before changing it, and prove each new test can actually fail.

Keywords: legacy code, characterization test, golden master, approval test, snapshot, tests after the fact, add tests to existing code, untested code, prove test can fail, seam, sprout method, wrap method, dependency breaking, 레거시 코드, 특성 테스트, 기존 코드 테스트, 골든 마스터, 승인 테스트, 스냅샷 테스트, 테스트 추가

## The problem with tests written after

A test written after the code usually passes on its first run. That proves nothing. It may test the wrong thing, test how the code works instead of what it should do, or miss the case you forgot when you wrote the code. Tests written after answer "what does this do?". Tests written first answer "what should this do?".

So any test added to existing code must be shown able to fail.

## Prove each test can fail

Pick one, run the test, watch it go red, then restore and watch it go green.

- Revert the change under test. `git stash push -- <file>`, run, `git stash pop`. See `bug-regression-tests.md`.
- Stub the function to return a wrong or empty value.
- Mutate one line, such as flipping a condition or changing a constant, from a copy you will restore.

A test you never saw red has not shown it can catch anything. When a test stays green through a mutation it should catch, the test is weak. Strengthen it before relying on it. See `property-and-mutation.md`.

## Write from the requirement, not from the code

- Do not bend a test to fit code you already wrote. Write it from the requirement, the ticket, the spec or the user-visible behavior.
- If you wrote production code before its test, set the code aside, write the test, watch it fail without your code, then bring the code back and keep only what the tests demand. See `tdd-loop.md` for the stricter version of this rule.

## Characterization tests

When you must change code that has no tests and no clear spec, first pin what it does today. A characterization test records the current behavior, right or wrong, so a refactor or a fix cannot change anything else by accident.

1. Pick the behavior you are about to touch, not the whole module.
2. Call it at the nearest public seam with realistic inputs, including the odd ones the code clearly handles.
3. Write a deliberately wrong expected value, run it, and copy the actual value from the failure into the test as a literal. The test now states current behavior.
4. Read each recorded value. If one looks like a bug, do not fix it inside the characterization step. Mark it with a comment and an issue, report it, and keep the test describing what the code does today.
5. Once the behavior is pinned, make your change. Any unintended difference shows up as a failure.
6. When you later fix a recorded bug, the characterization test changes in the same commit as the fix, with the reason.

Characterization tests describe, they do not judge. Name them so readers know, such as "currently rounds half to even (characterization)".

For behavior of a library or framework that surprised you, one narrow characterization test naming the assumption is worth keeping. It fails loudly when an upgrade changes the behavior you depend on.

## Golden master tests for large outputs

When the output is large (a report, generated code, rendered `HTML`, an export file), record it once to a file, review it by eye, commit it, and compare every later run against it. Replace the parts that change on every run (times, random IDs, absolute paths) before comparing.

Verified with `node --test` on Node 24. The first run records the file. A later change to the formatting makes the test fail.

```js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { renderReport } from './report.mjs';

const GOLDEN = new URL('./golden/report.txt', import.meta.url);
// Replace what changes on every run before comparing.
const scrub = (text) => text.replace(/\d{4}-\d{2}-\d{2}T[\d:.]+Z/g, '<time>');

test('renderReport output matches the approved golden file', async () => {
  const orders = [
    { id: 'A-1', customer: 'Ana', cents: 1999 },
    { id: 'A-2', customer: 'Bo', cents: 5 },
  ];
  const actual = scrub(renderReport(orders));
  if (process.env.UPDATE_GOLDEN || !existsSync(GOLDEN)) {
    await writeFile(GOLDEN, actual);
    return; // a person reviews the recorded file before it is committed
  }
  assert.equal(actual, await readFile(GOLDEN, 'utf8'));
});
```

Built-in alternatives exist. `node:test` has `t.assert.snapshot(value)` with `node --test --test-update-snapshots` to record (verified on Node 24). Jest and Vitest have `toMatchSnapshot` and `toMatchInlineSnapshot` with `-u` to update. Python has approval and snapshot plugins such as syrupy. The rule is the same for all of them. Every update is a code change and gets reviewed as one. A snapshot accepted without reading is a tautological test.

Watch line endings on Windows. A golden file checked out with `CRLF` compares unequal with output built with `LF`. Mark golden files in `.gitattributes` (for example `*.golden text eol=lf`) or normalize before comparing.

## Finding a seam in code that resists tests

Code with no tests often creates its own dependencies, reads globals, or mixes fetching with deciding. Make the smallest change that lets a test reach it, and keep that change behavior-neutral.

| Technique | What you do | When |
|---|---|---|
| Parameterize | Add an optional parameter for the dependency, defaulting to the current one | A function builds a client, a clock or a random source inside |
| Extract a pure function | Move the deciding logic out of the function that also does input and output | Logic buried in a handler or a job |
| Sprout | Write the new behavior as a new, tested function and call it from the old code | Adding a feature to a function you cannot test yet |
| Wrap | Rename the old function, put a new function with the old name around it that adds the new behavior | Adding before or after behavior |
| Extract and override | Move a dependency call into its own method and override it in a test subclass | Class-based code where parameters are hard to add |
| Introduce a boundary interface | Put an interface in front of an outside service and pass the real one in | Code that talks to a third party directly |

Each of these is a refactor. Do it in its own commit, run whatever checks exist (build, type check, a manual check you can repeat), then add the tests. See `../lean-code/refactoring-safely.md`.

Do not add a production export, flag or hook that only tests use. Find a real seam instead. See `test-doubles.md`.

## Where to start in an untested codebase

- The code you are about to change. Tests there pay back today.
- Code that changes often and breaks often. Recent churn is a good signal.

```bash
git log --since=30.days --name-only --format="" | sort | uniq -c | sort -rn | head -10
```

- By risk. Error handlers, then conditional logic, then `API` handlers, then pure functions.
- Money, security, stored data and anything that sends messages to people.

Three to five meaningful tests that guard real behavior beat fifty that assert "is defined".

## Headless defaults

With nobody to ask what the code should do, treat current behavior as the spec for characterization, and list every value that looks wrong in the report as a question, not a fix. Never change behavior you were not asked to change in order to make a test pass.

## Related

- [bug-regression-tests.md](bug-regression-tests.md) shares "revert check". Proving a test guards a fix.
- [property-and-mutation.md](property-and-mutation.md) shares "mutation". Checking that the new tests catch changes.
- [test-audit.md](test-audit.md) shares "existing tests". Judging the tests that are already there.
- [../lean-code/refactoring-safely.md](../lean-code/refactoring-safely.md) shares "characterization test". Changing code once its behavior is pinned.
- [../lean-code/module-design.md](../lean-code/module-design.md) shares "seam". Designing boundaries that make code testable.
