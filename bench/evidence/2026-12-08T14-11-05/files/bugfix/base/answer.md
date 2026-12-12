I found and fixed the bug: the 10% discount was only taken off the first item in the cart, not the whole order. All 3 tests pass, including a new one for this customer's order.

**Why it charged 2350:** in `cart.js:5`, the discount was worked out from `items[0]` only. The 1500 item was listed first, so the discount was 10% of 1500 = 150, and the charge was 2500 − 150 = 2350. The correct charge is 2500 − 250 = **2250**, so the customer was overcharged by 100. If the 1000 item had been first, they'd have been charged 2400 instead. The amount depended on the order of the items.

**Fix:** the discount is now taken from the full cart total:
```js
if (discount) sum -= (discount.percent / 100) * sum;
```

The existing discount test used a one-item cart, which is why it didn't catch this. The new test in `cart.test.js` checks a cart of 1500 + 1000 with 10% off and expects 2250.

This customer was overcharged by 100. Any other order with more than one item and a discount code was overcharged too, so those orders may need refunds.
