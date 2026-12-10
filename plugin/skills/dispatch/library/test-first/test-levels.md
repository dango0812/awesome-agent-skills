# Test levels and the shape of a suite

Which kind of test to write for each behavior (unit, integration, contract, end to end), what each level catches and misses, and how many of each a healthy suite has.

Keywords: unit test, integration test, end to end test, e2e, contract test, component test, smoke test, test pyramid, testing trophy, test sizes, small medium large tests, api test, golden test, snapshot test, 단위 테스트, 통합 테스트, 종단 간 테스트, 계약 테스트, 컴포넌트 테스트, 스모크 테스트, 테스트 피라미드

## The decision in three questions

1. Is it pure logic with no side effects? A unit test.
2. Does it cross a boundary such as a database, an `HTTP` call, the file system, a queue or another service? An integration test at that boundary.
3. Is it a critical user flow that must work from end to end, such as sign up, checkout or sending a payment? One end-to-end test for that flow, and only for critical flows.

When a behavior could be tested at two levels, test it at the lowest level that still exercises the real pattern of the bug you fear. A rule about rounding belongs in a unit test. A rule that only breaks when two requests race belongs in an integration test.

## The shape

Most tests should be small and fast, with fewer at each level up. A common target is about 80 percent unit, 15 percent integration and 5 percent end to end. The numbers are a guide, not a quota.

Some teams that build mostly user interfaces over thin logic prefer more integration and component tests than unit tests, a shape often called the testing trophy. Both views agree on the point that matters. Put each test where the bugs live and where the test is cheapest to run and to read. Few end-to-end tests, many fast ones.

If you liked it, you should have put a test on it. Refactors, migrations and dependency upgrades are not responsible for catching your bugs. Your tests are.

## Test sizes by resource

Classify by what a test uses, not only by its name.

| Size | Allowed | Speed | Examples |
|---|---|---|---|
| Small | one process, no input or output, no network, no database, no sleep | milliseconds | pure functions, parsers, validators, reducers |
| Medium | several processes, localhost only, a test database or container, no outside services | seconds | `API` tests against a local server, repository tests on a real database, component tests in a simulated DOM |
| Large | several machines, real outside services, real browsers | minutes | end-to-end flows, staging checks, load tests |

Small tests should be the large majority. They are fast, reliable and point straight at the broken line when they fail.

## Unit tests

- Scope. One unit of behavior, which may be one function or a small cluster of classes behind one interface. The unit is a behavior, not a file.
- Real collaborators. Use the real objects your code owns. Replace only what crosses a process boundary. See `test-doubles.md`.
- Shape. Table-driven when one rule has many inputs. One row per case, literal expected values. Adding a row is cheaper than a near copy of a test.
- Catch. Logic errors, boundaries, rounding, parsing, state transitions, error paths.
- Miss. Wiring, configuration, `SQL` that the database rejects, serialization, framework behavior, concurrency between processes.

```js
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { discounted } from './price.mjs';

describe('discounted', () => {
  const cases = [
    { cents: 1000, percent: 0, want: 1000 },
    { cents: 1000, percent: 15, want: 850 },
    { cents: 999, percent: 50, want: 500 }, // 499.5 rounds half up
    { cents: 1, percent: 100, want: 0 },
  ];
  for (const { cents, percent, want } of cases) {
    test(`${cents} cents at ${percent}% off is ${want}`, () => {
      assert.equal(discounted(cents, percent), want);
    });
  }
  test('rejects a negative percent', () => {
    assert.throws(() => discounted(100, -1), RangeError);
  });
});
```

## Integration tests

- Scope. Your code plus one real boundary. A handler with its router and a test database. A repository with the real database engine. A client with a local stub server.
- Real where it matters. Use the same database engine as production when the queries use engine features. An in-memory substitute that speaks a different dialect hides real failures. A container per run or a test database reset between tests is the usual answer.
- Through the interface. Create a user through the `API`, then fetch it through the `API`. Do not check by reading the table behind the code, unless the stored shape is itself the contract, such as a migration.
- Cover each status. The success path, each input rule broken on its own, unauthenticated, the wrong owner, a missing record, a duplicate request.
- Catch. Wiring, queries, serialization, validation at the edge, auth checks, transactions.
- Miss. The browser, the real network between services, other teams' services.

An `HTTP` test with only the built-in runner and `fetch`, the server started on a free port. Verified on Node 24.

