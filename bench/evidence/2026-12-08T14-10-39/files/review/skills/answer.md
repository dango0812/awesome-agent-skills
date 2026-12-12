I'd hold this diff until the two blocking issues below are fixed. It's 8 added lines in `api/users.js`.

## Blocking

**1. SQL injection in `findUser`** (`api/users.js`, diff line 7)
```js
db.query("SELECT * FROM users WHERE name = " + name);
```
`name` is pasted straight into the SQL. Even a normal name breaks the query: `alice` becomes `WHERE name = alice`, which SQL reads as a column name, not a string. A crafted input like `'x' OR 1=1` returns every user, and worse inputs can change or delete data. Use a parameterized query. The placeholder depends on the driver:
```js
const rows = await db.query("SELECT * FROM users WHERE name = ?", [name]); // or $1 for pg
```

**2. `pageCount` drops the last page** (diff line 12)
`Math.floor(total / size)` rounds down, so any leftover items get no page. `pageCount(25, 10)` returns `2` when it should be `3`, and `pageCount(5, 10)` returns `0`. Use `Math.ceil(total / size)`. Also, `size = 0` returns `Infinity` (or `NaN` when `total` is also 0), so guard against `size <= 0` if a caller can pass it.

## Should check

**3. `db.query` is called without `await`.** `findUser` is `async` but doesn't wait for the query. If `db.query` returns a Promise, as most Node DB clients do, `rows[0]` is `undefined` and `findUser` always resolves to `undefined`. I couldn't confirm this because `db.js` isn't in the diff.

## Minor
- `SELECT *` may send columns like password hashes to callers. Select only the columns you need.
- Neither function has tests. A test for `pageCount` with a remainder (25 / 10) would have caught issue 2.
