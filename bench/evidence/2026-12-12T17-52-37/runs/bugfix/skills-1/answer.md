The bug is fixed. The customer should have paid **2250**, so they were overcharged by **100**.

**Why it happened:** in `cart.js:5`, `total()` took the 10% discount off only the first item in the cart (`items[0]`). This customer's 1500 item came first, so they got 150 off instead of 250 and paid 2350. If the 1000 item had come first they would have paid 2400. An empty cart with a discount code also crashed, because there was no first item.

**Fix:** the discount now comes off the whole subtotal:
```js
if (discount) sum -= (discount.percent / 100) * sum;
```

**Checks:** I added tests to `cart.test.js` before changing the code, and they failed with the same 2350. Ran `node --test` after the fix, and all 5 tests pass. The new tests cover:
- this customer's cart in both item orders (2250 each time)
- a discount on items with quantity above 1
- an empty cart with a discount code (0)

Rounding still happens once on the final total, as before.

The fix only changes new totals. Anyone who already paid with a discount code and had more than one item in the cart was also overcharged. Their refund is the discount on every item except the first. For this customer that's 100.
