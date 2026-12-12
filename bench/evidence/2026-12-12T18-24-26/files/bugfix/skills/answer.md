I found and fixed the bug. The 10% discount was being taken off only the first item in the cart, not the whole order.

**Why it charged 2350:** `cart.js:5` worked out the discount from `items[0]` alone. The customer's 1500 item was first in the cart, so they got 150 off (10% of 1500) instead of 250 (10% of 2500). The correct charge was **2250**. Any order with more than one item, or more than one of the first item, was under-discounted. An empty cart with a discount code also crashed.

**Fix:** the discount now applies to the full total:
```js
if (discount) sum -= (discount.percent / 100) * sum;
```

**Tests:** I added three tests to `cart.test.js`:
- The customer's exact order (1500 + 1000 at 10% off) must come to 2250. Before the fix it gave 2350, the same as the customer's charge.
- An order with several of one item must get the discount on all of them.
- An empty cart with a discount code must return 0 instead of crashing.

The three new tests failed before the fix and all five pass after it. When I put the old line back, the same three failed again, so they will catch this bug if it returns.

Prices in `cart.js` are in cents, so this customer was overcharged by 100 cents. The fix only changes future orders. The refund, and any other past multi-item orders with a discount code, still need to be found and fixed separately.
