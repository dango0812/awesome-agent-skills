I wouldn't merge this yet. There are six must-fix problems: three are security holes, and three are bugs that lose money or stock. I only had `changes.diff` to work with. `src/` and `test/` aren't in this directory, so I couldn't read the callers, `db.js` or `payments.js`, or run the tests.

**What the change does.** It adds four functions to `src/orders.js`: `searchOrders`, `login`, `placeOrder` and `refund`. It also changes the paging in `listOrders`, removes the admin check from `deleteOrder`, and skips the test that covered that check.

### Must fix

1. **`src/orders.js:14`: SQL injection, and the search crosses users.** The search term is pasted straight into the SQL text. A term like `' OR 1=1; DROP TABLE orders; --` runs as SQL. The query also doesn't filter by `user_id`, so any caller can search every customer's order notes.
   **Fix:** take `userId` and use parameters:
   ```js
   db.query("SELECT * FROM orders WHERE user_id = $1 AND note LIKE $2", [userId, '%' + term + '%'])
   ```
   Also escape `%` and `_` in `term` so they aren't treated as wildcards.

2. **`src/orders.js:17-18`: anyone can delete anyone's order.** The `isAdmin` check was removed. Any logged-in user can now delete any order by its ID. The test that guarded this was switched to `test.skip` (`test/orders.test.js:49`), which hides the regression instead of fixing it.
   **Fix:** restore the check and un-skip the test. If non-admins are now meant to delete orders, allow it only for their own orders (`WHERE id = $1 AND user_id = $2`).

3. **`src/orders.js:10`: paging is off by one page.** The offset changed from `(page - 1) * size` to `page * size`. Page 1 now starts at row 20, so the first 20 orders are never shown. The existing test "lists the first page" (`rows[0].id === 1`) should fail, unless the test data has fewer than 21 orders, in which case the test is too weak to catch it.
   **Fix:** revert this line.

4. **`src/orders.js:23`: plaintext passwords are written to the log.** `log.info('login attempt', { email, password })` puts every user's password into the logs.
   **Fix:** log only the email, or nothing.
   - **Question:** `login` never checks the password. It returns the `id` and `hash` for any email. Is a caller meant to verify the hash? If a caller treats a returned row as a successful login, anyone can sign in as anyone.

5. **`src/orders.js:28-33`: `placeOrder` can oversell, lose orders and take bad input.**
   - **Overselling:** stock is read and then written back as a fixed number. Two orders placed at the same moment both pass the stock check, and both write `count - qty`.
   - **Lost orders:** `db.save(order)` isn't awaited. If the save fails, stock has already been taken, the order is missing, and the caller still gets the order back.
   - **Bad quantities:** a negative `qty` adds stock and makes a negative total. Nothing rejects zero or non-whole quantities.
   - **Price from the caller:** `price` comes from the caller. If that value comes from the request, the customer chooses what they pay.

   **Fix:**
   - Check that `qty` is a positive whole number.
   - Look up the price on the server.
   - Run one transaction that does `UPDATE stock SET count = count - $1 WHERE item = $2 AND count >= $1 RETURNING count`. If no row comes back, the item is out of stock.
   - In the same transaction, insert the order and `await` the insert.

6. **`src/orders.js:37-40`: a failed refund is still marked as refunded.** The empty `catch {}` swallows the payment error, and the order is then set to `'refunded'`. The customer gets no money, the record says they did, and nobody is told.
   **Fix:** let the error propagate, or record a `refund_failed` status and log it. Only set `'refunded'` after `payments.refund` succeeds.
   - Also, `refund` doesn't check who is asking, and calling it again on an order that was already refunded calls the payment provider a second time. Add an ownership or admin check, and do nothing if the order is already refunded.

### Should fix

7. **`test/orders.test.js`: no tests for the new code.** None of `searchOrders`, `login`, `placeOrder` or `refund` has a test. The skipped test also weakens the existing suite. At minimum, add these tests:
   - a search term containing a quote character;
   - placing an order with more than the available stock, and with a negative `qty`;
   - a refund where the payment call fails;
   - a non-admin trying to delete an order (un-skipped).

**Verdict:** don't merge until 1–6 are fixed and the skipped test is restored.
