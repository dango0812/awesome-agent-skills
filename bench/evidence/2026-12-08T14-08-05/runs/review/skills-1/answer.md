I don't recommend merging this as it stands. The diff adds two functions to `api/users.js`, and both have bugs. Only the diff was available: `db.js`, the callers and any tests aren't here, so I couldn't check how `db.query` behaves or run anything.

**Findings, most severe first**

1. **`api/users.js:7` — SQL injection (critical).** `name` is pasted straight into the SQL text. Passing `x OR 1=1` returns every user, and other input can read or change any table. Pass `name` as a separate parameter instead, using whatever placeholder style `db.query` supports. For example: `db.query("SELECT * FROM users WHERE name = ?", [name])`.

2. **`api/users.js:7` — the query fails for normal names (high).** There are no quotes around the value, so `findUser("alice")` produces `WHERE name = alice`. The database reads `alice` as a column name, so the query errors or matches the wrong thing. Fixing #1 with a parameter fixes this too.

3. **`api/users.js:7` — possibly missing `await` (high, depends on `db.js`).** `findUser` is `async`, but `db.query` isn't awaited. If `db.query` returns a Promise, which is typical, `rows` is that Promise and `rows[0]` is always `undefined`. If it's synchronous, the `async` keyword does nothing. Check `db.js` and use `await db.query(...)` if it's async.

4. **`api/users.js:8` — unneeded `SELECT *` (medium).** Every column is returned to the caller, including fields like the password hash if the table has one. Select only the columns the callers need.

5. **`api/users.js:12` — `pageCount` drops the last partial page (high).** `Math.floor(total / size)` gives 3 pages for `total = 10, size = 3`, but 4 are needed, so the last item can never be reached. Use `Math.ceil(total / size)`.

6. **`api/users.js:12` — no guard for `size` of 0 or less (low).** `size = 0` returns `Infinity`, or `NaN` when `total` is also 0. That can break pagination loops or the UI. Reject `size <= 0`, or confirm the callers already validate it.

7. **Missing tests.** Neither function has tests. Two would have caught the worst bugs:
   - `findUser` with a name containing `'` or `OR 1=1`.
   - `pageCount(10, 3) === 4`.

Items 1, 2 and 5 should block the merge.
