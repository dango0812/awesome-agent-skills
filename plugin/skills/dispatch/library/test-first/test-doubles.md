# Test doubles

When to replace a real dependency in a test, which kind of double to use, and how to keep doubles honest so tests do not pass while production breaks.

Keywords: mock, mocking, stub, fake, spy, dummy, test double, dependency injection, mock at boundaries, over-mocking, partial mock, autospec, vi.fn, jest.fn, unittest.mock, fake timers, in-memory fake, http mock, msw, 목, 모킹, 스텁, 페이크, 스파이, 테스트 더블, 의존성 주입, 가짜 객체

## The kinds

| Double | What it is | Use it for |
|---|---|---|
| Real | the actual implementation | anything you own and can run fast |
| Fake | a working, simplified version with the same contract, such as an in-memory store | a slow or external dependency whose behavior the test relies on |
| Stub | returns canned answers, no logic | a dependency whose answer shapes the path, such as "the payment provider declines" |
| Spy | records how it was called, may pass through to the real thing | checking that a call that is the contract happened |
| Mock | a stub with built-in expectations about calls | the same as a spy, in frameworks that bundle the two |
| Dummy | fills a parameter that the path never uses | satisfying a signature |

## The order of preference

1. The real implementation. Highest confidence, catches real bugs.
2. A fake. Keeps behavior, loses some fidelity.
3. A stub. Keeps only the answer.
4. A mock or spy that checks interactions. Use sparingly.

Each step down buys speed or control and loses confidence. Over-mocked tests pass while production breaks.

## Where doubles are allowed

Replace only at system boundaries you do not own, and only when the real thing is too slow, not deterministic, or has effects you cannot allow in a test.

Replace these.

- Third party `API`s, payment, email, `SMS`, push notifications.
- The clock and timers.
- Randomness and generated IDs, when the value matters to the assertion.
- Sometimes the database. Prefer a real test database. A fake is fine for fast unit tests of logic above it.
- Sometimes the file system. Prefer a temp folder.
- The network to other services, with a local stub server or a request interceptor.

Do not replace these.

- Your own modules, classes and functions.
- Internal collaborators behind the interface you are testing.
- Business logic, validation, data transformations, pure functions.
- Anything you control and can run fast.

## Designing so doubles are easy

Hard to test usually means hard to use. Two habits make boundaries easy to replace.

Pass dependencies in, rather than creating them inside.

```js
// Easy to test. The client comes from outside.
function processPayment(order, paymentClient) {
  return paymentClient.charge(order.total);
}

// Hard to test. The client is built inside from global config.
function processPayment(order) {
  const client = new PaymentClient(process.env.PAYMENT_KEY);
  return client.charge(order.total);
}
```

Prefer one function per outside operation over one generic fetcher.

```js
// Each operation can be replaced with one specific shape.
const api = {
  getUser: (id) => fetch(`/users/${id}`),
  getOrders: (userId) => fetch(`/users/${userId}/orders`),
  createOrder: (data) => fetch('/orders', { method: 'POST', body: JSON.stringify(data) }),
};

// A double for this needs if-else logic on the endpoint inside the test.
const api = { fetch: (endpoint, options) => fetch(endpoint, options) };
```

With one function per operation, each double returns one shape, the test setup has no branching, and the test shows which endpoints it uses.

## A fake and a spy together

Verified with `node --test` on Node 24.

```js
import { test } from 'node:test';
import assert from 'node:assert/strict';

async function registerUser({ email }, { users, mailer }) {
  if (await users.findByEmail(email)) return { error: 'Email already registered' };
  const user = await users.insert({ email });
  await mailer.send({ to: email, template: 'welcome' });
  return { user };
}

// Fake. A working in-memory version with the same contract.
function fakeUsers() {
  const rows = new Map();
  return {
    async findByEmail(email) { return rows.get(email) ?? null; },
    async insert(row) { const user = { id: rows.size + 1, ...row }; rows.set(row.email, user); return user; },
  };
}
// Spy at the boundary we do not own. It records what was sent.
function spyMailer() { const sent = []; return { sent, async send(m) { sent.push(m); } }; }

test('registering twice with one email is refused and sends one welcome mail', async () => {
  const users = fakeUsers();
  const mailer = spyMailer();
  await registerUser({ email: 'a@example.com' }, { users, mailer });
  const second = await registerUser({ email: 'a@example.com' }, { users, mailer });
  assert.deepEqual(second, { error: 'Email already registered' });
  assert.deepEqual(mailer.sent, [{ to: 'a@example.com', template: 'welcome' }]);
});
```

## Built-in tools, by runner

All of these were run when this was written (Node 24, Vitest 5, Python 3.12). Jest's `jest.fn`, `jest.spyOn` and `jest.mock` work the same way as the Vitest forms, but were not run here.

```js
// node:test
test('sends once', async (t) => {
  const send = t.mock.fn(async () => {});
  await send({ to: 'a@example.com' });
  assert.equal(send.mock.callCount(), 1);
  assert.deepEqual(send.mock.calls[0].arguments, [{ to: 'a@example.com' }]);
});
test('replaces one method for this test only', (t) => {
  const clock = { now: () => 1 };
  t.mock.method(clock, 'now', () => 42); // restored automatically after the test
  assert.equal(clock.now(), 42);
});
```

