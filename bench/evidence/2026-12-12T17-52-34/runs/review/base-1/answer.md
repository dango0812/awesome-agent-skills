I wouldn't merge this yet. `changes.diff` adds two functions to `api/users.js`, and both have problems.

### 1. SQL injection in `findUser` (critical)
`api/users.js`, new line 7:
```js
db.query("SELECT * FROM users WHERE name = " + name);
```
`name` is pasted straight into the SQL text. Input like `x' OR '1'='1` or `x'; DROP TABLE users; --` would run as SQL. Even with harmless input the query breaks: `name` isn't quoted, so `WHERE name = alice` reads `alice` as a column name and fails or matches the wrong rows. Use a parameterized query (the placeholder depends on the driver):
```js
const rows = await db.query("SELECT * FROM users WHERE name = ?", [name]);
```

### 2. Missing `await` in `findUser` (bug)
The function is `async`, but `db.query(...)` isn't awaited. If `db.query` returns a Promise, which is typical for Node DB clients, `rows[0]` is `undefined` and `findUser` always resolves to `undefined`. The fix above adds the `await`.

### 3. `pageCount` drops the last partial page (bug)
`Math.floor(total / size)` rounds down. With `total = 25, size = 10` it returns 2, so items 21–25 can't be reached, and any total smaller than `size` gives 0 pages. Use `Math.ceil(total / size)`. Also decide what `size <= 0` should do: right now it returns `Infinity` or `NaN`.

### Minor
- `SELECT *` returns every column, which may include password hashes or other sensitive fields, to whoever calls `findUser`. Selecting only the columns you need is safer.
- Neither function has tests. A test with an awkward name like `O'Brien` would have caught issues 1 and 2, and one with `total=25, size=10` would have caught issue 3.

Issues 1–3 should be fixed before merging. I only had the diff, not the full repo, so I couldn't check how `db.query` behaves or which placeholder syntax it uses.
