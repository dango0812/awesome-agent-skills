**Verdict: not ready to merge.** There is one security hole and two correctness bugs in a 9-line change.

### Must fix

**1. SQL injection in `findUser`** (`api/users.js`, diff line 7, high severity)
```js
db.query("SELECT * FROM users WHERE name = " + name);
```
`name` is pasted straight into the SQL. An input like `x OR 1=1` returns every user, and worse payloads can read or change other tables. The query also fails for normal input: `Alice` produces `WHERE name = Alice`, which the database reads as a column name. So the function either errors or gets exploited.
Fix: use a parameterized query, e.g. `db.query("SELECT * FROM users WHERE name = $1", [name])` (or `?`, depending on the driver).

**2. `pageCount` drops the last partial page** (diff line 12, medium severity)
`Math.floor(25 / 10)` is `2`, but 25 items at 10 per page need 3 pages. The last page can never be reached. Also, `size = 0` returns `Infinity` (or `NaN` when `total` is 0 too).
Fix: `return size > 0 ? Math.ceil(total / size) : 0;` (or throw on `size <= 0`).

### Likely bug, needs confirmation

**3. Missing `await` in `findUser`** (diff line 7)
The function is `async` but doesn't await `db.query`. If `db.query` returns a Promise, as most Node DB clients do, `rows[0]` is `undefined` and `findUser` always returns `undefined`. `db.js` isn't in the workspace, so I couldn't confirm this.
Fix: `const rows = await db.query(...)`. With `pg`, it's `(await db.query(...)).rows[0]`.

### Minor
- `SELECT *` returns every column, including any password hash or token columns, to whoever calls this. Select only the columns that are needed.
- The diff adds no tests. These cases would have caught the bugs above:
  - a name containing a quote
  - a name that matches no user
  - `pageCount(25, 10) === 3`
  - `pageCount(0, 10) === 0`
  - `size = 0`

I reviewed only the diff. `api/users.js`, `db.js` and any callers aren't in the workspace, so I couldn't check the driver's API or how these functions are used.
