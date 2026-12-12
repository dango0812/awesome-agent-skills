I wouldn't merge `changes.diff` yet. It has six problems that must be fixed first: an SQL injection, a removed permission check on deletes, passwords written to the log, an off-by-one in paging, overselling stock, and refunds marked done when the payment refund failed.

Line numbers refer to the new `src/orders.js`.

## Must fix

1. **`src/orders.js:10`: SQL injection in `searchOrders`.** `term` is pasted straight into the SQL text. Searching for `x%' OR '1'='1` returns every user's orders, and worse input can run other SQL. Fix: `db.query('SELECT * FROM orders WHERE note LIKE $1', ['%' + term + '%'])`. Also, the search isn't limited to the current user, so any caller sees all orders. Pass in `userId` and filter on it.

2. **`src/orders.js:13–15` and `test/orders.test.js:15`: anyone can delete any order.** The `isAdmin` check was removed, so `deleteOrder({ isAdmin: false }, 7)` now deletes order 7. The test that caught exactly this was switched to `test.skip` instead of fixed. Fix: put back `if (!user.isAdmin) throw new Error('forbidden');` and un-skip the test.

3. **`src/orders.js:18`: plaintext passwords go to the log.** Every login attempt writes the password to the logs, where anyone with log access can read it. Fix: `log.info('login attempt', { email })`. Ideally don't log the email either, since it's personal data.

4. **`src/orders.js:6`: paging is off by one page.** `page * size` makes page 1 start at row 20, so the first 20 orders can never be fetched. This is a new bug; the old `(page - 1) * size` was correct. The existing test `lists the first page` (`rows[0].id === 1`) should fail because of it. Fix: go back to `(page - 1) * size`.

5. **`src/orders.js:22–29`: `placeOrder` can oversell and record orders that were never saved.**
   - **Overselling:** it reads the stock, then writes the new count. Two orders at the same moment both see `count = 1` and both succeed. Fix: one atomic update, `UPDATE stock SET count = count - $1 WHERE item = $2 AND count >= $1 RETURNING count`, and treat zero rows updated as out of stock.
   - **Unsaved orders:** `db.save(order)` isn't awaited. If the save fails, the error goes unhandled, the stock is already reduced and the caller still gets the order back. Fix: `await` it, and do the stock update and the save in one transaction.
   - **Bad quantities:** a `qty` of 0 or less isn't rejected, so `qty = -5` adds 5 to stock. Fix: reject anything that isn't a positive whole number.

6. **`src/orders.js:32–35`: `refund` hides payment failures.** The empty `catch {}` swallows the error from `payments.refund`, and the order is still set to `'refunded'`. The customer doesn't get their money back, and the records say they did. Fix: remove the try/catch so the error reaches the caller, or log it and rethrow, and only update the status after the refund succeeds.

## Should fix

7. **None of the new code is tested.** `searchOrders`, `login`, `placeOrder` and `refund` have no tests. At minimum, add tests for: a search term containing `'` and `%`, a negative `qty`, out of stock, and a refund where the payment call fails.

## Questions

8. **`src/orders.js:21`, `placeOrder`:** where does `price` come from? If it comes from the request, a customer can set their own price. It should be looked up on the server.
9. **`src/orders.js:17–20`, `login`:** it never checks the password; it only returns `id` and `hash`. Is the check done by the caller? If not, this function lets anyone in.
10. **`src/orders.js:31`, `refund`:** there's no permission check. Who is allowed to call it?

I only reviewed the diff itself. The rest of the source (`db.js`, `payments.js`, the callers and the test fixtures) isn't in this folder, so I couldn't run the tests or confirm the database library's behaviour. The questions above are open for that reason.
