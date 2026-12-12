**Verdict: don't merge yet.** Both new functions have defects. Only `changes.diff` is in the directory, so I reviewed it as written. I couldn't see `db.js`, the code that calls these functions, or any tests.

### Must fix

**1. SQL injection in `findUser`** (`api/users.js`, diff line 7)
```js
db.query("SELECT * FROM users WHERE name = " + name);
```
The user's input is pasted straight into the SQL. A `name` of `x OR 1=1` returns every user, and worse inputs can read or change other tables. This is injection, A05:2025 in the OWASP Top 10. It also breaks for ordinary input: the value isn't quoted, so `findUser("alice")` runs `WHERE name = alice`. The database reads `alice` as a column name, so the query fails or matches the wrong rows.

Use bound parameters. The exact placeholder depends on the driver behind `db.js` (`?` for mysql/sqlite, `$1` for pg):
```js
const rows = await db.query("SELECT * FROM users WHERE name = ?", [name]);
```
Don't fix this by quoting or escaping the string by hand. Parameters are the only reliable fix.

**2. `pageCount` undercounts by one page** (diff line 12)
`Math.floor(25 / 10)` gives `2`, but 25 items need 3 pages, so the last partial page can never be reached. Fewer items than one page is worse: `pageCount(5, 10)` is `0`, so the results look empty. It should be `Math.ceil(total / size)`.

Also decide how bad inputs are handled. Right now `size = 0` returns `Infinity`, or `NaN` when `total` is also 0. A negative `size` returns a negative count. Either reject these or clamp them.

### Should fix / question

**3. `db.query` may need an `await`** (diff line 7). `findUser` is `async` but doesn't await the query. If `db.query` returns a promise, as most Node DB clients do, `rows[0]` is `undefined` on every call, so no user is ever found. I couldn't confirm this because `db.js` isn't included.

**4. `SELECT *` returns every column.** If `users` has a password hash, tokens or personal fields and the result reaches an API response, that data leaks. Select only the columns the caller needs.

**5. Who can call `findUser`?** It's exported from `api/` with no access check. If a route passes request input to it, any caller can look up any user by name. That's fine only if the route above it already checks permission, so please confirm.

**6. No tests are included** for either function. Worth adding:
- `pageCount(25, 10) === 3`
- `pageCount(20, 10) === 2`
- `pageCount(5, 10) === 1`
- `pageCount(0, 10) === 0`
- the `size = 0` case
- a `findUser` test with a name containing a quote or `OR 1=1`
- a `findUser` test for a name that doesn't exist (should return `undefined`)

### Note on the diff itself
The hunk header `@@ -10,6 +10,14 @@` says there are 6 original lines and 14 new ones, but the patch shows 2 and 10. It looks truncated or hand-edited, so it may not apply cleanly. Check that this is the complete change.

Without the repository I also couldn't search for other queries built the same way elsewhere in `api/`. It's worth grepping for `db.query(` with `+` or template strings before merging.
