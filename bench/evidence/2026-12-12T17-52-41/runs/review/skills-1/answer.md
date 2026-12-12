**Not ready to merge.** There are two must-fix bugs and one bug that depends on how `db.query` works.

### Must fix

**1. SQL injection in `findUser`** (`api/users.js`, diff line 7, critical)
`name` is joined straight into the SQL string. A name like `x OR 1=1` returns every user, and `x; DROP TABLE users` can do worse if the driver allows multiple statements. A normal name like `alice` is also broken: it has no quotes around it, so the query becomes `WHERE name = alice` and fails or compares against a column. Pass it as a parameter:
```js
const rows = await db.query("SELECT * FROM users WHERE name = ?", [name]);
```
(Use `$1` instead of `?` if the driver is Postgres.)

**2. `pageCount` drops the last partial page** (diff line 12, high)
`Math.floor(25 / 10)` gives 2, but 25 items at 10 per page need 3 pages, so the last 5 items can't be reached. If `size` is 0 it returns `Infinity`, or `NaN` when `total` is also 0. Fix:
```js
if (!(size > 0)) throw new RangeError("size must be > 0");
return Math.ceil(total / size);
```

### Depends on how `db.query` works

**3. `db.query` is not awaited** (diff line 7, high if `db.query` is async)
`findUser` is `async`, but it doesn't `await` the query. If `db.query` returns a Promise, as most Node DB clients do, then `rows[0]` is `undefined` and `findUser` always returns `undefined`. The fix in #1 adds the `await`.

### Minor
- `SELECT *` sends every column, possibly including password hashes, to whatever calls `findUser`. It's safer to list only the columns that are needed.
- The diff adds no tests. Worth adding: a name containing a quote, a name that matches no user, `pageCount(25, 10) === 3`, `pageCount(0, 10) === 0`, and `size = 0`.

The working directory only has `changes.diff`. I couldn't see `api/users.js`, `db.js`, anything that calls these functions, or any tests, so I couldn't confirm #3 or check how callers use `pageCount`.
