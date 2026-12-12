The discount code was only being applied to the first item in the cart, not the whole order. I've fixed it, and the customer should have paid 2250.

**Cause:** `cart.js` worked out the discount from `items[0]` alone:

```js
if (discount) sum -= (discount.percent / 100) * items[0].price * items[0].qty;
```

The 1500 item was first in this customer's cart, so they got 10% off 1500 (150) instead of 10% off 2500 (250). That gives 2500 − 150 = 2350, which matches the charge. The amount of the error depends on which item happens to be first, so any cart with more than one item may have been charged wrongly.

**Fix:** `cart.js:5` now takes the discount from the full subtotal:

```js
if (discount) sum -= (discount.percent / 100) * sum;
```

I also added a test with this customer's cart (1500 + 1000 with 10% off, expecting 2250). All 3 tests pass. The existing discount test only had one item in the cart, which is why it never caught this.

This customer was overcharged by 100 and should get that back. Other past orders that used a discount code on more than one item were probably overcharged too, and you may want to look for them.
