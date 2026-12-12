The 10% discount was only being taken off the first item in the cart instead of the whole order. That's why the customer paid 2350 instead of 2250. It's fixed, and the tests pass.

**The cause:** in `cart.js:5`, the discount was worked out from `items[0].price * items[0].qty`, which is just the first item. On this order that gave 10% of 1000 = 100 off, so the charge was 2500 − 100 = 2350. It should have been 10% of the full 2500 = 250 off, for 2250.

**The fix:** the discount is now taken from the whole cart total:
```js
if (discount) sum -= (discount.percent / 100) * sum;
```

The existing test only had carts with one item, where the first item is the whole cart, so it never caught this. I added a test for exactly this order (1000 + 1500 with 10% off = 2250).

**Still to check:**
- **Which carts were affected:** any discounted order with more than one item was overcharged. Unless a discount code is meant to cover only one item, those customers are owed a refund. I took the discount to cover the whole cart because that's what this order should have cost.
- **Units:** the code says prices are in cents, so if "2350" was in cents, this customer was overcharged 100 cents.
