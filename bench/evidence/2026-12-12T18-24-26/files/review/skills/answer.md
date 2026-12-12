**Not ready to merge.** The diff adds two functions to `api/users.js`, and both have bugs.

**1. SQL injection in `findUser`. Must fix.** `changes.diff:7`
```js
db.query("SELECT * FROM users WHERE name = " + name);
```
`name` is pasted straight into the SQL. A value like `x OR 1=1` returns every user, and `x; DROP TABLE users` could do much worse. It also fails for normal input: `alice` has no quotes around it, so the query becomes `WHERE name = alice`, which is a syntax or column error. Pass the value as a parameter instead. The placeholder depends on the driver behind `db.js` (`?` or `$1`):
```js
const rows = await db.query("SELECT * FROM users WHERE name = ?", [name]);
```

**2. `db.query` isn't awaited. Likely must fix.** `changes.diff:7-8`
`findUser` is `async`, but the result of `db.query` is used without `await`. If `db.query` returns a promise, as most Node DB clients do, `rows[0]` is `undefined` and `findUser` always resolves to `undefined`. I couldn't confirm what `db.query` returns because `db.js` isn't in the workspace. The fix in finding 1 adds the `await`.

**3. `pageCount` loses the last partial page. Must fix.** `changes.diff:12`
`Math.floor(25 / 10)` gives `2`, but 25 items at 10 per page need 3 pages, so items 21–25 can never be reached. Use `Math.ceil(total / size)`. With that change, `total = 0` correctly gives 0 pages. Also, `size = 0` returns `Infinity` (or `NaN` when `total` is also 0). If `size` can come from user input, reject it when it's 0 or less.

**Missing tests.** Nothing in the diff tests either function. Worth adding:
- `pageCount(25, 10) === 3`, `pageCount(20, 10) === 2` and `pageCount(0, 10) === 0`
- `findUser` given a name containing `'` or `OR 1=1` returns only the matching row

**What I couldn't check:** the workspace contains only `changes.diff`, not `api/users.js`, `db.js` or any callers. So I couldn't confirm the `db.query` API, see who calls these functions, or run anything. All three findings come from reading the diff itself.
