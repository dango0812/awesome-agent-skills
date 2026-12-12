I wouldn't merge this. The diff adds three security holes, two money/data-integrity bugs and a pagination bug, and it skips the test that would have caught the auth change.

## Blockers

**1. SQL injection in `searchOrders`** (`changes.diff:14`)
`term` is pasted straight into the SQL string. A search like `%' ; DROP TABLE orders; --` runs as SQL, and any input can read rows from other users. Use a parameter, like the other queries do: `db.query('SELECT * FROM orders WHERE note LIKE $1', ['%' + term + '%'])`. Also escape `%` and `_` inside `term` so they're matched literally.

**2. Admin check removed from `deleteOrder`, and its test skipped** (`changes.diff:18`, `changes.diff:49`)
Anyone can now delete any order by ID. The test that guards this was switched to `test.skip` instead of fixed, which hides the problem. Restore the `isAdmin` check and un-skip the test.

**3. Plaintext passwords written to logs** (`changes.diff:23`)
`log.info('login attempt', { email, password })` puts every password into your log storage. Remove `password` from the log call. If passwords have already been logged anywhere, those logs need to be purged.

**4. `refund` marks orders refunded even when the payment refund fails** (`changes.diff:37-40`)
The empty `catch {}` swallows the error from `payments.refund`, and the order is set to `'refunded'` anyway. The database then says the customer was refunded when no money moved, and nothing records the failure. Let the error propagate, or log it and leave the status unchanged.

**5. `placeOrder` can oversell stock and lose orders** (`changes.diff:28-33`)
- **Race condition:** it reads the stock count, checks it, then writes back `count - qty`. Two orders placed at the same moment can both pass the check, and one decrement overwrites the other. Do it in one atomic statement instead: `UPDATE stock SET count = count - $1 WHERE item = $2 AND count >= $1`, then check how many rows changed.
- **No transaction:** the stock decrement and saving the order aren't wrapped together. If the save fails, the stock is gone and there's no order.
- **`db.save(order)` isn't awaited:** the function returns before the order is saved, and a save error becomes an unhandled rejection.
- **`price` comes from the caller:** if that value reaches this function from the client, users can set their own price. Look the price up on the server.
- **`qty` isn't validated:** a zero, negative or fractional quantity gets through, and a negative one adds stock back.

## Bugs

**6. Pagination skips the first page** (`changes.diff:10`)
The offset changed from `(page - 1) * size` to `page * size`, so `page=1` now starts at row 20 and page 1 can never be fetched. The existing `lists the first page` test (`rows[0].id === 1`) should fail with this change. Revert the line.

## Worth checking

**7. `login` doesn't check the password**
It returns `id` and `hash` for the email without comparing the password. If callers do the comparison, that's fine but easy to miss, so make sure no caller treats a returned row as a successful login. Returning `hash` out of this module is also more than callers need.

**8. No tests were added** for `searchOrders`, `login`, `placeOrder` or `refund`. At minimum, I'd want tests for the stock race, the refund-failure path and an injection attempt in search.

## Summary

| # | Issue | Severity |
|---|---|---|
| 1 | SQL injection in `searchOrders` | Critical |
| 2 | Missing admin check on delete, test skipped | Critical |
| 3 | Passwords logged | Critical |
| 4 | Refund failure hidden | High |
| 5 | `placeOrder` race, no transaction, save not awaited, client price | High |
| 6 | Pagination off by one page | Medium |
| 7 | `login` contract unclear | Check |
| 8 | No tests for new code | Medium |

I reviewed the diff only; I didn't have the rest of the repo or run the tests.