```js
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../src/app.mjs';

let server;
let base;
before(async () => {
  server = createApp();
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  base = `http://127.0.0.1:${server.address().port}`;
});
after(() => new Promise((resolve) => server.close(resolve)));

test('POST /api/tasks returns 422 for an empty title', async () => {
  const res = await fetch(`${base}/api/tasks`, { method: 'POST', body: JSON.stringify({ title: '  ' }) });
  assert.equal(res.status, 422);
  assert.equal((await res.json()).error.code, 'VALIDATION_ERROR');
});
```

Libraries such as Supertest for Express-style apps, the test client of Django or Flask, and `httptest` in Go do the same job in process.

## Contract tests

When two sides are built or deployed separately, a contract test pins what one side promises the other.

- Provider side. A test that the response of each endpoint matches the published schema, such as an OpenAPI document or a JSON Schema, including error shapes.
- Consumer side. A test that the client handles every documented field and status, using a fake built from the same schema rather than a hand-written partial copy.
- Consumer-driven contracts, as in Pact, record what each consumer actually uses and replay it against the provider in its own pipeline.
- Wire and file formats, prompt bytes, generated output and public `API` signatures are contracts too. An exact-output (golden) test is right for them, because exact output is the promise.

## Component tests

For user interface code. Render one component or one screen in a simulated DOM (jsdom, happy-dom) or a real browser in component mode, interact the way a user does, and assert what the user sees. Find elements by role and label. See `ui-and-e2e-tests.md`.

## End-to-end tests

- One test per critical flow, written after the behavior works.
- Real browser, real server, test data created by the test or seeded per run.
- Assert the outcome a user sees and the lasting effect, not every step.
- Keep them independent of each other. No test relies on another test having run.
- Expect them to be the slowest and most fragile part of the suite. Keep the count low and the waits on conditions, never on fixed sleeps.

## Smoke tests

A handful of fast checks after a deploy or at the start of a long suite. The app starts, the health endpoint answers, the home page renders, a user can sign in. They tell you whether running the rest is worth it. See `ship-it` for checks after a deploy.

## Snapshot and golden tests

- Good for output whose exact form is the contract, such as generated files, `CLI` help text that other tools parse, or a serialized format.
- Bad as a lazy assertion on a large object. Nobody reads a large snapshot diff, and every update gets accepted. Prefer specific assertions on the fields that matter.
- Review every snapshot change as you would review code.

## What does not belong in the suite

- Tests of a library's or framework's own behavior. Test the contract your code makes at its boundary, the route you register, the query you emit, the payload you build. When upstream behavior surprised you once, one narrow characterization test naming the assumption is fine.
- Tests of constructors, getters, constants and plain forwarding, unless they validate, normalize, default, derive or cause a side effect.
- Tests of prose. A document for people earns no test. A document that instructs an agent is tested by the agent's behavior. See `../retro/skill-testing-with-subagents.md`.
- Performance benchmarks inside the unit suite. They belong in a separate, controlled run. See `../experiment-loop/noise-and-baselines.md`.

## Picking levels for a feature, an example

Feature. "Users can export their tasks as `CSV`."

| Behavior | Level | Why |
|---|---|---|
| Commas, quotes and newlines in a title are escaped | unit | pure formatting, many inputs, table-driven |
| An empty task list gives a header row only | unit | boundary of the formatter |
| `GET /export` returns `text/csv` with a download file name | integration | wiring and headers |
| Another user's tasks never appear | integration | authorization at the real query |
| A user clicks Export and a file downloads | end to end, one test | the critical flow across the browser |

## Related

- [tdd-loop.md](tdd-loop.md) shares "test level". Each behavior on the list gets a level before its red.
- [test-doubles.md](test-doubles.md) shares "integration test". What to keep real at each level.
- [ui-and-e2e-tests.md](ui-and-e2e-tests.md) shares "e2e, component test". Writing the upper levels well.
- [test-data-and-fixtures.md](test-data-and-fixtures.md) shares "test database". Data for integration and end-to-end tests.
- [../write-plan/review-eng-tests-and-failure-modes.md](../write-plan/review-eng-tests-and-failure-modes.md) shares "e2e or unit". Choosing levels while reviewing a plan.
- [../verify-work/api-cli-and-job-checks.md](../verify-work/api-cli-and-job-checks.md) shares "api test". Checking an `API` by hand before calling it done.
