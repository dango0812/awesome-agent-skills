I don't think this should be merged yet. The diff adds two functions to `api/users.js`, and both have bugs. Only the diff was available, not the rest of the repo.

### 1. SQL injection in `findUser` (critical) — `api/users.js`, diff line 7
```js
db.query("SELECT * FROM users WHERE name = " + name);
```
`name` is pasted straight into the SQL text. If a caller passes `x' OR '1'='1` or `x; DROP TABLE users; --`, the attacker controls the query. Because the value isn't quoted, ordinary names also fail: `name = alice` is read as a column called `alice`, so a normal lookup errors or matches the wrong rows. Use a parameterized query. The placeholder syntax depends on the driver:
```js
const rows = await db.query("SELECT * FROM users WHERE name = ?", [name]);
```

### 2. `db.query` is probably not awaited — diff line 7
`findUser` is `async`, but it doesn't `await` the query. If `db.query` returns a promise, which most Node database clients do, `rows[0]` reads index 0 of the promise. That gives `undefined` every time. I couldn't check this because `db.js` isn't in the diff, but the `async` keyword suggests an `await` was meant to be there.

### 3. `pageCount` rounds down — diff line 12
`Math.floor(total / size)` leaves out the last partial page. For example, `pageCount(25, 10)` returns `2` when it should be `3`, so the last 5 items can never be reached. It should be `Math.ceil(total / size)`. If `size` is `0`, it returns `Infinity`, or `NaN` when `total` is also `0`. Add a check:
```js
export function pageCount(total, size) {
  if (size <= 0) throw new RangeError("size must be positive");
  return Math.ceil(total / size);
}
```

### 4. Lower priority
- **`SELECT *` on `users`:** this probably returns password hashes, tokens and other sensitive columns to whatever calls `findUser`. Select only the columns that are needed.
- **No `LIMIT 1`:** the function only uses the first row, so the query can be limited to one. If names aren't unique, also decide which user should be returned.
- **No tests:** nothing in the diff covers either function. Tests for `pageCount` at the page boundary (for example `(20, 10)` and `(21, 10)`) and for `findUser` with a name containing quotes would have caught issues 1 and 3.

Issues 1 to 3 should be fixed before merging. Issue 1 is a security vulnerability.
