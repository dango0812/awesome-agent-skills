The cache was storing prices by product only. I fixed it so prices are stored per product and currency, and taxes per product and region. The Japan quote for a1 now comes out as ¥150,000 + ¥12,000 tax = ¥162,000, and all 3 tests pass.

**Why it happened:** `pricing.js` caches results because the pricing service is slow. The cache key for both `getPrice` and `getTax` was just the product ID (`(id) => id`), with no currency or region. When the US customer looked at a1, the cache stored `price:a1 → 1000` and `tax:a1 → 100`. The Japan request for a1 then hit those same entries and got the US figures back, so the bad quote was really 1000 + 100 tax = 1100. The tax was wrong as well as the price.

**What I changed:**
- **`pricing.js:15-16`:** the cache keys now include the currency (for prices) and the region (for taxes).
- **`pricing.test.js`:** added two tests. The first runs a US quote and then a Japan quote for a1, and checks the Japan one is in yen. It failed before the fix with the same 1000 / 100 / 1100 result. The second checks that asking for the same quote twice still uses the cache, so the slow service isn't called again.

Any wrong prices already cached in a running server will stay until it restarts, because the cache never expires entries. Restart it after deploying this fix.