```js
// Vitest
afterEach(() => { vi.restoreAllMocks(); vi.useRealTimers(); });
const charge = vi.fn().mockResolvedValue({ id: 'ch_1', status: 'succeeded' });
vi.spyOn(clock, 'now').mockReturnValue(42);
vi.useFakeTimers();
vi.setSystemTime(new Date('2025-03-30T00:59:59Z'));
```

```python
# Python unittest.mock. Autospec makes the double reject calls the real class does not have.
from unittest import mock
import smtplib

smtp = mock.create_autospec(smtplib.SMTP, instance=True)
smtp.__enter__.return_value = smtp
send_welcome("ana@example.com", smtp_factory=mock.Mock(return_value=smtp))
smtp.sendmail.assert_called_once_with("noreply@example.com", ["ana@example.com"], "Subject: Welcome\n\nHi")
```

Use autospec (Python) or typed doubles (TypeScript) so a double cannot accept a method or argument the real thing lacks. A plain `Mock()` accepts any call and any typo.

For `HTTP` in JavaScript, a request interceptor such as Mock Service Worker or nock replaces the network at the boundary while your own client code stays real. In Python, `responses` or `respx` do the same for requests and httpx. Name the tool the repo already uses before adding one.

## Keeping doubles honest

### Learn the side effects before replacing anything

List what the real method does. Keep real the effects the test depends on, and replace only the slow or external level below them. When unsure, run the test against the real implementation first and watch what has to happen.

```js
// Wrong level. The mock swallows a config write that duplicate detection later reads.
vi.mock('./toolCatalog', () => ({ discoverAndCacheTools: vi.fn().mockResolvedValue(undefined) }));

// Right level. Only the slow server start is replaced. The config write stays real.
vi.mock('./serverManager');
```

### Mirror the real data completely

A fake response carries every documented field in the real shape, not only the fields this test reads. A partial fake passes while the code that reads an omitted field breaks in production. Build fakes from a recorded real response or from the published schema.

### Make doubles specific

When arguments, call counts or order are part of the contract, assert them exactly. A double that accepts anything verifies nothing. Give each branch (success, error, malformed answer) its own fixture or double, so the wrong branch cannot satisfy the test.

### The mock earns no assertions

An assertion on the mock itself passes when the mock is there and fails when it is not. It says nothing about your code.

```js
// Checks the mock.
expect(screen.getByTestId('sidebar-mock')).toBeInTheDocument();

// Checks the real behavior.
expect(screen.getByRole('navigation')).toBeInTheDocument();
```

If the mock is what you are checking, unmock it or delete the assertion. A reviewer's question to keep in mind is "are we testing the behavior of a mock?"

### Assert a call only when the call is the contract

"The welcome email goes to this address once" is a contract, so assert the call with its arguments and count. "Checkout calls paymentService.process" is an implementation detail, so assert the order's status instead.

### Production code carries production methods only

Cleanup, reset or inspection that only tests need lives in test utilities, never as a `destroy()` or `_resetForTests()` on the production class. Ask two questions. Is this method called only from tests? Does this class own this resource's lifecycle? If the first is yes or the second is no, it belongs in a test helper. Add no export, flag or hook that only a test calls. Test at the real boundary instead.

### When the mock setup outgrows the test

Switch to an integration test with real parts when the mock setup is more than half the test, the mocks miss methods the real thing has, the tests break when a mock changes, or you cannot say why the mock is needed. The question to ask is "do we need a mock here at all?"

### Crash and rollback need the real boundary

An injected exception is not a killed process, and a mocked transaction call is not a rollback. To test that a half-finished write is rolled back, run against a real database and make the second write fail for real, for example with a constraint violation. To test crash recovery, kill a real child process.

## Partial mocks of a module

Replacing one export of a module while keeping the rest real is possible in Jest and Vitest (`jest.requireActual`, `vi.importActual`). It is a sign the module mixes a boundary with logic. Prefer passing the boundary in. Use a partial mock only as a step toward that.

## Restore everything

Each test leaves globals as it found them. Restore spies, real timers, environment variables and module registries in an after-each hook, or use the runner's automatic restore (`t.mock` in `node:test` restores after each test, `restoreMocks` in Vitest and Jest config, `mock.patch` as a context manager or decorator in Python). A leaked double is a classic cause of tests that pass alone and fail together.

## Warning signs

- Mock setup is more than half the test.
- You cannot explain why the mock is needed.
- Mocking "just to be safe".
- An assertion checks a `*-mock` test ID.
- A method exists only for tests to call.
- A test fails when you remove a mock but the behavior is unchanged.
- The double returns a shape the real service never sends.

## Related

- [writing-good-tests.md](writing-good-tests.md) shares "behavior not implementation". Why state beats interaction.
- [testing-anti-patterns.md](testing-anti-patterns.md) shares "over-mocking, testing the mock". The anti-patterns these rules prevent.
- [test-data-and-fixtures.md](test-data-and-fixtures.md) shares "fake clock, in-memory fake". Controlling time, randomness and data.
- [test-levels.md](test-levels.md) shares "integration test". Moving up a level instead of mocking more.
- [../lean-code/module-design.md](../lean-code/module-design.md) shares "seam, dependency injection". Designing boundaries that are easy to replace.
