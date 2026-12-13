I wouldn't merge this yet. It has one security hole and two correctness bugs. Only the diff is in the directory; `api/users.js` and `db.js` aren't, so I reviewed the diff alone.

### Blocking

**1. SQL injection in `findUser` (`api/users.js`, diff line 7)**
```js
db.query("SELECT * FROM users WHERE name = " + name);
```
`name` goes straight into the SQL string. Passing `name = "'' OR 1=1"` matches every user, and worse inputs could read or change other data. Normal input breaks too: `"alice"` becomes `WHERE name = alice`, with no quotes, so the database reads it as a column name and the query fails. Use a parameterized query; the placeholder syntax depends on your driver:
```js
const rows = await db.query("SELECT * FROM users WHERE name = ?", [name]);
```

**2. Missing `await` in `findUser` (diff line 7)**
The function is `async`, but `db.query` isn't awaited. If `db.query` returns a Promise, as most Node database clients do, `rows[0]` is `undefined` and `findUser` always returns `undefined`. I couldn't check `db.js` to confirm what it returns.

**3. `pageCount` rounds down (diff line 12)**
`Math.floor(total / size)` drops the last partial page. For example, `pageCount(25, 10)` returns `2` when there are 3 pages, so pagination would hide the last 5 items. It should be `Math.ceil(total / size)`.

### Worth fixing

- **`pageCount` with `size` of 0:** it returns `Infinity`, or `NaN` when `total` is also 0. If `size` can come from user input, such as a `?pageSize=` parameter, check it first or set a minimum of 1.
- **`SELECT *` on `users`:** this probably returns password hashes or tokens. If the result goes back in an API response, those leak. List only the columns you need.

Nothing in the diff adds tests. I'd want at least one test that calls `findUser` with a name containing a quote, and one for a partial last page in `pageCount`.
