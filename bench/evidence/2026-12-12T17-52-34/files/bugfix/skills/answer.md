I found and fixed the bug: the discount was being taken off only the first item in the cart, not the whole order. The customer should have been charged **2250** but was charged **2350**, so they were overcharged by **100**.

**Why it happened:** in `cart.js:5`, the discount was worked out from `items[0]` alone:

```js
sum -= (discount.percent / 100) * items[0].price * items[0].qty;
```

The 1500 item was first in this customer's cart, so the code took 10% of 1500 (150) off the 2500 subtotal, giving 2350. The correct amount is 10% of 2500 (250), giving 2250. If the 1000 item had been first, they would have been charged 2400.

The same line also crashed when a discount code was used on an empty cart, because there is no first item to read.

**The fix:** the discount is now worked out from the whole subtotal:

```js
sum -= (discount.percent / 100) * sum;
```

**Tests:** I added tests to `cart.test.js` for this customer's cart in both orders, a cart where items have a quantity above 1, and an empty cart with a discount.
- The new tests failed before the fix: one got exactly 2350, and the empty cart crashed.
- All 4 tests pass with the fix.
- When I put the old line back, the new tests failed again, so they will catch this bug if it comes back.

**Other affected orders:** this fixes future totals only. Any past order with a discount code and more than one product was overcharged, unless the first product was the only one with a price above zero. The customer in question should be refunded 100. To find the others, you would need to search past orders and recalculate them; I didn't have access to order data, so I haven't done that.

The project isn't a git repository, so I haven't committed anything.
