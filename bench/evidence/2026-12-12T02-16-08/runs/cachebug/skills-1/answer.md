Fixed. The cache in `pricing.js` was the cause.

**Why it happened:** `pricing.js` caches results from the slow pricing service, but it built the cache key from the product id only (`(id) => id`). When the US customer looked at a1, the cache stored `price:a1 → 1000` (USD). The Japan request then found that entry and got 1000 back, and the service was never asked for the JPY price. Tax had the same bug, keyed on id without region, so the Japan customer also got US tax (100 instead of 12000). Their quote was 1100 in total when it should have been ¥162,000. Whichever customer looked at a product first set the price and tax for every later customer of that product, until the process restarted.

**Fix** (`pricing.js:15-17`): the price key now includes the currency and the tax key includes the region. Caching still works for repeat quotes with the same arguments.

**Tests** (`pricing.test.js`): I added three tests and ran them with `node --test`:
- A JPY/JP quote for a1 right after a USD/US quote. This failed before the fix (it got 1000 / 100 / 1100) and returns 150000 / 12000 / 162000 after it.
- A mixed case (USD price with JP tax, and the reverse), to show currency and region are cached separately.
- A check that a repeat quote doesn't call the service again.

All 4 tests pass, including the original US test.

The cache only lives in memory, so any wrong entries already in a running server will stay until it restarts. Restart it when you deploy this. This folder isn't a git repository, so nothing was committed.
