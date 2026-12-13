The customer was overcharged by 100. The 10% discount was only being taken off the first item in the cart, not the whole order. That bug is now fixed and all 3 tests pass.

**Why it happened:** In `cart.js:5`, the discount was worked out from `items[0].price * items[0].qty`, which is just the first line of the cart. The customer's cart must have had the 1500 item first, so they got 10% × 1500 = 150 off: 2500 − 150 = 2350. The correct charge is 10% off the full 2500, which is 2250. A cart with the 1000 item first would have been wrong too (2400).

**Fix:** The discount is now worked out from the full cart total:
```js
if (discount) sum -= (discount.percent / 100) * sum;
```

**Test:** I added a test in `cart.test.js` with this customer's cart: 1500 + 1000 with 10% off should come to 2250. Before the fix it failed with 2350, matching the customer's charge. The existing test didn't catch the bug because it only used a cart with one item.

The customer is owed a refund of 100.
