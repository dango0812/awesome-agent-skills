# Test data and fixtures

How to give each test the data, time, randomness, files, environment and database state it needs, without hidden coupling between tests or data that hides bugs.

Keywords: test data, fixture, fixtures, factory, builder, test database, seed data, transaction rollback, testcontainers, fake clock, fake timers, freeze time, random seed, temp folder, tmp_path, monkeypatch, environment variables in tests, 테스트 데이터, 픽스처, 팩토리, 테스트 데이터베이스, 시간 고정, 가짜 타이머, 랜덤 시드, 임시 폴더

## Principles

- Each test owns its data. It creates what it needs and does not rely on rows, files or globals another test left behind.
- The reader sees what matters. Values the assertion depends on are written in the test. Everything else comes from safe defaults.
- Data looks like the real thing. Real shapes, real field names, realistic sizes and odd values, never only `"foo"` and `1`.
- Nothing secret. No real credentials, tokens or personal data in fixtures, logs or snapshots.
- Nothing that changes by itself. Time, randomness and generated IDs are pinned or passed in when an assertion depends on them.

## Builders and factories

A builder returns a valid object with safe defaults. Each test overrides only the fields it is about, so the test shows its point and survives new required fields.

```python
def make_user(**overrides):
    """Valid by default. Tests override only what they care about."""
    return {"email": "ana@example.com", "name": "Ana", "role": "member", **overrides}

def test_admins_can_delete_projects():
    admin = make_user(role="admin")
    ...
```

```js
const makeOrder = (overrides = {}) => ({
  id: 'order-1',
  customerId: 'cust-1',
  items: [{ sku: 'SKU-1', qty: 1, cents: 1500 }],
  currency: 'EUR',
  ...overrides,
});
```

- One builder per domain object, kept in the test utilities folder. Libraries such as factory_bot (Ruby), factory_boy (Python) and fishery (TypeScript) add sequences and associations when hand-written builders grow.
- Unique values per test where uniqueness matters (emails, slugs). A counter or the test's name in the value avoids collisions in parallel runs.
- Never compute expected values with the builder. The builder makes inputs. Expected values are literals.

## Fixtures

A fixture sets up state before a test and tears it down after. Keep them small and named by what they provide.

```python
# conftest.py
import sqlite3
import pytest

@pytest.fixture
def db(tmp_path):
    conn = sqlite3.connect(tmp_path / "test.db")
    conn.execute("CREATE TABLE users(id INTEGER PRIMARY KEY, email TEXT UNIQUE NOT NULL)")
    yield conn          # the test runs here
    conn.close()        # teardown runs even when the test fails
```

```python
def test_saved_user_is_found_by_email_in_any_case(db):
    add_user(db, "Ana@Example.com ")
    assert find_user(db, "ana@example.COM") == {"id": 1, "email": "ana@example.com"}
```

Verified with pytest 9 on Python 3.12.

- Scope fixtures to the test by default. Widen to the module or session only for expensive, read-only setup, such as starting a server once.
- Avoid the mystery guest. A test that depends on a row in a large shared fixture file the reader never sees is hard to understand and breaks when someone edits the file. Build the data in the test, or name the fixture by what it holds (`user_with_expired_card`).
- Fixture files (`JSON`, `CSV`, recorded responses) are checked by hand once, labeled with their source, and kept in the real shape, every documented field.

## The database

Pick one strategy per suite and apply it everywhere.

| Strategy | How | Good for | Watch out |
|---|---|---|---|
| Transaction per test | open a transaction before the test, roll it back after | fast isolation on one connection | code that opens its own transactions or connections, commits inside the code under test |
| Truncate or delete after each test | clear the tables the test touched | code that commits | slower, order of deletes with foreign keys |
| Fresh database per test file or worker | create from migrations, drop after | parallel workers | setup time, keep migrations fast |
| Container per run | start the real engine in a container (for example with Testcontainers) | same engine as production | needs Docker in CI and locally |
| In-memory engine | SQLite in memory for a Postgres app | very fast unit-level checks | different `SQL` dialect hides real failures, prefer the real engine for query tests |

