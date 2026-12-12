I'd hold this merge. Findings 1 and 3 need fixing first. Finding 2 also blocks until someone checks `db.js`, which isn't in the workspace.

The diff adds two exported functions to `api/users.js`. `findUser(name)` looks up a user by name, and `pageCount(total, size)` works out how many pages a list needs.

**Must fix**

1. **`api/users.js` (diff line 7): SQL injection, and the query is broken for normal input.** The line is `db.query("SELECT * FROM users WHERE name = " + name)`, so the name goes straight into the SQL text. A name like `x OR 1=1` returns every user, and worse inputs can read or change any table. Because the value isn't quoted, even a normal name like `alice` becomes `WHERE name = alice`, which fails as a missing column. So the function doesn't work today for any input. The usual defence would be a database helper that escapes or binds values itself. Here it can't apply, because `db.query` gets back one finished string with no separate values. Fix: use a parameterized query, for example `db.query("SELECT * FROM users WHERE name = ?", [name])`. The placeholder (`?` or `$1`) depends on the driver behind `db.js`.

2. **`api/users.js` (diff line 7): the query result is probably not awaited. This can't be confirmed until someone checks `db.js`.** `findUser` is `async`, but it doesn't `await db.query(...)`. If `db.query` returns a Promise, which is how most Node database clients work, then `rows[0]` reads from the Promise and `findUser` always returns `undefined`. If `db.query` is a synchronous call, as in `better-sqlite3`-style wrappers, the code works. Fix if it is async: `const rows = await db.query(...)`. Some drivers also return `{ rows }` rather than an array, so check what existing calls in `db.js` do with the result.

3. **`api/users.js` (diff line 12): `pageCount` rounds down, so the last partial page disappears.** I ran the function in Node:
   - `(25, 10)` returns 2, so items 21–25 can't be reached.
   - `(5, 10)` returns 0, so a short list shows no pages at all.
   - `(20, 10)` correctly returns 2.
   - `(5, 0)` returns `Infinity` and `(0, 0)` returns `NaN`.

   Fix: `Math.ceil(total / size)`. Also decide what `size <= 0` should do: either throw, or limit it to at least 1.

**Should fix**

4. **No tests come with either function.** Both carry risk: one builds a query from input, the other has a rounding boundary. Add tests for:
   - a name containing a quote or `OR 1=1`
   - a user that doesn't exist (`findUser` should return `undefined`)
   - `pageCount` with (25, 10) giving 3, (20, 10) giving 2, (0, 10) giving 0, and (5, 0) giving whatever behaviour you pick.

**Not verified (left out of the findings above)**

- `SELECT *` returns every column. If `users` holds password hashes and `findUser`'s result goes back to a client, those fields leak. I couldn't see the schema or the callers, so this is a question rather than a finding. Selecting only the columns callers need avoids it either way.

**What I checked:** I read the whole of `changes.diff`. It is the only file in the workspace, so I couldn't see `db.js`, the rest of `users.js`, the callers, or any tests. That also means I couldn't look for the same string-built SQL in other files. It's worth running `git grep -n '"SELECT.*" *+'` in the real repo. I ran the `pageCount` edge cases in Node; the outputs are listed above. I checked the findings myself, without a second reviewer. 5 candidates: 3 confirmed (1, 3, 4), 1 left open pending `db.js` (2), and 1 moved to not verified (`SELECT *`).
