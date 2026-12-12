The customer was overcharged by 100 because the discount was only taken off the first item in the cart.

**Cause:** In `cart.js:5`, the discount was worked out from `items[0]` alone instead of the whole cart:

```js
if (discount) sum -= (discount.percent / 100) * items[0].price * items[0].qty;
```

So with items of 1000 and 1500, the code took 10% of 1000 (100) and charged 2500 − 100 = **2350**. It should have taken 10% of 2500 (250) and charged **2250**. The existing test missed this because its cart only had one item, where "first item" and "whole cart" give the same result.

**Fix:** The discount is now taken from the full cart total:

```js
if (discount) sum -= (discount.percent / 100) * sum;
```

I also added a test in `cart.test.js` that uses this customer's exact cart and expects 2250. All 3 tests pass.

Every multi-item order that used a discount code was likely overcharged, by the discount on all items except the first. Those orders may be worth checking for refunds.
