I found the cause and fixed it. The Japanese customer now gets ¥150,000 for a1, plus ¥12,000 tax.

**Why it happened:** `pricing.js` caches results from the slow pricing service, but the cache key was only the product ID. It didn't include the currency or region. When the US customer looked at a1, `price:a1 = 1000` (USD) was stored. The Japanese request then found that same entry and got 1000 back without ever asking for JPY. Tax had the same bug: the Japanese customer was also charged the US tax of 100 instead of ¥12,000.

**Fix** (`pricing.js:16-17`): the cache keys now include every argument the lookup depends on. That means `id + currency` for prices and `id + region` for tax. Repeat requests with the same product, currency and region still come from the cache.

**Tests** (in `pricing.test.js`, run with `node --test`):
- A new test quotes a1 in USD and then in JPY. Before the fix it failed and returned `{ price: 1000, tax: 100, total: 1100 }`, which is exactly the reported bug.
- A second new test checks that two identical quotes call the pricing service only once each for price and tax, so the fix keeps the caching.
- After the fix, all three tests pass, including the original US one.

The cache is in memory, so anything already stored in a running server still has the wrong entries. Restart it after deploying.
