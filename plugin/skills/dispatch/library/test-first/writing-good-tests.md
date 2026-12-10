# Writing good tests

The rules that make a single test worth keeping: it names the break it catches, exercises the real thing, reads like a spec, and gives the same verdict every run.

Keywords: good test, test quality, test naming, arrange act assert, aaa, given when then, one assertion per concept, damp not dry, expected value, literal, mirror assertion, change detector, behavior not implementation, deterministic test, test isolation, value card, 좋은 테스트, 테스트 작성법, 테스트 이름, 준비 실행 검증, 기대값, 테스트 독립성, 결정적 테스트

## Two principles

1. Every test names the break it catches.
2. Every test exercises the real thing.

A test written first and seen failing against real code already meets both. The rest of this file is how to keep them when you write or change any test.

## Name the break

Before writing the body, answer this. What change to the production code should make this test fail, and is that change a bug or a decision?

| Answer | What to do |
|---|---|
| A believable bug, such as a wrong branch, a missing side effect, a wrong argument, a boundary, a broken contract | Write the test. |
| Cannot name one | The test guards nothing. Redesign it around something a caller observes. |
| Only "the source text changed" | Run the thing and assert its output, side effects or exit code. |
| Only an intentional decision, such as a constant, exact wording, private structure | It is a change detector. Test the behavior that depends on the decision. |

A change detector fires on every redesign and sleeps through every bug. Not `expect(MAX_RETRIES).toBe(5)`, but "a failing call is tried five times and a sixth attempt never happens".

### The four questions for a new test

Before adding a test, have an answer to all four. Without them, extend an existing test or drop the idea.

1. What observable behavior, invariant or contract does it protect?
2. What believable regression makes it fail?
3. Why does existing coverage not already catch that? Prefer one more row in an existing table-driven test over a near copy.
4. Does it need a production seam, such as an export, a flag, a wrapper or an injection hook, that no production caller needs? If so, test at the real boundary instead.

A one-line card in a comment above a test that is not obvious helps the next reader and the next audit.

```js
// Protects: refundPayment rejects an empty reason.
// Fails when: the reason guard is removed or inverted.
// Why new: billing.test.mjs covers processPayment only.
// Does not prove: that the payment provider accepts the refund (provider is faked).
```

## Expected values come from outside the code

Use literals and hand-checked fixtures. Table-driven tests with literal expected values are the preferred shape. An expected value computed by the code under test or by its helpers passes whatever that code does.

```js
// Mirror assertion. The same builder makes both sides, so it is always true.
const expected = buildSearchQuery({ tag: 'urgent' });
assert.equal(buildSearchQuery({ tag: 'urgent' }), expected);

// Hand-derived literal.
assert.equal(buildSearchQuery({ tag: 'urgent' }), 'tag:"urgent"');
```

```js
// Tautological. The expected value repeats the implementation.
const items = [{ price: 10 }, { price: 5 }];
assert.equal(calculateTotal(items), items.reduce((sum, i) => sum + i.price, 0));

// Independent literal.
assert.equal(calculateTotal([{ price: 10 }, { price: 5 }]), 15);
```

Where the expected value is hard to work out by hand, take it from the spec, a worked example in a document, a trusted older version (a characterization test, see `tests-for-existing-code.md`), or a property that must hold whatever the value (see `property-and-mutation.md`).

## Test behavior through the public interface

A good test reads like a specification. "User can check out with a valid cart" says exactly which capability exists, and it survives a refactor because it does not care how the inside works.

```js
// Good. Observable result through the interface.
test('a user can check out with a valid cart', async () => {
  const cart = createCart();
  cart.add(product);
  const result = await checkout(cart, paymentMethod);
  assert.equal(result.status, 'confirmed');
});

// Bad. Tied to an internal call.
test('checkout calls paymentService.process', async () => { /* asserts a mock call */ });
```

Verify through the interface, not a side channel.

```js
// Bad. Reads the table behind the code.
await createUser({ name: 'Alice' });
const row = await db.query('SELECT * FROM users WHERE name = ?', ['Alice']);

// Good. The capability a caller relies on.
const user = await createUser({ name: 'Alice' });
assert.equal((await getUser(user.id)).name, 'Alice');
```

State, not interactions. Assert the outcome, not which methods ran.

```js
// Good. What the function does.
const tasks = await listTasks({ sortBy: 'createdAt', sortOrder: 'desc' });
assert.ok(tasks[0].createdAt > tasks[1].createdAt);

// Bad. How it does it today.
assert.match(db.query.mock.calls[0].arguments[0], /ORDER BY created_at DESC/);
```

The exception is when the interaction is the contract, such as "an email is sent to this address" or "the event is published once". Then assert the call with its exact arguments and count. See `test-doubles.md`.

Test your code, not the framework. Assert the contract at your boundary, the route you register, the query you emit, the payload you produce. Whether the router calls a registered handler is the framework's test.

## Structure

