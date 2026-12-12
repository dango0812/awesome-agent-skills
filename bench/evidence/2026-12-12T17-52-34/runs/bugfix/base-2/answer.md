The customer was overcharged by 100 because the 10% discount was only being applied to the first item in the cart.

**Cause:** In `cart.js`, the discount was calculated from `items[0].price * items[0].qty` instead of the cart total. The 1500 item must have been first in the cart, so the customer got 10% off 1500 (150) instead of 10% off 2500 (250):

- What they were charged: 2500 − 150 = **2350**
- What they should have been charged: 2500 − 250 = **2250**

**Fix:** `cart.js:5` now takes the discount from the whole sum:
```js
if (discount) sum -= (discount.percent / 100) * sum;
```

I added a test for this exact case (1500 and 1000 with 10% off, expecting 2250). All 3 tests pass. The existing discount test only had one item in the cart, which is why it never caught this.

Any other customer who used a percentage code with more than one item in the cart was probably undercharged on their discount in the same way, so past orders may need checking for refunds.
