I found and fixed the bug. The 10% discount was taken off only the first item in the cart, not the whole order.

**Cause:** in `cart.js:5`, the discount was worked out from `items[0]` alone. The 1500 item must have been first in this customer's cart, so the math was 2500 − 10% of 1500 = **2350**. The correct total is 2500 − 10% of 2500 = **2250**. The amount charged also depended on item order: with the 1000 item first, the same cart would have come to 2400.

**Fix:** the discount now comes off the full total (`sum -= (discount.percent / 100) * sum`). This also stops an empty cart with a discount code from crashing, since the old code read the first item even when there wasn't one.

**Tests:** I added three tests to `cart.test.js`:
- the customer's cart in both item orders, which must total 2250;
- a cart with a quantity above 1, to check the discount covers every unit;
- an empty cart with a discount, which must total 0.

Before the fix, the first test failed with exactly 2350 (and 2300 for the quantity case). After the fix, all 5 tests pass with `node --test`.

This customer was overcharged by 100, and other past orders using a discount code with more than one item may have been too. Refunds are outside the code, so someone will need to decide on those.