- Build the schema with the real migrations, not a hand-written copy, so the tests also prove the migrations run.
- Seed only the reference data every test needs (countries, plans). Everything else is created per test.
- Include old shapes. A row written by an older version, a nullable column that used to be required, an enum value the code no longer writes. Bugs live there.
- For parallel runs, give each worker its own database or schema, or make every value unique per test.

## Time

- Pass the clock in, or use the runner's fake timers. Never assert against the real current time.
- Pin dates that matter. Midnight in the user's zone, the day daylight saving starts or ends, February 29, the last day of a month and of a year.

```js
// node:test, verified on Node 24
test('isOverdue is true one millisecond after the deadline', (t) => {
  t.mock.timers.enable({ apis: ['Date'], now: new Date('2025-01-02T00:00:00.001Z') });
  assert.equal(isOverdue(new Date('2025-01-02T00:00:00Z')), true);
});

test('debounce calls once with the last value after the quiet period', (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const calls = [];
  const save = debounce((v) => calls.push(v), 300);
  save('a'); save('ab'); save('abc');
  t.mock.timers.tick(299);
  assert.deepEqual(calls, []);
  t.mock.timers.tick(1);
  assert.deepEqual(calls, ['abc']);
});
```

```js
// Vitest, verified on Vitest 5
vi.useFakeTimers();
vi.setSystemTime(new Date('2025-03-30T00:59:59Z'));
// ... act and assert ...
vi.useRealTimers(); // in afterEach
```

In Python, passing a clock function is the simplest. Libraries such as freezegun and time-machine freeze `datetime.now()` for code you cannot change (not run here).

## Randomness and generated IDs

- Pass the random source or the ID generator in, and give the test a fixed one.
- When randomness is part of the test (property tests, shuffled order), print the seed on failure and support replaying it. See `property-and-mutation.md` and `flaky-tests.md`.
- Assert the shape of a generated ID (`expect.any(String)`, a pattern) only when its value is truly not the point.

## Files and folders

Each test gets its own temp folder and removes it after.

```js
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

test('writes into its own temp folder', async (t) => {
  const dir = await mkdtemp(join(tmpdir(), 'export-test-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  // ... write and read files under dir ...
});
```

```python
def test_writes_into_a_private_folder(tmp_path):   # pytest gives each test a fresh folder
    out = tmp_path / "report.csv"
    out.write_text("id,total\n1,15\n", encoding="utf-8")
```

Both verified when this was written. Build paths with the path library, set the encoding explicitly, and do not assume `LF` line endings or a case-sensitive file system.

## Environment variables and config

Set them per test and restore after. pytest's `monkeypatch.setenv` and `monkeypatch.delenv` restore automatically (verified). In Node, save `process.env.NAME` in the test and put it back in `t.after`, or pass config into the code instead of reading the environment deep inside. Test both the set and the unset case when the code has a default.

## The network and outside services

- Start the app or a stub server on port `0` so the system picks a free port, and read the port back. See the example in `test-levels.md`.
- Replace third-party services at the boundary with a fake or a request interceptor. See `test-doubles.md`.
- Recorded responses are fixtures. Scrub tokens and personal data from them, keep the full shape, and note the date and the version of the service they came from.

## Production data in tests

Avoid it. If a real-world sample is essential, use a minimal, anonymized extract, agreed with the data owner, and never commit personal data. Synthetic data with realistic edge cases is safer and usually finds more bugs.

## Related

- [writing-good-tests.md](writing-good-tests.md) shares "deterministic, isolated". The rules this setup serves.
- [test-doubles.md](test-doubles.md) shares "fake, fake timers". Replacing boundaries.
- [flaky-tests.md](flaky-tests.md) shares "shared state, seed". What goes wrong without this discipline.
- [test-levels.md](test-levels.md) shares "test database". Which level needs which data.
- [finding-the-test-setup.md](finding-the-test-setup.md) shares "fixtures". Reusing the helpers a repo already has.
- [../verify-work/worst-case-inputs.md](../verify-work/worst-case-inputs.md) shares "edge values". Odd values worth putting in fixtures.
