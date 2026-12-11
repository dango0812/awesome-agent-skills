# Property tests and mutation thinking

Two ways to test the tests: properties that must hold for any input, checked against many generated inputs, and mutations of the code that at least one test must catch.

Keywords: property based testing, property test, generative testing, fast-check, hypothesis, quickcheck, shrinking, invariant, round trip, fuzzing, fuzz test, mutation testing, mutation score, stryker, mutmut, pitest, surviving mutant, mutation check, 속성 기반 테스트, 프로퍼티 테스트, 퍼징, 뮤테이션 테스트, 변이 테스트, 불변식

## Why both

Example tests check the cases you thought of. Property tests check rules against inputs you did not think of. Mutation testing checks whether the tests notice when the code is wrong. Coverage only says a line ran, not that any assertion would fail if the line were wrong.

## The manual mutation check

Before finishing any test file, change the production code in your head, and for risky logic for real from a copy you will restore. At least one test must fail for each of these.

- A wrong constant or argument.
- A flipped condition, `>` for `>=`, `and` swapped for `or`.
- The wrong branch handler.
- A missing state change or side effect.
- An empty or default return value.
- A missing guard for zero, empty, null, unauthorized or malformed input.

A mutation nothing catches marks behavior that is not protected, or a test that is tautological.

### A real surviving mutant

Verified with `node --test` on Node 24. The code says a task is overdue strictly after its deadline.

```js
export function isOverdue(deadline, now = new Date()) {
  return now.getTime() > deadline.getTime();
}
```

The only test checks one millisecond after the deadline. Changing `>` to `>=` leaves it green, so the boundary is unprotected. Adding one test at exactly the deadline kills that mutant.

```js
test('isOverdue is false exactly at the deadline', (t) => {
  t.mock.timers.enable({ apis: ['Date'], now: new Date('2025-01-02T00:00:00Z') });
  assert.equal(isOverdue(new Date('2025-01-02T00:00:00Z')), false);
});
```

Every comparison has a boundary, and the boundary is where the mutant hides. Test at the boundary and one step on each side.

## Mutation testing tools

A mutation tool makes many small changes to the code (mutants), runs the tests against each, and reports which mutants survived.

| Language | Tool |
|---|---|
| JavaScript, TypeScript, C#, Scala | Stryker (StrykerJS, Stryker.NET, Stryker4s) |
| Python | mutmut, cosmic-ray |
| Java, Kotlin | PIT (pitest) |
| Rust | cargo-mutants |
| Go | gremlins, go-mutesting |

A run of StrykerJS 10, made when this was written, with the command runner, so it works with any test command, `node:test` included.

```json
{
  "testRunner": "command",
  "commandRunner": { "command": "npm test" },
  "mutate": ["src/price.mjs"],
  "reporters": ["clear-text", "html"],
  "coverageAnalysis": "off"
}
```

Saved as `stryker.config.json` and run with `npx stryker run` after `npm i -D @stryker-mutator/core`. On a price function with seven passing tests it reported a mutation score of 85 percent and four survivors, among them these two.

```
[Survived] ConditionalExpression
-     if (!Number.isInteger(cents) || cents < 0) throw new RangeError(...)
+     if (!Number.isInteger(cents) || false) throw new RangeError(...)

[Survived] ConditionalExpression
-     if (percent < 0 || percent > 100) throw new RangeError(...)
+     if (percent < 0 || false) throw new RangeError(...)
```

Each survivor names a missing test. Here, negative cents and a percent above 100 were never tried. The other tools in the table were not run here.

### Using mutation testing well

- Scope it. Run it on the files you changed or on high-risk modules, not the whole repo on every commit. It runs the tests once per mutant, so it is slow.
- Read survivors one by one. Each is either a missing test, a weak assertion, or an equivalent mutant (a change that does not alter behavior, such as a mutation inside dead code or a log message). Mark equivalents and move on.
- Do not chase 100 percent. Aim for no survivors in logic that handles money, security, permissions or stored data.
- Prefer the command runner or the project's runner plugin, whichever runs the real suite the project uses.
- Mutation testing needs a green, deterministic suite first. A flaky test makes mutants look killed.

## Property-based tests

A property is a rule that holds for every valid input. The tool generates many inputs, checks the rule, and when it fails, shrinks the input to the smallest one that still fails.

### Kinds of properties that find bugs

