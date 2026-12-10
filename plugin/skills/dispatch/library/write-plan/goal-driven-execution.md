# Goal-driven execution

How to think before coding and turn every instruction into a goal you can verify, with worked examples of the wrong and the right way.

Keywords: goal-driven execution, success criteria, verifiable goals, think before coding, surface assumptions, multiple interpretations, step and verify, plan with checks, reproduce first, incremental plan, clarifying questions, 목표 기반 실행, 성공 기준, 검증 가능한 목표, 코딩 전 생각, 가정 드러내기, 해석 여러 개, 단계별 검증, 재현 먼저

## The idea

Agents are very good at looping until a goal is met. They are poor at guessing what an instruction meant. So do not hand yourself an instruction. Hand yourself a success criterion and loop until it is verified. A strong criterion lets the work run on its own. A weak one, such as make it work, needs constant clarification.

This works only after the thinking is done. Two habits go first.

## Think before coding

- State your assumptions. If you are unsure, ask, or headless, pick the reading the context supports and name it in the report.
- When a request reads several ways, lay the readings out. Do not pick one silently.
- If a simpler approach exists, say so. Push back when it is warranted.
- When something is unclear, stop and name exactly what is confusing.

Clarifying questions belong before the work, not after a mistake. See `brainstorm` for the full question discipline.

## Turn instructions into goals

| Instruction | Verifiable goal |
| --- | --- |
| Add validation | Tests for each invalid input fail, then pass once validation exists |
| Fix the bug | A test reproduces the bug and fails, then passes after the fix |
| Refactor X | The same tests pass before and after, unedited |
| Make it faster | This measurement on this data drops from this number to that number |
| Clean up the module | These named smells are gone and the tests pass unedited |

## The brief plan form

For any multi-step task, write one line per step with the check that proves it.

```text
1. <step>  verify: <check>
2. <step>  verify: <check>
3. <step>  verify: <check>
```

For larger work, this grows into a full plan. See `plan-templates.md`.

## Worked example 1, hidden assumptions

Request. Add a feature to export user data.

The wrong way. Write an `export_users` function that loads every user, writes `users.json` or `users.csv` into the working folder, and picks three columns. Four guesses went in silently. All users or some, where the file goes, which fields, and what the real data shape is.

The right way. Ask first, with a recommendation.

```text
Before building the export, four things decide the design.
1. Scope. All users, or a filtered set? Exporting everyone has privacy weight.
2. Delivery. A browser download, a background job that emails a link, or an API endpoint?
3. Fields. Which ones? Some may be sensitive.
4. Volume. Roughly how many users? That decides streaming versus one response.
My default: an API endpoint returning paginated JSON with id, name and email.
A file export needs answers to 2 and 4 first. Which do you want?
```

## Worked example 2, several readings

Request. Make the search faster.

The wrong way. Add a cache decorator, async calls, new indexes and two hundred lines of optimization without asking which faster matters.

The right way. Lay out the readings with what each costs, anchored on a measurement.

```text
Search takes about 500 ms for a typical query today. Faster could mean three things.
1. Lower response time, under 100 ms. Add an index, cache frequent queries. About 2 hours.
2. More searches at once. Async handling and connection pooling. About 4 hours.
3. Feels faster. Show partial results immediately and load the rest. About 3 hours.
Which one matters for your users?
```

## Worked example 3, vague versus verifiable

Request. Fix the authentication system.

The wrong way. A plan of review the code, find issues, make improvements, test the changes. It has no criterion, so it can never be finished or checked.

The right way. Pin the actual problem, then plan with checks.

```text
Which auth problem are we solving? If it is that users stay logged in after changing their password:
1. Test: change the password, then use the old session.  verify: the test fails, the bug is reproduced
2. Invalidate every session for the user on a password change.  verify: the test passes
3. Edge cases: several active sessions, two changes at once.  verify: the new tests pass
4. No regressions.  verify: the full auth suite is green
```

## Worked example 4, one step at a time

Request. Add rate limiting to the API.

The wrong way. One 300-line commit with a Redis store, several strategies, a config system and monitoring, and no way to check any of it in isolation.

The right way. Grow it in steps that each work and can ship.

```text
1. In-memory limit on one endpoint.
   verify: a test sends 100 requests and the first 10 pass, the rest get HTTP 429;
           by hand, the 11th curl call within the window returns 429
2. Move it into middleware for all endpoints.
   verify: the limit applies to /users and /posts; existing endpoint tests still pass
3. Shared store for several servers.
   verify: two app instances share one counter; the limit survives a restart
4. Per-endpoint configuration.
   verify: /search allows 10 per minute and /users 100 per minute; the config file parses
Start with step 1?
```

The first step's test, as code, run here with Python 3.12.

```python
class FixedWindowLimiter:
    def __init__(self, limit, window_s, clock):
        self.limit, self.window_s, self.clock, self.hits = limit, window_s, clock, {}

    def allow(self, key):
        window = int(self.clock() // self.window_s)
        start, count = self.hits.get(key, (window, 0))
        if start != window:
            start, count = window, 0
        if count >= self.limit:
            return False
        self.hits[key] = (start, count + 1)
        return True

def test_first_ten_pass_then_the_rest_are_refused():
    limiter = FixedWindowLimiter(10, 60, clock=lambda: 0)
    results = [limiter.allow("ip-1") for _ in range(100)]
    assert results[:10] == [True] * 10 and not any(results[10:])
```

## Worked example 5, reproduce first

Request. The sorting breaks when two people have the same score.

The wrong way. Change the sort key straight away without proving what was broken.

The right way. Write the failing test first. Python's `sorted` is stable, so ties keep their input order, and the result changes whenever the input order does, for example rows from a query with no `ORDER BY` clause. The test feeds the same rows in two orders and expects one answer.

```python
def sort_scores(rows):
    return sorted(rows, key=lambda r: (-r["score"], r["name"]))  # the fix: name breaks ties

def test_ties_break_by_name_whatever_the_input_order():
    rows = [{"name": "Bob", "score": 100}, {"name": "Cara", "score": 90}, {"name": "Ann", "score": 100}]
    for order in (rows, list(reversed(rows))):
        assert [r["name"] for r in sort_scores(order)] == ["Ann", "Bob", "Cara"]
```

With the old key, `-r["score"]` alone, this test fails, because Bob comes before Ann. With the tie breaker it passes for both input orders.

## Signs it is working

- Diffs hold only the requested changes.
- Fewer rewrites because something was overbuilt.
- Clarifying questions come before the work, not after a mistake.
- Pull requests are small and clean, with no drive-by edits.

These habits bias toward care over speed. For a typo or an obvious one-liner, use judgment. Not every change needs the full routine.

## Related

- [plan-templates.md](plan-templates.md), step and verify, the full plan form these brief plans grow into.
- [definition-of-done.md](definition-of-done.md), success criteria, writing criteria that can fail.
- [spec-writing.md](spec-writing.md), vague requirement, turning soft words into numbers in a spec.
- [lean-code-worked-examples.md](lean-code-worked-examples.md), worked examples, the simplicity and surgical-change examples.
- [../brainstorm.md](../brainstorm.md), surface assumptions, the full think-first procedure.
- [../test-first.md](../test-first.md), reproduce first, the failing test before the fix.
- [../root-cause.md](../root-cause.md), fix the bug, proving the cause before changing code.
- [../brainstorm/measurable-goal.md](../brainstorm/measurable-goal.md), success criteria, one objective with a pass or fail check.
- [../brainstorm/intent-confirmation.md](../brainstorm/intent-confirmation.md), multiple interpretations, playing back the reading you chose.
