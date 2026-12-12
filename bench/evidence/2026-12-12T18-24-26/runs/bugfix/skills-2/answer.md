I found the bug and fixed it. The discount was only being taken off the first item in the cart, not the whole order.

**Why it happened:** in `cart.js:5`, the discount was worked out as `percent × items[0].price × items[0].qty`. The customer's 1500 item was listed first, so they got 10% off that item only: 2500 − 150 = 2350. The correct total is 2500 − 250 = **2250**. The amount also depended on item order: with the 1000 item first, the same cart came out at 2400. An empty cart with a discount code crashed.

**Fix** (`cart.js:5`): the discount now applies to the full subtotal.
```js
if (discount) sum -= (discount.percent / 100) * sum;
```
Rounding still happens once, on the final total in cents.

**Tests:** I added four tests to `cart.test.js`: this customer's cart (expects 2250), the same cart in the other order, quantities above one, and an empty cart with a discount. Three of them failed before the fix (2350/2400 and the crash). After the fix, all 6 tests pass.

**Still open:** the code change doesn't fix charges already made. This customer is owed a 100 refund (2350 − 2250). Any other order that used a percentage code with more than one item or line was probably overcharged too. I haven't looked at any order or payment data, so someone needs to find those orders and work out refunds.
