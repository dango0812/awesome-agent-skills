I fixed the bug: an order of 1000 + 1500 with a 10% code now totals **2250** instead of 2350. All 3 tests pass.

**Why it happened:** in `cart.js:5`, the discount was worked out from only the first item in the cart (`items[0]`), not the whole subtotal. This customer's cart must have had the 1500 item first. So they got 150 off instead of 250: 2500 − 150 = 2350. With the 1000 item first, they'd have been charged 2400. Either way, the discount ignored every item after the first.

**Fix:** the discount is now taken from the full subtotal:
```js
if (discount) sum -= (discount.percent / 100) * sum;
```

**Checks:**
- I added a test in `cart.test.js` that runs this customer's order in both item orders and expects 2250.
- Before the fix, that test failed with `2350 !== 2250`, the same wrong charge the customer got.
- After the fix, it passes, and so do the two existing tests.
- No other code in the project calculates discounts, so the bug isn't repeated anywhere else.

Any other customer who used a discount code on a cart with more than one item was also overcharged. You'll need to refund this customer the 100 difference, and you may want to look for other affected orders.
