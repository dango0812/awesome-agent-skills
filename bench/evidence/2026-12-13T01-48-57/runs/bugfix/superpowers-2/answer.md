The discount was only being applied to the first item in the cart, not the whole order. I've fixed it, and all 3 tests pass.

**Why it charged 2350:** in `cart.js:5`, the discount was worked out as `percent × items[0].price × items[0].qty`. The customer's cart must have had the 1500 item first, so they got 10% off 1500 (150 off) instead of 10% off 2500 (250 off): 2500 − 150 = 2350. The correct total is 2250. The same bug would have charged 2400 if the 1000 item had been first.

**Fix:** the discount is now taken from the full subtotal: `sum -= (discount.percent / 100) * sum`.

**Test:** I added a test in `cart.test.js` for a two-item cart in both orders, expecting 2250. Before the fix it failed with exactly 2350; now it passes. The existing tests only used a single item, which is why they never caught this.

The customer was overcharged by 100. Any other multi-item order that used a discount code was probably undercharged by a different amount too, so it may be worth checking past orders.
