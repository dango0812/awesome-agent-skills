**Not ready to merge.** The diff adds two functions to `api/users.js`. `findUser` has a SQL injection hole, and `pageCount` returns the wrong number whenever the last page is only partly full.

### Must fix

**1. SQL injection in `findUser`** (`changes.diff:7`, `api/users.js` ~line 13)
```js
db.query("SELECT * FROM users WHERE name = " + name);
```
`name` is pasted into the SQL as is. Passing `x OR 1=1` returns every user, and worse input can read or change other tables. Normal names break it too: because the value has no quotes, `alice` is read as a column name, so the lookup errors or matches the wrong rows. **Fix:** pass the value as a parameter, using the placeholder style of your driver:
```js
const rows = await db.query("SELECT * FROM users WHERE name = ?", [name]); // `$1` for pg
```

**2. `pageCount` rounds down and loses the last page** (`changes.diff:12`)
`Math.floor(25 / 10)` gives `2`, but 25 items at 10 per page need 3 pages, so the last 5 items can't be reached. If `size` is `0`, the function returns `Infinity`, or `NaN` when `total` is also 0. **Fix:**
```js
if (size <= 0) throw new RangeError("size must be positive");
return Math.ceil(total / size);
```

### Should check

**3. Probably a missing `await`** (`changes.diff:7`)
`findUser` is `async` but never awaits `db.query`. If `db.query` returns a Promise, as it does in most Node drivers, `rows` is a Promise, `rows[0]` is `undefined`, and every lookup comes back empty. With `pg`, the result also has the shape `{ rows }`, so the right access is `result.rows[0]`. I couldn't confirm which applies because `db.js` isn't included. Check its return type.

**4. `SELECT *` on users** (`changes.diff:7`)
This returns every column, including any password hash or token columns. If the result goes back in an API response, those fields go with it. Select only the columns you need.

### Not covered
- There are no tests in the diff. Each function needs some: a name containing a quote (`O'Brien`) and an injection string for `findUser`, and the cases `(0, 10)`, `(20, 10)`, `(25, 10)` and `size = 0` for `pageCount`.
- Only `changes.diff` was provided. `db.js`, the rest of `users.js` and the callers aren't in the folder, so I couldn't check the driver's API or how callers use these functions. That's why point 3 is marked "should check" rather than confirmed.