| Kind | Rule | Example |
|---|---|---|
| Round trip | decode of encode gives the input back | `JSON.parse(JSON.stringify(x))` equals `x`, parse of format |
| Invariant | something is always true of the output | a sorted list is ordered and has the same items |
| Idempotence | doing it twice equals doing it once | `slugify(slugify(s)) === slugify(s)`, a migration run twice |
| Oracle | a simple, slow version agrees with the fast one | a new parser against the old one, a loop against a formula |
| Metamorphic | a known change to the input changes the output in a known way | adding an item never lowers a total, order of items does not change a total |
| Never crashes | any input gives a result or a clean, expected error | a parser on random strings |
| Bounds | output stays inside limits | a percentage is between 0 and 100 |

Start with "never crashes" and a round trip. They are cheap and find many bugs.

### JavaScript with fast-check

Verified with fast-check 4.11 and `node --test` on Node 24.

```js
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fc from 'fast-check';
import { slugify } from './slug.mjs';

test('slugify output only holds lowercase letters, digits and inner dashes', () => {
  fc.assert(fc.property(fc.string(), (text) => {
    assert.match(slugify(text), /^([a-z0-9]+(-[a-z0-9]+)*)?$/);
  }));
});

test('slugify is idempotent', () => {
  fc.assert(fc.property(fc.string(), (text) => {
    assert.equal(slugify(slugify(text)), slugify(text));
  }));
});

test('slugify keeps a known example', () => {
  assert.equal(slugify('  Crème Brûlée, 2 ways! '), 'creme-brulee-2-ways');
});
```

Keep one or two example tests beside the properties. Properties say what must hold. Examples say what the answer is.

When a property fails, fast-check prints the counterexample, a seed and a path. On a naive average function the property "average lies between min and max" failed with the counterexample `[[]]`, the empty list. Replay the exact failing run while you fix it.

```js
fc.assert(prop, { seed: -1786013502, path: '27' }); // values copied from the failure message
fc.assert(prop, { numRuns: 1000, seed: 42 });        // more runs, fixed seed
```

Then add the shrunk counterexample as a plain example test, so it is checked on every run whatever the seed.

### Python with Hypothesis

Verified with Hypothesis 6.170 and pytest 9.

```python
import json
from hypothesis import given, example, settings, strategies as st

records = st.dictionaries(st.text(), st.one_of(st.integers(), st.text(), st.booleans(), st.none()))

@settings(max_examples=500)
@given(records)
@example({"": None})          # a pinned case that always runs
def test_json_round_trip(record):
    assert json.loads(json.dumps(record)) == record
```

On failure Hypothesis prints a falsifying example, shrunk. A mean function failed with `xs=[]`. Hypothesis stores failing examples in its local database (`.hypothesis/`) and replays them first on the next run. Pin the important ones with `@example` so CI checks them too.

### Writing generators

- Generate valid domain values, not raw strings, when the code expects them. Map an integer range to cents, build an order from fields.
- Include the edges on purpose. Empty collections, zero, negative numbers, very long text, unicode with combining marks, right-to-left text, emoji.
- Filter sparingly. Filtering out most generated values makes the tool slow and gives up. Build the valid value directly instead.
- Floating point needs care. `NaN` is not equal to itself, and sums depend on order. Use integers or decimals for money and state tolerance for floats.

### Where properties fit

- Parsers, serializers, encoders, formatters, converters.
- Data structures and algorithms with clear invariants.
- Money and unit math, where the rules are simple and the inputs many.
- State machines, by generating a sequence of commands and checking the model after each (fast-check `fc.commands`, Hypothesis stateful testing).
- Comparing a rewrite with the old version on the same inputs.

## Fuzzing

Fuzzing feeds random or mutated bytes to code that reads untrusted input, looking for crashes, hangs and memory errors. It overlaps with "never crashes" properties but runs for much longer, often guided by coverage.

- Go has native fuzzing since Go 1.18, with `func FuzzXxx(f *testing.F)` and `go test -fuzz=FuzzXxx`.
- Rust has cargo-fuzz, Python has Atheris, Java has Jazzer, C and C++ have libFuzzer and AFL++.
- Keep the corpus of interesting inputs in the repo, and add each crash it finds as a regression example.

None of the fuzzing tools were run when this was written.

## Related

- [writing-good-tests.md](writing-good-tests.md) shares "name the break". The mutation check is the test of that rule.
- [tests-for-existing-code.md](tests-for-existing-code.md) shares "prove a test can fail". The revert and stub checks.
- [test-audit.md](test-audit.md) shares "mutation score". Using surviving mutants to find weak tests in a suite.
- [test-data-and-fixtures.md](test-data-and-fixtures.md) shares "seed, randomness". Controlling generated data.
- [../root-cause/feedback-loops.md](../root-cause/feedback-loops.md) shares "fuzz loop". A property loop as a way to reproduce a bug that is only sometimes wrong.
- [../code-review/correctness-and-edge-cases.md](../code-review/correctness-and-edge-cases.md) shares "boundary value". The edges a property generator should include.
