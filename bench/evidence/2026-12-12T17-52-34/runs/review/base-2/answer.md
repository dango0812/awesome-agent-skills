I wouldn't merge this yet. One issue is a blocker and two others are likely bugs. Only the diff is in this directory, so I couldn't check `db.js` or any callers.

### 1. SQL injection in `findUser` (`api/users.js:7`) — must fix
```js
db.query("SELECT * FROM users WHERE name = " + name);
```
`name` goes straight into the SQL string. A value like `' OR '1'='1` or `x; DROP TABLE users; --` would run as SQL. Even with harmless input the query breaks, because a string value has no quotes around it (`WHERE name = alice` is read as a column name). Use a parameterized query; the placeholder depends on your driver:
```js
const rows = await db.query("SELECT * FROM users WHERE name = ?", [name]); // or $1 for pg
```

### 2. Missing `await` on `db.query` (`api/users.js:7`)
`findUser` is `async`, but it reads `rows[0]` without awaiting the query. If `db.query` returns a promise, as most Node DB clients do, `rows[0]` is `undefined` and `findUser` always returns `undefined`. Some clients also wrap results (for example, `pg` returns `{ rows }`), so check the shape `db.js` actually returns.

### 3. `pageCount` drops the last partial page (`api/users.js:12`)
`Math.floor(total / size)` rounds down, so `total = 25, size = 10` gives 2 pages instead of 3, and any total below one page gives 0. It should be `Math.ceil(total / size)`. Also decide what `size <= 0` should do: right now it returns `Infinity` or `NaN`.

### Minor
- `SELECT *` returns every column. If the users table holds password hashes or other sensitive fields and this result reaches an API response, it would leak them. Select only the columns you need.
- Neither function has tests. A test for the partial last page and one for a name containing a quote would have caught #1 and #3.
