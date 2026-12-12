I fixed it. The 10% discount was only being taken off the first item in the cart instead of the whole order.

**Why it charged 2350:** in `cart.js:5`, the discount was worked out from `items[0].price * items[0].qty`, which is just the first item. The customer's cart had the 1500 item first, so the discount was 10% of 1500 = 150, giving 2500 − 150 = **2350**. The right total is 2500 − 250 = **2250**, so they were overcharged by **100**.

**Fix:** the discount now comes off the full subtotal:
```js
if (discount) sum -= (discount.percent / 100) * sum;
```

**Proof:** I added three tests to `cart.test.js` before making the fix:
- **The customer's exact cart:** before the fix the code returned 2350, the same as the charge. It now returns 2250.
- **An item with quantity 2:** before the fix it returned 3900 instead of 3600.
- **An empty cart with a discount code:** before the fix it crashed with a `TypeError`. It now returns 0.

All 5 tests pass now.

**For you to do:** any past order with a discount code and more than one item was undercharged on the discount. The amount is the percent times the value of every item except the first. I only had the code, not order data, so I couldn't check which customers are affected. This customer is owed a refund of 100. The project isn't a git repo, so nothing was committed.
