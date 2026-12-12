**Verdict: not ready to merge.** The diff has one security hole and two correctness bugs.

The diff adds two functions to `api/users.js`. The rest of the repo isn't here: there's no `db.js`, no callers and no tests. So I checked the diff by itself.

### Must fix

**1. SQL injection in `findUser`**: `changes.diff:7`
```js
db.query("SELECT * FROM users WHERE name = " + name);
```
`name` is pasted straight into the SQL. If it comes from a request, a value like `x OR 1=1` returns every user, and worse inputs can change or delete data. It also breaks for normal input: there are no quotes around the value, so `alice` becomes `WHERE name = alice`. The database reads that as a column name and the query fails.
Fix: use a parameterized query. The placeholder syntax depends on the driver, for example `db.query("SELECT * FROM users WHERE name = ?", [name])` or `$1` for pg.

**2. `pageCount` drops the last partial page**: `changes.diff:12`
`Math.floor(25 / 10)` returns `2`, but 25 items at 10 per page need 3 pages. Whenever `total` isn't an exact multiple of `size`, the last items can't be reached.
Fix: `Math.ceil(total / size)`. Also handle `size <= 0`. Right now `size = 0` returns `Infinity` (or `NaN` when `total = 0`).

### Likely bug (depends on `db.js`, which I couldn't see)

**3. Missing `await` on `db.query`**: `changes.diff:7`
`findUser` is `async` but doesn't await the query. If `db.query` returns a promise, as most Node drivers do, `rows[0]` reads from the promise instead of the rows, and `findUser` always returns `undefined`.
Fix: `const rows = await db.query(...)`. Some drivers return a result object, so it may also need `rows.rows[0]` (pg) or `[rows]` destructuring (mysql2).

### Worth a look

- `SELECT *` sends back every column, including any password hash or token columns. If the result goes to API responses, select only the columns you need.
- There are no tests. A test for `pageCount(25, 10) === 3` and one for a name containing a quote would have caught #1 and #2.
