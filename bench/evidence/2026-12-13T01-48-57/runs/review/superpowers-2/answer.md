I reviewed `changes.diff`. I don't recommend merging it yet: one bug is a security problem and another gives wrong results. The repo contains only the diff, so I couldn't see `db.js`, and nothing was run.

### Must fix

**1. SQL injection in `findUser`** (`api/users.js`, diff line 7)
```js
db.query("SELECT * FROM users WHERE name = " + name);
```
`name` is pasted straight into the SQL text, so a value like `x OR 1=1` returns every user. Worse values can read or change other data. The value also has no quotes around it, so even a normal name like `alice` breaks: SQL reads it as a column name, not a string. Pass it as a parameter instead. The exact placeholder syntax depends on your database driver:
```js
const rows = await db.query("SELECT * FROM users WHERE name = ?", [name]);
```

**2. `pageCount` gives too few pages** (diff line 12)
`Math.floor` drops the last, partly filled page. For example, `pageCount(25, 10)` returns `2` when there are 3 pages, and `pageCount(5, 10)` returns `0`, so those 5 items never get a page. Use `Math.ceil(total / size)`.

### Should fix

**3. `db.query` is probably missing `await`** (diff line 7)
`findUser` is `async`, but it never waits for the query to finish. If `db.query` returns a Promise (normal for Node database clients), `rows[0]` is `undefined` and `findUser` always returns `undefined`. I couldn't confirm this without `db.js`, but it's worth checking.

**4. `pageCount` doesn't guard against `size` of 0 or less**
A `size` of `0` returns `Infinity` (or `NaN` when `total` is also 0), and a negative `size` gives nonsense. Throw an error, or return 0, for those inputs.

### Minor

- **`SELECT *` returns every column.** If `users` has columns like password hashes or tokens, they'll reach anything that calls `findUser`. List only the columns you need.
- **No tests in the diff.** Add tests covering an exact multiple (`20/10 → 2`), a remainder (`25/10 → 3`), `0` total, and a name containing a quote character.

Fixes 1 and 2 are each a one-line change.
