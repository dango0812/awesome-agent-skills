The Japanese customer got the US price because of the cache in `pricing.js`. I've fixed it and all tests pass.

**Why it happened:** `getPrice` and `getTax` save results in a cache keyed only by the product ID. Currency and region weren't part of the key. When the US customer looked at a1, the cache stored `price:a1 → 1000` and `tax:a1 → 100`. The Japan request found those entries and reused them, so it was quoted 1000 + 100 = 1100 instead of 150000 + 12000 = 162000 yen. The bug works in both directions: whichever market asks first sets the price the other one sees. The tax had the same flaw as the price.

**The fix** (`pricing.js:15-17`): the cache key now includes everything the result depends on, `[id, currency]` for price and `[id, region]` for tax.

**Tests** (`pricing.test.js`), added alongside the existing US test:
- A Japan quote right after a US quote comes back in yen (162000 total).
- A US quote right after a Japan quote comes back in dollars.
- Repeat quotes are still answered from the cache without calling the pricing service again, so the fix keeps the speed-up.

All 4 tests pass with the fix. On a copy of the old code, the two new market tests fail, which shows they catch this exact bug.

The cache has no expiry and no limit on size, so a wrong price that has already been cached stays until the process restarts. Restart the service when you deploy this so the wrong entry isn't kept.
