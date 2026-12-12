I found the cause and fixed it. The JP customer now gets ¥150,000 + ¥12,000 tax = ¥162,000.

**Why it happened:** the price service is slow, so `pricing.js` caches its answers. But the cache filed each answer under the product id alone (`price:a1`) and ignored the currency. When the US customer viewed a1, the price 1000 was saved under `price:a1`. The JP request looked up the same key and got the dollar price back. Tax had the same problem: its key also ignored the region, so the JP customer would have been charged the US tax of 100 too.

**Fix** (`pricing.js:15-17`): the cache key now includes the currency for prices and the region for tax (`a1:USD` vs `a1:JPY`, `a1:US` vs `a1:JP`). Each market gets its own cached value.

**How I checked it:** I added two tests to `pricing.test.js`:
- A US quote followed by a JP quote for a1 must return yen and JP tax. Before the fix this test failed with exactly the reported numbers (price 1000, tax 100). It passes now.
- Asking twice for the same product, currency and region must not call the price service a second time, so the fix keeps the caching.

All 3 tests pass with `node --test`.

**Not covered:**
- The cache is never cleared, so a price change won't show up until the process restarts. That was already true before this fix and I didn't change it.
- The cache lives in memory, so restarting the service clears any wrong values. If there's a shared cache somewhere else in production, it may still hold bad entries.
