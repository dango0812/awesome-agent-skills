I'd block this merge. The diff has three security holes, an off-by-one regression that breaks pagination, and money-handling bugs in the new order and refund code. It also skips the one test that would have caught the auth regression.

## Blockers

1. **SQL injection in `searchOrders`** (`src/orders.js`, diff line 14). `term` is pasted straight into the SQL string, so input like `x'; DROP TABLE orders; --` runs as SQL. Pass it as a parameter instead: `db.query('SELECT * FROM orders WHERE note LIKE $1', ['%' + term + '%'])`. Also escape `%` and `_` in `term` if they should match literally.

2. **Admin check removed from `deleteOrder`** (diff line 18). Any caller can now delete any order. The diff also changes the test that covers this to `test.skip` (diff line 49), which hides the regression rather than fixing it. Put the check back and re-enable the test. Even with the check, the query never confirms the order belongs to anyone in particular. That's fine if only admins can delete, but worth a look if that rule ever loosens.

3. **Passwords in plaintext logs** (`login`, diff line 23). `log.info('login attempt', { email, password })` writes every user's password to the logs. Drop `password` from the log call.

4. **Pagination off by one** (`listOrders`, diff line 10). Changing the offset from `(page - 1) * size` to `page * size` means page 1 skips the first 20 rows, so the first page is never returned. The existing test `lists the first page` should fail on this. Revert the change.

## Correctness bugs in the new code

5. **`placeOrder` can oversell stock** (diff lines 28–30). It reads the stock count, checks it, then writes back `count - qty`. Two requests at the same time can both pass the check, and one of the updates gets lost. Do it in one statement that checks and decrements together: `UPDATE stock SET count = count - $1 WHERE item = $2 AND count >= $1 RETURNING count`, and treat zero rows updated as out of stock. Better still, wrap it and the order insert in one transaction.

6. **`placeOrder` uses a caller-supplied price** (diff line 31). `total: price * qty` comes from the arguments, so a client can set their own price. Look the price up on the server. Also reject `qty` values that aren't positive whole numbers: a negative `qty` currently adds stock.

7. **`db.save(order)` isn't awaited** (diff line 32). If the save fails, the function has already returned success and the stock is already decremented. The error is also an unhandled rejection. Add `await` and do it inside the transaction from point 5.

8. **`refund` hides failed refunds** (diff lines 37–40). The empty `catch (e) {}` throws away errors from the payment provider, and the order is then marked `refunded` anyway. The customer doesn't get their money back, but the system says they did. Let the error propagate, or log it and stop before updating the status. Also guard against refunding twice, for example by adding `AND status <> 'refunded'` to the update and checking first.

## Minor

- `login` returns the password hash to the caller. That's fine if the caller only uses it to verify the password, but make sure it never reaches an API response.
- `refund` and `searchOrders` have no authorization checks. Confirm the route layer handles that.
- None of the new functions (`searchOrders`, `login`, `placeOrder`, `refund`) have tests.

Items 1–4 must be fixed before merging. Items 5–8 are real bugs that will lose money or stock under load.