- Arrange, act, assert. Set up the scenario, do one action, check the outcome. Blank lines between the three parts are enough. Given, when, then is the same idea.
- One concept per test. Several assertions are fine when they describe one behavior, such as the fields of one created record. Three different rules in one test hide which one broke.
- Self-contained. Each test tells its whole story. The reader sees the input and the expected result without chasing shared helpers. In tests, descriptive and meaningful beats don't-repeat-yourself. Some repetition is fine when it keeps each test readable on its own.
- Shared setup only for what does not matter to the reader. A builder with safe defaults, where each test overrides only the field it is about. See `test-data-and-fixtures.md`.

```js
// Each test shows the input it is about.
test('rejects a task with an empty title', () => {
  assert.throws(() => createTask({ title: '', assignee: 'user-1' }), /Title is required/);
});

test('trims whitespace from the title', () => {
  assert.equal(createTask({ title: '  Buy groceries  ', assignee: 'user-1' }).title, 'Buy groceries');
});
```

## Names

Pattern. The unit, then the behavior, then the condition. The name states what should happen, not how.

```js
describe('TaskService.completeTask', () => {
  test('sets the status to completed and records the time', ...);
  test('throws NotFoundError for a task that does not exist', ...);
  test('is a no-op for a task that is already completed', ...);
  test('notifies the assignee', ...);
});
```

- An "and" joining two rules in a name usually means two tests.
- Vague names such as "works", "handles errors" or "test 3" tell nobody what broke.
- Use the project's domain words, the ones in its glossary if it has one.

## Assertions

- Specific. `assert.equal(res.status, 422)` and the error code, not "is truthy" or "is defined". An overly broad assertion does not catch regressions.
- Await every async assertion. A missing `await` lets the test end before the promise rejects, and it passes falsely.
- Expect errors by type or message, and check that the right error was thrown, not any error.
- Floating point needs a tolerance, such as `toBeCloseTo` in Jest or Vitest or `pytest.approx`. Money needs integer cents or a decimal type, so exact equality works.
- Assert on what the user or caller sees. A rendered label by its role, a response body, a file written. Not a private field.

## Deterministic

The same code must give the same verdict on every run, on every machine.

- Pin the clock. Use the runner's fake timers or pass a clock in. Never compare with the real current time.
- Seed randomness, or pass the random source in.
- Use a temp folder per test, never a shared fixed path.
- Keep the real network out. Use a local server or a fake at the boundary.
- Wait for a condition, never a fixed sleep. A fixed delay is allowed only when timing itself is the behavior, with a comment saying why.
- Do not depend on the order of a set, a map or a database query without `ORDER BY`.
- Do not depend on the machine's time zone or locale. Set them in the test or in the runner config.

See `flaky-tests.md` for the causes in detail.

## Isolated

- Each test sets up and cleans up its own state.
- It passes alone, in any order, and in parallel with others.
- No test depends on data another test created.
- Global state touched by a test (environment variables, singletons, module caches, the fake clock) is restored afterwards. Most runners have a hook or an automatic restore for their own mocks.

## The quality table

| Quality | Good | Bad |
|---|---|---|
| Minimal | one behavior | "validates email and domain and whitespace" |
| Clear | the name says the behavior | "test1" |
| Shows intent | demonstrates the wished-for `API` | hides what the code should do |
| Independent | literal expected values | values computed by the code under test |
| Real | real collaborators you own | mocks of your own modules |
| Stable | survives a refactor that keeps behavior | breaks when an internal name changes |

## Quick reference

| When you | Do |
|---|---|
| write any test | name the break it catches, a bug, not a decision |
| build an expected value | work it out by hand, never with the code under test |
| test a script or a document | run it and assert its effects, never grep its text |
| reach for a dependency's behavior | test your boundary contract, not their mechanics |
| want to assert on a mocked element | test the real component, or unmock it |
| are about to mock a method | learn its side effects first, see `test-doubles.md` |
| finish a test file | run the mutation check in `property-and-mutation.md` |

## Warning signs

- Setup and assertion share the same object, so equality is guaranteed.
- The test can fail only through a crash or a missing selector.
- It fails on every intentional change and never on an accidental one.
- Expected values hide behind loops, builders or helpers.
- It greps source text, or asserts that a removed symbol stays removed.
- It would still matter if only the framework remained.
- It exists for coverage and checks no outcome or side effect.
- An assertion checks a mock's test ID, or would fail if the mock were removed.

## Related

- [testing-anti-patterns.md](testing-anti-patterns.md) shares "tautological test, change detector". The full list of ways a test goes wrong, with fixes.
- [test-doubles.md](test-doubles.md) shares "mock". When a double is allowed and how to keep it honest.
- [property-and-mutation.md](property-and-mutation.md) shares "mutation check". Proving the tests catch changes.
- [test-data-and-fixtures.md](test-data-and-fixtures.md) shares "builder, fixture". Shared setup that keeps tests readable.
- [test-audit.md](test-audit.md) shares "value card". The same bar applied to tests that already exist.
- [../code-review/correctness-and-edge-cases.md](../code-review/correctness-and-edge-cases.md) shares "edge case". The cases a reviewer expects the tests to hold.
