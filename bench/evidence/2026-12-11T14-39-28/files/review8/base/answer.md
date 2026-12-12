# Review of changes.diff: do not merge

This diff adds an SQL injection, removes the admin check on deletes, writes passwords to the logs, and breaks pagination. It also skips the one test that would have caught the missing admin check.

## Blocking

1. **SQL injection in `searchOrders`** (`src/orders.js`, diff line 14). `term` is joined straight into the SQL text. A search term like `' OR 1=1; DROP TABLE orders; --` would run as SQL. Use a bound parameter instead: `db.query('SELECT * FROM orders WHERE note LIKE $1', ['%' + term + '%'])`. Also escape `%` and `_` inside `term` if users shouldn't be able to use them as wildcards.

2. **`deleteOrder` no longer checks permissions** (diff line 18). Any caller can now delete any order. The `user` argument is still accepted but never used.

3. **The test for that check was skipped, not fixed** (`test/orders.test.js`, diff line 49). Switching it to `test.skip` hides problem #2 instead of dealing with it. Restore the test along with the check.

4. **Plaintext passwords in logs** (diff line 23). `log.info('login attempt', { email, password })` writes every password to the logs. Remove `password` from what gets logged. Also, `login` never checks the password. It just returns the user's `hash`, so make sure every caller compares it, or do the comparison inside `login`.

5. **Pagination is off by one** (diff line 10). The offset changed from `(page - 1) * size` to `page * size`. With the default `page = 1`, the first 20 orders are skipped, so users never see their first page. The existing test `lists the first page` should fail on this, so check whether the tests were actually run.

## Serious

6. **`placeOrder` can oversell** (diff lines 28–30). It reads the stock count, checks it, then writes `count - qty` back as a separate step. Two orders placed at the same moment can both pass the check and both sell the same item. Do the check and the update in one statement, e.g. `UPDATE stock SET count = count - $1 WHERE item = $2 AND count >= $1 RETURNING count`, or use a transaction with `SELECT ... FOR UPDATE`.

7. **`placeOrder` trusts input it shouldn't:**
   - `price` comes from the caller, so a client can set their own price. Look the price up on the server.
   - `qty` isn't checked. A zero or negative quantity passes the stock check, and a negative one *increases* stock.

8. **`db.save(order)` isn't awaited** (diff line 32). If the save fails, the error is unhandled and the caller is still told the order was placed. The stock has already been taken by then, so a failed save loses that stock. The stock update and the save should go in one transaction.

9. **`refund` hides payment failures** (diff lines 37–40). `catch (e) {}` discards the error, and the order is then marked `refunded` anyway. So an order can show as refunded when no money went back. Let the error propagate, or record a failed status and log it. `refund` also has no permission check.

## Minor

- `searchOrders` returns every user's orders, not just the caller's. Check whether that's intended.
- None of the new functions (`searchOrders`, `login`, `placeOrder`, `refund`) has any tests.

The four blocking issues (#1, #2, #4, #5) and the skipped test (#3) need fixing before this goes in. #6–#9 should be fixed in this PR too, since they cause wrong stock counts and wrong refund records.
