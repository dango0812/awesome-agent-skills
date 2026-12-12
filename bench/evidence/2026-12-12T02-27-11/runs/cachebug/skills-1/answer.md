I found the cause and fixed it. The customer in Japan was being shown the US customer's cached result.

**Why it happened:** `pricing.js` caches results from the slow pricing service, but the cache was keyed on the product id alone (`(id) => id`). The first quote for `a1` (USD, US) was stored under the key `a1`. The Japan request then found that entry and got `{ price: 1000, tax: 100 }` back, without the currency or region being checked. The tax cache had the same bug. So fixing only the price would still have given Japanese customers US tax (100 instead of 12000). It also went the other way: a US customer who came after a Japan quote would have been charged in yen.

**The fix (`pricing.js`):** the cache now builds its key from every argument (`JSON.stringify(args)`), and the separate key function is gone. Neither cache, and no cache added later, can leave out an input the result depends on.

**Checks:** I added three tests to `pricing.test.js`:
- A Japan quote right after a US quote for `a1` comes back as ¥150,000 + ¥12,000 tax.
- A US quote right after a Japan quote for `b2` comes back as $500 + $50.
- Asking again for the same product, currency and region is still served from the cache, with no extra calls to the pricing service.

All 4 tests pass with the fix. Against a copy of the original code, the two new cross-market tests fail, showing exactly the bug that was reported (`actual: { price: 1000, tax: 100 }` for Japan). A search of the project found no other caches with this problem.

One limitation: the cache never expires and has no size limit. That was already true and doesn't cause this bug, so I left it alone.
