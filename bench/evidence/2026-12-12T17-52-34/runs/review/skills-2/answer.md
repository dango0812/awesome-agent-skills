I'd hold this off the merge for now: one must-fix security bug, one correctness bug and one possible bug.

I only had `changes.diff`. `api/users.js`, `db.js`, any callers and any tests aren't in the workspace, so I reviewed the diff by itself.

## Findings

**1. SQL injection in `findUser`. Must fix.** `api/users.js:7` (diff line 7)
```js
db.query("SELECT * FROM users WHERE name = " + name);
```
- **The attack:** the name is pasted straight into the SQL. A name like `x OR 1=1` returns every user, and `x; DROP TABLE users` could run a second statement if the driver allows that.
- **It also fails for ordinary names:** the value has no quotes, so `findUser("alice")` produces `WHERE name = alice`. The database reads `alice` as a column name and throws an error. So the function never works for a plain string name.
- **Fix:** pass the name as a parameter, using whatever placeholder style the driver in `db.js` expects:
  ```js
  const rows = await db.query("SELECT * FROM users WHERE name = ?", [name]);
  ```

**2. `pageCount` loses the last partial page. Should fix.** `api/users.js:12` (diff line 12)
- **Example:** `pageCount(25, 10)` returns `2`, but there are 3 pages. Any page count that isn't a whole number loses its last page, so pagination never shows the last few items.
- **Edge cases:** `size = 0` returns `Infinity`, and `0/0` returns `NaN`.
- **Fix:**
  ```js
  return size > 0 ? Math.ceil(total / size) : 0;
  ```

**3. Possibly a missing `await` on `db.query`. Check `db.js` before merging.** `api/users.js:7`
- `findUser` is marked `async`, but it doesn't wait for the query to finish. If `db.query` returns a Promise (like `pg`, `mysql2/promise` and most async drivers), then `rows[0]` is `undefined` and `findUser` always resolves to `undefined`.
- I couldn't confirm this without `db.js`. If the query really is synchronous, ignore this one. The fix in point 1 already adds the `await`.

## Minor
- **`SELECT *`:** if the `users` table holds password hashes or tokens, `findUser` hands them to every caller. List the columns you need instead. Whether this matters depends on the schema, which I couldn't see.
- **No tests:** the diff adds no tests. It's worth adding three:
  - `pageCount` with total 0, a total that divides evenly, one that doesn't, and size 0.
  - `findUser` with a name that contains a quote or `OR 1=1`.

## Not checked
- Whether the driver in `db.js` uses `?` or `$1` placeholders.
- Existing callers of these two functions.
- The project's lint and test setup.

None of these files are in the workspace, and there's no git repo here to look at history.
